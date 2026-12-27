/*!
 * art-studio/models/objects.js — subject icons, clouds, and the valley.
 */
(function () {
  const M = (id, glsl, view, out, pre) => Studio.model(id, { pre: KIT + (pre || ""), glsl, view, out });
  const ICON = { yaw: -24, pitch: 18, target: [0, .72, 0], dist: 7.4, fov: 22, bound: [0, .75, 0, 1.6] };

  // + − × ÷ building tiles
  M("icon-arithmetic", `
    S s=mk(9.,vec3(0.),0.,0.);
    for(int i=0;i<4;i++){ vec2 g=vec2(i%2,i/2); vec3 q=p-vec3(-.40+g.x*.80,.40+g.y*.80,(i==3?.10:0.)+(i==0?.06:0.)); q=rZ(q,(i==3?-.10:0.)+(i==2?.03:0.));
      vec3 c=i==0?@4dbcf5:i==1?@ffc72b:i==2?@ff6483:@3fd6a0;
      float d=box(q,vec3(.375,.375,.22),.10); vec2 u=q.xy; float k=9.;
      if(i==2) k=min(seg(u,vec2(-.17,0.),vec2(.17,0.)),seg(u,vec2(0.,-.17),vec2(0.,.17)));
      if(i==3) k=seg(u,vec2(-.17,0.),vec2(.17,0.));
      if(i==0) k=min(seg(u,vec2(-.13,-.13),vec2(.13,.13)),seg(u,vec2(.13,-.13),vec2(-.13,.13)));
      if(i==1) k=min(seg(u,vec2(-.17,0.),vec2(.17,0.)),min(length(u-vec2(0.,.15))-.012,length(u+vec2(0.,.15))-.012));
      float sg=smax(k-.052,abs(q.z-.225)-.035,.02); s=U(s,U(mk(d,c,0.,.55),mk(sg,@ffffff,0.,.5))); }
    return s;`, Object.assign({}, ICON, { target: [0, .80, 0] }));

  // clock leaning on a ruler; the hands show 10:10
  M("icon-measurement", `
    vec3 r=rZ(rY(p-vec3(.16,.42,.42),-.10),.10); float d=box(r,vec3(1.0,.20,.05),.035); float tk=abs(fract(r.x*8.+.0)-.5); float big=step(.5,fract(floor(r.x*8.+.5)*.5+.25)); float m=smoothstep(.10,.06,.5-tk)*step(.20-mix(.09,.15,big),r.y)*step(abs(r.x),.92)*step(.0,r.z);
    S s=mk(d,mix(@ffcf45,@6b4a12,m),0.,.5);
    vec3 q=rX(p-vec3(-.12,.86,-.02),-.06); float ring=smax(length(q.xy)-.74,abs(q.z)-.15,.06); ring=smax(ring,-(smax(length(q.xy)-.60,-(q.z-.06),.02)),.03); s=U(s,mk(ring,@4aa8ea,0.,.65));
    float an=atan(q.x,q.y); float ra=length(q.xy); float hr=abs(fract(an*12./6.28318+.5)-.5)/12.*6.28318*ra; float tick=step(.46,ra)*step(ra,.545)*smoothstep(.026,.018,hr);
    s=U(s,mk(smax(ra-.62,abs(q.z-.05)-.03,.01),mix(@fffaf0,@3a2e5f,tick),0.,.12));
    s=U(s,mk(cap(q,vec3(0.,0.,.10),vec3(-.248,.174,.10),.038,.030),@3a2e5f,0.,.4)); s=U(s,mk(cap(q,vec3(0.,0.,.125),vec3(.346,.200,.125),.028,.022),@ff6f8b,0.,.4)); s=U(s,mk(sph(q-vec3(0.,0.,.13),.055),@ffcf45,0.,.6));
    { vec3 b=vec3(abs(q.x)-.42,q.y-.72,q.z); s=U(s,mk(smax(sph(b,.21),-(dot(b,normalize(vec3(.55,.8,0.)))+.02),.03),@ff7a93,0.,.6)); s=U(s,mk(cap(vec3(abs(q.x),q.yz),vec3(.42,-.60,0.),vec3(.52,-.82,0.),.07,.06),@2f86c8,0.,.5)); }
    return s;`, Object.assign({}, ICON, { target: [0, .78, 0], yaw: -18 }));

  // cube, ball, pyramid
  M("icon-geometry", `
    S s=mk(box(rY(p-vec3(-.38,.42,-.05),.35),vec3(.42,.42,.42),.06),@8f7bf0,0.,.55);
    s=U(s,mk(sph(p-vec3(.55,.40,.38),.40),@ff7a93,0.,.75));
    { vec3 q=rY(p-vec3(-.36,.85,-.05),.75); q.xz=abs(q.xz); if(q.z>q.x) q.xz=q.zx; float k=dot(q-vec3(.36,0.,0.),normalize(vec3(.72,.40,0.))); s=U(s,mk(smax(k,-q.y,.04)*.9,@ffd13d,0.,.55)); }
    { vec3 q=rX(p-vec3(-.02,.30,.80),.22); s=U(s,mk(tor(q,.22,.085),@3fd0a0,0.,.6)); } return s;`, ICON);

  // bar chart of toy blocks
  M("icon-data", `
    S s=mk(box(p-vec3(0.,.06,0.),vec3(1.0,.06,.42),.04),@fff3e0,0.,.4);
    for(int i=0;i<4;i++){ float n=i==0?2.:i==1?4.:i==2?3.:5.; vec3 c=i==0?@4dbcf5:i==1?@ffc72b:i==2?@3fd6a0:@ff6483; vec3 q=p-vec3(-.69+float(i)*.46,.13,0.); float y=clamp(floor(q.y/.27),0.,n-1.); q.y-=y*.27+.135; s=U(s,mk(box(q,vec3(.185,.128,.185),.035),c,0.,.6)); }
    return s;`, Object.assign({}, ICON, { target: [0, .74, 0] }));

  // stack of books with an open one on top
  M("icon-reading", `
    S s=mk(9.,vec3(0.),0.,0.);
    for(int i=0;i<2;i++){ float k=float(i); vec3 q=rY(p-vec3(k*.06-.03,.17+k*.32,0.),.16-k*.34); vec3 c=i==0?@4aa8ea:@ff7a93; c=mix(c,c*c,.4); float cv=box(q,vec3(.80,.155,.54),.05); cv=smax(cv,-box(q-vec3(.09,0.,.09),vec3(.80,.105,.54),.02),.01); s=U(s,mk(cv,c,0.,.5)); s=U(s,mk(box(q-vec3(.02,0.,.02),vec3(.74,.115,.48),.01),mix(@fffaf0,@e4d6c0,smoothstep(-.3,.3,sin(q.y*210.))),0.,.05)); }
    { vec3 b=rX(p-vec3(0.,.90,.08),-1.02); vec3 bb=rY(vec3(abs(b.x),b.yz),-.30); float cv=box(bb-vec3(.40,0.,-.04),vec3(.42,.36,.028),.02),pg=box(bb-vec3(.38,0.,.025),vec3(.375,.325,.045),.03); float tx=smoothstep(.17,.11,abs(fract(b.y*10.)-.5))*step(abs(bb.x-.39),.24)*step(abs(b.y),.25);
      s=U(s,U(mk(cv,@8f6bf0,0.,.5),mk(pg,mix(@fffaf0,@b7a8dc,tx),0.,.08))); }
    return s;`, Object.assign({}, ICON, { target: [0, .62, 0], pitch: 24 }));

  // padlock for locked chapters, star for finished ones
  M("icon-star", `
    vec3 q=rY(p-vec3(0.,.80,0.),.10); vec2 u=q.xy; float an=atan(u.x,u.y); float seg5=6.28318/5.; an=mod(an+seg5*.5,seg5)-seg5*.5; vec2 v=length(u)*vec2(sin(abs(an)),cos(an)); vec2 A=vec2(0.,.78),Bp=vec2(sin(seg5*.5),cos(seg5*.5))*.40; vec2 e=Bp-A; vec2 w=v-A; float d2=length(w-e*clamp(dot(w,e)/dot(e,e),0.,1.))*sign(e.x*w.y-e.y*w.x)*1.; float d=smax(d2-.07,abs(q.z)-.20+.16*smoothstep(0.,.75,length(u)),.10);
    return mk(d*.8,mix(@ffb51f,@ffd95a,smoothstep(-.5,.7,u.y)),0.,.75);`, Object.assign({}, ICON, { target: [0, .78, 0], shadow: 0 }));

  const cloud = (seed) => `
    vec3 q=p-vec3(0.,.8,0.); float d=9.; for(int i=0;i<11;i++){ float k=float(i)-5.; vec3 h=hash33(vec3(k*3.+40.,k+17.,${seed}.)); float m=1.-abs(k)/6.2; vec3 c=vec3(k*.30,.34*m*m+(h.y-.5)*.22*m,(h.z-.5)*.40); d=smin(d,sph(q-c,.20+.30*m*(.72+.5*h.x)),.07); }
    d=smax(d,-(q.y+.16),.16); return mk(d*.9,mix(vec3(.80,.86,1.),vec3(1.),smoothstep(-.2,.35,q.y)),0.,0.);`;
  [3, 11, 29].forEach((k, i) => M("cloud-" + (i + 1), cloud(k), { shadow: 0, yaw: 0, pitch: -4, target: [0, .95, 0], fov: 30, dist: 8, bound: [0, .95, 0, 2.6], exposure: .95 }, { w: 640, h: 300 }));

  // ---- the valley ------------------------------------------------------
  const LAND = `
    vec3 tint(vec3 a,vec3 b,float x){ return mix(a,b,clamp(x,0.,1.)); }
    S tree(vec3 q,float kind,float k,float g){ // q: trunk base at origin
      if(kind<.5){ float tr=cap(q,vec3(0.),vec3(.03,.62,0.),.095,.06); vec3 c=q-vec3(0.,1.05,0.); float d=smin(ell(c,vec3(.52,.46,.50)),smin(ell(c-vec3(.27,-.13,.10),vec3(.32,.28,.32)),ell(c-vec3(-.27,-.10,.05),vec3(.33,.30,.32)),.12),.12); d=smin(d,ell(c-vec3(.05,.27,0.),vec3(.34,.30,.33)),.12);
        vec3 lc=k<.62? tint(@5fb84f,@a5de6a,.5+c.y*1.1) : k<.84? tint(@f58fb4,@ffd0e0,.5+c.y*1.1) : tint(@f3a83c,@ffe08a,.5+c.y*1.1);
        d+=.05*(noise(c*7.+k*9.)-.5); return U(mk(tr,@9a6b48,0.,.05),mk(d*.85,lc,g,0.)); }
      float tr=cap(q,vec3(0.),vec3(0.,.4,0.),.075,.06); float d=9.; for(int i=0;i<3;i++){ float f=float(i); d=smin(d,cone(q-vec3(0.,.28+f*.40,0.),.46-f*.11,.66-f*.06,.03),.05); }
      return U(mk(tr,@8a5d3e,0.,.05),mk(d*.85,tint(@2f8f6a,@7fd39a,q.y*.55),g,0.)); }
  `;
  const FOG = (dens, c) => `mix(col,${c},1.-exp(-max(0.,t-6.)*${dens}))`;
  const W = 2400, H = 1350;

  M("valley-back", LAND.length ? `
    float h=1.15+.9*sin(p.x*.17+1.3)*cos(p.z*.13)+.55*sin(p.x*.31-p.z*.21)-.030*(p.z+22.)*.0; h+=2.4*smoothstep(-20.,-44.,p.z)+1.7*smoothstep(-34.,-60.,p.z)*(.6+.5*sin(p.x*.10+.6)); h-=1.6*smoothstep(-9.,-3.,p.z);
    float st=.5+.5*sin(p.x*.6+p.z*.9+2.*sin(p.x*.13)); vec3 gc=mix(@7cc95a,@a9de72,smoothstep(.2,.8,noise(vec3(p.x*.12,3.,p.z*.12)))); gc=mix(gc,@c8e87f,.35*smoothstep(.45,.55,st)*smoothstep(.45,.55,noise(vec3(p.x*.09,1.,p.z*.07))));
    S s=mk((p.y-h)*.72,gc,.06,0.);
    { vec2 cell=vec2(3.1,3.4); vec2 id=floor(p.xz/cell+vec2(.5,0.)); vec3 r=hash33(vec3(id,5.)); vec2 c=(id+vec2(0.,.5)+(r.xy-.5)*.45)*cell; float keep=step(.38,noise(vec3(id*.35,9.))+r.z*.25);
      vec3 b=vec3(c.x,0.,c.y); float bh=1.15+.9*sin(b.x*.17+1.3)*cos(b.z*.13)+.55*sin(b.x*.31-b.z*.21); bh+=2.4*smoothstep(-20.,-44.,b.z)+1.7*smoothstep(-34.,-60.,b.z)*(.6+.5*sin(b.x*.10+.6)); bh-=1.6*smoothstep(-9.,-3.,b.z);
      vec2 e=cell*.5-abs(p.xz-(id+vec2(0.,.5))*cell); float edge=min(e.x,e.y)+.12; float sc=.85+.6*r.x;
      if(keep>.5&&b.z<-11.){ S t=tree((p-vec3(b.x,bh-.05,b.z))/sc,step(.55,fract(r.z*7.)),fract(r.y*13.),.05); t.d*=sc; if(t.d<s.d) s=t; } s.d=min(s.d,max(edge,.12)); }
    return s;` : "", { shadow: 0, yaw: 0, pitch: 7, target: [0, 2.6, -14], dist: 24, fov: 34, bound: [0, 0, -30, 46], freq: 9, steps: 700, exposure: .84, post: FOG(".021", "vec3(.70,.84,1.08)") }, { w: W, h: H, crop: false, spp: 24, quality: 80 }, LAND);

  M("valley-front", `
    float ax=abs(p.x); float h=.34*sin(p.x*.55+.4)*.5+.10*sin(p.z*1.1+p.x*.7)+.95*smoothstep(3.2,7.6,ax)-.42*smoothstep(-1.0,-4.5,p.z)-.10;
    float path=abs(p.x-.55*sin(p.z*.75+.4)-.15*p.z); vec3 gc=mix(@7cc95e,@a6dd70,smoothstep(.25,.75,noise(vec3(p.x*.7,2.,p.z*.7)))); float pm=smoothstep(.62,.46,path+.10*noise(p*5.)); gc=mix(gc,@f2d9a6,pm); h-=.05*pm;
    S s=mk((p.y-h)*.8,gc,mix(.085,.0,pm),0.);
    // round trees and pines frame the sides, never the middle
    #define TR(X,Z,SC,KI,CO) { float bh=.34*sin((X)*.55+.4)*.5+.10*sin((Z)*1.1+(X)*.7)+.95*smoothstep(3.2,7.6,abs(X))-.42*smoothstep(-1.0,-4.5,Z)-.10; vec3 q=(p-vec3(X,bh-.06,Z))/(SC); if(length(q-vec3(0.,.8,0.))<1.6){ S t=tree(q,KI,CO,.085); t.d*=SC; s=B(s,t,.03); } else s.d=min(s.d,(length(q-vec3(0.,.8,0.))-1.2)*(SC)); }
    TR(-5.9,-.8,2.1,0.,.3) TR(-4.3,-2.4,1.55,1.,.1) TR(-7.6,-2.2,2.3,1.,.2) TR(5.6,-.9,2.2,0.,.7) TR(7.5,-1.9,2.4,0.,.2) TR(4.2,-2.7,1.6,1.,.4) TR(-3.1,-3.6,1.2,0.,.9) TR(3.0,-3.9,1.15,0.,.4)
    // flowers and mushrooms
    { vec2 cell=vec2(.62,.62); vec2 id=floor(p.xz/cell+vec2(.5,0.)); vec3 r=hash33(vec3(id,2.)); vec2 c=(id+vec2(0.,.5)+(r.xy-.5)*.2)*cell; float bh=.34*sin(c.x*.55+.4)*.5+.10*sin(c.y*1.1+c.x*.7)+.95*smoothstep(3.2,7.6,abs(c.x))-.42*smoothstep(-1.0,-4.5,c.y)-.10; float pth=abs(c.x-.55*sin(c.y*.75+.4)-.15*c.y);
      vec2 e=cell*.5-abs(p.xz-(id+vec2(0.,.5))*cell); float edge=min(e.x,e.y)+.09;
      if(r.z>.52&&pth>.85&&c.y>-3.5){ vec3 q=p-vec3(c.x,bh,c.y); float big=.8+.5*r.x; q/=big; S f;
        if(r.z>.95){ f=mk(cap(q,vec3(0.),vec3(0.,.17,0.),.055,.045),@fff3e0,0.,.2); vec3 m=q-vec3(0.,.17,0.); float cp=smax(ell(m,vec3(.17,.14,.17)),-m.y-.01,.03); f=U(f,mk(cp,mix(@f0484f,@ffffff,smoothstep(.40,.34,length(fract(m.xz*9.+.2)-.5))),0.,.6)); }
        else { f=mk(cap(q,vec3(0.),vec3(0.,.24,0.),.012,.012),@4f9a3c,0.,.1); vec3 m=rX(q-vec3(0.,.25,0.),.75); float an=atan(m.x,m.z); float pr=.085+.028*cos(an*5.); vec3 pc=r.x<.33?@ff8fb5:r.x<.66?@fffdf6:r.x<.85?@b79bff:@ffd23e; f=U(f,U(mk(smax(length(m.xz)-pr,abs(m.y)-.016,.02)*.7,pc,0.,.2),mk(sph(m-vec3(0.,.012,0.),.034),@ffc02e,0.,.2))); }
        f.d*=big; if(f.d<s.d) s=f; }
      if(p.y<bh+.6) s.d=min(s.d,max(edge,.09)); }
    return s;`, { shadow: 0, yaw: 0, pitch: 9, target: [0, 1.15, 0], dist: 10.5, fov: 34, bound: [0, .5, 0, 11.5], freq: 26, curl: .6, steps: 900, exposure: .80, post: FOG(".012", "vec3(.74,.86,1.02)") }, { w: W, h: H, crop: false, spp: 24, quality: 80 }, LAND);
})();
