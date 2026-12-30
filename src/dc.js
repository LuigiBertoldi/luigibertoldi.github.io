// Corredor de data center. A forma e a luz foram calculadas antes, no Blender (scripts/corredor.py),
// e guardadas em um mapa: canal vermelho = luz branca do teto, canal verde = luz de emergencia.
// Aqui a pagina so mistura as duas, modulo por modulo, e soma lanterna, reflexo, telas e particulas.
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { makePanel, makeWall } from "./panel.js";

const L = 2.4, // comprimento de um modulo
  N = 14, // modulos; o primeiro fica atras de quem visita
  HW = 1.05,
  LY = 2.788;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);

/* cor, aspereza e metal de cada material, na ordem do arquivo de forma */
const MATS = [
  [0.33, 0.34, 0.36, 0.3, 0],
  [0.06, 0.064, 0.072, 0.5, 0],
  [0.055, 0.058, 0.065, 0.42, 0.3],
  [0.12, 0.125, 0.137, 0.4, 0.4],
  [0.32, 0.33, 0.35, 0.36, 0.6],
  [0.16, 0.165, 0.175, 0.9, 0],
  [0.42, 0.43, 0.45, 0.38, 0.8],
  [0.75, 0.22, 0.03, 0.5, 0],
  [0.03, 0.16, 0.62, 0.5, 0],
  [0.32, 0.33, 0.35, 0.35, 0.7],
];

const COMMON = /* glsl */ `
  uniform float uOn[${N}];
  uniform float uEm[${N}];
  uniform float uT;
  uniform vec3 uFog;
  uniform vec3 uFp, uFd;
  uniform float uF;
  uniform vec4 uPl[3];
  uniform vec3 uPc[3];
  float hash(float n){ return fract(sin(n * 127.1) * 43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(hash2(i), hash2(i+vec2(1,0)), f.x), mix(hash2(i+vec2(0,1)), hash2(i+vec2(1,1)), f.x), f.y); }
  float bayOn(float z){ int i = int(clamp(floor(-z / ${L.toFixed(1)}) + 1., 0., ${N - 1}.)); return uOn[i]; }
  float spot(vec3 d){ float c = dot(d, uFd);
    float r = sqrt(max(0., 1. - c * c)) / max(c, .001);
    return c < 0. ? 0. : (smoothstep(.36, .20, r) * .62 + exp(-r * r * 90.) * 1.5 + smoothstep(.62, .3, r) * .07); }
  vec3 haze(vec3 col, vec3 P, vec3 cam){
    vec3 v = P - cam; float d = length(v); v /= d;
    float f = 1. - exp(-d * .052);
    float s = pow(max(dot(v, uFd), 0.), 60.) * uF * .0045 * (1. - exp(-d * .5));
    return mix(col, uFog, f) + vec3(.85, .93, 1.) * s;
  }
`;

export function createScene(canvas, { reduced, small, lite, fixed, base = "assets/" }) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.05;
  const S = new THREE.Scene();
  S.background = new THREE.Color(0);
  const cam = new THREE.PerspectiveCamera(50, 1, 0.05, 60);

  const U = {
    uOn: { value: new Array(N).fill(0) },
    uEm: { value: new Array(N).fill(0) },
    uT: { value: 0 },
    uFog: { value: new THREE.Color(0) },
    uFp: { value: V(0, 1.4, 1) },
    uFd: { value: V(0, 0, -1) },
    uF: { value: 0 },
    uPl: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
    uPc: { value: [new THREE.Color(), new THREE.Color(), new THREE.Color()] },
    uLm: { value: null },
    uA: { value: 1 },
    uB: { value: 0 },
  };
  const C = MATS.map((m) => V(m[0], m[1], m[2])),
    RM = MATS.map((m) => new THREE.Vector2(m[3], m[4]));

  const bodyFrag = /* glsl */ `
    precision highp float;
    ${COMMON}
    uniform sampler2D uLm;
    uniform vec3 uC[${MATS.length}];
    uniform vec2 uRM[${MATS.length}];
    uniform float uA, uB;
    varying vec3 vP, vN; varying vec2 vU; varying float vOn, vEm; flat varying int vM;
    float ggx(float nh, float a){ float a2 = a*a, d = nh*nh*(a2-1.)+1.; return a2 / (3.14159*d*d); }
    vec3 lit(vec3 l, vec3 n, vec3 v, vec3 alb, vec3 f0, float a){
      float nl = max(dot(n,l),0.); if(nl<=0.) return vec3(0.);
      vec3 h = normalize(l+v); float nh = max(dot(n,h),0.), vh = max(dot(v,h),0.), nv = max(dot(n,v),.05);
      vec3 F = f0 + (1.-f0)*pow(1.-vh,5.);
      float k = a*.5; float g = 1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);
      return (alb*.318 + F*ggx(nh,a)*g) * nl;
    }
    void main(){
      vec3 n = normalize(vN), v = normalize(cameraPosition - vP);
      vec3 alb = uC[vM]; float ro = uRM[vM].x, me = uRM[vM].y;
      vec2 q = abs(n.y) > .5 ? vP.xz : vP.zy;
      float gr = noise(q * vec2(9., 260.)) , sm = noise(q * 5.) * .6 + noise(q * 19.) * .4;
      if (vM == 0) {
        vec2 tl = floor(vP.xz / .6);
        alb *= .86 + .2 * hash2(tl) ;
        alb *= .9 + .16 * noise(vP.xz * 420.) - .12 * smoothstep(.55, .9, sm);
      } else if (vM < 5) { alb *= .82 + .3 * gr; ro *= .85 + .4 * sm; }
      float a = ro * ro;
      vec3 f0 = mix(vec3(.04), alb, me), dif = alb * (1. - me * .55);
      vec2 lm = texture2D(uLm, vU).rg; lm *= lm;
      vec3 c = dif * (lm.r * 6.2 * vOn * vec3(.90, .96, 1.) + lm.g * 5.2 * vEm * vec3(1., .055, .02));
      if (vM != 0) {
        /* brilho do tubo do teto: ponto da linha mais perto do raio refletido */
        vec3 r = reflect(-v, n);
        vec2 d2 = vec2(0., ${LY}) - vP.xy; float rr = max(dot(r.xy, r.xy), 1e-4);
        float t = max(dot(d2, r.xy) / rr, 0.);
        float an = length(r.xy * t - d2) / max(t * sqrt(rr), .02);
        float w = .05 + a * 1.1;
        c += (f0 + (1. - f0) * pow(1. - max(dot(n, v), 0.), 5.) * .5) * exp(-an * an / (w * w)) * .11 / w * bayOn(vP.z + r.z * t) * smoothstep(.0, .10, lm.r);
        c += f0 * vEm * vec3(1., .05, .02) * pow(max(0., -r.y), 3.) * .5 * smoothstep(.0, .1, lm.g);
      }
      vec3 fl = uFp - vP; float fd = length(fl); fl /= fd;
      c += lit(fl, n, v, dif, f0, max(a, .03)) * spot(-fl) * uF / (1. + fd * fd * .16) * vec3(1., .97, .92);
      for (int i = 0; i < 3; i++) {
        vec3 l = uPl[i].xyz - vP; float d = length(l);
        c += lit(l / d, n, v, dif, f0, max(a, .06)) * uPc[i] * uPl[i].w / (.06 + d * d);
      }
      if (vM == 7 || vM == 8) {
        float id = floor(vP.x * 28.), on = vM == 7 ? uA : uB;
        float s = fract(vP.z * .21 + uT * (.75 + .3 * hash(id)) + hash(id * 3.1));
        c += (vM == 7 ? vec3(1., .36, .06) : vec3(.10, .42, 1.)) * (exp(-s * 34.) * 16. + .10) * on * step(${(2.2).toFixed(1)}, vP.y);
      }
      gl_FragColor = vec4(haze(c, vP, cameraPosition), 1.);
    }`;
  const bodyMat = new THREE.ShaderMaterial({
    uniforms: { ...U, uC: { value: C }, uRM: { value: RM } },
    vertexShader: /* glsl */ `
      ${COMMON}
      attribute float iB; attribute float aM; attribute vec2 aU;
      varying vec3 vP, vN; varying vec2 vU; varying float vOn, vEm; flat varying int vM;
      void main(){
        vP = position + vec3(0., 0., -(iB - 1.) * ${L.toFixed(1)}); vN = normal; vU = aU; vM = int(aM + .5);
        int i = int(iB + .5); vOn = uOn[i]; vEm = uEm[i];
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`,
    fragmentShader: bodyFrag,
  });
  const bays = new THREE.InstancedBufferAttribute(Float32Array.from({ length: N }, (_, i) => i), 1);
  const add = (g, m) => {
    const o = new THREE.Mesh(g, m);
    o.frustumCulled = false;
    S.add(o);
    return o;
  };

  /* caixas soltas (porta, molduras, leitor) com a mesma luz, sem mapa */
  const solid = (col, ro = 0.4, em = null) =>
    new THREE.ShaderMaterial({
      uniforms: { ...U, uCol: { value: new THREE.Color(col) }, uE: { value: new THREE.Color(em || 0) } },
      vertexShader: `varying vec3 vP,vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `precision highp float; ${COMMON} uniform vec3 uCol,uE; varying vec3 vP,vN;
        void main(){ vec3 n=normalize(vN), v=normalize(cameraPosition-vP); float on=bayOn(vP.z), up=.35+.65*max(n.y,0.)+.25*abs(n.x);
          vec3 c=uCol*(on*up*.55*vec3(.9,.96,1.)+(1.-on)*vec3(.05,.004,.002));
          vec3 r=reflect(-v,n); c+=on*.35*pow(max(r.y,0.),${(6 / ro).toFixed(1)});
          vec3 l=uFp-vP; float d=length(l); l/=d; c+=(uCol*.32+.06*pow(max(dot(n,normalize(l+v)),0.),60.)*8.)*max(dot(n,l),0.)*spot(-l)*uF/(1.+d*d*.16);
          for(int i=0;i<3;i++){ vec3 q=uPl[i].xyz-vP; float e=length(q); c+=uCol*max(dot(n,q/e),0.)*uPc[i]*uPl[i].w/(.06+e*e)*.32; }
          gl_FragColor=vec4(haze(c+uE,vP,cameraPosition),1.); }`,
    });
  const box = (w, h, d, x, y, z, m) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    o.position.set(x, y, z);
    S.add(o);
    return o;
  };

  /* luminarias e fitas de emergencia */
  const strip = (list, col, key, gain) => {
    const gs = list.map(([w, h, d, x, y, z]) => new THREE.BoxGeometry(w, h, d).translate(x, y, z)),
      g = new THREE.InstancedBufferGeometry(),
      p = [],
      ix = [];
    gs.forEach((b) => {
      const o = p.length / 3;
      p.push(...b.attributes.position.array);
      ix.push(...[...b.index.array].map((i) => i + o));
    });
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(ix);
    g.setAttribute("iB", bays);
    g.instanceCount = N;
    add(
      g,
      new THREE.ShaderMaterial({
        uniforms: { ...U, uCol: { value: new THREE.Color(...col) } },
        vertexShader: `${COMMON} attribute float iB; varying float vI; varying vec3 vP; void main(){ vI=${key}[int(iB+.5)]; vP=position+vec3(0.,0.,-(iB-1.)*${L.toFixed(1)}); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
        fragmentShader: `precision highp float; ${COMMON} uniform vec3 uCol; varying float vI; varying vec3 vP; void main(){ gl_FragColor=vec4(haze(uCol*(vI*${gain.toFixed(1)}+.012),vP,cameraPosition),1.); }`,
      }),
    );
  };
  strip([[0.11, 0.008, L - 0.28, 0, LY - 0.003, -L / 2]], [0.88, 0.95, 1], "uOn", 4.5);
  strip(
    [
      [0.012, 0.012, L - 0.04, HW - 0.006, 0.02, -L / 2],
      [0.012, 0.012, L - 0.04, -HW + 0.006, 0.02, -L / 2],
      [0.1, 0.03, 0.12, 0, 2.765, -L / 2],
    ],
    [1, 0.05, 0.015],
    "uEm",
    5,
  );
  /* parede do fundo e a saida */
  box(4.4, 3.2, 0.1, 0, 1.6, -L * (N - 1) - 0.06, solid(0x2a2d32));
  const exit = box(0.86, 2.1, 0.02, 0, 1.05, -L * (N - 1), solid(0x111111, 0.4, 0));
  box(1.0, 0.06, 0.08, 0, 2.14, -L * (N - 1), solid(0x777c84));

  /* piso polido: reflexo borrado, com cada placa um pouco fora de nivel */
  const RW = small ? 512 : 1024;
  const floor = new Reflector(new THREE.PlaneGeometry(HW * 2, L * N), {
    textureWidth: RW,
    textureHeight: RW,
    clipBias: 0.002,
    multisample: 0,
    shader: {
      name: "Piso",
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uCam: { value: V(0, 0, 0) } },
      vertexShader: `uniform mat4 textureMatrix; varying vec4 vU; varying vec3 vP; void main(){ vU=textureMatrix*vec4(position,1.); vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `precision highp float; uniform sampler2D tDiffuse; uniform vec3 uCam; varying vec4 vU; varying vec3 vP;
        float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
        void main(){
          vec2 uv=vU.xy/vU.w, tl=floor(vP.xz/.6), fr=fract(vP.xz/.6);
          float seam=smoothstep(.0,.008,min(min(fr.x,1.-fr.x),min(fr.y,1.-fr.y)));
          vec3 v=normalize(uCam-vP); float d=length(uCam-vP);
          uv+=(vec2(h2(tl),h2(tl+7.3))-.5)*vec2(.010,.016);
          float sm=ns(vP.xz*4.)*.6+ns(vP.xz*17.)*.4, jit=h2(gl_FragCoord.xy)*6.283;
          float rd=(.0035+.007*sm)*(1.+d*.05); vec3 c=vec3(0.);
          for(int i=0;i<10;i++){ float f=(float(i)+.5)/10., a=jit+float(i)*2.4; c+=min(texture2D(tDiffuse,uv+vec2(cos(a),sin(a)*2.6)*sqrt(f)*rd).rgb,vec3(6.)); }
          c/=10.; float F=.07+.93*pow(1.-max(v.y,0.),4.);
          gl_FragColor=vec4(c*F*seam*(.72+.4*(1.-sm)),1.); }`,
    },
  });
  floor.material.transparent = true;
  floor.material.blending = THREE.AdditiveBlending;
  floor.material.depthWrite = false;
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.0015, L - (L * N) / 2);
  S.add(floor);

  /* poeira que so aparece onde ha luz */
  const DN = small ? 260 : 620,
    dp = new Float32Array(DN * 3);
  for (let i = 0; i < DN; i++) dp.set([(Math.random() - 0.5) * 2, Math.random() * 2.7, Math.random() * 7], i * 3);
  const dust = new THREE.Points(
    new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(dp, 3)),
    new THREE.ShaderMaterial({
      uniforms: { ...U, uH: { value: 800 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `${COMMON} uniform float uH; varying float vA; void main(){ vec3 p=position; float h=hash(p.x*9.+p.z);
        p.x+=sin(uT*.13+h*40.)*.12; p.y=mod(p.y-uT*.012*(1.+h)+sin(uT*.21+h*9.)*.03,2.7); p.z=cameraPosition.z-mod(p.z+cameraPosition.z*-1.+uT*.02,7.);
        vec3 l=p-uFp; float d=length(l); float e=distance(p,cameraPosition);
        vA=(spot(l/d)*uF*.16/(1.+d*d*.2)+bayOn(p.z)*.035)*smoothstep(.25,.7,e)*smoothstep(7.,4.,e);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp((.0035+.005*h)*uH/e,1.2,14.); }`,
      fragmentShader: `precision highp float; varying float vA; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.97,.92)*vA*smoothstep(.5,.05,r),1.); }`,
    }),
  );
  dust.frustumCulled = false;
  S.add(dust);

  /* fumaca do curto, junto do teto */
  const sc = document.createElement("canvas");
  sc.width = sc.height = 128;
  const sx = sc.getContext("2d");
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * 6.28,
      r = Math.random() * 34,
      s = 12 + Math.random() * 20,
      g = sx.createRadialGradient(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 0, 64 + Math.cos(a) * r, 64 + Math.sin(a) * r, s);
    g.addColorStop(0, "rgba(255,255,255,.11)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    sx.fillStyle = g;
    sx.fillRect(0, 0, 128, 128);
  }
  const smokeT = new THREE.CanvasTexture(sc),
    smoke = [];
  for (let i = 0; i < (small ? 7 : 14); i++) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.2),
      new THREE.MeshBasicMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: 0, color: 0xff3a22 }),
    );
    m.userData = { x: (Math.random() - 0.5) * 1.6, y: 1.9 + Math.random() * 0.9, z: -1.5 - i * 0.62, h: Math.random() * 6, r: Math.random() * 6 };
    S.add(m);
    smoke.push(m);
  }

  /* faiscas: riscos com peso, que quicam no chao */
  const SN = 90,
    sp = new Float32Array(SN * 6),
    sg = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(sp, 3)),
    sa = new Float32Array(SN * 2),
    parts = Array.from({ length: SN }, () => ({ l: 0, p: V(0, -9, 0), v: V(0, 0, 0) }));
  sg.setAttribute("aA", new THREE.BufferAttribute(sa, 1));
  const spark = new THREE.LineSegments(
    sg,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aA; varying float vA; void main(){ vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying float vA; void main(){ gl_FragColor=vec4(mix(vec3(1.,.35,.06),vec3(1.,.9,.7),vA)*vA*9.,1.); }`,
    }),
  );
  spark.frustumCulled = false;
  S.add(spark);
  const from = V(0.72, 2.42, -2.7);
  let nextSpark = 0.5,
    flash = 0;
  const burst = (n = 34) => {
    flash = 1;
    api.onSpark?.();
    let k = 0;
    for (const s of parts)
      if (s.l <= 0 && k++ < n) {
        s.l = 0.5 + Math.random() * 0.9;
        s.p.copy(from);
        const a = Math.random() * 6.28,
          r = Math.random() * 1.7;
        s.v.set(Math.cos(a) * r - 0.6, Math.random() * 1.6 - 0.3, Math.sin(a) * r + 0.5);
      }
  };
  function sparks(dt) {
    parts.forEach((s, i) => {
      if (s.l > 0) {
        s.l -= dt;
        s.v.y -= 6.5 * dt;
        s.p.addScaledVector(s.v, dt);
        if (s.p.y < 0.01) {
          s.p.y = 0.01;
          s.v.multiply({ x: 0.5, y: -0.36, z: 0.5 });
        }
      } else s.p.y = -9;
      sp.set([s.p.x, s.p.y, s.p.z, s.p.x - s.v.x * 0.022, s.p.y - s.v.y * 0.022, s.p.z - s.v.z * 0.022], i * 6);
      sa[i * 2] = cl(s.l * 1.6);
      sa[i * 2 + 1] = 0;
    });
    sg.attributes.position.needsUpdate = sg.attributes.aA.needsUpdate = true;
  }

  /* paineis de LED */
  const metal = solid(0x0c0d0f, 0.5),
    haze = { U, COMMON };
  const panels = {
    top: makePanel(S, haze, { w: 1.94, h: 0.68, cols: 232, rows: 81, x: 0, y: 2.05, z: -1.2, metal }),
    sup: makePanel(S, haze, { w: 1.7, h: 0.46, cols: 204, rows: 55, x: 0, y: 2.12, z: -13, metal }),
    acc: makePanel(S, haze, { w: 1.7, h: 0.4, cols: 204, rows: 48, x: 0, y: 2.44, z: -16.5, metal }),
    end: makePanel(S, haze, { w: 1.9, h: 0.5, cols: 228, rows: 60, x: 0, y: 2.15, z: -30.1, metal }),
  };
  /* parede de telas do NOC */
  const wall = makeWall(S, haze, { x: -HW + 0.1, y: 1.42, z: -26.3, metal });

  /* porta de vidro e leitor de cracha */
  const DZ = -16.6,
    steel = solid(0x8d949d, 0.3);
  box(2.1, 0.09, 0.1, 0, 2.19, DZ, steel);
  [-1, 1].forEach((s) => box(0.05, 2.15, 0.1, s * (HW - 0.03), 1.07, DZ, steel));
  const glassM = new THREE.ShaderMaterial({
    uniforms: { ...U, uBad: { value: 0 } },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: `varying vec3 vP; varying vec2 vU; void main(){ vU=uv; vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: `precision highp float; ${COMMON} uniform float uBad; varying vec3 vP; varying vec2 vU; void main(){ float e=min(min(vU.x,1.-vU.x)*1.0,min(vU.y,1.-vU.y)*2.1);
      float edge=smoothstep(.02,.0,e), on=bayOn(vP.z); vec3 g=mix(vec3(.35,.8,.62),vec3(1.,.10,.05),uBad);
      float band=smoothstep(.004,.0,abs(vU.y-.52)-.035)*step(.5,fract((vU.x*8.+vU.y*17.)));
      float gl=smoothstep(.10,.0,abs(vU.x*1.4+vU.y*.8-1.05))*.05+smoothstep(.03,.0,abs(vU.x*1.4+vU.y*.8-1.25))*.05;
      vec3 c=g*(edge*(.5+uBad*1.6)+band*(.16+uBad*.9))+vec3(.8,.9,1.)*gl*on; gl_FragColor=vec4(c,.10+edge*.4+band*.35); }`,
  });
  const doors = [-1, 1].map((s) => {
    const o = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.13), glassM);
    o.position.set(s * 0.5, 1.07, DZ);
    S.add(o);
    const h = box(0.025, 0.7, 0.05, 0, 1.05, DZ + 0.03, steel);
    return { o, h, s };
  });
  box(0.17, 1.12, 0.14, 0.78, 0.56, DZ + 0.75, solid(0x23272d, 0.35));
  const reader = solid(0x050505, 0.2, 0),
    rd = box(0.13, 0.012, 0.1, 0.78, 1.128, DZ + 0.75, reader);
  rd.rotation.x = 0.35;
  let door = 1,
    doorT = 1;

  /* 42 posicoes de um rack = 42 itens da matriz de risco */
  const UZ = -7.5,
    barM = new THREE.MeshBasicMaterial({ toneMapped: false }),
    bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.016, 0.5), barM, 42),
    m4 = new THREE.Matrix4(),
    col = new THREE.Color();
  for (let i = 0; i < 42; i++) {
    bars.setMatrixAt(i, m4.makeTranslation(HW + 0.012, 2.09 - i * 0.0475, UZ));
    bars.setColorAt(i, col.setRGB(0.02, 0.022, 0.026));
  }
  S.add(bars);
  let scan = null;

  /* pos-processamento */
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: small ? 2 : 4 }),
    comp = new EffectComposer(R, rt),
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.62, 1.15),
    grade = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uT: U.uT, uK: { value: 0 } },
      vertexShader: `varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uT,uK; varying vec2 vU; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uT*7.)*43758.5453); }
        void main(){ vec2 d=vU-.5; float r=dot(d,d); vec2 o=d*r*(.012+uK*.05);
          vec3 c=vec3(texture2D(tDiffuse,vU+o).r,texture2D(tDiffuse,vU).g,texture2D(tDiffuse,vU-o).b);
          c=mix(c,c*c*(3.-2.*c),.35); c*=1.-r*.8; c+=(h(gl_FragCoord.xy)-.5)*.035; gl_FragColor=vec4(c,1.); }`,
    });
  comp.addPass(new RenderPass(S, cam));
  comp.addPass(bloom);
  comp.addPass(new OutputPass());
  comp.addPass(grade);

  /* carrega forma, mapa de luz e luzinhas */
  const need = [
    fetch(base + "corredor.bin")
      .then((r) => new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())
      .then((b) => {
        const h = new Uint32Array(b, 0, 4),
          [nv, ni, nl] = h;
        let o = 16;
        const take = (T, n) => {
          const a = new T(b, o, n);
          o += Math.ceil((n * T.BYTES_PER_ELEMENT) / 4) * 4;
          return a;
        };
        const p = take(Int16Array, nv * 3),
          u = take(Uint16Array, nv * 2),
          n = take(Int8Array, nv * 4),
          ix = take(Uint32Array, ni),
          lp = take(Int16Array, nl * 3),
          lt = take(Uint8Array, nl * 2);
        const g = new THREE.InstancedBufferGeometry(),
          q = new Float32Array(nv * 3),
          nn = new Int8Array(nv * 3),
          mm = new Uint8Array(nv);
        for (let i = 0; i < nv; i++) {
          for (let k = 0; k < 3; k++) {
            q[i * 3 + k] = p[i * 3 + k] / 8000;
            nn[i * 3 + k] = n[i * 4 + k];
          }
          mm[i] = n[i * 4 + 3];
        }
        g.setAttribute("position", new THREE.BufferAttribute(q, 3));
        g.setAttribute("normal", new THREE.BufferAttribute(nn, 3, true));
        g.setAttribute("aU", new THREE.BufferAttribute(u, 2, true));
        g.setAttribute("aM", new THREE.BufferAttribute(mm, 1));
        g.setAttribute("iB", bays);
        g.setIndex(new THREE.BufferAttribute(ix, 1));
        g.instanceCount = N;
        add(g, bodyMat);
        leds(lp, lt, nl);
      }),
    new THREE.TextureLoader().loadAsync(base + "luz.webp").then((t) => {
      t.flipY = false;
      t.anisotropy = 4;
      t.colorSpace = THREE.NoColorSpace;
      U.uLm.value = t;
    }),
  ];
  function leds(lp, lt, nl) {
    const g = new THREE.InstancedBufferGeometry(),
      c = new Float32Array(nl * 12),
      k = new Float32Array(nl * 16),
      ix = new Uint32Array(nl * 6);
    for (let i = 0; i < nl; i++) {
      for (let j = 0; j < 4; j++) {
        for (let a = 0; a < 3; a++) c[i * 12 + j * 3 + a] = lp[i * 3 + a] / 8000;
        k.set([j & 1 ? 1 : -1, j & 2 ? 1 : -1, lt[i * 2], lt[i * 2 + 1] / 255], (i * 4 + j) * 4);
      }
      ix.set([0, 1, 2, 2, 1, 3].map((x) => x + i * 4), i * 6);
    }
    g.setAttribute("position", new THREE.BufferAttribute(c, 3));
    g.setAttribute("aK", new THREE.BufferAttribute(k, 4));
    g.setAttribute("iB", bays);
    g.setIndex(new THREE.BufferAttribute(ix, 1));
    g.instanceCount = N;
    add(
      g,
      new THREE.ShaderMaterial({
        uniforms: { ...U, uH: dust.material.uniforms.uH },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        vertexShader: `${COMMON} attribute vec4 aK; attribute float iB; uniform float uH; varying vec3 vC; varying vec2 vQ;
          void main(){ vec3 p=position+vec3(0.,0.,-(iB-1.)*${L.toFixed(1)}); float h=fract(aK.w*7.13+iB*.377), on=uOn[int(iB+.5)]; int t=int(aK.z+.5);
            float d=distance(p,cameraPosition), px=uH/d, s=max(.0021,.62/px); float k=min(1.,(.0021*.0021)/(s*s)*2.2);
            float bl=step(.45,hash(floor(uT*(5.+h*9.)+h*90.)+h*30.));
            vec3 c = t==0?vec3(.1,1.,.35):t==1?vec3(.12,.45,1.)*1.5:t==2?vec3(.12,1.,.4)*bl:t==3?vec3(.15,1.,.3):vec3(1.,.55,.08)*bl;
            float dark=step(.965,h)*step(.5,fract(uT*.6+h*13.));
            vC=(c*on*smoothstep(.0,.15,h)+vec3(1.,.22,.02)*dark*(1.-on)*2.)*5.*k; vQ=aK.xy;
            p.z+=aK.x*s; p.y+=aK.y*s; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
        fragmentShader: `precision highp float; varying vec3 vC; varying vec2 vQ; void main(){ gl_FragColor=vec4(vC*smoothstep(1.,.35,length(vQ)),1.); }`,
      }),
    );
  }

  /* o caminho da camera: sempre para a frente, sem parar de repente.
     abertura, seguranca (rack), redes (letreiro do link), nuvem (porta), suporte (parede de telas), contato */
  const K = [
      [0, 1.46, 1.35, 0, 1.78, -3],
      [-0.5, 1.36, -5.95, 1.05, 1.2, -7.6],
      [0.1, 1.5, -9.1, 0, 1.84, -13.9],
      [0, 1.5, -13.2, 0, 1.66, -17.7],
      [0.72, 1.5, -24.85, -1.05, 1.42, -26.0],
      [0, 1.46, -26.9, 0, 1.72, -32],
    ],
    path = [0, 3].map((o) => new THREE.CatmullRomCurve3(K.map((k) => V(k[o], k[o + 1], k[o + 2])), false, "catmullrom", 0.35)),
    END = K.length - 1;
  let W = 1,
    H = 1,
    tall = false,
    p = 0,
    ps = 0,
    mx = 0,
    my = 0,
    sxm = 0,
    sym = 0,
    now = 0,
    last = 0,
    cut = false,
    torch = 0,
    dark = false,
    ready = false,
    slow = 0,
    q = 0,
    kick = 0,
    avg = 16;
  const pw = Array.from({ length: N }, () => ({ at: -1, on: 0, to: 0 }));
  /* a luz sobe macia, sem piscar */
  const start = (t) => ease(cl(t / 0.55));
  let onBay = null;
  function power(v, step = 0.15, here = null) {
    const c = here ?? cl(Math.round(-cam.position.z / L) + 1, 0, N - 1);
    pw.forEach((b, i) => {
      b.to = v;
      b.at = now + Math.abs(i - c) * step + 0.02;
      b.said = false;
    });
  }
  function resize(w, h) {
    W = w;
    H = h;
    tall = w < h;
    ratio();
  }
  function ratio() {
    const r = lite ? 0.5 : Math.min(devicePixelRatio, small ? 1.6 : 1.5) * [1, 0.8, 0.62, 0.5][q];
    R.setPixelRatio(r);
    R.setSize(W, H, false);
    comp.setPixelRatio(r);
    comp.setSize(W, H);
    bloom.setSize((W * r) / 2, (H * r) / 2);
    dust.material.uniforms.uH.value = (H * r) / (2 * Math.tan((cam.fov * Math.PI) / 360));
  }
  const a = V(0, 0, 0),
    b = V(0, 0, 0),
    ray = V(0, 0, 0);
  /* espaco livre para cada letreiro, em pixels da tela, medido na pagina */
  const room = {},
    fit = { k: 1, x: 0, y: 0 },
    edge = V(0, 0, 0);
  let first = true;
  function camera(dt, t) {
    const blend = first ? 1 : 1 - Math.exp(-dt * 7);
    first = false;
    ps = reduced ? Math.round(p) : mix(ps, p, 1 - Math.exp(-dt * 4.2));
    const s = cl(ps, 0, END);
    path[0].getPoint(s / END, a);
    path[1].getPoint(s / END, b);
    sxm = mix(sxm, mx, 1 - Math.exp(-dt * 6));
    sym = mix(sym, my, 1 - Math.exp(-dt * 6));
    const mv = reduced ? 0 : tall ? 0.25 : 1;
    a.x += (sxm * 0.09 + Math.sin(t * 0.5) * 0.008) * mv;
    a.y += (-sym * 0.05 + Math.sin(t * 0.73) * 0.006) * mv;
    kick *= Math.exp(-dt * 4);
    a.x += (Math.random() - 0.5) * kick * 0.05;
    a.y += (Math.random() - 0.5) * kick * 0.05;
    cam.position.copy(a);
    b.x += sxm * 0.22 * mv;
    b.y += -sym * 0.12 * mv;
    cam.lookAt(b);
    const fov = tall ? cl((2 * Math.atan(Math.tan(0.41) / (W / H)) * 180) / Math.PI, 50, 80) : 50;
    if (cam.fov !== fov || cam.aspect !== W / H) {
      cam.fov = fov;
      cam.aspect = W / H;
      ratio();
    }
    /* deixa o assunto fora do caminho do texto */
    const c = ease(cl(s)) * (1 - ease(cl((s - 4.55) / 0.45)));
    let ox = tall ? 0 : -W * 0.27 * c,
      oy = tall ? H * mix(0.12, 0.185, c) : H * 0.05 * (1 - c),
      zoom = 1;
    cam.updateMatrixWorld();
    /* o letreiro cabe sempre no espaco livre entre o menu e o texto, em qualquer tela */
    const near = 1 - ease(cl(s / 0.6)),
      sign = s < 0.6 ? panels.top : s > 1.4 && s < 2.4 ? panels.sup : null,
      box = room[sign === panels.top ? "top" : "sup"];
    if (sign && box) {
      const at = (dy) => {
          edge.set(sign.x || 0, sign.y + dy, sign.z).applyMatrix4(cam.matrixWorldInverse);
          return H / 2 - ((edge.y / -edge.z) * H) / (2 * Math.tan((cam.fov * Math.PI) / 360));
        },
        t0 = at(sign.h / 2 + 0.05),
        t1 = at(-sign.h / 2 - 0.05),
        size = t1 - t0,
        mid = (t0 + t1) / 2 - oy,
        wide = (size * (sign.w + 0.12)) / (sign.h + 0.1),
        k = cl(Math.min((box[1] - box[0]) / size, (box[3] - box[2]) / wide), 0.2, 1),
        to = cl(mid, box[0] + (size * k) / 2, Math.max(box[0] + (size * k) / 2, box[1] - (size * k) / 2)),
        f = sign === panels.top ? near : ease(cl(1 - Math.abs(s - 1.94) / 0.4));
      fit.k = mix(fit.k, 1 + (k - 1) * f, blend);
      fit.y = mix(fit.y, (to - mid) * f, blend);
      fit.x = mix(fit.x, ((box[2] + box[3]) / 2 - W / 2) * f, blend);
      zoom = fit.k;
      oy = (t0 + t1) / 2 - (mid + fit.y) / zoom;
      ox = W / 2 - (W / 2 + fit.x - ox) / zoom;
    } else {
      fit.k = 1 + (fit.k - 1) * (1 - blend);
      fit.x *= 1 - blend;
      fit.y *= 1 - blend;
      zoom = fit.k;
      ox = W / 2 - (W / 2 + fit.x - ox) / zoom;
      oy = H / 2 - (H / 2 + fit.y - oy) / zoom;
    }
    cam.setViewOffset(W, H, ox, oy, W / zoom, H / zoom);
  }

  const api = {
    panels,
    wall,
    ready: Promise.all(need).then(() => (ready = true)),
    get dark() {
      return dark;
    },
    resize,
    setProgress: (v) => (p = v),
    /* troca de parada enquanto uma parte de leitura cobre a cena */
    jump: (v) => ((p = ps = v), (first = true)),
    room: (k, a, b, l = 0, r = W) => (room[k] = b > a ? [a, b, l, r] : null),
    pointer(x, y) {
      mx = x;
      my = y;
    },
    /* caiu tudo */
    blow() {
      cut = true;
      power(0, 0.012);
      kick = 1;
      nextSpark = now + 0.5;
      burst(60);
    },
    fix() {
      cut = false;
      dark = false;
      power(1, 0.17, 1);
    },
    now1() {
      pw.forEach((x, i) => {
        x.on = x.to = 1;
        x.at = -99;
        U.uOn.value[i] = 1;
      });
    },
    light(v) {
      dark = !v;
      power(v ? 1 : 0, 0.05);
    },
    /* caso 1: cai o link; a luz do corredor acompanha */
    link(v) {
      U.uA.value = v ? 1 : 0;
      U.uB.value = v ? 0 : 0;
      if (!v) {
        power(0, 0.02);
        kick = 0.6;
      } else power(1, 0.09);
    },
    backup() {
      U.uB.value = 1;
      U.uA.value = 0;
      power(1, 0.09);
    },
    door(open) {
      doorT = open ? 1 : 0;
    },
    scan: (v) => (scan = v),
    set onBay(f) {
      onBay = f;
    },
    get tired() {
      return slow;
    },
    refont() {
      Object.values(panels).forEach((x) => x.redraw());
    },
    render(t) {
      const dt = cl(t - last, 0.001, 0.05);
      const gap = (t - last) * 1000;
      /* so conta quadro seguido: aba parada ou troca de janela nao e lentidao */
      if (last && !fixed && gap < 90) {
        avg = mix(avg, gap, 0.04);
        const w = t - (api.lq || (api.lq = t));
        if (w > 3 && avg > 27 && q < 3) {
          q++;
          avg = 16;
          api.lq = t;
          floor.visible = q < 3;
          ratio();
        } else if (w > 9 && avg < 11 && q > 0 && (api.up = api.up || 0) < 2) {
          q--;
          api.up++;
          api.lq = t;
          floor.visible = true;
          ratio();
        }
        slow = q >= 3 && avg > 45;
      }
      last = t;
      now = t;
      U.uT.value = reduced ? 3 : t;
      if (!ready) return;
      let sum = 0;
      pw.forEach((x, i) => {
        const k = t - x.at;
        if (k >= 0) {
          x.on = x.to ? (reduced ? 1 : start(k)) : Math.max(0, x.on - dt * 14);
          if (!x.said) {
            x.said = true;
            onBay && x.to && onBay(i);
          }
        }
        U.uOn.value[i] = x.on;
        U.uEm.value[i] = mix(U.uEm.value[i], x.on > 0.3 ? 0 : 0.75 + 0.25 * Math.sin(t * 2.6), 1 - Math.exp(-dt * 5));
        if (Math.abs(i - 1 + cam.position.z / L) < 3) sum += x.on / 6;
      });
      camera(dt, t);
      const e = 1 - cl(sum);
      U.uFog.value.setRGB(mix(0.0052, 0.011, e), mix(0.0066, 0.0009, e), mix(0.0086, 0.0007, e));
      torch = mix(torch, cl(e * 1.2), 1 - Math.exp(-dt * 6));
      U.uF.value = reduced ? torch * 14 : torch * 24;
      cam.updateProjectionMatrix();
      const auto = !api.moved;
      ray.set(auto ? Math.sin(t * 0.7) * 0.55 : mx, auto ? 0.12 + Math.sin(t * 1.1) * 0.22 : -my, 0.5).unproject(cam).sub(cam.position).normalize();
      U.uFp.value.copy(cam.position).add(V(0.12, -0.16, 0));
      U.uFd.value.lerp(ray, 1 - Math.exp(-dt * 9)).normalize();

      if (cut && !reduced && t > nextSpark) {
        burst(16 + Math.random() * 40);
        nextSpark = t + 0.7 + Math.random() * 2.4;
      }
      flash *= Math.exp(-dt * 9);
      sparks(dt);
      const PL = U.uPl.value,
        PC = U.uPc.value,
        z = cam.position.z;
      PL[0].set(from.x - 0.1, from.y, from.z, flash * (0.6 + Math.random() * 0.6) * 5);
      PC[0].setRGB(1, 0.75, 0.45);
      const near = Object.values(panels).reduce((m, x) => (x.z < z && x.on1 !== false && (!m || x.z > m.z) ? x : m), null);
      if (near) {
        PL[1].set(0, near.y - 0.1, near.z + 0.35, 1.6 * near.level);
        PC[1].copy(near.color);
      }
      if (z > -22) {
        PL[2].set(0.78, 1.25, DZ + 0.75, z < -8 ? 0.55 : 0);
        PC[2].setRGB(doorT ? 0.1 : 1, doorT ? 1 : 0.05, doorT ? 0.5 : 0.03);
      } else {
        PL[2].set(-0.55, 1.42, -26.3, 1.5);
        PC[2].copy(wall.color);
      }
      panels.end.show(z < DZ - 0.6);
      Object.values(panels).forEach((x) => x.tick(t, dt));
      wall.tick(t, Math.abs(z + 25) < 5);

      door = mix(door, doorT, 1 - Math.exp(-dt * 7));
      /* aberta quando passa por ela, fechada quando o acesso acaba */
      doors.forEach(({ o, h, s }) => {
        o.position.x = s * (0.5 + door * 0.93);
        h.position.x = s * (0.06 + door * 0.93);
        h.visible = door < 0.9;
      });
      glassM.uniforms.uBad.value = 1 - door;
      reader.uniforms.uE.value.setRGB(doorT ? 0.1 : 5, doorT ? 4 : 0.2, doorT ? 1.6 : 0.1);
      exit.material.uniforms.uE.value.setRGB(1.9, 2, 2.1).multiplyScalar(U.uOn.value[N - 1] * mix(0.8, 0.16, cl((-z - 15) / 8)));

      bars.visible = z < 1 && z > -12;
      for (let i = 0; i < 42; i++) {
        const st = !scan ? -1 : i >= scan.n ? -1 : scan.bad.includes(i) ? 1 : 0;
        if (st < 0) col.setRGB(0.05, 0.055, 0.065);
        else if (st) col.setRGB(1.9, 0.02, 0.01).multiplyScalar(0.7 + 0.3 * Math.sin(t * 9));
        else col.setRGB(0.02, 0.42, 0.17);
        if (scan && i === scan.n - 1) col.setRGB(3, 3.6, 4);
        bars.setColorAt(i, col);
      }
      bars.instanceColor.needsUpdate = true;

      smoke.forEach((m) => {
        const d = m.userData,
          o = m.material;
        o.opacity = mix(o.opacity, cut ? 0.34 : 0, 1 - Math.exp(-dt * (cut ? 0.8 : 2)));
        m.visible = o.opacity > 0.01;
        if (!m.visible) return;
        m.position.set(d.x + Math.sin(t * 0.2 + d.h) * 0.3, d.y + Math.sin(t * 0.3 + d.h) * 0.08, d.z);
        m.quaternion.copy(cam.quaternion);
        m.rotateZ(d.r + t * 0.03);
        o.color.setRGB(0.10 + flash * 1.2, 0.012 + flash * 0.8, 0.008 + flash * 0.4);
      });
      floor.material.uniforms.uCam.value.copy(cam.position);
      grade.uniforms.uK.value = kick;
      comp.render(dt);
    },
  };
  return api;
}
