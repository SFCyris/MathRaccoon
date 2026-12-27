/*!
 * art-studio/models/california.js — the cast of the California Trail (grade 4):
 * twenty animals of California, the raccoon in a ranger hat, and the four book icons.
 * Some animals are a new coat for a model of critters.js or creatures.js.
 */
(function () {
  const M = (id, o, view) => Studio.model("ca-" + id, { pre: KIT, glsl: animal(o), view });
  const G = (id, glsl, view) => Studio.model("ca-" + id, { pre: KIT, glsl, view });
  const roundEars = (x, y, r, c, inner, f = ".05") => `h=B(ear(vec3(abs(q.x)-${x},q.y-${y},q.z+.03),vec3(${r}),${c},${inner},${f}),h,.06);`;
  const tail = (r0, r1, col, fur, C = ".98,1.0,-.10", Mid = "1.18,.02,-.38") =>
    `{ vec2 t=bez(p,vec3(.16,.22,-.34),vec3(${Mid}),vec3(${C})); s=B(s,mk(t.x-mix(${r0},${r1},smoothstep(0.,.6,t.y))*mix(1.,.45,smoothstep(.72,1.,t.y)),${col},${fur},0.),.05); }`;
  const eyes = (sp, x, y, z, r, iris, ir = ".90") => `{ vec3 e=side(${sp},vec3(${x},${y},${z})); s=U(s,eye(rY(e,${sp}.x<0.?-.12:.12),${r},${iris},vec2(-.16,.05),${ir},@fffdfb)); }`;
  const blush = (sp, x, y, c = "@ff8fa8", amt = ".8") => `if(${sp}.z>0.) s.c=mix(s.c,${c},smoothstep(1.,.2,el2(vec2(abs(${sp}.x),${sp}.y),vec2(${x},${y}),vec2(.105,.07)))*${amt});`;
  const smile = (sp, y, r, w, c, minz = ".2") => `s=paint(s,${sp}.z<${minz}?9.:arcD(${sp}.xy,vec2(0.,${y}),${r},1.0,-1.),${w},${c});`;
  // a model that exists already, with other colours: [[from, to], …]; every swap has to be found
  const recolour = (from, swaps, extra = "") => {
    let g = Studio.MODELS[from].glsl;
    for (const [a, b] of swaps) { if (!g.includes(a)) throw new Error(`${from}: no ${a}`); g = g.split(a).join(b); }
    return extra ? g.replace(/return s;\s*$/, extra + " return s;") : g;
  };
  const like = (id, from, swaps, extra) => G(id, recolour(from, swaps, extra), Studio.MODELS[from].view);

  // ---------- Big Number Trail ----------
  // banana slug on a leaf: the eyes sit on the two long feelers
  G("slug", `
    S s=mk(ell(rY(p-vec3(-.05,.04,.05),.25),vec3(1.12,.055,.62))*.8,mix(@3f9a58,@7ccf7a,smoothstep(.03,.0,abs(rY(p-vec3(-.05,0.,.05),.25).z)-.012)),0.,.35);
    vec2 b=bez(p,vec3(-1.0,.12,-.22),vec3(-.15,.10,-.05),vec3(.26,.34,.22)); float r=mix(.05,.30,smoothstep(0.,.62,b.y)); float d=b.x-r;
    d=smin(d,ell(p-vec3(-.16,.40,.02),vec3(.36,.22,.26)),.10); d=smin(d,cap(p,vec3(.24,.32,.22),vec3(.34,.78,.36),.27,.25),.12);
    vec3 c=mix(@f2bb1d,@ffe05a,smoothstep(.05,.9,p.y)); vec2 v=strand(p*3.4+2.); c=mix(c,@8a5a1c,smoothstep(.30,.20,v.x)*step(.45,v.y)*smoothstep(.62,.45,p.y)*.8);
    s=U(s,mk(d,c,0.,.72));
    vec3 q=p-vec3(.36,.90,.40); q=rZ(q,-.05); s=B(s,mk(ell(q,vec3(.39,.35,.36)),mix(@ffd23e,@ffe878,smoothstep(-.1,.3,q.y)),0.,.7),.10);
    { vec2 f=bez(mx(q),vec3(.15,.22,.05),vec3(.17,.46,.06),vec3(.26,.60,.10)); s=B(s,mk(f.x-.062,@ffd23e,0.,.7),.05); }
    { vec2 f=bez(mx(q),vec3(.12,-.16,.28),vec3(.16,-.20,.40),vec3(.20,-.16,.46)); s=B(s,mk(f.x-.040,@f7c52c,0.,.7),.03); }
    { vec3 e=side(q,vec3(.27,.68,.14)); s=U(s,eye(rY(e,q.x<0.?-.10:.10),.165,@6a4326,vec2(-.14,.02),.86,@fffdfb)); }
    ${smile("q", "-.02", ".145", ".0165", "@7a4a14", ".1")} ${blush("q", ".25", "-.05", "@ff8a5a", ".85")} return s;`, { yaw: -14, target: [0, .84, 0] });

  // golden bear with a poppy, the flower of California
  const poppy = (at) => `{ vec3 c=p-vec3(${at}); s=U(s,mk(cap(c,vec3(0.,-.10,0.),vec3(-.03,-.52,-.02),.022,.024),@4f9f52,0.,.3)); float an=atan(c.x,c.z); float cup=ell(c,vec3(.20,.21,.20)); cup=smax(cup,-ell(c-vec3(0.,.09,0.),vec3(.165,.21,.165)),.015); cup=smax(cup,c.y-.07-.045*cos(an*4.),.02); s=U(s,mk(cup*.7,mix(@ff7a12,@ffb52a,smoothstep(-.18,.10,c.y)),0.,.4)); s=U(s,mk(sph(c-vec3(0.,-.03,0.),.075),@ffd23e,.02,0.)); }`;
  M("grizzly", { fur: "@b9823f", belly: "@e8c388", foot: "@8f5f2c", paw: "@8f5f2c", pad: "@f0c79a", tilt: -.07, w: 1.08, bodyFur: .095, headFur: .078, hands: [.10, .56, .50], R: [.62, .50, .48], cheekR: [.30, .24, .29],
    head: "mix(@b9823f,@d3a05a,smoothstep(.05,.5,q.y))", ears: roundEars(.45, .41, ".155,.155,.09", "@a87233", "@e8bd86"),
    muzzle: [0, -.175, .41], muzzleR: [.225, .16, .22], muzzleC: "@f3dcb0", nose: [0, -.085, .615], noseR: [.092, .062, .050], mouth: "smile", mouthAt: -.25, iris: "@4a2c18",
    after: poppy(".0,.80,.66"), tail: "s=B(s,mk(sph(p-vec3(.46,.30,-.30),.13),@b9823f,.08,0.),.04);" });

  // black-tailed jackrabbit: ears as long as the head, and an orange from the orchard
  M("jackrabbit", { fur: "@c9a87c", belly: "@fff6e6", foot: "@b08c60", paw: "@b08c60", tilt: .05, w: .90, R: [.54, .46, .47], pad: "@f3b3a4", bodyFur: .06, headFur: .05,
    face: "hc=mix(hc,@fff3dc,smoothstep(1.05,.75,el2(a,vec2(.25,.0),vec2(.21,.20)))*fr*.85); hc=mix(hc,@fff6e6,smoothstep(-.08,-.22,q.y)*fr);",
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.27,q.y-.86,q.z+.06),-.17); S l=mk(ell(e,vec3(.145,.56,.075)),mix(@c9a87c,@3a2e30,smoothstep(.30,.42,e.y)),.035,0.); l.c=mix(l.c,mix(@f7c0b4,@e79a90,smoothstep(-.3,.4,e.y)),smoothstep(1.,.80,el2(e.xy,vec2(0.,-.04),vec2(.082,.40)))*step(0.,e.z)); h=B(l,h,.06); }`,
    muzzleC: "@fffaf0", muzzleR: [.165, .12, .17], nose: [0, -.115, .565], noseR: [.050, .036, .034], noseC: "@e88a92", iris: "@b8741f", eyeR: .15, irisR: .92, hands: [.13, .52, .48],
    tail: `s=B(s,mk(ell(p-vec3(.42,.30,-.32),vec3(.17,.17,.15)),mix(@fff6e6,@3a2e30,smoothstep(.32,.42,p.y)),.10,0.),.04);`,
    after: `{ vec3 c=p-vec3(0.,.55,.62); s=U(s,mk(sph(c,.185)+.004*noise(c*60.),mix(@ff8a1c,@ffb03a,smoothstep(-.1,.15,c.y)),0.,.45)); s=U(s,leaf(rZ(c-vec3(.09,.22,.0),-1.0),vec3(.05,.12,.02),@4faf62)); s=U(s,mk(cap(c,vec3(0.,.16,0.),vec3(.01,.23,0.),.014,.012),@6b4a2c,0.,.1)); }` }, { target: [0, 1.12, 0], bound: [0, 1.2, 0, 1.75], fov: 27 });

  // sea lion on a wooden dock
  G("sea-lion", `
    vec3 c=mix(@6a4a3c,@94705a,smoothstep(.1,1.6,p.y));
    S s=mk(box(p-vec3(0.,.05,.02),vec3(1.02,.05,.66),.03)+.010*smoothstep(.05,.0,abs(fract(p.x*3.+.5)-.5)-.0),mix(@c99a64,@e6bf8a,noise(vec3(p.x*3.,1.,p.z*14.))),0.,.12);
    vec3 o=p-vec3(0.,.08,0.);
    vec2 b=bez(o,vec3(.62,.20,-.42),vec3(.05,.10,-.34),vec3(0.,1.04,.04)); float d=b.x-mix(.13,.45,smoothstep(0.,.50,b.y))*mix(1.,.74,smoothstep(.62,1.,b.y));
    float bm=smoothstep(1.10,.80,el2(o.xy,vec2(0.,.50),vec2(.28,.44)))*smoothstep(.0,.2,o.z); s=U(s,mk(d,mix(c,@c79f80,bm*.8),0.,.62));
    { vec3 f=rZ(vec3(abs(o.x)-.46,o.y-.30,o.z-.20),.62); s=B(s,mk(ell(f,vec3(.105,.36,.17)),@5c3f33,0.,.6),.07); }
    { vec3 f=rY(o-vec3(.84,.13,-.46),.5); f.z=abs(f.z)-.11; s=B(s,mk(ell(rY(f,-.35),vec3(.27,.055,.10)),@5c3f33,0.,.6),.05); }
    vec3 q=o-vec3(0.,1.26,.12); q=rZ(q,-.08); S h=mk(smin(ell(q,vec3(.50,.45,.46)),ell(mx(q)-vec3(.22,-.15,.12),vec3(.26,.21,.28)),.14),mix(c,@a9836a,smoothstep(.0,.4,q.y)),0.,.62);
    h=B(h,mk(cap(mx(q),vec3(.47,.10,-.02),vec3(.57,-.02,-.04),.052,.028),@5c3f33,0.,.5),.03);
    h=B(mk(ell(vec3(abs(q.x)-.085,q.y+.155,q.z-.42),vec3(.145,.115,.16)),@d9b596,0.,.5),h,.05);
    h=U(h,mk(ell(q-vec3(0.,-.075,.575),vec3(.078,.052,.045)),@2a1f2c,0.,.92)); s=B(s,h,.08);
    for(int i=0;i<3;i++){ float k=float(i)-1.; s=U(s,mk(cap(mx(q),vec3(.14,-.16+k*.035,.54),vec3(.46,-.17+k*.095,.46),.0065,.002),@fff6e6,0.,.2)); }
    s=paint(s,q.z<.3?9.:arcD(vec2(abs(q.x)-.06,q.y),vec2(0.,-.20),.06,1.2,-1.),.0145,@3a2430);
    ${blush("q", ".37", "-.14", "@ff8f8f", ".55")} ${eyes("q", ".215", ".035", ".335", ".135", "@3a241c", ".97")} return s;`, { target: [0, .92, 0], yaw: -16 });

  // California quail with its bent topknot
  G("quail", `
    float bd=smin(ell(p-vec3(0.,.52,-.04),vec3(.56,.50,.54)),ell(p-vec3(0.,1.10,.06),vec3(.46,.42,.42)),.20);
    vec3 q=p-vec3(0.,1.14,.06); q=rZ(q,.08); vec2 a=vec2(abs(q.x),q.y);
    vec3 c=mix(@8a7f86,@7d8aa6,smoothstep(.45,.85,p.y)); vec2 g=vec2(fract(p.x*6.+.5*mod(floor(p.y*7.),2.))-.5,fract(p.y*7.)-.5); float sc=smoothstep(.11,.03,abs(length(g*vec2(1.,.8)-vec2(0.,.45))-.42));
    c=mix(c,mix(@fbeccc,@8a5f3c,sc),smoothstep(1.06,.92,el2(p.xy,vec2(0.,.40),vec2(.38,.36)))*step(0.,p.z));
    if(q.z>.0){ float fm=el2(a,vec2(.0,-.14),vec2(.36,.30)); c=mix(c,@fffaf0,smoothstep(1.24,1.14,fm)*smoothstep(.30,.24,q.y)); c=mix(c,@2c2530,smoothstep(1.03,.95,fm)); c=mix(c,@fffaf0,smoothstep(.055,.035,abs(q.y-.20-.10*a.x))*step(a.x,.40)); }
    S s=mk(bd,c,.050,0.);
    { vec3 w=rZ(vec3(abs(p.x)-.55,p.y-.55,p.z+.04),-.20); s=B(s,mk(ell(w,vec3(.11,.32,.32)),mix(@5f6a86,@fbeccc,smoothstep(.42,.49,abs(fract(w.z*5.+w.y*2.)-.5))),.04,0.),.04); }
    s=B(s,bird(p,@6b5f6a,.19),.02);
    { vec2 t=bez(q,vec3(0.,.38,.02),vec3(-.02,.84,.0),vec3(.32,.80,.14)); s=B(s,mk(t.x-mix(.022,.115,smoothstep(.35,.95,t.y)),@2c2530,.02,.15),.03); }
    { vec3 b=q-vec3(0.,-.085,.455); s=U(s,mk(ell(b,vec3(.066,.055,.080)),@4a4250,0.,.5)); }
    ${eyes("q", ".205", ".045", ".290", ".118", "@6a4326", ".88")} return s;`, { target: [0, 1.02, 0] });

  // ---------- Fraction Coast ----------
  G("gull", `
    float bd=smin(ell(rX(p-vec3(0.,.54,-.06),-.22),vec3(.50,.48,.56)),ell(p-vec3(0.,1.14,.08),vec3(.48,.45,.44)),.22);
    vec3 q=p-vec3(0.,1.18,.08); q=rZ(q,-.07); S s=mk(bd,mix(@e9eef6,@ffffff,smoothstep(.2,1.2,p.y)),.050,0.);
    { vec3 w=rZ(rX(vec3(abs(p.x)-.49,p.y-.56,p.z+.10),-.30),-.12); vec3 c=mix(@93a2ba,@3a3f52,smoothstep(-.20,-.30,w.z)); c=mix(c,@ffffff,smoothstep(.045,.03,length(vec2(w.z+.36,w.y)))); s=B(s,mk(ell(w,vec3(.12,.31,.44)),c,.035,0.),.04); }
    { vec3 t=rX(p-vec3(0.,.36,-.68),.45); s=B(s,mk(box(t,vec3(.18,.045,.24),.04),@ffffff,.03,0.),.08); }
    { vec3 f=vec3(abs(p.x)-.20,p.y-.045,p.z-.42); f=rY(f,-.22); float w=.135+.02*cos(atan(f.x,f.z)*9.); s=U(s,mk(smax(length(f.xz*vec2(1.,.85))-w,abs(f.y)-.028,.03)*.8,@ff9fae,0.,.35)); }
    { vec3 b=q-vec3(0.,-.09,.46); float u=ell(b-vec3(0.,.012,.04),vec3(.085,.056,.17)); float l=ell(b-vec3(0.,-.040,.0),vec3(.066,.040,.13)); u=smin(u,ell(b-vec3(0.,-.03,.175),vec3(.040,.055,.038)),.03); s=U(s,mk(u,@ffb92b,0.,.5)); s=U(s,mk(l,mix(@f09a1c,@f0304f,smoothstep(.06,.03,length(b-vec3(0.,-.07,.09)))),0.,.4)); }
    ${eyes("q", ".215", ".045", ".320", ".125", "@d9a21c", ".86")} ${blush("q", ".33", "-.13")}
    { vec3 c=rY(p-vec3(.72,.12,.44),.5); float d=smax(ell(c,vec3(.24,.17,.17)),-c.y-.09,.03); s=U(s,mk(d,mix(@d98f3f,@f7dca8,smoothstep(.02,-.02,abs(fract(c.x*6.+c.z*1.5)-.5)-.10)*step(.02,c.y)),0.,.2)); } return s;`, { yaw: -26 });

  M("sea-otter", { fur: "@5f4236", belly: "@8a6550", w: 1.04, foot: "@46302a", paw: "@46302a", pad: "@c98f80", hands: [.15, .60, .48], tilt: .09, bodyFur: .09,
    head: "mix(@d9c3a6,@efe0c8,smoothstep(-.1,.4,q.y))", R: [.61, .48, .48], cheek: [.34, -.17, .08], cheekR: [.31, .25, .30],
    ears: roundEars(.52, .24, ".095,.095,.07", "@c4a988", "@d9a184", ".03"), muzzle: [0, -.17, .40], muzzleR: [.235, .155, .20], muzzleC: "@fff6e6", nose: [0, -.085, .595], noseR: [.098, .064, .046], mouth: "smile", mouthAt: -.24, iris: "@4a2d1c", eyeR: .135,
    tail: tail(".16", ".12", "@4f362c", ".07", "1.0,.46,.10", "1.0,.0,-.30"),
    before: `{ float an=atan(p.x,p.z); float y=p.y-.30-.10*sin(an*2.+.8); float r=length(p.xz*vec2(1.,1.06)); float d=smax(abs(r-.545)-.030,abs(y)-.085-.020*sin(an*18.),.02); s=U(s,mk(d*.7,mix(@5a6e24,@93a23c,smoothstep(.04,.0,abs(y)-.010)),0.,.45)); }`,
    after: `{ vec3 w=vec3(abs(q.x),q.yz); float d=9.; for(int i=-1;i<=1;i++){ float k=float(i); d=min(d,cap(w,vec3(.18,-.18+k*.03,.52),vec3(.50,-.18+k*.085,.46),.006,.002)); } s=U(s,mk(d,@ffffff,0.,.2));
      vec3 c=p-vec3(0.,.62,.64); vec2 v=strand(normalize(c)*4.2+5.); float sp=length(c)-.115-.12*smoothstep(.34,.0,v.x); s=U(s,mk(sp*.42,mix(@5a2f7a,@a86fd0,smoothstep(.13,.22,length(c))),0.,.4)); }` });

  like("ladybug", "baby-ladybug", [["@f0383f", "@f4473a"]], `{ vec3 c=rZ(p-vec3(.86,.24,.60),.35); float r=.20*sqrt(clamp(1.-pow(abs((c.y-.02)/.26),2.2),0.,1.)); float d=smax(ell(c,vec3(.21,.25,.21)),-(c.y+.24),.02); d=min(d,smin(ell(c-vec3(0.,.05,0.),vec3(.205,.17,.205)),cone(vec3(c.x,-c.y+.02,c.z),.185,.27,.02),.05));
      vec2 v=strand(vec3(atan(c.x,c.z)*2.4,c.y*11.,3.)); s=U(s,mk(d*.8,mix(@ffe08a,@ee2f45,smoothstep(.13,.19,v.x)),0.,.65)); float an=mod(atan(c.x,c.z)+.628,1.2566)-.628; vec3 l=vec3(length(c.xz)*sin(an),c.y-.215,length(c.xz)*cos(an)); s=U(s,mk(ell(rX(l-vec3(0.,.0,.10),.25),vec3(.062,.022,.12))*.8,@4faf52,0.,.3)); s=U(s,mk(cap(c,vec3(0.,.20,0.),vec3(.03,.32,0.),.022,.016),@4faf52,0.,.3)); }`);

  // brown pelican, turned so the long bill shows
  G("pelican", `
    float bd=smin(ell(rX(p-vec3(0.,.50,-.10),-.20),vec3(.54,.48,.62)),cap(p,vec3(0.,.70,.10),vec3(0.,1.20,.06),.26,.24),.16);
    vec3 q=p-vec3(0.,1.36,.10); q=rZ(q,.06); S s=mk(bd,mix(mix(@7d6a5e,@a08c7c,noise(p*vec3(9.,5.,9.))),@8a4a34,smoothstep(.72,.95,p.y)*smoothstep(.10,-.20,p.z-.05)),.045,0.);
    s.c=mix(s.c,@fff6e2,smoothstep(.80,.98,p.y)*smoothstep(-.02,.12,p.z));
    s=B(s,mk(ell(q,vec3(.45,.41,.41)),mix(@fffaf0,@ffe28a,smoothstep(.10,.36,q.y)),.045,0.),.08);
    { vec3 w=rZ(rX(vec3(abs(p.x)-.52,p.y-.54,p.z+.12),-.22),-.10); s=B(s,mk(ell(w,vec3(.12,.34,.48)),mix(@6a584e,@b09c8a,smoothstep(.35,.48,abs(fract(w.z*4.5+w.y*1.6)-.5))),.040,0.),.04); }
    { vec3 f=vec3(abs(p.x)-.22,p.y-.045,p.z-.36); f=rY(f,-.22); float w=.15+.022*cos(atan(f.x,f.z)*9.); s=U(s,mk(smax(length(f.xz*vec2(1.,.85))-w,abs(f.y)-.030,.03)*.8,@6b6078,0.,.35)); }
    { vec3 b=rX(q-vec3(0.,-.12,.34),.62); // z runs along the bill
      float t=clamp(b.z/.86,0.,1.); float u=smax(ell(b-vec3(0.,.015,.42),vec3(.125,.060,.50)),-b.z,.02); s=U(s,mk(u,mix(@ffc85a,@f08a3a,t),0.,.55));
      float pw=smax(ell(b-vec3(0.,-.10,.32),vec3(.125,.19,.38)),b.y+.012,.02); s=U(s,mk(pw,mix(@c9805a,@e8a878,smoothstep(-.25,.0,b.y)),0.,.4)); s=U(s,mk(sph(b-vec3(0.,-.005,.90),.045),@e8703a,0.,.5)); }
    ${eyes("q", ".205", ".055", ".285", ".112", "@4a8ac0", ".88")} ${blush("q", ".33", "-.10")} return s;`, { yaw: -40, target: [.05, .98, .10] });

  // monarch: the butterfly in orange and black, with veins in the wings
  like("monarch", "baby-butterfly", [
    ["mix(@b9a6ff,@d2c5ff", "mix(@ffcf8a,@ffe6b8"], ["@8f7bf0,@b9a6ff", "@3a2a33,@6b5058"], ["@7a64dd", "@3a2a33"], ["@ff7fb0,@ffc24f", "@f4701c,@ff9a2a"], ["@6fc9f7", "@ff8a22"], ["@ff7fb0", "@2a1a20"],
    ["c=mix(c,@4a3a7a,smoothstep(-.052,-.036,w2))", "{ float an=atan(u.x,u.y+.02); float vn=min(abs(fract(an*3.1+.12)-.5)/3.1*length(u),abs(length(u-vec2(.30,.18))-.20)); c=mix(c,@2a1a20,smoothstep(.022,.012,vn)); } c=mix(c,@2a1a20,smoothstep(-.105,-.085,w2)); c=mix(c,@ffffff,smoothstep(.030,.018,length(vec2(fract(atan(u.x-.3,u.y-.1)*4.)-.5,(w2+.050)*9.))*.12)*step(-.10,w2))"],
    ["@fffaf0", "@ffb84a"], ["@fff3a8", "@ffb84a"], ["@4a3a7a", "@2a1a20"], ["@6a4ab0", "@6a4326"], ["\"@ff7fa8\"", "\"@ff7fa8\""],
  ].filter(([a, b]) => a !== b));

  // ---------- Angle Canyon ----------
  M("mountain-lion", { fur: "@d8a467", belly: "@fff2dc", foot: "@c48f54", paw: "@c48f54", pad: "@f0a898", tilt: -.08, R: [.58, .47, .47], w: .96, bodyFur: .055, headFur: .045, head: "mix(@d8a467,@e8bd84,smoothstep(.0,.5,q.y))",
    face: "hc=mix(hc,@fff4e0,smoothstep(1.05,.75,el2(a,vec2(.22,.16),vec2(.12,.09)))*fr); hc=mix(hc,@fff4e0,smoothstep(-.10,-.24,q.y)*fr); hc=mix(hc,@5a3a2c,smoothstep(1.05,.85,el2(a,vec2(.21,-.15),vec2(.075,.10)))*fr);",
    ears: `{ vec3 e=vec3(abs(q.x)-.40,q.y-.39,q.z+.03); S ea=ear(e,vec3(.155,.165,.085),@b07f4a,@fbd9c4,.035); ea.c=mix(ea.c,@4a3228,smoothstep(.06,.15,e.y)*smoothstep(.02,-.02,e.z-.04)); h=B(ea,h,.06); }`,
    muzzle: [0, -.175, .41], muzzleR: [.185, .135, .18], muzzleC: "@fffaf0", nose: [0, -.10, .580], noseR: [.068, .048, .040], noseC: "@d9808a", iris: "@8fa044", irisR: .92,
    tail: tail(".085", ".095", "mix(@c9935a,@4a3228,smoothstep(.80,.88,t.y))", ".05", ".90,1.24,-.02", "1.30,-.02,-.30"),
    after: `{ vec3 w=vec3(abs(q.x),q.yz); float d=9.; for(int i=-1;i<=1;i++){ float k=float(i); d=min(d,cap(w,vec3(.17,-.17+k*.028,.52),vec3(.52,-.15+k*.085,.42),.0055,.002)); } s=U(s,mk(d,@fffaf0,0.,.2)); }` });

  // desert tortoise: the turtle with a high brown shell and dry skin
  like("tortoise", "baby-turtle", [["@2c7a5c", "@5f3f26"], ["@3fae7c", "@a4733f"], ["@8ce0a4", "@e6bd7e"], ["@f2d08a", "@c99a62"], ["@93d874", "@a9a07c"], ["@b4ec92", "@cfc6a4"], ["@f7e6b0", "@e0cda0"], ["@2f5a3a", "@4a3a28"]],
    `{ vec3 f=p-vec3(-.52,.09,.74); s=U(s,flowerC(f)); }`);
  Studio.MODELS["ca-tortoise"].pre = KIT + `
    S flowerC(vec3 q){ float g=6.28318/6.; float an=mod(atan(q.x,q.z)+g*.5,g)-g*.5; float r=length(q.xz); S s=mk(ell(q,vec3(.075,.06,.075)),@ffd23e,0.,.3); vec3 v=vec3(r*sin(an),q.y-.10*r,r*cos(an)); return U(s,mk(ell(v-vec3(0.,0.,.13),vec3(.062,.025,.09))*.8,mix(@ff9fc8,@ffd9ea,smoothstep(.06,.2,r)),0.,.25)); }`;

  // gray whale coming up for air
  G("gray-whale", `
    float wv=.030*sin(p.x*7.+p.z*3.)+.022*sin(p.z*9.-p.x*2.); float r=length(p.xz*vec2(1.,1.15)-vec2(.05,0.)); S s=mk(smax(r-1.18,abs(p.y-.06)-.07-wv,.05)*.7,mix(@2f9bd6,@9fe0f7,smoothstep(.05,.0,abs(fract(r*4.-.1)-.5)-.06)*.7+.1),0.,.85);
    vec3 o=p-vec3(-.12,.0,0.); vec3 c=mix(@6f7c94,@a7b4c9,fbm(o*3.4+2.)); vec2 v=strand(o*5.+1.); c=mix(c,@e9eef2,smoothstep(.20,.13,v.x)*step(.62,v.y));
    float gr=smoothstep(.10,.04,abs(fract(o.x*8.)-.5)); float bm=smoothstep(.48,.34,o.y+.20*o.x*o.x)*smoothstep(.0,.2,o.z); c=mix(c,mix(@dfe6ee,@aab6c8,gr*.8),bm);
    float d=smin(ell(o-vec3(0.,.60,.02),vec3(.74,.62,.70)),ell(o-vec3(0.,.86,.10),vec3(.54,.42,.50)),.16); s=U(s,mk(d,c,0.,.60));
    { vec3 f=rZ(vec3(abs(o.x)-.80,o.y-.34,o.z-.18),-.95); s=B(s,mk(ell(f,vec3(.09,.29,.17)),@7a879e,0.,.55),.06); }
    { vec2 t=bez(p,vec3(.50,.10,-.50),vec3(1.04,.20,-.50),vec3(.98,.86,-.40)); s=B(s,mk(t.x-mix(.22,.085,t.y),mix(@6f7c94,@95a2b8,noise(p*6.)),0.,.55),.05); vec3 f=rY(p-vec3(.98,.96,-.40),-.15); f.x=abs(f.x); vec3 k=rZ(f-vec3(.19,.06,0.),-1.20); s=B(s,mk(ell(k,vec3(.115,.27,.055)),@7f8ca4,0.,.55),.05); }
    vec3 q=o-vec3(0.,.80,.10); ${smile("q", ".10", ".30", ".0175", "@3a4560", ".2")} ${blush("q", ".42", "-.04", "@ff8fa8", ".8")}
    ${eyes("q", ".335", ".125", ".400", ".115", "@3a4a7a", ".93")}
    { vec3 k=p-vec3(-.12,1.24,.02); for(int i=0;i<3;i++){ float a=float(i)-1.; vec2 b=bez(k,vec3(0.),vec3(a*.05,.42,0.),vec3(a*.34,.46-.10*abs(a)+.08,.04)); s=U(s,mk(b.x-mix(.040,.055,b.y),@bfeaff,0.,.9)); s=U(s,mk(sph(k-vec3(a*.40,.28+.22*(1.-abs(a)),.06),.055),@d9f4ff,0.,.9)); } }
    return s;`, { yaw: -18, target: [0, .82, 0], pitch: 12, shadow: .5 });

  // island fox: grey back, rust-red sides, small as a cat
  M("island-fox", { fur: "@8e8890", belly: "@fff4e6", foot: "@c98a5e", paw: "@c98a5e", armC: "mix(@c47a48,@8e8890,smoothstep(.62,.80,p.y))", pad: "@ffb3a8", w: .92, tilt: -.09, R: [.58, .47, .47], cheek: [.36, -.16, .04], cheekR: [.27, .20, .26], bodyFur: .075,
    head: "mix(@958e96,@a9a2aa,smoothstep(0.,.5,q.y))",
    face: `{ float edge=.02-1.4*(a.x-.27)*(a.x-.27)-.10*smoothstep(.10,.0,a.x); hc=mix(hc,@cf7a3c,smoothstep(.17,.06,q.y-edge)*smoothstep(.16,.30,a.x)*fr); hc=mix(hc,@fff8ee,smoothstep(.0,-.07,q.y-edge)*fr); hc=mix(hc,@4a4048,smoothstep(1.05,.8,el2(a,vec2(.12,-.10),vec2(.075,.085)))*fr*.8); }`,
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.37,q.y-.44,q.z+.02),-.22); float r=.195*(1.-smoothstep(-.12,.36,e.y)*.93); S ea=mk(smax(ell(vec3(e.x,e.y-.04,e.z),vec3(.19,.31,.09)),(abs(e.x)-r)*.8,.05),mix(@c9743a,@7a5a50,smoothstep(.10,.26,e.y)),.045,0.);
      float m=smoothstep(1.,.75,el2(e.xy,vec2(0.,.0),vec2(.095,.185)))*step(0.,e.z); ea.c=mix(ea.c,@fff0e4,m); ea.f=mix(ea.f,.018,m); h=B(ea,h,.07); }`,
    muzzle: [0, -.175, .42], muzzleR: [.165, .12, .225], muzzleC: "@fffaf2", muzzleK: .10, nose: [0, -.105, .635], noseR: [.062, .048, .044], iris: "@7a4a1f", mouthAt: -.215,
    tail: tail(".10", ".235", "mix(mix(@8e8890,@a8a2aa,smoothstep(.0,.7,t.y)),@2e282e,smoothstep(.80,.88,t.y))", ".11", "1.0,1.0,.0", "1.22,-.02,-.30") });

  // bighorn sheep with two curled horns
  M("bighorn", { fur: "@b48c66", belly: "@fff4e2", foot: "@6a5240", paw: "@6a5240", pad: "@8f7460", tilt: .06, w: .98, R: [.50, .46, .46], cheek: [.24, -.18, .12], cheekR: [.25, .22, .28], bodyFur: .06, headFur: .045, head: "mix(@b48c66,@c6a17c,smoothstep(.0,.5,q.y))",
    ears: `{ vec3 k=rY(mx(q)-vec3(.53,.17,-.02),-.55); float an=atan(k.y,k.x); float rr=length(k.xy); float t=clamp((3.0-an)/5.4,0.,1.); an=an>2.6?an-6.28318:an; t=clamp((2.6-an)/5.2,0.,1.); float R=mix(.30,.235,t); float th=mix(.150,.045,t); float d=length(vec2(rr-R,k.z-.10*t))-th; d=smax(d,-(t-.0)*.0-.5,.01); S hn=mk((d+.012*sin(an*24.))*.8,mix(@d9bd8c,@a8875a,smoothstep(.0,1.,t)),0.,.22); h=B(h,hn,.03); }`,
    muzzle: [0, -.18, .42], muzzleR: [.185, .155, .22], muzzleC: "@fffaf0", nose: [0, -.10, .630], noseR: [.066, .044, .036], noseC: "@4a3a40", iris: "@c98a2c", eye: [.225, .0], eyeR: .135, mouth: "smile", mouthAt: -.25,
    tail: "s=B(s,mk(ell(p-vec3(.40,.34,-.32),vec3(.11,.13,.10)),@fff4e2,.07,0.),.05);" });

  // ---------- Golden State Reader ----------
  // saber-toothed kitten with a bone
  M("saber-cub", { fur: "@d9ae72", belly: "@fff3dc", foot: "@d9ae72", paw: "@d9ae72", pad: "@f0a898", tilt: .09, R: [.60, .47, .48], w: 1.02, hands: [.20, .54, .50],
    head: "mix(@d9ae72,@e9c58e,smoothstep(.0,.5,q.y))", bodyPaint: "s.c=mix(s.c,@a8743c,smoothstep(.25,-.05,sin(p.y*22.+abs(p.x)*6.)+.3)*smoothstep(.24,.36,abs(p.x))*.75);",
    face: `{ float st=smoothstep(.25,-.25,sin(a.x*30.+1.2)+.2)*smoothstep(.18,.28,q.y)*step(a.x,.26); hc=mix(hc,@a8743c,st*.85); float s2=smoothstep(.2,-.2,sin(q.y*34.)+.2)*smoothstep(.42,.50,a.x)*step(q.y,.18); hc=mix(hc,@a8743c,s2*.7); hc=mix(hc,@fff3dc,smoothstep(-.10,-.24,q.y)*fr); }`,
    ears: `{ vec3 e=vec3(abs(q.x)-.42,q.y-.38,q.z+.03); S ea=ear(e,vec3(.165,.165,.085),@c4955a,@fbd0bc,.045); h=B(ea,h,.06); }`,
    muzzle: [0, -.175, .41], muzzleR: [.215, .145, .185], muzzleC: "@fffaf0", nose: [0, -.09, .585], noseR: [.070, .048, .040], noseC: "@d9808a", iris: "@d98a1c", irisR: .90, mouthAt: -.205, mouthW: .06,
    tail: "s=B(s,mk(cap(p,vec3(.34,.24,-.34),vec3(.62,.46,-.30),.12,.10),@c4955a,.08,0.),.05);",
    after: `s=U(s,mk(cap(mx(q),vec3(.105,-.255,.545),vec3(.088,-.50,.580),.040,.010),@fffdf0,0.,.7)); { vec3 c=rZ(p-vec3(0.,.44,.64),1.42); float d=cap(c,vec3(0.,-.22,0.),vec3(0.,.22,0.),.058,.058); d=smin(d,length(vec3(abs(c.x)-.055,abs(c.y)-.27,c.z))-.078,.03); s=U(s,mk(d,@fff6e0,0.,.35)); }` });

  // California red-legged frog
  like("frog", "baby-frog", [["vec3 g=@74cf5c;", "vec3 g=mix(@8f8a4a,@6b6a34,smoothstep(.26,.18,strand(p*6.).x)*step(.3,p.y));"], ["vec3(.21,.28,.34)),g,", "vec3(.21,.28,.34)),@d95a45,"], ["@5fbb4c", "@d95a45"], ["mix(g,@95e376,", "mix(g,@b8b268,"], ["vec3(.10)", "vec3(.10)"], [".215),@95e376", ".215),@b8b268"], ["@2f6a34", "@4a3a20"]].filter(([a, b]) => a !== b));

  // kitten with the cap of a train conductor
  M("rail-kitten", { fur: "@9aa3b8", belly: "@ffffff", foot: "@ffffff", paw: "@ffffff", tilt: .10, R: [.59, .47, .47], w: .96, pad: "@ff9fb0",
    head: "mix(@9aa3b8,@b1b9cb,smoothstep(0.,.5,q.y))", bodyPaint: "s.c=mix(s.c,@7a839a,smoothstep(.2,-.2,sin(p.y*24.)+.2)*smoothstep(.24,.36,abs(p.x))*.8);",
    face: `{ hc=mix(hc,@ffffff,smoothstep(.0,-.12,q.y-.10*smoothstep(.12,.0,a.x))*fr); float s2=smoothstep(.2,-.2,sin(q.y*34.)+.2)*smoothstep(.42,.50,a.x)*step(q.y,.18); hc=mix(hc,@7a839a,s2*.8); }`,
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.46,q.y-.34,q.z+.02),-.42); float r=.185*(1.-smoothstep(-.10,.27,e.y)*.94); S ea=mk(smax(ell(e-vec3(0.,.02,0.),vec3(.185,.27,.085)),(abs(e.x)-r)*.8,.05),@8a93a8,.045,0.);
      float m=smoothstep(1.,.75,el2(e.xy,vec2(0.,-.01),vec2(.09,.16)))*step(0.,e.z); ea.c=mix(ea.c,@ffb9c2,m); ea.f=mix(ea.f,.015,m); h=B(ea,h,.06); }`,
    muzzle: [0, -.18, .40], muzzleR: [.18, .125, .165], muzzleC: "@ffffff", nose: [0, -.115, .565], noseR: [.050, .036, .034], noseC: "@ff8a9e", iris: "@3f8ac0", irisR: .92,
    tail: tail(".095", ".105", "mix(@9aa3b8,@7a839a,smoothstep(-.2,.2,sin(t.y*36.)))", ".06", ".92,1.05,-.06", "1.18,.0,-.30"),
    before: `{ vec3 b=p-vec3(0.,.89,.04); b=rX(b,-.12); s=U(s,mk(tor(b.xzy,.35,.060),@e5484d,0.,.2)); vec3 k=rZ(p-vec3(.20,.60,.45),.25); s=U(s,mk(box(k,vec3(.075,.15,.03),.03),mix(@e5484d,@ffffff,step(.42,abs(fract(k.y*6.)-.5))),0.,.2)); }`,
    after: `{ vec3 w=vec3(abs(q.x),q.yz); float d=9.; for(int i=-1;i<=1;i++){ float k=float(i); d=min(d,cap(w,vec3(.17,-.18+k*.028,.50),vec3(.52,-.16+k*.085,.42),.0055,.002)); } s=U(s,mk(d,@e9e2ea,0.,.2));
      vec3 c=rX(q-vec3(0.,.52,.0),-.16); float cr=cyl(c-vec3(0.,.09,0.),.325,.135,.045); s=U(s,mk(cr,@2f4a8a,0.,.25)); s=U(s,mk(tor((c-vec3(0.,.0,0.)).xzy,.325,.032),@ffc53d,0.,.8)); vec3 v=c-vec3(0.,-.035,.30); s=U(s,mk(smax(ell(v,vec3(.27,.035,.22)),-v.z-.02,.02),@22336a,0.,.7)); s=U(s,mk(cyl(rX(c-vec3(0.,.10,.325),1.5708),.075,.022,.012),@ffd23e,0.,.9)); }` }, { target: [0, 1.04, 0] });

  // spotted owl of the northern forests
  like("lassen-owl", "baby-owl", [["@8f78b8,@a48dcc", "@7a5236,@9a7150"], ["@8f78b8", "@7a5236"], ["@6f5a98", "@573822"], ["@fbeeda,@cdb0d8", "@fff4e0,@a97c56"], ["@fff3e2,@f3d9ea", "@fbead0,@d9b48c"], ["@d98a1c", "@3a2418"], ["S s=mk(bd,c,.065,0.);", "{ vec2 sv=strand(p*6.2+3.); c=mix(c,@fff4e0,smoothstep(.26,.18,sv.x)*(1.-bm)*smoothstep(1.10,1.22,q.z>0.?disc:2.)); } S s=mk(bd,c,.065,0.);"]]);

  // California condor with open wings
  G("condor", `
    float bd=smin(ell(p-vec3(0.,.56,0.),vec3(.50,.52,.46)),ell(p-vec3(0.,.98,.04),vec3(.34,.28,.32)),.16); S s=mk(bd,mix(@2c2832,@4a4454,noise(p*vec3(12.,6.,12.))),.055,0.);
    s=B(s,mk(tor(rX(p-vec3(0.,1.02,.05),-.15).xzy,.25,.115)+.02*sin(atan(p.x,p.z)*16.),@38323f,.075,0.),.05);
    { vec3 w=vec3(abs(p.x),p.yz)-vec3(.36,.86,-.14); w=rZ(rY(w,.20),-.98); float d=ell(w-vec3(-.02,.42,0.),vec3(.27,.52,.075)); for(int i=0;i<5;i++){ float k=float(i); d=smin(d,cap(w,vec3(-.12+k*.06,.66,0.),vec3(-.27+k*.135,1.02+.05*sin(k*.785),0.),.085,.016),.05); } vec3 c=mix(@38323f,@221e28,smoothstep(.5,1.,w.y)); c=mix(c,@fffaf4,smoothstep(1.06,.92,el2(w.xy,vec2(-.02,.36),vec2(.125,.33)))*step(0.,w.z)); s=B(s,mk(d*.85,c,.022,.1),.04); }
    s=B(s,bird(p,@d9a0a0,.19),.02);
    vec3 q=p-vec3(0.,1.32,.12); q=rZ(q,-.07); s=B(s,mk(ell(q,vec3(.40,.385,.37)),mix(@ff9f6a,@ffc08a,smoothstep(-.2,.3,q.y)),0.,.4),.05); s.c=mix(s.c,@f0705a,smoothstep(-.16,-.30,q.y)*step(0.,q.z)*step(.0,p.y-.95));
    s=B(s,mk(ell(q-vec3(0.,.36,-.02),vec3(.15,.045,.17)),@38323f,.05,0.),.03);
    { vec3 b=rX(q-vec3(0.,-.10,.36),.18); float u=ell(b-vec3(0.,.0,.10),vec3(.088,.074,.18)); u=smin(u,ell(b-vec3(0.,-.065,.255),vec3(.048,.085,.050)),.05); s=U(s,mk(u,mix(@fff0dc,@e8d3b8,smoothstep(.0,.3,b.z)),0.,.55)); s=U(s,mk(ell(b-vec3(0.,-.070,.06),vec3(.066,.040,.13)),@d9bfa0,0.,.4)); }
    ${eyes("q", ".195", ".045", ".262", ".108", "@b03a2c", ".86")} ${blush("q", ".30", "-.11", "@ff6f6a", ".8")} return s;`, { yaw: -10, target: [0, .98, 0], bound: [0, .95, 0, 1.9], fov: 28 });

  // a horse for "Hold your horses" and the Pony Express
  M("horse", { fur: "@b0713c", belly: "@d9a06a", foot: "@4a3228", paw: "@4a3228", pad: "@6a4a3a", tilt: -.07, w: .96, R: [.47, .48, .45], cheek: [.20, -.20, .14], cheekR: [.25, .25, .28], bodyFur: .040, headFur: .032,
    face: "hc=mix(hc,@fffaf0,smoothstep(.085,.05,abs(q.x))*smoothstep(-.12,.0,q.y)*smoothstep(.36,.26,q.y)*fr);",
    ears: `{ vec3 e=rZ(vec3(abs(q.x)-.27,q.y-.50,q.z+.02),-.10); float r=.105*(1.-smoothstep(-.06,.24,e.y)*.92); S ea=mk(smax(ell(e,vec3(.11,.24,.07)),(abs(e.x)-r)*.8,.04),@b0713c,.03,0.); ea.c=mix(ea.c,@f0b89a,smoothstep(1.,.75,el2(e.xy,vec2(0.,-.02),vec2(.055,.13)))*step(0.,e.z)); h=B(ea,h,.05);
      vec2 m=bez(q,vec3(.0,.44,.18),vec3(.10,.62,-.06),vec3(.30,.10,-.46)); h=B(h,mk(m.x-.155,@4a2c20,.13,0.),.03); h=B(h,mk(ell(rZ(q-vec3(.05,.40,.33),.25),vec3(.14,.17,.10)),@4a2c20,.10,0.),.03); }`,
    muzzle: [0, -.24, .40], muzzleR: [.225, .185, .22], muzzleC: "@e8c09a", nose: [0, -.9, 0], noseR: null, mouth: "smile", mouthAt: -.33, iris: "@4a2c18", eye: [.235, .03], eyeR: .135, blushAt: [.34, -.16],
    after: "s=paint(s,q.z<.3?9.:el2(vec2(abs(q.x),q.y),vec2(.095,-.185),vec2(.030,.040))*.03,.032,@5a3426);",
    tail: tail(".09", ".16", "@4a2c20", ".13", ".86,.20,-.02", "1.0,.92,-.40") });

  // ---------- Math Raccoon as a ranger ----------
  const ranger = (id, pose, scarf) => Studio.model(id, { pre: KIT, view: { target: [0, 1.04, 0] }, glsl: Studio.MODELS[pose].glsl.replace(/return s;\s*$/, `
    { vec3 c=rX(rZ(q-vec3(.0,.475,.02),.03),-.10); float r=length(c.xz*vec2(1.,1.04)); float brim=smax(r-.455,abs(c.y+.05*r*r)-.020,.02); s=U(s,mk(brim*.8,@b98a4e,.0,.12));
      vec3 k=c-vec3(0.,.15,0.); float cr=smin(cyl(k,.245,.16,.07),ell(k-vec3(0.,.14,0.),vec3(.20,.13,.20)),.05); float an=atan(c.x,c.z); cr+=.030*smoothstep(.25,.0,abs(abs(an)-.62)*1.2)*smoothstep(.05,.22,k.y); s=U(s,mk(cr*.85,@c99a5c,0.,.12));
      s=U(s,mk(tor((c-vec3(0.,.055,0.)).xzy,.246,.026),@6b4326,0.,.4)); vec3 st=rX(c-vec3(0.,.12,.262),-.05); s=U(s,mk(smax(length(st.xy*vec2(1.,.9))-.052,abs(st.z)-.018,.012),@ffd23e,0.,.9)); }
    ${!scarf ? "" : `{ vec3 b=rX(p-vec3(0.,.88,.05),-.14); float rg=tor(b.xzy,.345,.055); vec3 k=p-vec3(0.,.78,.42); float w=.17*smoothstep(-.18,.08,k.y); float t=smax(ell(k,vec3(.20,.18,.055)),abs(k.x)-w-.02,.02); s=U(s,mk(smin(rg,t*.8,.04),${scarf},0.,.15)); }`}
    return s;`) });
  ranger("raccoon-ranger", "raccoon-wave", "@3fae7c");
  ranger("raccoon-ranger-cheer", "raccoon-cheer", "@2f9bd6");
  ranger("raccoon-ranger-think", "raccoon-think", "@f08a3a");
  ranger("raccoon-ranger-read", "raccoon-reading", "");

  // ---------- the four book icons ----------
  const ICON = { yaw: -20, pitch: 15, target: [0, .74, 0], dist: 7.4, fov: 22, bound: [0, .78, 0, 1.7] };
  const I = (id, glsl, view) => Studio.model("icon-ca-" + id, { pre: TILE.PRE, glsl, view: Object.assign({}, ICON, view || {}) });
  // 1000 as four steps up, next to a redwood
  I("numbers", `
    S s=mk(9.,vec3(0.),0.,0.); for(int i=0;i<4;i++){ float k=float(i); float H=.27+.135*k; vec3 c=i==0?@ff6483:i==1?@ffb92b:i==2?@3fd6a0:@4dbcf5; vec3 q=p-vec3(-.80+.43*k,H,.18); s=U(s,blk(q,vec2(.200,H),c,dg(i==0?1:0,(q.xy-vec2(0.,H-.255))/.34)*.34,.036)); }
    { vec3 q=p-vec3(-.46,.0,-.34); s=U(s,mk(cap(q,vec3(0.),vec3(0.,1.,0.),.13,.08),@a4553a,0.,.1)); float d=9.; for(int i=0;i<4;i++){ float f=float(i); d=smin(d,cone(q-vec3(0.,.52+f*.27,0.),.43-f*.075,.52-f*.03,.03),.05); } s=U(s,mk(d*.85,mix(@2a8a5c,@74d28e,clamp(q.y*.55-.1,0.,1.)),.03,0.)); }
    return U(s,mk(box(p-vec3(-.04,.02,.05),vec3(1.12,.04,.62),.04),@8fdc7a,0.,.2));`, { target: [0, .78, 0] });
  // three fourths standing in the surf
  I("fractions", `
    S s=blk(p-vec3(0.,1.18,0.),vec2(.40,.36),@ff7a93,dg(3,(p.xy-vec2(0.,1.18))/.52)*.52,.060); s=U(s,mk(box(p-vec3(0.,.76,.02),vec3(.62,.052,.26),.04),@3a2e5f,0.,.5)); s=U(s,blk(p-vec3(0.,.34,0.),vec2(.40,.36),@4d9bf5,dg(4,(p.xy-vec2(0.,.34))/.52)*.52,.060));
    float w=.045*sin(p.x*6.+p.z*2.); float r=length(p.xz*vec2(1.,1.35)); s=U(s,mk(smax(r-1.08,abs(p.y-.05)-.06-w,.04)*.75,mix(@36b4e8,@ffffff,smoothstep(.05,.0,abs(r-.94-.05*sin(atan(p.x,p.z)*9.))-.035)),0.,.8));
    { vec3 q=rZ(rX(p-vec3(.74,.27,.36),-.35),-.25); float an=atan(q.x,q.y+.22); float rr=length(q.xy+vec2(0.,.22)); float d=smax(rr-.46+.02*cos(an*22.),abs(an)*.42-.40,.03); d=smax(d,abs(q.z)-.09*(1.-rr*1.4)-.035,.03); s=U(s,mk(d*.6+.012*cos(an*22.),mix(@ff9f8a,@ffe3c9,smoothstep(.1,.45,rr)),0.,.45)); }
    return s;`, { target: [0, .78, 0] });
  // protractor with one coloured angle
  I("shapes", `
    vec3 q=rX(p-vec3(0.,.24,0.),-.10); float r=length(q.xy),an=atan(q.y,q.x); float ring=smax(smax(r-.98,-(r-.62),.02),-q.y-.0,.02); float base=bx2(q.xy-vec2(0.,-.07),vec2(.98,.10),.05); float d=ex(min(ring,base),q.z,.055,.03);
    float dv=abs(fract(an/3.14159*18.+.5)-.5)/18.*3.14159*r; float big=step(.5,fract(floor(an/3.14159*18.+.5)*.5+.25)); vec3 c=mix(@ffd84a,@5a3f0c,smoothstep(.016,.009,dv)*step(mix(.88,.82,big),r)*step(.02,q.y)*step(.0,q.z)); S s=mk(d,c,0.,.65);
    float wd=ex(max(max(r-.52,-q.y),-(sin(1.0)*q.x-cos(1.0)*q.y)),q.z,.05,.02); s=U(s,mk(wd,@3fd6a0,0.,.5));
    s=U(s,mk(cap(q,vec3(0.,.0,.07),vec3(1.02,.0,.07),.050,.050),@f0415f,0.,.5)); s=U(s,mk(cap(q,vec3(0.,0.,.07),vec3(cos(1.0)*1.16,sin(1.0)*1.16,.07),.050,.050),@4d7bf5,0.,.5)); return U(s,mk(sph(q-vec3(0.,0.,.08),.095),@3a2e5f,0.,.8));`, { target: [0, .68, 0], yaw: -14 });
  // the sun of the Golden State rises out of an open book
  I("reading", `
    S s=mk(9.,vec3(0.),0.,0.); { vec3 q=p-vec3(0.,.70,-.20); float an=atan(q.x,q.y); float r=length(q.xy); s=mk(ex(length(q.xy)-.46,q.z,.10,.09),mix(@ffb01f,@ffe06a,smoothstep(-.2,.4,q.y)),0.,.6); float g=6.28318/14.; float a2=mod(an+g*.5,g)-g*.5; vec2 v=vec2(r*sin(a2),r*cos(a2)); s=U(s,mk(ex(seg(v,vec2(0.,.58),vec2(0.,.74))-.048,q.z,.05,.03),@ff9a2a,0.,.5)); }
    { vec3 b=rX(p-vec3(0.,.36,.22),-.95); vec3 bb=rY(vec3(abs(b.x),b.yz),-.30); float cv=box(bb-vec3(.52,0.,-.05),vec3(.54,.46,.032),.02),pg=box(bb-vec3(.50,0.,.03),vec3(.49,.42,.055),.03); float tx=smoothstep(.17,.11,abs(fract(b.y*8.)-.5))*step(abs(bb.x-.51),.32)*step(abs(b.y),.32); s=U(s,U(mk(cv,@3f7fe8,0.,.5),mk(pg,mix(@fffaf0,@a99bd0,tx),0.,.08))); }
    return s;`, { target: [0, .68, 0], pitch: 20 });
})();
