import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
env.allowLocalModels = false;
try { env.backends.onnx.wasm.numThreads = 1; } catch (e) { }
let p, last = -1;
const get = () => p ||= pipeline('automatic-speech-recognition', 'onnx-community/whisper-tiny.en', { dtype: 'q8', device: 'wasm', progress_callback: e => { if (e.status === 'progress' && /decoder/.test(e.file || '')) { const n = Math.round(e.progress); if (n !== last) { last = n; postMessage({ p: n }); } } } });
get().then(() => postMessage({ ready: true }), e => postMessage({ err: String(e.message || e).slice(0, 160) }));
onmessage = async ({ data }) => { try { const r = await (await get())(data.audio); postMessage({ id: data.id, text: r.text || '' }); } catch (e) { postMessage({ err: String(e.message || e).slice(0, 160) }); } };
