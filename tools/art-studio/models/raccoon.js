/*!
 * art-studio/models/raccoon.js — Math Raccoon™ and Reading Raccoon™
 * (likenesses reserved, see NOTICE.md). Keeps the mascot's marks: purple-grey
 * fur, dark mask, cream muzzle, pink ears, blush cheeks, coral bow with a
 * yellow centre.
 */
(function () {
  const FUR = "@a294bf", DARK = "@3a2e5f", CREAM = "@fff1de", PAW = "@5b4d82";

  const face = (light) => `
    { float brow=el2(a,vec2(.27,.12),vec2(.34,.23)); hc=mix(hc,${light},smoothstep(1.06,.80,brow)*fr);
      vec2 m=a-vec2(.285,-.05); m=rot(-.42)*m;                                  // mask: outer ends droop
      float k=min(length(m/vec2(.30,.185)),el2(a,vec2(0.,.015),vec2(.17,.105)));
      hc=mix(hc,${DARK},smoothstep(1.08,.92,k)*fr);
      hc=mix(hc,@6d5f94,smoothstep(1.,.6,el2(a,vec2(0.,.36),vec2(.05,.22)))*fr*.7); }`;
  const ears = (c) => `h=B(ear(vec3(abs(q.x)-.405,q.y-.44,q.z+.02),vec3(.185,.215,.095),${c},@ff9ab3,.05),h,.06);`;
  const tail = (c) => `{ vec2 t=bez(p,vec3(.18,.24,-.34),vec3(1.18,.05,-.42),vec3(.98,1.02,-.16));
      float tr=mix(.13,.215,smoothstep(0.,.55,t.y))*mix(1.,.55,smoothstep(.72,1.,t.y));
      float ring=mix(smoothstep(-.25,.25,sin(t.y*30.-1.2)),1.,smoothstep(.90,.95,t.y));
      s=B(s,mk(t.x-tr,mix(${c},@4a3d70,ring),.095,0.),.05); }`;
  const bow = `{ vec3 b=q-vec3(.435,.265,.33); b=rY(b,-.55); b=rZ(b,-.35); vec3 w=vec3(abs(b.x),b.yz);
      S bw=mk(ell(w-vec3(.115,0.,0.),vec3(.115,.088+.35*max(0.,w.x-.10),.052)),mix(@f4506f,@ff8fa6,smoothstep(-.08,.10,b.y)),0.,.32);
      s=U(s,B(bw,mk(sph(b-vec3(0.,0.,.03),.052),@ffd93d,0.,.45),.006)); }`;
  // open notebook with "1 + 1" and "2" on its pages
  const note = `{ vec3 b=p-vec3(0.,.64,.60); b=rX(b,-.42); vec3 bb=rY(vec3(abs(b.x),b.yz),-.16);
      float cover=box(bb-vec3(.215,0.,-.018),vec3(.225,.175,.016),.014), page=box(bb-vec3(.205,0.,.010),vec3(.20,.155,.016),.010);
      vec2 u=b.xy; float ink=min(seg(u,vec2(-.33,-.055),vec2(-.33,.055)),seg(u,vec2(-.11,-.055),vec2(-.11,.055)));
      ink=min(ink,min(seg(u,vec2(-.26,0.),vec2(-.18,0.)),seg(u,vec2(-.22,-.04),vec2(-.22,.04))));
      float two=min(arcD(u,vec2(.21,.030),.042,1.75,1.),min(seg(u,vec2(.245,.008),vec2(.165,-.072)),seg(u,vec2(.165,-.072),vec2(.26,-.072))));
      vec3 pc=mix(@fffaf0,@3a2e5f,smoothstep(.013,.009,ink)); pc=mix(pc,@f4506f,smoothstep(.014,.010,two));
      s=U(s,U(mk(cover,@ff6f8b,0.,.35),mk(page,pc,0.,.08))); }`;
  const cheerEyes = `s=paint(s,q.z<.2?9.:arcD(vec2(abs(q.x)-.255,q.y),vec2(0.,-.115),.095,1.2,1.),.034,@ffffff);`;

  const base = { fur: FUR, belly: CREAM, head: `mix(${FUR},@b0a4d0,smoothstep(.1,.5,q.y))`, face: face("@ece4f6"), ears: ears(FUR), tail: tail("@b9add6"),
    paw: PAW, foot: "@7565a0", armC: FUR, R: [.615, .51, .50], cheek: [.34, -.17, .08], cheekR: [.28, .24, .30], blushAt: [.42, -.24],
    muzzle: [0, -.195, .40], muzzleR: [.225, .165, .205], muzzleC: CREAM, nose: [0, -.115, .605], noseR: [.076, .055, .05], noseC: "@2a1f45",
    mouthAt: -.235, mouthW: .058, ink: DARK, eye: [.25, -.03], eyeR: .146, iris: "@8f5a34", after: bow };
  const pose = {
    happy: {},
    cheer: { handsL: [.83, 1.12, .20], handsR: [.83, 1.12, .20], tilt: 0, pitch: .05, mouth: "open", eyes: false, after: bow + cheerEyes },
    think: { hands: [.27, .56, .44], tilt: .12, look: [.06, .32], after: bow + note },
    wave: { handsR: [.86, 1.10, .26], tilt: .09, mouth: "open" },
  };
  Object.keys(pose).forEach((e) => Studio.model("raccoon-" + e, { pre: KIT, glsl: animal(Object.assign({}, base, pose[e])) }));

  // Head only: logo, section heading, number-line marker
  Studio.model("raccoon-head", { pre: KIT, view: { shadow: 0, yaw: -8, pitch: 3, target: [0, 1.25, 0], bound: [0, 1.3, 0, 1.1] },
    glsl: animal(Object.assign({}, base, { tilt: 0, tail: "", look: [-.06, .04] })).replace(/s=B\(s,h,\.07\);/, "s=h;") });

  // Reading Raccoon: the uncle. Greyer fur, pale brows, dark round spectacles,
  // violet bow tie, violet book.
  const RF = "@a79dbb";
  Studio.model("raccoon-reading", { pre: KIT, glsl: animal(Object.assign({}, base, { fur: RF, armC: RF, head: `mix(${RF},@c6bcd6,smoothstep(.1,.5,q.y))`,
    face: face("@f3eefa"), foot: "@7f7399", ears: ears(RF), tail: tail("@c6bcd6"), hands: [.29, .50, .47], tilt: -.05, look: [-.12, -.06],
    before: `{ vec3 b=p-vec3(0.,.865,.445); vec3 w=vec3(abs(b.x),b.yz); S t=mk(ell(w-vec3(.10,0.,0.),vec3(.10,.05+.32*max(0.,w.x-.07),.045)),@6e5bd1,0.,.35);
      s=U(s,B(t,mk(sph(b-vec3(0.,0.,.02),.042),@ffd93d,0.,.45),.006)); }`,
    after: `s=U(s,glasses(q,vec3(.25,-.03,.545),.178,@3a2e5f));
      { vec3 b=p-vec3(0.,.50,.62); b=rX(b,-.62); vec3 bb=rY(vec3(abs(b.x),b.yz),-.20);
        float cover=box(bb-vec3(.235,0.,-.020),vec3(.245,.18,.018),.014), page=box(bb-vec3(.222,0.,.014),vec3(.215,.158,.020),.012);
        float ln=abs(fract(b.y*17.)-.5); float tx=smoothstep(.17,.11,ln)*step(abs(bb.x-.22),.15)*step(abs(b.y),.12);
        s=U(s,U(mk(cover,@6e5bd1,0.,.35),mk(page,mix(@fffaf0,@b9a9d6,tx),0.,.08))); }` })) });
})();
