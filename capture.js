class SpeechCapture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.samples = new Float32Array(512);
    this.index = 0;
    this.port.onmessage = () => {
      this.closed = true;
      if (this.index) this.port.postMessage(this.samples.slice(0, this.index));
      this.port.postMessage(null);
    };
  }
  process([channels]) {
    if (this.closed) return false;
    if (channels[0]) for (const sample of channels[0]) {
      this.samples[this.index++] = sample;
      if (this.index === this.samples.length) {
        this.port.postMessage(this.samples);
        this.index = 0;
      }
    }
    return true;
  }
}
registerProcessor('speech-capture', SpeechCapture);
