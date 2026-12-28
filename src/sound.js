// Som do corredor, feito na hora pelo navegador. Comeca desligado; so toca se a pessoa ligar.
let C = null,
  out = null,
  on = false;
function boot() {
  C = new (window.AudioContext || window.webkitAudioContext)();
  out = C.createGain();
  out.gain.value = 0;
  out.connect(C.destination);
  const n = C.sampleRate * 3,
    b = C.createBuffer(1, n, C.sampleRate),
    d = b.getChannelData(0);
  let v = 0;
  for (let i = 0; i < n; i++) d[i] = (v = v * 0.985 + (Math.random() * 2 - 1) * 0.03) * 2.2;
  const s = C.createBufferSource(),
    f = C.createBiquadFilter(),
    g = C.createGain();
  s.buffer = b;
  s.loop = true;
  f.type = "bandpass";
  f.frequency.value = 340;
  f.Q.value = 0.4;
  g.gain.value = 0.5;
  s.connect(f).connect(g).connect(out);
  s.start();
}
function hit(freq, len, vol, type = "sine", noise = 0) {
  if (!on) return;
  const t = C.currentTime,
    g = C.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  g.connect(out);
  const o = C.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(freq * 0.45, t + len);
  o.connect(g);
  o.start(t);
  o.stop(t + len);
  if (!noise) return;
  const n = C.sampleRate * noise,
    b = C.createBuffer(1, n, C.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3;
  const s = C.createBufferSource(),
    k = C.createGain();
  k.gain.value = vol * 0.7;
  s.buffer = b;
  s.connect(k).connect(out);
  s.start(t);
}
export const sound = {
  toggle() {
    if (!C) boot();
    on = !on;
    C.resume();
    out.gain.setTargetAtTime(on ? 0.5 : 0, C.currentTime, 0.15);
    return on;
  },
  clunk: (v = 1) => hit(95, 0.22, 0.7 * v, "sine", 0.05),
  crash: () => hit(62, 1.1, 1, "sine", 0.4),
  tick: (bad) => hit(bad ? 180 : 1250, bad ? 0.3 : 0.04, bad ? 0.3 : 0.08, bad ? "square" : "sine"),
};
