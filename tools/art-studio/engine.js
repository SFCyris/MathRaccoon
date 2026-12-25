/*!
 * art-studio/engine.js — offline 3D renderer for MathRaccoon's artwork.
 *
 * Zero dependencies. Every character is a signed-distance model written in
 * GLSL (see models/). This file path-traces one into an RGBA image:
 *   - strand fur, marched through a thin shell around the surface
 *   - soft key light, rim light, and one diffuse bounce from a sky dome
 *   - glossy eyes and noses that reflect studio soft-boxes
 *   - a ground "shadow catcher", so sprites carry their own contact shadow
 *
 * It is a BUILD tool: the app itself only ever loads the exported .webp files.
 * Run it through render.py.
 */
(function () {
  const lin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  // "@rrggbb" inside model GLSL becomes a linear-light vec3 literal.
  const colours = (src) => src.replace(/@([0-9a-fA-F]{6})/g, (_, h) => {
    const c = [0, 2, 4].map((i) => lin(parseInt(h.substr(i, 2), 16) / 255).toFixed(5));
    return `vec3(${c.join(",")})`;
  });

  const VERT = `#version 300 es
  in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

  const LIB = `#version 300 es
  precision highp float; precision highp int;
  out vec4 outColor;
  uniform vec2 uRes; uniform int uSeed; uniform int uSpp;
  uniform vec3 uCam, uTgt; uniform float uFov; uniform vec4 uBound; uniform float uShadow;
  #define PI 3.14159265
  uint rs;
  uint pcg(){ rs = rs*747796405u+2891336453u; uint w=((rs>>((rs>>28u)+4u))^rs)*277803737u; return (w>>22u)^w; }
  float rnd(){ return float(pcg())/4294967296.; }
  vec2 rnd2(){ return vec2(rnd(),rnd()); }
  vec3 hash33(vec3 p){ uvec3 v=uvec3(ivec3(floor(p))+ivec3(32768)); v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return vec3(v)/4294967296.; }
  float h11(float n){ return fract(sin(n*91.345)*47453.32); }
  float noise(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
    float a=hash33(i).x,b=hash33(i+vec3(1,0,0)).x,c=hash33(i+vec3(0,1,0)).x,d=hash33(i+vec3(1,1,0)).x;
    float e=hash33(i+vec3(0,0,1)).x,g=hash33(i+vec3(1,0,1)).x,h=hash33(i+vec3(0,1,1)).x,k=hash33(i+vec3(1,1,1)).x;
    return mix(mix(mix(a,b,f.x),mix(c,d,f.x),f.y),mix(mix(e,g,f.x),mix(h,k,f.x),f.y),f.z); }
  float fbm(vec3 p){ return noise(p)*.55+noise(p*2.1+7.)*.28+noise(p*4.3+3.)*.17; }
  // nearest jittered feature point: x = distance, y = strand id
  vec2 strand(vec3 x){ vec3 i=floor(x),f=fract(x); vec2 r=vec2(9.,0.);
    for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int c=-1;c<=1;c++){ vec3 g=vec3(a,b,c); vec3 h=hash33(i+g); vec3 v=g+h-f; float d=dot(v,v); if(d<r.x) r=vec2(d,h.x+h.y*7.); }
    return vec2(sqrt(r.x),fract(r.y)); }

  mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
  vec3 rX(vec3 p,float a){ p.yz=rot(a)*p.yz; return p; }
  vec3 rY(vec3 p,float a){ p.xz=rot(a)*p.xz; return p; }
  vec3 rZ(vec3 p,float a){ p.xy=rot(a)*p.xy; return p; }

  // ---- surface record: distance, albedo, fur length, gloss, emission ----
  struct S { float d; vec3 c; float f; float g; float e; };
  S mk(float d, vec3 c, float f, float g){ return S(d,c,f,g,0.); }
  S glow(float d, vec3 c, float e){ return S(d,c,0.,.2,e); }
  S U(S a,S b){ if(a.d<b.d) return a; return b; }
  S B(S a,S b,float k){ float h=clamp(.5+.5*(b.d-a.d)/k,0.,1.);
    return S(mix(b.d,a.d,h)-k*h*(1.-h), mix(b.c,a.c,h), mix(b.f,a.f,h), mix(b.g,a.g,h), mix(b.e,a.e,h)); }
  // carve b out of a; the cut face takes colour c
  S cut(S a,float b,vec3 c,float k){ float h=clamp(.5-.5*(a.d+b)/k,0.,1.); float d=mix(a.d,-b,h)+k*h*(1.-h);
    float m=smoothstep(.35,.75,h); return S(d,mix(a.c,c,m),a.f*(1.-smoothstep(.0,.5,h)),mix(a.g,.25,m),a.e); }

  // ---- primitives ----
  float sph(vec3 p,float r){ return length(p)-r; }
  float ell(vec3 p,vec3 r){ float k0=length(p/r),k1=length(p/(r*r)); return k0<.0001? -min(r.x,min(r.y,r.z)) : k0*(k0-1.)/k1; }
  float cap(vec3 p,vec3 a,vec3 b,float ra,float rb){ vec3 pa=p-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-mix(ra,rb,h); }
  float box(vec3 p,vec3 b,float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
  float cyl(vec3 p,float r,float h,float e){ vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e; return min(max(d.x,d.y),0.)+length(max(d,0.))-e; }
  float tor(vec3 p,float R,float r){ return length(vec2(length(p.xy)-R,p.z))-r; }
  float cone(vec3 p,float r,float h,float e){ // apex up, base at y=0
    vec2 q=vec2(length(p.xz),p.y); vec2 n=normalize(vec2(h,r)); float s=dot(q-vec2(r,0.),n); return max(s,-q.y)*.92-e; }
  // quadratic bezier: xy = distance, parameter
  vec2 bez(vec3 p,vec3 A,vec3 M,vec3 C){ float best=1e9,bt=0.; vec3 a=A; const int N=14;
    for(int i=1;i<=N;i++){ float t=float(i)/float(N); vec3 b=mix(mix(A,M,t),mix(M,C,t),t); vec3 pa=p-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); float d=length(pa-ba*h); if(d<best){best=d;bt=(float(i-1)+h)/float(N);} a=b; }
    return vec2(best,bt); }
  float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
  float smax(float a,float b,float k){ return -smin(-a,-b,k); }
  vec3 mx(vec3 p){ return vec3(abs(p.x),p.yz); }
  float band(float x,float a,float b,float s){ return smoothstep(a-s,a+s,x)*(1.-smoothstep(b-s,b+s,x)); }

  // Eye: glossy ball, layered iris, painted catch-lights that always read.
  // q = p in eye space (centre at 0, looking down +z), r = radius
  S eye(vec3 q,float r,vec3 iris,vec2 look,float irisR,vec3 white){
    float d=length(q)-r; vec3 n=normalize(q); vec2 e=n.xy-look; float a=length(e);
    vec3 c=white;
    float ir=irisR;
    if(n.z>0.){
      vec3 ic=mix(iris*.32, iris*1.75, smoothstep(.45,-.75,e.y/ir));
      ic*=.85+.3*noise(vec3(atan(e.y,e.x)*5.,a*4.,2.));
      ic=mix(ic,vec3(.006,.004,.01),smoothstep(ir*.58,ir*.48,a));
      ic=mix(ic,iris*.07,smoothstep(ir*.78,ir*.98,a));
      c=mix(ic,c,smoothstep(ir*.97,ir*1.04,a));
      float h1=length(e-vec2(-.30,.36)*ir*1.05), h2=length(e-vec2(.32,-.36)*ir);
      S s=mk(d,c,0.,1.);
      if(h1<ir*.29){ s.c=vec3(1.); s.e=1.05; }
      if(h2<ir*.13){ s.c=vec3(1.); s.e=.75; }
      return s;
    }
    return mk(d,c,0.,1.);
  }
  `;

  const TRACE = `
  float map(vec3 p){ return model(p).d; }
  vec3 nrm(vec3 p){ vec3 n=vec3(0.); for(int i=min(uSeed,0);i<4;i++){ vec3 e=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.); n+=e*map(p+e*.0012); } return normalize(n); }

  vec3 KEYD=normalize(vec3(-.55,.85,.72));
  vec3 RIMD=normalize(vec3(.75,.42,-.85));
  vec3 KEYC=vec3(1.0,.91,.79)*2.75;
  vec3 RIMC=vec3(.72,.80,1.0)*2.7;
  vec3 env(vec3 d){
    vec3 top=vec3(.70,.74,1.0)*.98, hor=vec3(1.0,.86,.82)*.86, gr=vec3(.86,.66,.60)*.44;
    return d.y>0.? mix(hor,top,pow(d.y,.55)) : mix(hor,gr,pow(-d.y,.4));
  }
  // what glossy surfaces see: the dome plus two soft-boxes
  vec3 envSpec(vec3 d){
    vec3 c=env(d)*.55;
    vec3 k=normalize(vec3(-.5,.75,.75)); vec3 x=normalize(cross(k,vec3(0,1,0))), y=cross(x,k);
    float dk=dot(d,k); if(dk>0.){ vec2 u=vec2(dot(d,x),dot(d,y))/dk; c+=vec3(1.,.96,.9)*5.*smoothstep(.34,.28,abs(u.x))*smoothstep(.30,.24,abs(u.y)); }
    vec3 f=normalize(vec3(.9,.25,.5)); c+=vec3(.8,.86,1.)*1.4*smoothstep(.86,.95,dot(d,f));
    return c;
  }
  vec3 cosDir(vec3 n){ vec2 u=rnd2(); float a=2.*PI*u.x; float z=1.-2.*u.y; vec3 s=vec3(sqrt(max(0.,1.-z*z))*vec2(cos(a),sin(a)),z); return normalize(n+s*.999); }
  vec3 jit(vec3 d,float r){ vec2 u=rnd2(); float a=2.*PI*u.x, q=sqrt(u.y)*r; vec3 x=normalize(cross(d,vec3(.31,.9,.17))), y=cross(d,x); return normalize(d+x*cos(a)*q+y*sin(a)*q); }
  bool hitBound(vec3 o,vec3 d,out float t0,out float t1){ vec3 c=o-uBound.xyz; float b=dot(c,d), q=dot(c,c)-uBound.w*uBound.w, h=b*b-q; if(h<0.) return false; h=sqrt(h); t0=max(0.,-b-h); t1=-b+h; return t1>0.; }
  // occlusion ray: fur counts as solid part-way up its length
  float vis(vec3 o,vec3 d){ float t0,t1; if(!hitBound(o,d,t0,t1)) return 1.; float t=max(t0,.012);
    for(int i=0;i<70;i++){ S s=model(o+d*t); float h=s.d-s.f*.3; if(h<.002) return 0.; t+=max(h*.85,.008); if(t>t1) break; } return 1.; }
  bool traceSolid(vec3 o,vec3 d,out vec3 p,out S s){ float t0,t1; if(!hitBound(o,d,t0,t1)) return false; float t=max(t0,.015);
    for(int i=0;i<70;i++){ p=o+d*t; s=model(p); float h=s.d-s.f*.3; if(h<.002) return true; t+=max(h*.9,.008); if(t>t1) break; } return false; }

  // March the primary ray. kind: 0 miss, 1 solid, 2 fur strand
  int primary(vec3 o,vec3 d,out vec3 p,out S s,out vec3 n,out float h,out float id){
    h=1.; id=0.; float t0,t1; if(!hitBound(o,d,t0,t1)) return 0; float t=t0+rnd()*.004;
    int fs=0;
    for(int i=0;i<STEPS;i++){
      p=o+d*t; s=model(p); if(t>t1) return 0;
      if(s.d<(s.f<.004?.0005:.0011)){ n=nrm(p); h=0.; return 1; }
      float shell=s.d-s.f;
      if(s.f<.004){ t+=max(s.d*.88,.0004); continue; }      // hard surface: creep up to it
      if(shell>.002){ t+=max(shell*.86,.0025); continue; }
      // inside the fur shell
      if(fs++>220){ id=.5; return 2; }
      n=nrm(p); h=clamp(s.d/s.f,0.,1.);
      vec3 cd=vec3(0.,-1.,.12)+COMB(p); cd=cd-n*dot(cd,n); cd=cd/max(length(cd),.25);
      vec3 q=p-n*s.d-cd*s.f*CURL*h*h;
      vec2 v=strand(q*FREQ);
      float cl=noise(q*FREQ*.23), cl2=noise(q*FREQ*.09+4.);
      float H=mix(.55,1.,v.y)*mix(.66,1.05,cl)*mix(.82,1.08,cl2);
      float r=.80*pow(max(0.,1.-h/H),.7);
      if(v.x<r){ id=v.y; return 2; }
      t+=max(.0045,s.f*.065);
    }
    if(s.d-s.f<.06){ n=nrm(p); h=.6; id=.5; return s.f>.004?2:1; } // ran out of steps right at a surface
    return 0;
  }

  vec3 shade(vec3 p,vec3 rd,S s,vec3 n,int kind,float h,float id){
    vec3 alb=s.c; vec3 sn=n; float tr=1., spec=0.; vec3 T=n;
    if(kind==2){
      vec3 j=hash33(vec3(id*913.,id*377.,id*71.))-.5;
      vec3 cd=vec3(0.,-1.,.12)+COMB(p); cd=cd-n*dot(cd,n); cd=cd/max(length(cd),.25);
      T=normalize(n+cd*CURL*1.7*h+j*.55); sn=normalize(n+j*.7);
      if(s.f>.12) alb=mix(alb,TIPC,TIPA*smoothstep(.45,.95,h));
      alb*=mix(.88,1.10,id); alb=pow(alb,vec3(mix(1.16,.97,h)));
      tr=mix(.60,1.,smoothstep(0.,.75,h));
    }
    bool under=kind==1&&s.f>.004; if(under) tr=.55;   // skin seen between strands
    vec3 o=p+n*(.004+max(0.,s.f*.38-s.d));
    vec3 L=jit(KEYD,.20); float nl=dot(sn,L); float w=kind==2?.38:.16;
    float df=max(0.,(nl+w)/(1.+w)); vec3 col=vec3(0.);
    float vk=df>0.? vis(o,L):0.;
    // light bleeding past the terminator, tinted by the surface: cheap subsurface
    vec3 bleed=mix(vec3(1.),pow(alb,vec3(.35)),.75*(1.-clamp(nl,0.,1.)));
    col+=alb*KEYC*df*vk*tr*bleed;
    vec3 R=jit(RIMD,.18); float nr=dot(sn,R); float rf=max(0.,(nr+.2)/1.2);
    if(rf>0.) { float vr=vis(o,R); col+=(alb*.75+.10)*RIMC*rf*vr*mix(.6,1.,h); }
    vec3 bd=cosDir(sn); vec3 bp; S bs; vec3 inc;
    if(dot(bd,n)<0.) bd=reflect(bd,n);
    if(traceSolid(o,bd,bp,bs)) inc=bs.c*(.42+.30*env(normalize(bp-uBound.xyz+vec3(0,.3,0))))+bs.c*bs.e;
    else { inc=env(bd); if(bd.y<0.&&p.y<.9){ inc=mix(inc,vec3(.80,.62,.66)*.42,.5);} }
    col+=alb*inc*tr*1.02;
    if(kind==2){ // Kajiya-Kay strand highlights
      vec3 H=normalize(L-rd); float th=dot(T,H); float sp=pow(sqrt(max(0.,1.-th*th)),46.);
      col+=mix(vec3(1.),alb,.45)*sp*vk*KEYC*.055*h*(.4+df);
      float fr=pow(1.-max(0.,dot(n,-rd)),3.); col+=(alb*.6+.25)*fr*env(n)*.30*h;
    } else if(s.g>0.){
      vec3 rr=reflect(rd,n); float fr=.04+.96*pow(1.-max(0.,dot(n,-rd)),5.);
      float rough=(1.-s.g); vec3 rj=normalize(rr+(hash33(vec3(rnd()*999.,rnd()*999.,rnd()*999.))-.5)*rough*1.3);
      float vv=vis(o,rj); col+=envSpec(rj)*fr*s.g*mix(1.6,1.,s.g)*(.25+.75*vv);
    }
    col=mix(col,s.c,clamp(s.e,0.,1.)*.92)+s.c*max(0.,s.e-1.);
    return min(col,vec3(6.));
  }

  void main(){
    ivec2 px=ivec2(gl_FragCoord.xy); vec4 acc=vec4(0.);
    vec3 f=normalize(uTgt-uCam), r=normalize(cross(f,vec3(0,1,0))), u=cross(r,f);
    for(int k=0;k<uSpp;k++){
      rs=uint(px.x)*1973u+uint(px.y)*9277u+uint(uSeed+k)*26699u+1u; pcg(); pcg();
      vec2 uv=(vec2(px)+rnd2()-.5*uRes)/uRes.y*2.*tan(uFov*.5);
      vec3 rd=normalize(f+uv.x*r+uv.y*u);
      vec3 p,n; S s; float h,id; int kind=primary(uCam,rd,p,s,n,h,id);
      if(kind>0){ acc+=vec4(finish(shade(p,rd,s,n,kind,h,id),p,length(p-uCam)),1.); }
      else if(uShadow>0. && rd.y<0.){
        float t=-uCam.y/rd.y; vec3 g=uCam+rd*t; float fall=smoothstep(uBound.w*.80,uBound.w*.25,length((g.xz-uBound.xz)*vec2(1.,1.15)));
        if(fall>0.){ vec3 o=g+vec3(0.,.003,0.); float a=1.-vis(o,cosDir(vec3(0,1,0))); float b=1.-vis(o,jit(KEYD,.24));
          float al=(a*a*.72+b*.24)*fall*uShadow; acc+=vec4(vec3(.045,.022,.105)*al,al); }
      }
    }
    outColor=acc/float(uSpp);
  }`;

  const RESOLVE = `#version 300 es
  precision highp float; uniform sampler2D t; uniform float n; uniform float expo; out vec4 o;
  vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
  void main(){ vec4 a=texelFetch(t,ivec2(gl_FragCoord.xy),0)/n; vec3 c=a.a>1e-4? a.rgb/a.a : vec3(0.);
    vec3 x=c*expo; float mxc=max(x.r,max(x.g,x.b)); vec3 hp=mxc>1e-5? x/mxc*aces(vec3(mxc)).r : x; c=mix(aces(x),hp,.6); float l=dot(c,vec3(.2126,.7152,.0722)); c=clamp(mix(vec3(l),c,1.13),0.,1.);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c));
    o=vec4(c,clamp(a.a,0.,1.)); }`;

  function compile(gl, type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      const m = /ERROR: \d+:(\d+)/.exec(log); const ln = m ? +m[1] : 0;
      throw new Error(log + "\n" + src.split("\n").slice(Math.max(0, ln - 3), ln + 2).join("\n"));
    }
    return s;
  }
  function program(gl, fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }

  const MODELS = {};
  function model(id, def) { MODELS[id] = Object.assign({ id }, def); }

  // Render a model. Returns { w, h, data } with data = base64 RGBA (bottom row first).
  async function render(id, opt = {}) {
    const m = MODELS[id]; if (!m) throw new Error("no model " + id);
    const o = Object.assign({ w: 640, h: 640, spp: 48, tile: 160, yaw: -20, pitch: 9, fov: 25,
      target: [0, 1.0, 0], dist: 7.9, bound: [0, 1.0, 0, 1.85], shadow: 0.9, exposure: 0.74,
      freq: 74, curl: 1.25, comb: "vec3(0.)", tip: "vec3(0.)", tipAmt: 0, post: "col", steps: 340 }, m.view || {}, opt);
    const cv = document.createElement("canvas"); cv.width = o.w; cv.height = o.h;
    const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
    if (!gl.getExtension("EXT_color_buffer_float") || !gl.getExtension("EXT_float_blend")) throw new Error("float targets unavailable");
    const defs = `\n#define FREQ ${o.freq.toFixed(2)}\n#define CURL ${o.curl.toFixed(3)}\n#define COMB(p) (${o.comb})\n#define TIPC (${colours(o.tip)})\n#define TIPA ${o.tipAmt.toFixed(2)}\n#define STEPS ${o.steps}\nvec3 finish(vec3 col,vec3 p,float t){ return ${colours(o.post)}; }\n`;
    const src = LIB + defs + colours((m.pre || "") + "\nS model(vec3 p){\n" + m.glsl + "\n}\n") + TRACE;
    const prog = program(gl, src), res = program(gl, RESOLVE);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, o.w, o.h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, o.w, o.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    const u = (n) => gl.getUniformLocation(prog, n), R = Math.PI / 180;
    const cp = Math.cos(o.pitch * R), T = o.target;
    gl.uniform2f(u("uRes"), o.w, o.h);
    gl.uniform3f(u("uCam"), T[0] + Math.sin(o.yaw * R) * cp * o.dist, T[1] + Math.sin(o.pitch * R) * o.dist, T[2] + Math.cos(o.yaw * R) * cp * o.dist);
    gl.uniform3f(u("uTgt"), ...T); gl.uniform1f(u("uFov"), o.fov * R);
    gl.uniform4f(u("uBound"), ...o.bound); gl.uniform1f(u("uShadow"), o.shadow);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enable(gl.SCISSOR_TEST);
    const per = o.perPass || 4, passes = Math.ceil(o.spp / per); gl.uniform1i(u("uSpp"), per);
    const px = new Float32Array(4);
    for (let k = 0; k < passes; k++) {
      gl.uniform1i(u("uSeed"), k * per);
      for (let y = 0; y < o.h; y += o.tile) for (let x = 0; x < o.w; x += o.tile) {
        gl.scissor(x, y, o.tile, o.tile); gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.readPixels(x, y, 1, 1, gl.RGBA, gl.FLOAT, px); // flush: keeps each GPU job short
      }
      await new Promise((r) => setTimeout(r, 0));
    }
    gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(res); gl.uniform1f(gl.getUniformLocation(res, "n"), passes);
    gl.uniform1f(gl.getUniformLocation(res, "expo"), o.exposure);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const out = new Uint8Array(o.w * o.h * 4); gl.readPixels(0, 0, o.w, o.h, gl.RGBA, gl.UNSIGNED_BYTE, out);
    const err = gl.getError(); if (err) throw new Error("GL error " + err);
    gl.getExtension("WEBGL_lose_context").loseContext();
    let bin = ""; for (let i = 0; i < out.length; i += 32768) bin += String.fromCharCode.apply(null, out.subarray(i, i + 32768));
    return { w: o.w, h: o.h, data: btoa(bin) };
  }

  window.Studio = { model, render, MODELS };
})();
