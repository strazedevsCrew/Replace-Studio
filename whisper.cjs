const { pipeline, env } = require('@huggingface/transformers');
env.cacheDir = process.argv[2];
env.allowLocalModels = false;
// An interrupted first download can leave partial files in the filesystem cache.
const fs = require('node:fs');
const path = require('node:path');
const model = 'Xenova/whisper-small';
const directory = path.join(env.cacheDir, model);
const marker = path.join(directory, '.ready-q8');
if (!fs.existsSync(marker)) {
  for (const name of ['encoder_model_quantized.onnx', 'decoder_model_merged_quantized.onnx']) {
    fs.rmSync(path.join(directory, 'onnx', name), { force: true });
  }
}
let recognize;
async function processAudio({ data }) {
  try {
    if (!recognize) {
      recognize = await pipeline('automatic-speech-recognition', model, {
        dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: 4 }
      });
      fs.writeFileSync(marker, 'ok');
      process.parentPort.postMessage({ type: 'ready' });
      return;
    }
    const result = await recognize(new Float32Array(data), {
      language: process.argv[3] || 'german', task: 'transcribe', do_sample: false,
      max_new_tokens: 96, no_repeat_ngram_size: 5
    });
    process.parentPort.postMessage({ type: 'text', value: result.text.replace(/\[(?:Musik|Music|Applaus|Stille|Gel?chter|Lachen)\]/gi, '').trim() });
  } catch (error) {
    process.parentPort.postMessage({ type: 'error', value: error.message });
  }
}
process.parentPort.on('message', processAudio);
processAudio({});
