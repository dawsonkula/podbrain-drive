import { KokoroTTS } from 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
let last = -1;
const p = KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'wasm', progress_callback: e => { if (e.status === 'progress' && /onnx/.test(e.file || '')) { const n = Math.round(e.progress); if (n !== last) { last = n; postMessage({ p: n }); } } } });
const bad = e => postMessage({ err: String((e && e.message) || e).slice(0, 160) });
p.then(() => postMessage({ ready: true }), bad);
onmessage = async ({ data }) => { try { const a = await (await p).generate(data.text, { voice: data.voice }); postMessage({ id: data.id, audio: a.audio, rate: a.sampling_rate }); } catch (e) { bad(e); } };
