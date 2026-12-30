// Letreiros de LED (ponto a ponto, como os de verdade) e a parede de telas do NOC.
import * as THREE from "three";

const FONT = '"Archivo Variable", Arial, sans-serif';
const canvas = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d", { willReadFrequently: false })];
};
const tex = (c, near) => {
  const t = new THREE.CanvasTexture(c);
  t.generateMipmaps = false;
  t.minFilter = near ? THREE.NearestFilter : THREE.LinearFilter;
  t.magFilter = near ? THREE.NearestFilter : THREE.LinearFilter;
  return t;
};

export function makePanel(S, { U, COMMON }, { w, h, cols, rows, x, y, z, metal }) {
  const [ca, xa] = canvas(cols, rows),
    [cb, xb] = canvas(cols, rows),
    ta = tex(ca, true),
    tb = tex(cb, true),
    M = new THREE.ShaderMaterial({
      uniforms: { ...U, tA: { value: ta }, tB: { value: tb }, uM: { value: 1 }, uG: { value: 0 }, uL: { value: 1 }, uN: { value: new THREE.Vector2(cols, rows) } },
      vertexShader: `varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `precision highp float; ${COMMON} uniform sampler2D tA,tB; uniform float uM,uG,uL; uniform vec2 uN; varying vec2 vU; varying vec3 vP;
        void main(){ vec2 g=vU*uN, id=floor(g);
          float row=hash(floor(id.y/3.)+floor(uT*14.)); id.x+=floor((row-.5)*uG*16.)*step(.8,row);
          float r=hash2(id+.5); vec2 c=(id+.5)/uN;
          vec3 o=mix(texture2D(tA,c).rgb,texture2D(tB,c).rgb,step(r*.8+c.x*.2,uM));
          if(c.x<0.||c.x>1.) o=vec3(0.);
          o*=o; o*=1.-uG*.75*step(.8,hash(floor(uT*22.)));
          float w=max(fwidth(g.x),fwidth(g.y)), d=length(fract(g)-.5);
          float dt=mix(smoothstep(.47,.28,d)*1.9,.62,smoothstep(.35,.8,w));
          vec3 col=o*dt*2.1*uL+vec3(.0035)*(.5+dt);
          vec3 l=uFp-vP; float e=length(l); col+=.0035*spot(-l/e)*uF/(1.+e*e*.16)*(.4+.6*dt);
          gl_FragColor=vec4(haze(col,vP,cameraPosition),1.); }`,
    }),
    m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M);
  m.position.set(x, y, z);
  S.add(m);
  const b = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, h + 0.05, 0.07), metal);
  b.position.set(x, y, z - 0.037);
  S.add(b);
  const all = [m, b];
  [-0.4, 0.4].forEach((s) => {
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 3.1 - y - h / 2, 8), metal);
    r.position.set(x + s * w, (3.1 + y + h / 2) / 2, z - 0.03);
    S.add(r);
    all.push(r);
  });
  let cur = null,
    key = "";
  const me = {
    x,
    y,
    z,
    w,
    h,
    level: 1,
    color: new THREE.Color(1, 1, 1),
    say(lines, col, o = {}) {
      const k = JSON.stringify([lines, col, o.bar]);
      if (k === key) return;
      key = k;
      cur = [lines, col, o];
      xa.drawImage(cb, 0, 0);
      ta.needsUpdate = true;
      me.draw();
      M.uniforms.uM.value = o.now ? 1 : 0;
      me.color.set(col);
      me.glitch = o.glitch ?? 0;
    },
    draw() {
      const [lines, col, o] = cur,
        n = lines.length,
        pad = Math.round(rows * 0.09),
        lh = (rows - pad * 2) / n;
      xb.fillStyle = "#000";
      xb.fillRect(0, 0, cols, rows);
      xb.fillStyle = col;
      xb.textBaseline = "middle";
      xb.textAlign = "center";
      lines.forEach((s, i) => {
        let f = lh * 1.18;
        const set = () => {
          xb.font = `800 ${f}px ${FONT}`;
          xb.fontStretch = "expanded";
        };
        set();
        const tw = xb.measureText(s).width;
        if (tw > cols - 10) {
          f *= (cols - 10) / tw;
          set();
        }
        xb.fillText(s, cols / 2, pad + lh * (i + 0.5) + f * 0.045);
      });
      if (o.bar != null) xb.fillRect(4, rows - 3, (cols - 8) * o.bar, 2);
      tb.needsUpdate = true;
    },
    redraw() {
      if (cur) me.draw();
    },
    glitch: 0,
    show(v) {
      if (me.on1 === v) return;
      me.on1 = v;
      all.forEach((o) => (o.visible = v));
    },
    tick(t, dt) {
      const u = M.uniforms;
      u.uM.value = Math.min(1, u.uM.value + dt * 2.6);
      u.uG.value += (me.glitch - u.uG.value) * Math.min(1, dt * 8);
      const fl = me.glitch && Math.sin(t * 31) * Math.sin(t * 7.3) > 0.8 ? 0.35 : 1;
      u.uL.value = fl;
      me.level = fl;
    },
  };
  return me;
}

/* parede do NOC: mapa de pontos inventado, historico e lista. Nada disso e da empresa. */
export function makeWall(S, { U, COMMON }, { x, y, z, metal }) {
  const w = 2.5,
    h = 1.3,
    [c, g] = canvas(1280, 666),
    t = tex(c, false),
    M = new THREE.ShaderMaterial({
      uniforms: { ...U, tA: { value: t } },
      vertexShader: `varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `precision highp float; ${COMMON} uniform sampler2D tA; varying vec2 vU; varying vec3 vP;
        void main(){ vec3 c=texture2D(tA,vU).rgb; c*=c; vec2 s=fract(vU*vec2(3.,2.)); s=min(s,1.-s)*vec2(1.,.8);
          float gap=smoothstep(.004,.007,min(s.x,s.y)); vec3 v=normalize(cameraPosition-vP), r=reflect(-v,vec3(1.,0.,0.));
          c=c*2.3*gap+vec3(.004); c+=.25*bayOn(vP.z)*exp(-pow((r.y/max(r.x,.05)-1.1)*7.,2.))*gap;
          gl_FragColor=vec4(haze(c,vP,cameraPosition),1.); }`,
    }),
    G = new THREE.Group(),
    m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M),
    b = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, h + 0.04, 0.06), metal);
  b.position.z = -0.032;
  G.add(m, b);
  G.position.set(x, y, z);
  G.rotation.y = Math.PI / 2;
  S.add(G);
  const pts = [];
  let s = 5;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 18; i++) pts.push([70 + (i % 6) * 128 + rnd() * 50, 130 + Math.floor(i / 6) * 150 + rnd() * 60, 5 + Math.floor(rnd() * 22)]);
  const hist = Array.from({ length: 60 }, () => 0.4 + rnd() * 0.3);
  let next = 0,
    down = -1,
    at = 0,
    words = ["NOC", "", "", ""];
  const OK = "#35e08a",
    BAD = "#ff1c0a",
    color = new THREE.Color(0.25, 0.8, 0.6);
  function draw(T) {
    g.fillStyle = "#05090c";
    g.fillRect(0, 0, 1280, 666);
    g.strokeStyle = "#12222a";
    g.lineWidth = 2;
    for (let i = 0; i < 9; i++) g.strokeRect(24 + i * 92, 90, 92, 540);
    for (let i = 0; i < 6; i++) g.strokeRect(24, 90 + i * 90, 828, 90);
    g.lineWidth = 3;
    pts.forEach((p, i) => {
      const q = pts[(i * 5 + 3) % 18];
      g.strokeStyle = i === down ? "#5c1a10" : "#184a44";
      g.beginPath();
      g.moveTo(p[0], p[1]);
      g.lineTo(q[0], q[1]);
      g.stroke();
      const f = (T * 0.4 + i * 0.13) % 1;
      if (i !== down) {
        g.fillStyle = "#8ffbd0";
        g.fillRect(p[0] + (q[0] - p[0]) * f - 3, p[1] + (q[1] - p[1]) * f - 3, 6, 6);
      }
    });
    pts.forEach((p, i) => {
      const bad = i === down;
      g.fillStyle = bad ? BAD : OK;
      g.globalAlpha = 0.18;
      g.beginPath();
      g.arc(p[0], p[1], bad ? 34 + 40 * ((T * 1.2) % 1) : 22, 0, 7);
      g.fill();
      g.globalAlpha = 1;
      g.beginPath();
      g.arc(p[0], p[1], bad ? 15 : 10, 0, 7);
      g.fill();
      g.fillStyle = "#c9d8dc";
      g.font = `600 19px ${FONT}`;
      g.textAlign = "left";
      g.fillText(bad ? "0" : String(p[2] + Math.round(Math.sin(T * 0.7 + i) * 2)), p[0] + 24, p[1] + 7);
    });
    g.fillStyle = down < 0 ? OK : BAD;
    g.font = `800 40px ${FONT}`;
    g.fillText(down < 0 ? words[1] : words[2], 26, 62);
    g.textAlign = "right";
    g.fillStyle = "#c9d8dc";
    g.fillText(new Date().toLocaleTimeString("pt-BR"), 1254, 62);
    g.textAlign = "left";
    g.font = `700 104px ${FONT}`;
    g.fillStyle = down < 0 ? OK : BAD;
    g.fillText(`${down < 0 ? 18 : 17}/18`, 884, 206);
    g.strokeStyle = down < 0 ? OK : BAD;
    g.lineWidth = 5;
    g.beginPath();
    hist.forEach((v, i) => g.lineTo(884 + i * 6.3, 400 - v * 130));
    g.stroke();
    for (let i = 0; i < 5; i++) {
      const bad = i === 0 && down >= 0;
      g.fillStyle = bad ? "#3a0f08" : "#0d171c";
      g.fillRect(884, 440 + i * 40, 372, 34);
      g.fillStyle = bad ? BAD : OK;
      g.fillRect(884, 440 + i * 40, 8, 34);
      g.fillStyle = "#dfe8ea";
      g.font = `600 20px ${FONT}`;
      g.fillText(`${words[3]} ${bad ? down + 1 : ((i * 7 + 3) % 18) + 1}`, 906, 464 + i * 40);
    }
    t.needsUpdate = true;
  }
  const me = {
    color,
    words: (w) => {
      words = w;
      next = 0;
    },
    drop(i) {
      down = i;
      next = 0;
      color.setRGB(...(i < 0 ? [0.25, 0.8, 0.6] : [1, 0.2, 0.08]));
    },
    tick(T, vis) {
      if (!vis || T < next) return;
      next = T + 0.08;
      if (T - at > 0.4) {
        at = T;
        hist.shift();
        hist.push(down < 0 ? 0.45 + Math.random() * 0.3 : 0.12 + Math.random() * 0.1);
      }
      draw(T);
    },
  };
  draw(0);
  return me;
}
