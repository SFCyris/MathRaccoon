/*!
 * art-studio/models/critters.js — furry cast (sitting chibi animals).
 * Birds, bugs, reptiles and the paper crane are in creatures.js.
 */
(function () {
  const M = (id, o, view) => Studio.model(id, { pre: KIT, glsl: animal(o), view });
  const roundEars = (x, y, r, c, inner, f = ".05") => `h=B(ear(vec3(abs(q.x)-${x},q.y-${y},q.z+.03),vec3(${r}),${c},${inner},${f}),h,.06);`;
  // plain curved tail: radius r0 → r1, colour expression may use t.y (0 root … 1 tip)
  const tail = (r0, r1, col, fur, C = ".98,1.0,-.10", Mid = "1.18,.02,-.38") =>
    `{ vec2 t=bez(p,vec3(.16,.22,-.34),vec3(${Mid}),vec3(${C})); s=B(s,mk(t.x-mix(${r0},${r1},smoothstep(0.,.6,t.y))*mix(1.,.45,smoothstep(.72,1.,t.y)),${col},${fur},0.),.05); }`;
  const thinTail = (col, r = ".045") => `{ vec2 t=bez(p,vec3(.20,.14,-.34),vec3(1.05,.02,-.30),vec3(.92,.74,-.12)); s=B(s,mk(t.x-${r}*mix(1.,.55,t.y),${col},.0,.12),.04); }`;
  const teeth = `{ vec3 k=vec3(abs(q.x)-.031,q.y+.268,q.z-.565); h=U(h,mk(box(k,vec3(.029,.048,.018),.012),@fffdf4,0.,.55)); }`;

  // ---- raccoon kit: soft grey-brown, no bow, bandit bandana ----
  M("baby-raccoon", { fur: "@a08d86", belly: "@f7ead9", head: "mix(@a08d86,@bba79d,smoothstep(.1,.5,q.y))", paw: "@4a3a40", foot: "@6d5a58", tilt: .07,
    face: `{ float b=el2(a,vec2(.27,.12),vec2(.34,.23)); hc=mix(hc,@f6ebde,smoothstep(1.06,.80,b)*fr); vec2 m=rot(-.42)*(a-vec2(.285,-.05));
      float k=min(length(m/vec2(.29,.18)),el2(a,vec2(0.,-.02),vec2(.13,.07))); hc=mix(hc,@43333a,smoothstep(1.08,.92,k)*fr); }`,
    ears: roundEars(.40, .43, ".17,.19,.09", "@a08d86", "@f3b8b0"), muzzleC: "@fff3e3", iris: "@6a4326",
    tail: tail(".12", ".20", "mix(@c9b5a6,@4e3d42,mix(smoothstep(-.25,.25,sin(t.y*30.-1.2)),1.,smoothstep(.9,.95,t.y)))", ".09"),
    before: `{ vec3 b=p-vec3(0.,.90,.05); b=rX(b,-.14); float r=tor(b.xzy,.335,.062); vec3 k=p-vec3(0.,.80,.40); float w=.20*smoothstep(-.20,.10,k.y);
      float tri=smax(ell(k-vec3(0.,-.01,0.),vec3(.24,.20,.055)),abs(k.x)-w-.02,.02); s=U(s,mk(smin(r,tri*.8,.04),mix(@19a89a,@d8fff6,smoothstep(.30,.24,length(fract(k.xy*9.)-.5))),0.,.12)); }` });

  M("baby-otter", { fur: "@8a5a3c", belly: "@e9cfae", w: 1.02, foot: "@6e452d", paw: "@6e452d", pad: "@e8a392", hands: [.13, .60, .46], tilt: -.10,
    head: "mix(@8a5a3c,@9d6a48,smoothstep(.1,.5,q.y))", R: [.60, .47, .48], cheek: [.33, -.17, .08], cheekR: [.30, .25, .30],
    face: "hc=mix(hc,@f0dabb,smoothstep(.06,-.10,q.y+.22*a.x-.02)*fr);",
    ears: roundEars(.50, .28, ".105,.11,.07", "@8a5a3c", "@d9a184", ".03"), muzzle: [0, -.17, .40], muzzleR: [.22, .15, .19], muzzleC: "@fbecd4",
    nose: [0, -.09, .585], noseR: [.088, .055, .042], mouth: "smile", mouthAt: -.235, iris: "@5a3620",
    tail: tail(".17", ".13", "@7c4f34", ".06", "1.02,.52,.06", "1.0,.0,-.30"),
    after: `{ vec3 c=p-vec3(0.,.62,.60); c=rX(c,-.35); float ang=atan(c.x,c.y+.10); float d=ell(c,vec3(.155,.125,.055)); d-=.008*sin(ang*22.)*smoothstep(-.10,.05,c.y);
      s=U(s,mk(d*.8,mix(@ff9fb0,@ffe0d8,smoothstep(-.3,.3,sin(ang*22.))),0.,.45)); }` });

  M("baby-squirrel", { fur: "@c96a35", belly: "@fff0dc", foot: "@a9522a", paw: "@a9522a", hands: [.11, .60, .45], tilt: .08, w: .92,
    head: "mix(@c96a35,@da7f45,smoothstep(.1,.5,q.y))", R: [.56, .47, .47], face: "hc=mix(hc,@fff0dc,smoothstep(1.05,.75,el2(a,vec2(.25,-.02),vec2(.21,.20)))*fr*.85); hc=mix(hc,@fff0dc,smoothstep(-.10,-.24,q.y)*fr);",
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.32,q.y-.50,q.z+.02),-.12); float r=.13*(1.-smoothstep(-.05,.30,e.y)*.9); S ea=mk(smax(ell(e,vec3(.13,.24,.07)),(abs(e.x)-r)*.8,.04),mix(@c96a35,@8a3f1e,smoothstep(.06,.2,e.y)),mix(.05,.13,smoothstep(.05,.2,e.y)),0.);
      ea.c=mix(ea.c,@ffd9c2,smoothstep(1.,.75,el2(e.xy,vec2(0.,-.02),vec2(.07,.13)))*step(0.,e.z)); h=B(ea,h,.06); }`,
    muzzleC: "@fff6e8", muzzleR: [.17, .125, .17], nose: [0, -.115, .565], noseR: [.050, .038, .036], iris: "@5e3a1f", eyeR: .148, blushAt: [.38, -.20],
    tail: `{ vec2 t=bez(p,vec3(.10,.20,-.34),vec3(1.30,.10,-.50),vec3(.86,1.25,-.36)); vec2 t2=bez(p,vec3(.86,1.25,-.36),vec3(.72,1.62,-.30),vec3(1.10,1.62,-.18));
      float d=smin(t.x-mix(.12,.30,smoothstep(0.,.6,t.y)),t2.x-mix(.29,.13,t2.y),.08); s=B(s,mk(d,mix(@c96a35,@f0a062,smoothstep(.3,1.,p.y*.6)),.14,0.),.05); }`,
    after: `{ vec3 c=p-vec3(0.,.60,.60); float nut=ell(c+vec3(0.,.03,0.),vec3(.100,.125,.100)); float hat=smax(ell(c-vec3(0.,.045,0.),vec3(.128,.095,.128)),-(c.y-.025),.02);
      hat-=.006*sin(c.x*70.)*sin(c.y*70.); S ac=U(mk(nut,@d99a4e,0.,.6),mk(min(hat*.85,cap(c,vec3(0.,.12,0.),vec3(.015,.185,0.),.018,.014)),@7a4a28,0.,.1)); s=U(s,ac); }` });

  M("baby-mouse", { fur: "@a9a7b8", belly: "@f7f1f4", foot: "@f2a9b4", pad: "@ffd0d6", paw: "@f2a9b4", tilt: -.09, R: [.55, .46, .47], w: .92,
    head: "mix(@a9a7b8,@bdbbca,smoothstep(.1,.5,q.y))", face: "hc=mix(hc,@f7f1f4,smoothstep(-.06,-.22,q.y)*fr);",
    ears: `h=B(ear(rY(vec3(abs(q.x)-.50,q.y-.42,q.z+.06),.15),vec3(.29,.30,.075),@a9a7b8,@ffb3bf,.028),h,.05);`,
    muzzle: [0, -.175, .40], muzzleR: [.155, .12, .20], muzzleC: "@fdf7f8", nose: [0, -.12, .605], noseR: [.050, .042, .040], noseC: "@f0788e", iris: "@4c3a4a", tail: thinTail("@f2a9b4"),
    after: `{ vec3 c=p-vec3(0.,.60,.60); c=rY(c,.5); float d=box(c,vec3(.15,.10,.10),.02); d=smax(d,dot(c,normalize(vec3(.55,1.,0.)))-.055,.01);
      d=max(d,-min(sph(c-vec3(-.06,-.01,.105),.040),min(sph(c-vec3(.05,-.045,.105),.028),sph(c-vec3(-.02,.09,.04),.03)))); s=U(s,mk(d,@ffd04a,0.,.35)); }`, hands: [.17, .57, .44] });

  M("baby-koala", { fur: "@9aa0b0", belly: "@f3eff2", foot: "@7f8596", paw: "@7f8596", pad: "@5b5f70", tilt: .09, handsR: [.20, .58, .46], handsL: [.10, .44, .47], R: [.60, .50, .48],
    ears: `{ S ea=ear(vec3(abs(q.x)-.60,q.y-.27,q.z+.05),vec3(.27,.25,.12),@9aa0b0,@f7dfe4,.13); h=B(ea,h,.06); }`,
    muzzle: [0, -.20, .38], muzzleR: [.20, .13, .17], muzzleC: "@c8ccd6", nose: [0, -.055, .505], noseR: [.095, .145, .075], noseC: "@2b2833", mouth: "smile", mouthAt: -.255, mouthW: .045,
    eye: [.265, .0], eyeR: .125, iris: "@5b3a22", blushAt: [.42, -.17],
    after: `{ vec3 c=p; c=rZ(c-vec3(-.10,.50,.60),-.62); float d=cap(c,vec3(0.,-.34,0.),vec3(0.,.30,0.),.042,.034); s=U(s,mk(d,@9b6a44,0.,.1));
      vec3 l=c-vec3(.0,.28,0.); s=U(s,leaf(rZ(l-vec3(.13,.10,.02),.85),vec3(.075,.19,.02),@5fbf6a)); s=U(s,leaf(rZ(l-vec3(-.13,.08,.02),-.95),vec3(.070,.18,.02),@7bd17a)); s=U(s,leaf(l-vec3(0.,.17,.0),vec3(.070,.18,.02),@4faf62)); }` });

  M("baby-bunny", { fur: "@fbf1ec", belly: "@ffffff", foot: "@f4e0da", paw: "@f4e0da", tilt: -.07, R: [.57, .47, .48], pad: "@ff9fb4",
    ears: `{ vec3 e=rZ(vec3(q.x+.20,q.y-.80,q.z+.05),.13); S l=mk(ell(e,vec3(.135,.43,.075)),@fbf1ec,.045,0.); l.c=mix(l.c,@ffb3c4,smoothstep(1.,.78,el2(e.xy,vec2(0.,.0),vec2(.078,.33)))*step(0.,e.z)); h=B(l,h,.06);
      vec3 k=rZ(vec3(q.x-.22,q.y-.68,q.z+.05),-.18); S r=mk(ell(k,vec3(.13,.30,.075)),@fbf1ec,.045,0.); r.c=mix(r.c,@ffb3c4,smoothstep(1.,.78,el2(k.xy,vec2(0.,.0),vec2(.075,.24)))*step(0.,k.z));
      vec3 k2=rZ(vec3(q.x-.46,q.y-.83,q.z-.06),-2.10); S r2=mk(ell(k2,vec3(.125,.25,.07)),@fbf1ec,.045,0.); h=B(B(r,r2,.07),h,.06); }`,
    muzzleC: "@ffffff", muzzleR: [.165, .12, .17], nose: [0, -.12, .565], noseR: [.050, .036, .034], noseC: "@ff8aa3", iris: "@6b3f52", eyeR: .146, blushAmt: .85,
    tail: `s=B(s,mk(sph(p-vec3(.42,.28,-.32),.20),@ffffff,.11,0.),.04);`, hands: [.16, .50, .48],
    after: `{ vec3 c=rZ(p-vec3(.0,.47,.64),.95); float k=c.y+.20; float d=length(vec2(length(c.xz),0.))-mix(.012,.092,smoothstep(-.20,.24,c.y)); d=smax(d,abs(c.y-.02)-.20,.05); d+=.004*sin(c.y*70.); s=U(s,mk(d*.75,@ff8a35,0.,.3));
      vec3 l=c-vec3(0.,.22,0.); s=U(s,leaf(rZ(l-vec3(.055,.10,0.),.40),vec3(.045,.13,.02),@55b85f)); s=U(s,leaf(rZ(l-vec3(-.055,.10,0.),-.40),vec3(.045,.13,.02),@55b85f)); s=U(s,leaf(l-vec3(0.,.13,0.),vec3(.045,.14,.02),@6fce75)); }` });

  M("baby-hedgehog", { fur: "@e9c9a4", belly: "@fff1de", foot: "@d9b088", paw: "@d9b088", pad: "@f0988f", tilt: .06, R: [.54, .45, .47], headFur: .035, bodyFur: .05,
    ears: roundEars(.42, .30, ".12,.12,.07", "@e0ba92", "@f5b3a4", ".025"), muzzle: [0, -.15, .42], muzzleR: [.165, .125, .24], muzzleC: "@fff1de", nose: [0, -.10, .665], noseR: [.066, .055, .048], iris: "@4a2d1c", mouthAt: -.215,
    before: `{ float d=smin(ell(p-vec3(0.,1.26,-.17),vec3(.70,.62,.50)),ell(p-vec3(0.,.56,-.20),vec3(.62,.56,.46)),.22); s=B(s,mk(d,@6b4630,.21,0.),.03); }`,
    after: `{ vec3 c=q-vec3(-.30,.44,.24); float ap=ell(c,vec3(.115,.105,.115)); ap+=.02*smoothstep(.06,.0,length(c.xz))*smoothstep(.0,.08,c.y); S a1=U(mk(ap,mix(@e8394a,@ffb14a,smoothstep(.35,.75,noise(c*9.+3.))*.6),0.,.75),mk(cap(c,vec3(0.,.07,0.),vec3(.02,.16,0.),.012,.012),@6b4630,0.,.1)); a1=U(a1,leaf(rZ(c-vec3(.075,.135,0.),1.1),vec3(.035,.075,.015),@6fce75)); s=U(s,a1); }` },
    { freq: 34, curl: .22, tip: "@f7e3c4", tipAmt: .85 });

  M("baby-skunk", { fur: "@2f2a3a", belly: "@4a4358", foot: "@3a3448", paw: "@3a3448", tilt: -.08, R: [.57, .47, .47],
    face: "hc=mix(hc,@ffffff,smoothstep(.10,.06,abs(q.x)-.06*smoothstep(-.1,.5,q.y))*smoothstep(-.02,.12,q.y));", ears: roundEars(.40, .37, ".14,.15,.08", "@2f2a3a", "@f2a3b4", ".04"),
    muzzleC: "@f6f0f6", muzzleR: [.18, .135, .18], nose: [0, -.115, .575], noseR: [.058, .044, .04], noseC: "@f0788e", iris: "@6a4a8a", blushAmt: .85, blush: "@e06d8c",
    bodyPaint: "s.c=mix(s.c,@ffffff,smoothstep(1.,.8,el2(p.xy,vec2(0.,.50),vec2(.20,.33)))*step(0.,p.z));",
    tail: `{ vec2 t=bez(p,vec3(.12,.20,-.34),vec3(1.30,.05,-.52),vec3(.98,1.30,-.34)); vec2 t2=bez(p,vec3(.98,1.30,-.34),vec3(.88,1.72,-.28),vec3(1.22,1.66,-.10));
      float d=smin(t.x-mix(.12,.31,smoothstep(0.,.6,t.y)),t2.x-mix(.30,.13,t2.y),.08); float st=smoothstep(.12,.05,abs(p.x-mix(.55,1.02,smoothstep(.1,1.4,p.y))-.02)); s=B(s,mk(d,mix(@2f2a3a,@ffffff,st*step(-.45,p.z)),.15,0.),.05); }` });

  M("baby-puppy", { fur: "@e0a865", belly: "@fff3e0", foot: "@fff3e0", paw: "@fff3e0", tilt: .11, R: [.58, .49, .48], head: "mix(@e0a865,@ecbb7c,smoothstep(.1,.5,q.y))",
    face: "hc=mix(hc,@fff6e8,smoothstep(.13,.06,abs(q.x))*smoothstep(-.1,.05,q.y)*fr); hc=mix(hc,@b8763a,smoothstep(1.05,.8,el2(vec2(q.x,q.y),vec2(.27,.02),vec2(.22,.22)))*fr);",
    ears: `{ vec3 e=vec3(abs(q.x)-.605,q.y+.08,q.z-.06); e=rZ(e,.16); S ea=mk(ell(e,vec3(.105,.37,.19)),mix(@a8662f,@b8763a,smoothstep(-.3,.3,e.y)),.06,0.); h=B(ea,h,.05); }`,
    muzzle: [0, -.185, .40], muzzleR: [.215, .155, .205], muzzleC: "@fffaf0", nose: [0, -.095, .60], noseR: [.085, .060, .05], mouth: "open", mouthAt: -.235, iris: "@5a3a20",
    tail: tail(".10", ".085", "mix(@e0a865,@fff3e0,smoothstep(.7,.85,t.y))", ".07", ".80,.98,-.22", ".95,.10,-.36"),
    before: `{ vec3 b=p-vec3(0.,.895,.03); b=rX(b,-.12); s=U(s,mk(tor(b.xzy,.36,.045),@e5484d,0.,.4)); vec3 t=p-vec3(0.,.79,.44); s=U(s,mk(cyl(rX(t,1.45),.068,.014,.01),@ffd04a,0.,.85)); }` });

  M("baby-kitten", { fur: "@fff4e8", belly: "@ffffff", foot: "@fff4e8", paw: "@fff4e8", tilt: -.11, R: [.59, .47, .47], w: .95, pad: "@ff9fb0",
    face: `{ float pt=smoothstep(-.06,.06,q.x-.02+.25*sin(q.y*5.)); float sr=smoothstep(.02,.10,q.y); hc=mix(hc,mix(@f0a04e,@8b8794,pt),sr); float st=smoothstep(.25,-.25,sin(a.x*34.+1.4)+.2)*smoothstep(.20,.30,q.y)*step(a.x,.24); hc=mix(hc,hc*.62,st); }`,
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.36,q.y-.42,q.z+.02),-.20); float r=.20*(1.-smoothstep(-.10,.29,e.y)*.94); vec3 ec=q.x<0.?@f0a04e:@8b8794; S ea=mk(smax(ell(e-vec3(0.,.02,0.),vec3(.20,.29,.085)),(abs(e.x)-r)*.8,.05),ec,.045,0.);
      float m=smoothstep(1.,.75,el2(e.xy,vec2(0.,-.01),vec2(.10,.17)))*step(0.,e.z); ea.c=mix(ea.c,@ffb9c2,m); ea.f=mix(ea.f,.015,m); h=B(ea,h,.06); }`,
    muzzle: [0, -.18, .40], muzzleR: [.18, .125, .165], muzzleC: "@ffffff", nose: [0, -.115, .565], noseR: [.050, .036, .034], noseC: "@ff8a9e", iris: "@4aa38a", irisR: .92,
    tail: tail(".095", ".105", "mix(@8b8794,@66626f,smoothstep(-.2,.2,sin(t.y*36.)))", ".06", ".92,1.05,-.06", "1.18,.0,-.30"),
    after: `{ vec3 w=vec3(abs(q.x),q.yz); float d=9.; for(int i=-1;i<=1;i++){ float k=float(i); d=min(d,cap(w,vec3(.17,-.18+k*.028,.50),vec3(.52,-.16+k*.085,.42),.0055,.002)); } s=U(s,mk(d,@d9cfd6,0.,.2)); }` });

  M("baby-fox", { fur: "@ee7a2e", belly: "@fff4e6", foot: "@5a3527", paw: "@5a3527", pad: "@ffb3a8", w: .96, tilt: .09, R: [.60, .49, .48], cheek: [.38, -.16, .04], cheekR: [.27, .20, .26], bodyFur: .08,
    head: "mix(@ee7a2e,@fa9240,smoothstep(0.,.5,q.y))",
    face: `{ float edge=.05-1.5*(a.x-.27)*(a.x-.27)-.10*smoothstep(.10,.0,a.x); hc=mix(hc,@fff6ea,smoothstep(.03,-.04,q.y-edge)*fr); hc=mix(hc,@fff0dc,smoothstep(1.,.7,el2(a,vec2(.20,.20),vec2(.065,.04)))*fr*.85); }`,
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.37,q.y-.46,q.z+.02),-.22); float r=.205*(1.-smoothstep(-.12,.40,e.y)*.93); S ea=mk(smax(ell(vec3(e.x,e.y-.05,e.z),vec3(.20,.34,.095)),(abs(e.x)-r)*.8,.05),mix(@ee7a2e,@4a2c22,smoothstep(.12,.24,e.y)),.05,0.);
      float m=smoothstep(1.,.75,el2(e.xy,vec2(0.,.0),vec2(.10,.20)))*step(0.,e.z); ea.c=mix(ea.c,@ffe3d6,m); ea.f=mix(ea.f,.018,m); h=B(ea,h,.07); }`,
    muzzle: [0, -.175, .42], muzzleR: [.175, .125, .235], muzzleC: "@fff8ef", muzzleK: .10, nose: [0, -.105, .645], noseR: [.066, .050, .045], iris: "@a8601f", mouthAt: -.215,
    tail: tail(".10", ".27", "mix(@ec7426,@fff6ea,smoothstep(.66,.76,t.y+.03*sin(atan(p.y,p.x)*30.)))", ".12", "1.02,1.02,.0", "1.22,-.02,-.30") });

  M("baby-fawn", { fur: "@c98f5a", belly: "@fff1de", foot: "@6b4630", pad: "@8f6448", paw: "@6b4630", tilt: -.10, w: .88, R: [.52, .47, .47], cheek: [.26, -.17, .10], cheekR: [.26, .21, .28], bodyFur: .055, headFur: .045,
    bodyPaint: "{ vec2 v=strand(vec3(p.x*5.2,p.y*5.2,p.z*5.2)); s.c=mix(s.c,@fff7ea,smoothstep(.27,.20,v.x)*smoothstep(.30,.36,length(vec2(p.x,p.z-.42)))); }",
    face: "{ vec2 v=strand(vec3(q.x*6.5,q.y*6.5,3.)); hc=mix(hc,@fff7ea,smoothstep(.25,.18,v.x)*smoothstep(.20,.26,q.y)); hc=mix(hc,@fff1de,smoothstep(1.05,.75,el2(a,vec2(.24,-.01),vec2(.20,.19)))*fr*.75); }",
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.62,q.y-.27,q.z+.05),1.12); e=rY(e,0.); S ea=mk(ell(e,vec3(.125,.27,.065)),@c98f5a,.045,0.); ea.c=mix(ea.c,@ffd5cb,smoothstep(1.,.75,el2(e.xy,vec2(0.,.0),vec2(.072,.19)))*step(0.,e.z)); h=B(ea,h,.06);
      h=B(h,mk(cap(mx(q),vec3(.17,.42,.02),vec3(.20,.57,.0),.045,.034),@8f6448,.012,0.),.03); }`,
    muzzle: [0, -.18, .42], muzzleR: [.165, .135, .22], muzzleC: "@fff6e8", nose: [0, -.11, .625], noseR: [.075, .052, .045], iris: "@4a2d1c", eyeR: .15, irisR: .95, blushAt: [.36, -.20],
    tail: "s=B(s,mk(ell(rZ(p-vec3(.42,.36,-.30),.6),vec3(.10,.17,.09)),@fff7ea,.07,0.),.05);" });

  M("baby-bear-cub", { fur: "@9a6236", belly: "@dcae78", foot: "@84522c", paw: "@84522c", pad: "@e9b98d", tilt: .08, w: 1.04, hands: [.23, .52, .56], R: [.60, .50, .48], head: "mix(@9a6236,@ab7245,smoothstep(.1,.5,q.y))",
    ears: roundEars(.42, .42, ".17,.17,.09", "@9a6236", "@e0ae80"), muzzle: [0, -.175, .40], muzzleR: [.215, .155, .20], muzzleC: "@ecc793", nose: [0, -.09, .59], noseR: [.085, .058, .048], mouth: "smile", mouthAt: -.245, iris: "@4a2c18",
    after: `{ vec3 c=p-vec3(0.,.40,.62); float r=.205+.030*cos(c.y*7.5); float d=smax(length(c.xz)-r,abs(c.y)-.19,.05); S pot=mk(d*.85,@6aa9e8,0.,.6); pot=B(pot,mk(tor((c-vec3(0.,.19,0.)).xzy,.175,.034),@8cc2f5,0.,.6),.01);
      float an=atan(c.x,c.z); float dr=smoothstep(-1.,1.,sin(an*4.+1.)); float hy=min(ell(c-vec3(0.,.19,0.),vec3(.165,.055,.165)),smax(length(c.xz)-(.235+.012*dr),abs(c.y-.17+.075*dr)-(.035+.075*dr),.03)); s=U(s,U(pot,mk(hy*.8,@ffb31f,0.,.95))); }`,
    tail: "s=B(s,mk(sph(p-vec3(.44,.30,-.30),.13),@9a6236,.07,0.),.04);" });

  M("baby-panda", { fur: "@fdfbf8", belly: "@ffffff", foot: "@2e2a36", paw: "@2e2a36", pad: "@c9a9b8", armC: "@2e2a36", tilt: -.08, w: 1.04, handsR: [.24, .60, .47], handsL: [.08, .42, .48], R: [.61, .50, .48],
    bodyPaint: "s.c=mix(s.c,@2e2a36,smoothstep(.66,.74,p.y+.10*abs(p.x)));", face: "{ vec2 m=rot(-.55)*(a-vec2(.262,-.045)); hc=mix(hc,@2e2a36,smoothstep(1.06,.92,length(m/vec2(.225,.175)))*fr); }",
    ears: roundEars(.42, .41, ".165,.17,.09", "@2e2a36", "@4a4456"), muzzleC: "@ffffff", nose: [0, -.115, .575], noseR: [.066, .046, .04], iris: "@6a4a34", eyeR: .132,
    after: `{ vec3 c=rZ(p-vec3(-.12,.50,.60),-.80); float d=cyl(c,.046,.50,.012); d=min(d,cyl(vec3(c.x,mod(c.y+.17,.34)-.17,c.z),.054,.014,.008)); d=max(d,abs(c.y)-.44); s=U(s,mk(d,mix(@7cc75c,@5aa845,smoothstep(.02,.0,abs(mod(c.y+.17,.34)-.17))),0.,.45));
      s=U(s,leaf(rZ(c-vec3(.13,.42,.0),1.05),vec3(.055,.17,.02),@55b85f)); s=U(s,leaf(rZ(c-vec3(.03,.58,.0),.10),vec3(.050,.16,.02),@6fce75)); }` });

  M("baby-quill-mouse", { fur: "@cbb5f0", belly: "@fbf6ff", foot: "@f4a9c6", paw: "@f4a9c6", pad: "@ffd0e2", tilt: .09, R: [.55, .46, .47], w: .92, head: "mix(@cbb5f0,@dccaf8,smoothstep(.1,.5,q.y))",
    face: "hc=mix(hc,@fbf6ff,smoothstep(-.06,-.22,q.y)*fr); hc=mix(hc,@3b3f9a,smoothstep(1.,.8,el2(vec2(q.x,q.y)+.02*sin(q.yx*40.),vec2(-.33,.20),vec2(.055,.045))));",
    ears: `h=B(ear(rY(vec3(abs(q.x)-.50,q.y-.42,q.z+.06),.15),vec3(.29,.30,.075),@cbb5f0,@ffb9d6,.028),h,.05);`,
    muzzle: [0, -.175, .40], muzzleR: [.155, .12, .20], muzzleC: "@ffffff", nose: [0, -.12, .605], noseR: [.050, .042, .040], noseC: "@f0789e", iris: "@4c3a7a", tail: thinTail("@f4a9c6"), handsR: [.40, .60, .50], handsL: [.16, .52, .47],
    after: `{ vec3 c=rZ(p-vec3(-.74,.92,.50),-.62); c.x+=.10*c.y*c.y; float w=.125*smoothstep(-.42,-.12,c.y)*(1.-smoothstep(.10,.55,c.y)*.85)+.004; w-=.018*smoothstep(.6,1.,sin(c.y*46.+sign(c.x)*1.2)); float v=smax(abs(c.x)-w,abs(c.z)-.014,.012); v=smax(v,abs(c.y-.06)-.50,.02);
      float sh=cap(c,vec3(0.,-.60,0.),vec3(0.,.50,0.),.017,.008); vec3 fc=mix(@7c5cf0,@c3a5ff,smoothstep(-.3,.5,c.y)); fc*=.86+.14*sin(c.y*120.+abs(c.x)*90.); s=U(s,U(mk(v*.6,fc,0.,.12),mk(sh,mix(@3b3f9a,@fff6e0,smoothstep(-.56,-.48,c.y)),0.,.4))); }` });

  M("baby-beaver", { fur: "@8b5a34", belly: "@c99a68", foot: "@5f3c24", paw: "@5f3c24", pad: "@c98f70", tilt: -.07, w: 1.05, R: [.59, .48, .48], cheekR: [.30, .24, .30], head: "mix(@8b5a34,@9d6a41,smoothstep(.1,.5,q.y))", ears: roundEars(.46, .33, ".11,.11,.07", "@8b5a34", "@c98f70", ".03"),
    muzzle: [0, -.165, .40], muzzleR: [.225, .145, .20], muzzleC: "@d9ae7c", nose: [0, -.08, .59], noseR: [.092, .062, .048], mouthAt: -.205, iris: "@4a2c18", hands: [.30, .56, .47],
    tail: `{ vec3 t=p-vec3(.72,.46,-.26); t=rZ(t,.42); t=rY(t,-.25); float d=box(t,vec3(.21,.42,.045),.20*.22); d=smax(d,ell(t,vec3(.25,.46,.20)),.03); vec2 g=abs(fract(rot(.785)*t.xy*9.)-.5); s=B(s,mk(d,mix(@4a2f20,@6b4630,smoothstep(.03,.09,min(g.x,g.y))),0.,.35),.04); }`,
    after: `${teeth.replace(/h=U\(h,/, "s=U(s,")} { vec3 c=rZ(p-vec3(0.,.56,.58),1.45); float d=cyl(c,.088,.44,.02)+.004*noise(vec3(c.x*30.,c.y*6.,c.z*30.)); float e=smoothstep(.40,.43,abs(c.y)); float rg=.5+.5*sin(length(c.xz)*150.); s=U(s,mk(d,mix(@7a4c2c,mix(@f0cf9c,@d9ab70,rg),e),0.,.08)); }` });

  M("baby-hamster", { fur: "@eeb064", belly: "@ffffff", foot: "@f5b8b0", paw: "@f5b8b0", pad: "@ffd6d0", tilt: .08, w: 1.12, hands: [.11, .60, .48], R: [.61, .48, .48], cheek: [.37, -.19, .10], cheekR: [.31, .25, .32], head: "mix(@eeb064,@f7c27c,smoothstep(.1,.5,q.y))",
    face: "hc=mix(hc,@ffffff,smoothstep(.0,-.10,q.y+.10*a.x)*fr); hc=mix(hc,@ffffff,smoothstep(.07,.03,abs(q.x))*smoothstep(-.1,.05,q.y)*fr);", ears: roundEars(.42, .38, ".145,.15,.07", "@eeb064", "@ffb8b0", ".03"),
    muzzleC: "@ffffff", muzzleR: [.165, .12, .17], nose: [0, -.115, .565], noseR: [.046, .034, .034], noseC: "@f58a96", iris: "@3f2a20", irisR: .96, blushAt: [.46, -.20], blushAmt: .9,
    after: `{ vec3 c=p-vec3(0.,.62,.62); float k=.085*(1.-smoothstep(-.02,.17,c.y)*.9); float d=smax(ell(c,vec3(.095,.17,.055)),abs(c.x)-k,.03); s=U(s,mk(d*.85,mix(@2e2933,@e9dcc6,smoothstep(.45,.75,abs(sin(c.x*50.)))),0.,.4)); }` });

  // ---- extra friends (no critter of their own) ----
  M("friend-gopher", { fur: "@b98450", belly: "@f2dcb6", foot: "@9a6a3e", paw: "@9a6a3e", pad: "@f0a79a", tilt: .07, R: [.57, .49, .48], head: "mix(@b98450,@c99560,smoothstep(.1,.5,q.y))", face: "hc=mix(hc,@f2dcb6,smoothstep(-.02,-.16,q.y)*fr);", ears: roundEars(.44, .31, ".10,.10,.06", "@b98450", "@f0a79a", ".03"),
    muzzleC: "@fff0d8", muzzleR: [.20, .14, .19], nose: [0, -.09, .585], noseR: [.070, .05, .042], mouthAt: -.205, iris: "@4a2c18",
    after: `${teeth.replace(/h=U\(h,/, "s=U(s,")} { vec3 c=q-vec3(.30,.44,.24); c=rX(rZ(c,-.4),-.35); float an=atan(c.x,c.y),r=length(c.xy); float pet=.150+.045*cos(an*8.); float d=smax(r-pet,abs(c.z)-.018,.02); s=U(s,U(mk(d*.6,@ffffff,0.,.2),mk(ell(c-vec3(0.,0.,.02),vec3(.062,.062,.035)),@ffc62e,.012,0.))); }`,
    tail: "s=B(s,mk(sph(p-vec3(.44,.28,-.30),.11),@b98450,.06,0.),.04);" });

  M("friend-goat", { fur: "@f6efe6", belly: "@ffffff", foot: "@8f7f78", paw: "@8f7f78", pad: "@6f6460", tilt: -.06, w: .94, R: [.51, .46, .46], cheek: [.24, -.18, .12], cheekR: [.25, .22, .28],
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.60,q.y-.16,q.z+.04),1.75); S ea=mk(ell(e,vec3(.10,.24,.06)),@f6efe6,.05,0.); ea.c=mix(ea.c,@ffc9cf,smoothstep(1.,.75,el2(e.xy,vec2(0.,.0),vec2(.058,.17)))*step(0.,e.z)); h=B(ea,h,.06);
      vec2 b=bez(mx(q),vec3(.18,.38,.06),vec3(.24,.74,.02),vec3(.44,.74,-.20)); h=B(h,mk(b.x-mix(.078,.022,b.y)+.006*sin(b.y*55.),@c9a878,0.,.25),.02); }`,
    muzzle: [0, -.18, .42], muzzleR: [.18, .15, .22], muzzleC: "@fffaf4", nose: [0, -.10, .625], noseR: [.062, .042, .036], noseC: "@e58f9c", iris: "@7a5a2c", eye: [.235, .0],
    before: `{ vec2 b=bez(p,vec3(.0,.92,.50),vec3(.0,.80,.58),vec3(.02,.62,.56)); s=B(s,mk(b.x-mix(.085,.03,b.y),@ffffff,.07,0.),.03); vec3 k=p-vec3(0.,.86,.02); float d=ell(k,vec3(.47,.17,.42)); s=B(s,mk(d,mix(@c98adf,@e9b9f5,smoothstep(-.2,.2,sin(atan(p.x,p.z)*22.)*sin(p.y*46.))),.025,0.),.02); }`,
    after: "s=U(s,glasses(q,vec3(.235,.0,.535),.172,@c98f2e));" });
})();
