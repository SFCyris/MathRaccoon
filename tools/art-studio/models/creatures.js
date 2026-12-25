/*!
 * art-studio/models/creatures.js — birds, bugs, reptiles and the paper crane.
 */
(function () {
  const M = (id, glsl, view, pre) => Studio.model(id, { pre: KIT + (pre || ""), glsl, view });
  const eyes = (sp, x, y, z, r, iris, o = {}) => `{ vec3 e=side(${sp},vec3(${x},${y},${z})); s=U(s,eye(rY(e,${sp}.x<0.?-${o.out || ".12"}:${o.out || ".12"}),${r},${iris},vec2(${o.look || "-.16,.05"}),${o.ir || ".88"},@fffdfb)); }`;
  const blush = (sp, x, y, c = "@ff8fa8", amt = ".8", r = ".105,.07") => `if(${sp}.z>0.) s.c=mix(s.c,${c},smoothstep(1.,.2,el2(vec2(abs(${sp}.x),${sp}.y),vec2(${x},${y}),vec2(${r})))*${amt});`;
  const smile = (sp, y, r, w, c, minz = ".2") => `s=paint(s,${sp}.z<${minz}?9.:arcD(${sp}.xy,vec2(0.,${y}),${r},1.0,-1.),${w},${c});`;
  const beak = (sp, y, z, r, c) => `{ vec3 b=${sp}-vec3(0.,${y},${z}); float u=ell(b-vec3(0.,.012,0.),vec3(${r})); float l=ell(b-vec3(0.,-.030,-.02),vec3(${r})*vec3(.78,.62,.80)); s=U(s,mk(u,${c},0.,.5)); s=U(s,mk(l,${c}*.72,0.,.4)); }`;
  const antenna = (sp, x0, y0, x1, y1, c, tip, r = ".055", e = "0.") => `{ vec2 b=bez(mx(${sp}),vec3(${x0},${y0},.08),vec3(${x0},${y1},.10),vec3(${x1},${y1},.16)); s=U(s,mk(b.x-.018,${c},0.,.3)); S t=mk(sph(mx(${sp})-vec3(${x1},${y1},.16),${r}),${tip},0.,.6); t.e=${e}; s=B(s,t,.02); }`;

  M("baby-owl", `
    float bd=smin(ell(p-vec3(0.,.62,0.),vec3(.60,.62,.52)),ell(p-vec3(0.,1.14,0.),vec3(.60,.50,.50)),.20);
    vec3 c=mix(@8f78b8,@a48dcc,smoothstep(.4,1.6,p.y));
    float bm=smoothstep(1.06,.92,el2(p.xy,vec2(0.,.52),vec2(.40,.44)))*step(0.,p.z);
    float row=floor(p.y*8.); vec2 g=vec2(fract(p.x*7.+.5*mod(row,2.))-.5,fract(p.y*8.)-.5); float sc=smoothstep(.10,.02,abs(length(g*vec2(1.,.8)-vec2(0.,.45))-.42));
    c=mix(c,mix(@fbeeda,@cdb0d8,sc*.8),bm);
    vec3 q=p-vec3(0.,1.16,0.); q=rZ(q,.06); vec2 a=vec2(abs(q.x),q.y);
    float disc=el2(a,vec2(.235,.02),vec2(.265,.275)); if(q.z>0.){ c=mix(c,@6f5a98,smoothstep(1.16,1.04,disc)); c=mix(c,mix(@fff3e2,@f3d9ea,smoothstep(.4,1.,disc)),smoothstep(1.03,.93,disc)); }
    S s=mk(bd,c,.065,0.);
    { vec3 e=rZ(vec3(abs(q.x)-.40,q.y-.44,q.z-.04),-.55); float r=.13*(1.-smoothstep(-.10,.26,e.y)*.95); s=B(s,mk(smax(ell(e,vec3(.14,.27,.09)),(abs(e.x)-r)*.8,.05),@8f78b8,.055,0.),.07); }
    { vec3 w=rZ(vec3(abs(p.x)-.58,p.y-.62,p.z-.03),-.14); float d=ell(w,vec3(.13,.42,.30)); s=B(s,mk(d,mix(@6f5a98,@8f78b8,smoothstep(-.25,.25,w.y+.05*sin(w.z*24.))),.055,0.),.04); }
    s=B(s,bird(p,@f7a83c,.20),.02);
    ${eyes("q", ".235", ".02", ".385", ".185", "@d98a1c", { ir: ".80" })}
    { vec3 b=q-vec3(0.,-.10,.50); b=rX(b,.35); s=U(s,mk(smax(ell(b,vec3(.068,.115,.085)),-b.y-.10,.02),@f7a83c,0.,.6)); }
    ${blush("q", ".40", "-.25")} return s;`);

  M("baby-duckling", `
    float bd=smin(ell(p-vec3(0.,.42,-.02),vec3(.52,.42,.50)),ell(p-vec3(0.,.50,-.36),vec3(.26,.26,.30)),.16);
    S s=mk(bd,mix(@ffd23e,@ffe885,smoothstep(1.1,.6,el2(p.xy,vec2(0.,.40),vec2(.34,.34)))*step(0.,p.z)),.085,0.);
    vec3 q=p-vec3(0.,1.12,.08); q=rZ(q,-.09); q=rX(q,0.);
    s=B(s,mk(ell(q,vec3(.53,.49,.48)),mix(@ffd23e,@ffe066,smoothstep(-.2,.4,q.y)),.072,0.),.10);
    { float d=9.; for(int i=-1;i<=1;i++){ float k=float(i); vec2 b=bez(q,vec3(k*.03,.44,0.),vec3(k*.06,.64,-.02),vec3(k*.13+.03,.66,.08)); d=min(d,b.x-mix(.030,.012,b.y)); } s=B(s,mk(d,@ffd23e,.03,0.),.04); }
    { vec3 w=rZ(vec3(abs(p.x)-.50,p.y-.50,p.z+.02),-.50); s=B(s,mk(ell(w,vec3(.11,.27,.23)),@ffc21f,.065,0.),.04); }
    { vec3 f=vec3(abs(p.x)-.22,p.y-.045,p.z-.44); f=rY(f,-.25); float w=.145+.02*cos(atan(f.x,f.z)*9.); s=U(s,mk(smax(length(f.xz*vec2(1.,.85))-w,abs(f.y)-.030,.03)*.8,@ff8f2e,0.,.35)); }
    { vec3 b=q-vec3(0.,-.115,.52); float u=ell(b-vec3(0.,.02,0.),vec3(.175,.055+.03*smoothstep(.16,0.,b.x*b.x*6.),.17)); float l=ell(b-vec3(0.,-.045,-.02),vec3(.130,.040,.13)); s=U(s,mk(u,@ff9a2e,0.,.5)); s=U(s,mk(l,@e87418,0.,.4)); }
    ${eyes("q", ".235", ".03", ".355", ".130", "@4a2d1c", { ir: ".95" })} ${blush("q", ".37", "-.13", "@ff9a6a")} return s;`);

  M("baby-penguin", `
    float bd=smin(ell(p-vec3(0.,.54,0.),vec3(.54,.54,.48)),ell(p-vec3(0.,1.16,.03),vec3(.53,.47,.46)),.16);
    vec3 q=p-vec3(0.,1.18,.03); q=rZ(q,.06); vec2 a=vec2(abs(q.x),q.y);
    vec3 c=mix(@9aa6bd,@34405c,smoothstep(.74,.86,p.y)); c=mix(c,@fbfdff,smoothstep(1.06,.90,el2(p.xy,vec2(0.,.46),vec2(.38,.40)))*step(0.,p.z));
    float fm=min(el2(a,vec2(.20,-.02),vec2(.235,.265)),el2(a,vec2(.0,-.12),vec2(.22,.16))); c=mix(c,@fbfdff,smoothstep(1.06,.92,fm)*step(0.,q.z));
    S s=mk(bd,c,.062,0.);
    { vec3 w=rZ(vec3(abs(p.x)-.60,p.y-.56,p.z-.02),-.42); s=B(s,mk(ell(w,vec3(.085,.33,.17)),mix(@7f8ca8,@5b6785,smoothstep(.0,-.3,w.y)),.04,0.),.05); }
    { vec3 f=vec3(abs(p.x)-.22,p.y-.055,p.z-.36); f=rY(f,-.25); s=U(s,mk(ell(f,vec3(.15,.065,.20))+.010*cos(atan(f.x,f.z+.1)*9.),@ff9f3a,0.,.35)); }
    ${beak("q", "-.085", ".475", ".082,.050,.105", "@ff9f3a")}
    ${eyes("q", ".225", ".02", ".335", ".128", "@3a4a7a", { ir: ".93" })} ${blush("q", ".345", "-.16")}
    { vec3 k=p-vec3(0.,.83,.05); s=U(s,mk(tor(rX(k,-.10).xzy,.435,.075)+.008*sin(atan(k.x,k.z)*46.),mix(@ff6f8b,@fff0f3,smoothstep(-.1,.1,sin(atan(k.x,k.z)*11.))),.0,.05));
      vec3 e=rZ(p-vec3(.20,.62,.50),.12); s=U(s,mk(box(e,vec3(.075,.17,.035),.03)+.006*sin(e.x*110.),mix(@ff6f8b,@fff0f3,smoothstep(-.1,.1,sin(e.y*36.))),0.,.05)); } return s;`);

  M("baby-pigeon", `
    float bd=smin(ell(rX(p-vec3(0.,.52,-.06),-.25),vec3(.50,.48,.56)),ell(p-vec3(0.,1.12,.10),vec3(.46,.44,.43)),.24);
    vec3 q=p-vec3(0.,1.16,.10); q=rZ(q,-.08);
    float neck=band(p.y,.74,.92,.06); vec3 ir=mix(@2fae8f,@9a5fd0,.5+.5*sin(p.x*9.+p.y*16.+p.z*5.));
    vec3 c=mix(@a9b4cc,@8794b4,smoothstep(.85,1.0,p.y)); c=mix(c,@d8dfec,smoothstep(1.05,.8,el2(p.xy,vec2(0.,.40),vec2(.32,.32)))*step(0.,p.z)); c=mix(c,ir,neck*.85);
    S s=mk(bd,c,.055,0.);
    { vec3 w=rZ(rX(vec3(abs(p.x)-.48,p.y-.55,p.z+.12),-.35),-.10); float d=ell(w,vec3(.12,.31,.42)); s=B(s,mk(d,mix(@9aa7c4,@4a5472,max(band(w.z,-.24,-.16,.015),band(w.z,-.06,.02,.015))),.045,0.),.04); }
    { vec3 t=rX(p-vec3(0.,.34,-.66),.55); s=B(s,mk(box(t,vec3(.19,.045,.26),.04),mix(@8794b4,@4a5472,smoothstep(-.10,-.16,t.z)),.03,0.),.08); }
    s=B(s,bird(p,@ff8f9f,.18),.02);
    ${beak("q", "-.085", ".455", ".060,.048,.120", "@6b6478")} { vec3 b=q-vec3(0.,-.035,.445); s=U(s,mk(ell(mx(b)-vec3(.026,0.,0.),vec3(.036,.028,.045)),@fff4f0,0.,.2)); }
    ${eyes("q", ".215", ".04", ".305", ".122", "@f08a2c", { ir: ".84" })} ${blush("q", ".32", "-.13")} return s;`);

  M("friend-sparrow", `
    float bd=smin(ell(p-vec3(0.,.50,-.04),vec3(.50,.48,.50)),ell(p-vec3(0.,1.08,.06),vec3(.48,.44,.44)),.22);
    vec3 q=p-vec3(0.,1.12,.06); q=rZ(q,.09); vec2 a=vec2(abs(q.x),q.y);
    vec3 c=mix(@b98a62,@a06a42,smoothstep(.9,1.3,p.y)); c=mix(c,@fbeedd,smoothstep(1.06,.86,el2(p.xy,vec2(0.,.44),vec2(.36,.38)))*step(0.,p.z));
    c=mix(c,@fbeedd,smoothstep(1.06,.9,el2(a,vec2(.25,-.12),vec2(.22,.17)))*step(0.,q.z)); c=mix(c,@7a4e34,smoothstep(1.06,.9,el2(a,vec2(.40,-.10),vec2(.075,.065)))*step(0.,q.z));
    S s=mk(bd,c,.058,0.);
    { vec3 w=rZ(vec3(abs(p.x)-.50,p.y-.52,p.z+.04),-.22); s=B(s,mk(ell(w,vec3(.11,.33,.30)),mix(@8a5a3a,@e0b48c,smoothstep(.3,.7,sin(w.y*26.+abs(w.z)*8.))),.045,0.),.04); }
    { vec3 t=rX(p-vec3(0.,.46,-.62),-.30); s=B(s,mk(box(t,vec3(.13,.035,.26),.03),@8a5a3a,.03,0.),.07); }
    s=B(s,bird(p,@d98a5a,.18),.02);
    ${beak("q", "-.085", ".475", ".066,.052,.095", "@f0b04a")} ${eyes("q", ".22", ".04", ".325", ".122", "@3f2a1c", { ir: ".95" })}
    { vec3 b=rX(p-vec3(0.,.50,.56),-.42); vec3 bb=rY(vec3(abs(b.x),b.yz),-.18); float cv=box(bb-vec3(.175,0.,-.016),vec3(.185,.14,.014),.012),pg=box(bb-vec3(.165,0.,.010),vec3(.162,.122,.016),.010); float tx=smoothstep(.17,.11,abs(fract(b.y*20.)-.5))*step(abs(bb.x-.165),.11)*step(abs(b.y),.085);
      s=U(s,U(mk(cv,@b78af0,0.,.35),mk(pg,mix(@fffaf0,@b9a9d6,tx),0.,.08))); } return s;`);

  M("baby-turtle", `
    vec3 w=p-vec3(0.,.42,-.22); float dome=smax(ell(w,vec3(.74,.66,.72)),-w.y-.02,.06);
    // hexagon plates
    vec2 u=vec2(atan(w.x,w.z+.001),0.); vec3 n=normalize(w/vec3(.74,.66,.72)); vec2 hx=n.xz/(1.+n.y)*3.1; vec2 r=vec2(1.,1.732); vec2 ha=mod(hx,r)-r*.5, hb=mod(hx-r*.5,r)-r*.5; vec2 hg=dot(ha,ha)<dot(hb,hb)?ha:hb; hg=abs(hg); float he=.5-max(dot(hg,normalize(r)),hg.x);
    vec3 sc=mix(@2c7a5c,mix(@3fae7c,@8ce0a4,smoothstep(.05,.45,he)),smoothstep(.02,.07,he)); S s=mk(dome-.022*smoothstep(.0,.12,he),sc,0.,.42);
    s=B(s,mk(tor((w-vec3(0.,-.01,0.)).xzy*vec3(1.,1.02,1.),.70,.070),@f2d08a,0.,.35),.02);
    vec3 skin=@93d874; s=B(s,mk(ell(p-vec3(0.,.33,-.18),vec3(.60,.17,.60)),@f7e6b0,0.,.2),.02);
    { vec3 f=vec3(abs(p.x)-.50,p.y-.17,abs(p.z+.12)-.40); s=B(s,mk(ell(f,vec3(.17,.20,.18)),skin,0.,.25),.05); }
    s=B(s,mk(cap(p,vec3(0.,.42,.30),vec3(0.,.70,.52),.19,.19),skin,0.,.25),.05);
    vec3 q=p-vec3(0.,.96,.62); q=rZ(q,-.08); s=B(s,mk(ell(q,vec3(.45,.41,.40)),mix(skin,@b4ec92,smoothstep(-.1,.3,q.y)),0.,.25),.08);
    ${smile("q", "-.10", ".115", ".0135", "@2f5a3a")} ${blush("q", ".30", "-.10", "@ff9f8f", ".75")}
    ${eyes("q", ".195", ".05", ".275", ".122", "@5a3a1f", { ir: ".92" })}
    s=paint(s,q.z<.2?9.:length(vec2(abs(q.x)-.028,q.y+.045)),.011,@2f5a3a); return s;`, { yaw: -26, target: [0, .72, 0] });

  M("baby-frog", `
    S s=mk(smax(smax(length((p-vec3(0.,.04,.10)).xz)-1.02,abs(p.y-.04)-.035,.03),-smax(abs(p.x+.62*(p.z-.10))-.16*(p.z-.1),-(p.z-.45),.02),.03),mix(@3f9a58,@6fc774,smoothstep(.03,.0,abs(fract(atan(p.x,p.z-.1)*2.5)-.5)-.02)*.6+.2),0.,.35);
    vec3 o=p-vec3(0.,.07,0.); vec3 g=@74cf5c;
    S b=mk(ell(o-vec3(0.,.42,0.),vec3(.50,.42,.44)),mix(g,@f3f7c4,smoothstep(1.08,.88,el2(o.xy,vec2(0.,.38),vec2(.34,.34)))*step(0.,o.z)),0.,.38);
    b=B(b,mk(ell(rZ(vec3(abs(o.x)-.50,o.y-.24,o.z-.04),.35),vec3(.21,.28,.34)),g,0.,.38),.05);
    { vec3 f=vec3(abs(o.x)-.46,o.y-.05,o.z-.36); float d=ell(f,vec3(.15,.05,.16)); for(int i=-1;i<=1;i++){ float a=float(i)*.55; d=smin(d,sph(f-vec3(sin(a)*.17,0.,cos(a)*.17),.052),.03); } b=B(b,mk(d,@5fbb4c,0.,.38),.03); }
    { vec2 a=bez(mx(o),vec3(.32,.56,.24),vec3(.36,.34,.40),vec3(.17,.10,.48)); b=B(b,mk(a.x-.075,g,0.,.38),.04); vec3 h=mx(o)-vec3(.17,.06,.50); float d=9.; for(int i=-1;i<=1;i++) d=min(d,sph(h-vec3(float(i)*.062,-.01,.045-abs(float(i))*.02),.040)); b=B(b,mk(d,g,0.,.38),.03); }
    vec3 q=o-vec3(0.,1.0,.06); q=rZ(q,.06); S h=mk(ell(q,vec3(.62,.41,.46)),mix(g,@95e376,smoothstep(-.1,.4,q.y)),0.,.38);
    h=B(h,mk(sph(vec3(abs(q.x)-.33,q.y-.31,q.z-.10),.215),@95e376,0.,.38),.07); h.c=mix(h.c,@f3f7c4,smoothstep(-.12,-.26,q.y)*step(0.,q.z));
    s=U(s,B(b,h,.05)); ${smile("q", ".04", ".235", ".0155", "@2f6a34", ".1")} ${blush("q", ".42", "-.09", "@ff9a8f", ".85")}
    { vec3 e=side(q,vec3(.33,.335,.175)); s=U(s,eye(rY(e,q.x<0.?-.10:.10),.168,@d99a1c,vec2(-.16,.02),.84,@fffdfb)); }
    s=paint(s,q.z<.2?9.:length(vec2(abs(q.x)-.035,q.y-.055)),.011,@2f6a34);
    { vec3 f=p-vec3(.70,.12,.52); float an=atan(f.x,f.z); float pd=ell(f-vec3(0.,.05,0.),vec3(.16,.10,.16)); pd=smax(pd,-ell(f-vec3(0.,.13,0.),vec3(.13,.12,.13)),.01)+.014*cos(an*7.); s=U(s,mk(pd*.7,mix(@ffb3d0,@fff0f6,smoothstep(.0,.14,f.y)),0.,.2)); s=U(s,mk(sph(f-vec3(0.,.055,0.),.05),@ffd23e,0.,.3)); } return s;`, { target: [0, .85, 0] });

  M("baby-ladybug", `
    vec3 w=p-vec3(0.,.46,-.20); float dome=smax(ell(w,vec3(.76,.72,.76)),-w.y-.12,.10); float gap=abs(w.x)-.012-.05*smoothstep(.0,-.9,w.z);
    float sp=9.; sp=min(sp,length(vec3(abs(w.x)-.36,w.y-.50,w.z-.20))-.150); sp=min(sp,length(vec3(abs(w.x)-.62,w.y-.22,w.z-.22))-.140); sp=min(sp,length(vec3(abs(w.x)-.40,w.y-.50,w.z+.32))-.150); sp=min(sp,length(vec3(abs(w.x)-.68,w.y-.20,w.z+.24))-.13);
    vec3 c=mix(@2b2230,@f0383f,smoothstep(-.006,.008,sp)); c=mix(@2b2230,c,smoothstep(.0,.012,gap)); S s=mk(dome,c,0.,.88);
    s=B(s,mk(ell(p-vec3(0.,.36,-.18),vec3(.62,.24,.62)),@2b2230,0.,.4),.02);
    { vec3 f=p; f.z=abs(p.z+.10)-.32; f.x=abs(p.x)-.52; s=B(s,mk(ell(f-vec3(0.,.13,0.),vec3(.115,.145,.13)),@3a2f42,0.,.5),.04); }
    vec3 q=p-vec3(0.,.76,.52); q=rZ(q,-.07); s=B(s,mk(ell(q,vec3(.50,.45,.42)),@3a2f42,0.,.35),.02);
    s.c=mix(s.c,@ffe9dc,smoothstep(1.05,.93,min(el2(vec2(abs(q.x),q.y),vec2(.17,-.02),vec2(.235,.27)),el2(q.xy,vec2(0.,-.13),vec2(.28,.19))))*step(.05,q.z));
    ${antenna("q", ".15", ".38", ".30", ".66", "@3a2f42", "@f0383f", ".062")}
    ${smile("q", "-.12", ".10", ".0135", "@3a2f42")} ${blush("q", ".29", "-.14", "@ff8a90", ".85")}
    ${eyes("q", ".185", ".02", ".30", ".132", "@4a2d3a", { ir: ".94" })} return s;`, { yaw: -26, target: [0, .72, 0] });

  M("baby-bee", `
    vec3 o=p-vec3(0.,.16,0.); vec3 w=rX(o-vec3(0.,.50,-.20),.16);
    float d=ell(w,vec3(.52,.50,.62)); S s=mk(d,mix(@ffc928,@3a2a33,smoothstep(-.15,.15,sin(w.z*13.+1.2))),.065,0.);
    s=B(s,mk(cone(rX(w-vec3(0.,0.,-.58),1.57)*vec3(1.,1.,1.),.07,.18,.01),@3a2a33,0.,.6),.03);
    { vec3 f=vec3(abs(o.x)-.24,o.y-.02,o.z-.14); s=B(s,mk(ell(f,vec3(.085,.12,.095)),@3a2a33,0.,.5),.03); }
    vec3 q=o-vec3(0.,.92,.26); q=rZ(q,.08); s=B(s,mk(ell(q,vec3(.53,.48,.46)),mix(@ffc928,@ffdc62,smoothstep(-.1,.4,q.y)),.055,0.),.06);
    s=B(s,arm(vec3(abs(o.x),o.y,o.z-.10)*1.25,vec3(.20,.66,.46),@3a2a33,@3a2a33,0.),.03);
    { vec3 v=vec3(abs(o.x),o.yz)-vec3(.30,.96,-.34); v=rZ(rY(v,.55),-.72); float a=ell(v-vec3(0.,.38,0.),vec3(.25,.42,.030)); vec3 v2=rZ(v,-.62); float b=ell(v2-vec3(0.,.24,0.),vec3(.17,.27,.028)); float wd=min(a,b); float vein=min(abs(v.x),min(abs(v.x-.30*v.y*.6),abs(v.x+.30*v.y*.6))); s=U(s,mk(wd*.8,mix(@a9d8f7,@e9f8ff,smoothstep(.006,.022,vein)),0.,.85)); }
    ${antenna("q", ".14", ".42", ".30", ".72", "@3a2a33", "@3a2a33", ".055")}
    ${smile("q", "-.13", ".105", ".0145", "@4a2f22")} ${blush("q", ".36", "-.15", "@ff9a6a", ".85")}
    ${eyes("q", ".225", ".0", ".335", ".138", "@4a2d1c", { ir: ".94" })} return s;`, { target: [0, .98, 0] });

  M("baby-butterfly", `
    vec3 o=p-vec3(0.,.10,0.); S s=mk(ell(o-vec3(0.,.44,0.),vec3(.27,.44,.26)),mix(@8f7bf0,@b9a6ff,smoothstep(-.15,.15,sin(o.y*20.))),.05,0.);
    { vec3 f=vec3(abs(o.x)-.12,o.y-.03,o.z-.16); s=B(s,mk(ell(f,vec3(.085,.075,.13)),@7a64dd,.0,.3),.03); }
    { vec3 v=vec3(abs(o.x),o.yz)-vec3(.14,.62,-.10); v=rY(v,.24);
      vec2 u=v.xy; float A=el2(rot(-.55)*(u-vec2(.50,.42)),vec2(0.),vec2(.52,.40)), Bq=el2(rot(.45)*(u-vec2(.40,-.24)),vec2(0.),vec2(.38,.30)); float a2=(A-1.)*.40, b2=(Bq-1.)*.30; float w2=smin(a2,b2,.05); float wd=smax(w2,abs(v.z)-.022,.02);
      vec3 c=mix(@ff7fb0,@ffc24f,smoothstep(.2,.95,length(u)*.95)); c=mix(c,@6fc9f7,smoothstep(.02,-.02,b2-a2)*.0+smoothstep(-.02,.06,-u.y)*.92); c=mix(c,@4a3a7a,smoothstep(-.052,-.036,w2));
      c=mix(c,@fffaf0,smoothstep(.062,.050,min(length(u-vec2(.62,.55)),length(u-vec2(.42,.62))+.018))); c=mix(c,@fff3a8,smoothstep(.092,.080,length(u-vec2(.44,-.26)))); c=mix(c,@ffffff,smoothstep(.024,.016,min(length(u-vec2(.94,.62)),min(length(u-vec2(.86,.80)),length(u-vec2(.70,-.36))))));
      s=U(s,mk(wd*.75,c,0.,.45)); }
    vec3 q=o-vec3(0.,1.08,.06); q=rZ(q,-.07); s=B(s,mk(ell(q,vec3(.47,.43,.42)),mix(@b9a6ff,@d2c5ff,smoothstep(-.1,.35,q.y)),.045,0.),.06);
    ${antenna("q", ".12", ".38", ".32", ".68", "@4a3a7a", "@ff7fb0", ".055")}
    ${smile("q", "-.12", ".095", ".0135", "@4a3a7a")} ${blush("q", ".31", "-.14", "@ff7fa8", ".9")}
    ${eyes("q", ".20", ".0", ".305", ".128", "@6a4ab0", { ir: ".92" })} return s;`, { yaw: -12 });

  M("baby-lantern-bug", `
    vec3 o=p-vec3(0.,.08,0.); vec3 w=o-vec3(0.,.44,-.04); float d=ell(w,vec3(.44,.46,.42)); float lit=smoothstep(.10,-.06,w.y+.03*sin(atan(w.x,w.z)*10.));
    S s=mk(d-.012*smoothstep(-.2,.2,sin(w.y*34.))*lit,mix(@5b34a8,@ffd23e,lit),0.,.55); s.e=lit*mix(.30,.62,smoothstep(.05,-.30,w.y));
    { vec3 f=vec3(abs(o.x)-.20,o.y-.0,o.z-.16); s=B(s,mk(ell(f,vec3(.10,.085,.15)),@4c2a94,0.,.5),.03); }
    s=B(s,arm(vec3(abs(o.x),o.y+.06,o.z)*1.12,vec3(.44,.70,.40),@4c2a94,@4c2a94,0.),.03);
    { vec3 v=vec3(abs(o.x),o.yz)-vec3(.22,.74,-.26); v=rZ(rY(v,.45),-1.00); float a=ell(v-vec3(0.,.40,0.),vec3(.23,.44,.030)); float vein=min(abs(v.x),min(abs(v.x-.22*v.y),abs(v.x+.22*v.y))); s=U(s,mk(a*.8,mix(@8f6fe0,@d5c4ff,smoothstep(.006,.022,vein)),0.,.8)); }
    vec3 q=o-vec3(0.,1.12,.06); q=rZ(q,.09); s=B(s,mk(ell(q,vec3(.52,.47,.46)),mix(@6a42bd,@8a63dd,smoothstep(-.1,.4,q.y)),0.,.45),.04);
    ${antenna("q", ".14", ".42", ".32", ".72", "@4c2a94", "@ffe27a", ".072", ".55")}
    ${smile("q", "-.13", ".105", ".0150", "@ffe9a8")} ${blush("q", ".36", "-.15", "@ff7fb0", ".8")}
    ${eyes("q", ".22", ".0", ".335", ".140", "@d99a1c", { ir: ".84" })} return s;`);

  M("baby-bookworm", `
    vec3 b=rX(p-vec3(0.,.24,.18),-1.02); vec3 bb=rY(vec3(abs(b.x),b.yz),-.16);
    float cv=box(bb-vec3(.46,0.,-.05),vec3(.48,.42,.030),.025), pg=box(bb-vec3(.44,0.,.030),vec3(.43,.38,.060),.03); float edge=smoothstep(-.4,.4,sin(bb.z*260.))*step(.0,.40-abs(bb.x-.44)+.03);
    float tx=smoothstep(.17,.11,abs(fract(b.y*10.)-.5))*step(abs(bb.x-.46),.27)*step(abs(b.y),.30)*step(.07,bb.z);
    S s=U(mk(cv,@6e5bd1,0.,.45),mk(pg,mix(mix(@fffaf0,@e6dac8,edge*step(bb.z,.075)),@a99bd0,tx),0.,.08));
    // body segments rising out of the page
    vec3 g=@8fdc6c; float d=9.; vec3 cc=g; for(int i=0;i<4;i++){ float k=float(i); vec3 c=vec3(.10*sin(k*1.4+.6),.34+k*.20,-.02+.03*k); float r=.225-.010*k; float e=sph(p-c,r); if(e<d+.03) cc=mix(g,@bdf08a,mod(k,2.)*.8); d=smin(d,e,.045); }
    s=U(s,mk(d,cc,.018,.1));
    vec3 q=p-vec3(.02,1.26,.10); q=rZ(q,-.08); s=B(s,mk(ell(q,vec3(.47,.44,.42)),mix(g,@b2ee90,smoothstep(-.1,.35,q.y)),.018,.1),.04);
    ${antenna("q", ".12", ".38", ".26", ".62", "@5fae48", "@ffb03a", ".058")}
    ${smile("q", "-.13", ".10", ".0135", "@2f6a34")} ${blush("q", ".32", "-.16", "@ff9a8f", ".85")}
    ${eyes("q", ".20", ".0", ".30", ".124", "@5a3a1f", { ir: ".92" })} s=U(s,glasses(q,vec3(.20,.0,.445),.158,@e0483f)); return s;`, { target: [0, .95, 0] });

  M("baby-paper-crane", `
    vec3 o=rY(p-vec3(0.,.02,0.),.62); vec3 m=vec3(o.xy,abs(o.z)); vec3 pk=@ffb8d2, pd=@f58fb4, pl=@ffdcea;
    // body: a folded diamond
    S s=mk(tri(m,vec3(-.42,.30,.0),vec3(.42,.30,.0),vec3(.0,.62,.20)),pd,0.,.12);
    s=U(s,mk(tri(m,vec3(-.42,.30,0.),vec3(-.24,.66,.03),vec3(.0,.62,.20)),pk,0.,.12)); s=U(s,mk(tri(m,vec3(.42,.30,0.),vec3(.24,.66,.03),vec3(.0,.62,.20)),pk,0.,.12));
    s=U(s,mk(tri(m,vec3(-.25,.64,.03),vec3(.25,.64,.03),vec3(.0,.90,.02)),pl,0.,.12));
    // wings, printed with lines of the poem
    { vec3 A=vec3(-.30,.60,.07),Bp=vec3(.30,.60,.07),C=vec3(-.12,.98,1.12); vec3 F=vec3(.06,.60,.10); float ln=smoothstep(.20,.12,abs(fract(m.z*11.)-.5))*band(m.z,.26,.80,.01)*step(abs(m.x+.02),.23*(1.-m.z*.72));
      S w1=mk(tri(m,A,F,C),mix(pl,@c78aa8,ln*.85),0.,.12), w2=mk(tri(m,F,Bp,C),mix(pk,@b8729a,ln*.85),0.,.12); s=U(s,U(w1,w2)); }
    // neck, head, tail
    s=U(s,mk(tri(m,vec3(.40,.30,.0),vec3(.20,.62,.055),vec3(.84,1.30,.0)),pk,0.,.12)); s=U(s,mk(tri(m,vec3(.40,.30,.02),vec3(.52,.62,.075),vec3(.84,1.30,.0)),pl,0.,.12));
    s=U(s,mk(tri(m,vec3(.84,1.32,.0),vec3(.70,1.10,.075),vec3(1.16,1.06,.0)),pl,0.,.12)); s=U(s,mk(tri(m,vec3(.84,1.32,.0),vec3(.76,1.18,.085),vec3(1.16,1.06,.0)),pk,0.,.12));
    s=U(s,mk(tri(m,vec3(-.40,.30,.0),vec3(-.20,.62,.055),vec3(-.90,1.34,.0)),pk,0.,.12)); s=U(s,mk(tri(m,vec3(-.40,.30,.02),vec3(-.52,.62,.065),vec3(-.90,1.34,.0)),pd,0.,.12));
    { vec3 e=m-vec3(.855,1.175,.068); s=U(s,mk(sph(e,.036),@2b1a2a,0.,1.)); s=U(s,glow(sph(e-vec3(.004,.016,.026),.012),vec3(1.),1.)); s.c=mix(s.c,@ff6f9a,smoothstep(.055,.02,length(m-vec3(.79,1.115,.07)))*.8*step(.03,m.z)); }
    return s;`, { target: [0, .8, 0], yaw: -16, pitch: 30 }, `
    float dot2(vec3 v){ return dot(v,v); }
    float tri(vec3 p,vec3 a,vec3 b,vec3 c){ vec3 ba=b-a,pa=p-a,cb=c-b,pb=p-b,ac=a-c,pc=p-c,n=cross(ba,ac);
      float d=sqrt((sign(dot(cross(ba,n),pa))+sign(dot(cross(cb,n),pb))+sign(dot(cross(ac,n),pc))<2.)? min(min(dot2(ba*clamp(dot(ba,pa)/dot2(ba),0.,1.)-pa),dot2(cb*clamp(dot(cb,pb)/dot2(cb),0.,1.)-pb)),dot2(ac*clamp(dot(ac,pc)/dot2(ac),0.,1.)-pc)) : dot(n,pa)*dot(n,pa)/dot2(n)); return d-.008; }`);
})();
