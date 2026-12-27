/*!
 * art-studio/models/kit.js — anatomy shared by the animal models.
 * Units: ground is y=0, a sitting animal is about 1.9 tall, +z faces the viewer.
 * "@rrggbb" is an sRGB colour (engine.js converts it to linear light).
 */
window.KIT = `
  // painted arc: dir=1 bulges up (closed happy eye), dir=-1 bulges down (smile)
  float arcD(vec2 p,vec2 c,float r,float ha,float dir){ vec2 q=p-c; q.y*=dir; float a=clamp(atan(q.x,q.y),-ha,ha); return length(q-r*vec2(sin(a),cos(a))); }
  float seg(vec2 p,vec2 a,vec2 b){ vec2 pa=p-a,ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.)); }
  float el2(vec2 p,vec2 c,vec2 r){ return length((p-c)/r); }
  S paint(S s,float d,float w,vec3 c){ float m=smoothstep(w,w*.6,d); s.c=mix(s.c,c,m); s.f*=1.-m; return s; }
  // a point relative to the left/right eye, WITHOUT mirroring, so catch-lights match
  vec3 side(vec3 q,vec3 c){ float s=q.x<0.?-1.:1.; return vec3(q.x-s*c.x,q.y-c.y,q.z-c.z); }

  // pear-shaped sitting body with a soft belly patch
  S torso(vec3 p,vec3 c,vec3 belly,float f,float w){
    float d=smin(ell(p-vec3(0.,.44,-.02),vec3(.47*w,.45,.43*w)),ell(p-vec3(0.,.80,0.),vec3(.34*w,.36,.32*w)),.18);
    float m=smoothstep(1.12,.80,el2(p.xy,vec2(0.,.47),vec2(.31*w,.40)))*smoothstep(-.02,.14,p.z);
    return mk(d,mix(c,belly,m),f,0.);
  }
  // hind foot, sole towards the viewer, with toe beans
  S foot(vec3 p,vec3 c,vec3 pad,float f){
    vec3 q=vec3(abs(p.x)-.30,p.y-.155,p.z-.36); q=rY(q,-.30); q=rX(q,.22);
    float d=ell(q,vec3(.145,.165,.20));
    S s=mk(d,c,f*smoothstep(.17,.05,q.z),0.);
    float m=min(el2(q.xy,vec2(0.,-.035),vec2(.062,.052)),min(el2(q.xy,vec2(0.,.068),vec2(.027,.032)),el2(vec2(abs(q.x),q.y),vec2(.064,.040),vec2(.025,.030))));
    if(q.z>.08){ float k=smoothstep(1.12,.9,m); s.c=mix(s.c,pad,k); s.f*=1.-k; s.d-=.012*k; }
    return s;
  }
  // arm from the shoulder to a hand position (one side; mirror p yourself)
  S arm(vec3 p,vec3 hand,vec3 c,vec3 paw,float f){
    vec3 a=vec3(.30,.86,.06), m=mix(a,hand,.5)+vec3(.085,-.05,.02);
    vec2 b=bez(p,a,m,hand); float d=b.x-mix(.125,.098,b.y);
    d=smin(d,sph(p-hand,.112),.05);
    return mk(d,mix(c,paw,smoothstep(.62,.80,b.y)),f*mix(1.,.55,b.y),0.);
  }
  // rounded ear: fur outside, soft skin in the cup
  S ear(vec3 q,vec3 r,vec3 c,vec3 inner,float f){
    float d=ell(q,r); S s=mk(d,c,f,0.);
    float m=smoothstep(1.05,.80,el2(q.xy,vec2(0.,-.02),r.xy*.68))*step(0.,q.z);
    s=cut(s,ell(q-vec3(0.,-.01,r.z*1.05),vec3(r.x*.66,r.y*.70,r.z*.85)),inner,.03);
    s.c=mix(s.c,inner,m*.9); s.f=mix(s.f,f*.22,m); return s;
  }
  // round spectacles in head space
  S glasses(vec3 q,vec3 c,float R,vec3 col){ vec3 a=mx(q)-c; float d=tor(rY(a,-.12),R,.017);
    d=min(d,cap(vec3(abs(q.x),q.yz),vec3(0.,c.y+.025,c.z+.035),vec3(c.x-R,c.y+.01,c.z),.015,.015));
    d=min(d,cap(a,vec3(R*.96,.02,-.02),vec3(R+.045,.03,-.20),.014,.012)); return mk(d,col,0.,.85); }
  S bird(vec3 p,vec3 c,float x){ // three-toed foot
    vec3 q=vec3(abs(p.x)-x,p.y-.05,p.z-.32); float d=9.; for(int i=-1;i<=1;i++){ float a=float(i)*.45; d=smin(d,cap(q,vec3(0.,.03,-.10),vec3(sin(a)*.17,-.005,cos(a)*.17),.045,.040),.03); }
    return mk(d,c,0.,.3); }
  S leaf(vec3 q,vec3 r,vec3 c){ vec3 k=r; k.x*=clamp(1.-.55*abs(q.y/r.y),.2,1.); float d=ell(q,k); return mk(d*.8,mix(c,c*.62,smoothstep(.012,.0,abs(q.x))),0.,.3); }
`;

/*
 * animal(o) → GLSL for a sitting chibi animal. Everything is optional except
 * fur + belly colours. GLSL fragments can use: p (world), q (head space),
 * a (|q.x|,q.y), fr (front-of-head mask), hc (head colour), h (head), s (scene).
 */
window.animal = function (o) {
  const F = (n) => (n < 0 ? `(${Number(n).toFixed(4)})` : Number(n).toFixed(4)), V = (a) => `vec3(${a.map(F).join(",")})`;
  const d = Object.assign({
    w: 1, bodyFur: .078, headFur: .062, foot: o.fur, pad: "@ff9ab3", paw: o.fur, hands: [.19, .57, .42], handsL: null, handsR: null,
    headAt: [0, 1.22, .05], tilt: -.06, pitch: 0, R: [.60, .50, .48], cheek: [.34, -.17, .06], cheekR: [.27, .22, .28],
    face: "", ears: "", tail: "", before: "", after: "", blush: "@ff9db0", blushAt: [.41, -.21], blushAmt: .75,
    muzzle: [0, -.185, .40], muzzleR: [.20, .145, .19], muzzleC: "@fff4e6", muzzleK: .08, muzzleF: .026,
    nose: [0, -.115, .585], noseR: [.066, .048, .042], noseC: "@2a1f2c", mouth: "w", mouthAt: -.225, mouthW: .052, ink: "@3a2430",
    eye: [.25, -.02], eyeR: .142, iris: "@7a4a28", look: [-.16, .05], irisR: .88, white: "@fffdfb", eyes: true,
  }, o);
  const [X, Y] = d.eye, ez = d.R[2] * Math.sqrt(Math.max(.05, 1 - (X / d.R[0]) ** 2 - ((Y - .02) / d.R[1]) ** 2)) - d.eyeR * (d.eyeSink == null ? .5 : d.eyeSink);
  const hl = d.handsL || d.hands, hr = d.handsR || d.hands;
  const mouth = {
    w: `h=paint(h,q.z<.25?9.:min(arcD(vec2(abs(q.x)-${F(d.mouthW)},q.y),vec2(0.,${F(d.mouthAt)}),${F(d.mouthW)},1.2,-1.),seg(vec2(q.x,q.y),vec2(0.,${F(d.nose[1])}),vec2(0.,${F(d.mouthAt)}))),.0145,${d.ink});`,
    smile: `h=paint(h,q.z<.2?9.:arcD(q.xy,vec2(0.,${F(d.mouthAt + .10)}),${F(d.mouthW * 2.2)},.95,-1.),.0150,${d.ink});`,
    open: `{ float md=smax(ell(q-vec3(0.,${F(d.mouthAt - .025)},${F(d.nose[2] - .02)}),vec3(${F(d.mouthW * 1.9)},.092,.16)),q.y-${F(d.mouthAt + .012)},.022);
        h.f*=smoothstep(.0,.05,md); h=cut(h,md,@6b1c34,.016);
        h=U(h,mk(ell(q-vec3(0.,${F(d.mouthAt - .092)},${F(d.nose[2] - .085)}),vec3(${F(d.mouthW * 1.15)},.040,.085)),@ff7f95,0.,.45)); }
        h=paint(h,q.z<.25?9.:seg(q.xy,vec2(0.,${F(d.nose[1])}),vec2(0.,${F(d.mouthAt + .012)})),.012,${d.ink});`,
    none: "",
  }[d.mouth];
  return `
    S s=torso(p,${d.fur},${d.belly},${F(d.bodyFur)},${F(d.w)});
    ${d.bodyPaint || ""}
    s=B(s,foot(p,${d.foot},${d.pad},.045),.05);
    ${d.tail}
    s=B(s,arm(p,${V(hl)},${d.armC || d.fur},${d.paw},.05),.05);
    s=B(s,arm(vec3(-p.x,p.yz),${V(hr)},${d.armC || d.fur},${d.paw},.05),.05);
    ${d.before}
    vec3 q=p-${V(d.headAt)}; q=rZ(q,${F(d.tilt)}); q=rX(q,${F(d.pitch)});
    float hd=smin(ell(q-vec3(0.,.02,0.),${V(d.R)}),ell(mx(q)-${V(d.cheek)},${V(d.cheekR)}),.15);
    vec2 a=vec2(abs(q.x),q.y); float fr=smoothstep(-.12,.10,q.z); vec3 hc=${d.head || d.fur};
    ${d.face}
    hc=mix(hc,${d.blush},smoothstep(1.,.2,el2(a,vec2(${d.blushAt.map(F)}),vec2(.135,.09)))*${F(d.blushAmt)}*fr);
    S h=mk(hd,hc,${F(d.headFur)},0.);
    ${d.ears}
    ${d.muzzleR ? `h=B(mk(ell(q-${V(d.muzzle)},${V(d.muzzleR)}),${d.muzzleC},${F(d.muzzleF)},0.),h,${F(d.muzzleK)});` : ""}
    ${mouth}
    ${d.noseR ? `h=U(h,mk(ell(q-${V(d.nose)},${V(d.noseR)}),${d.noseC},0.,.92));` : ""}
    s=B(s,h,.07);
    ${d.eyes ? `{ vec3 e=side(q,vec3(${F(X)},${F(Y)},${F(ez)})); s=U(s,eye(rY(e,q.x<0.?-.12:.12),${F(d.eyeR)},${d.iris},vec2(${d.look.map(F)}),${F(d.irisR)},${d.white})); }` : ""}
    ${d.after}
    return s;`;
};
