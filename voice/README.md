# অ্যাপের নিজের ভয়েস

ফোনে কোনো ভাষার ভয়েস না থাকলে এগুলো চলে, সবকিছু ফোনের ভেতরেই।

| অংশ | উৎস | লাইসেন্স |
|---|---|---|
| `espeak-ng.js`, `espeak-ng.data` | [eSpeak NG](https://github.com/espeak-ng/espeak-ng), WebAssembly build: [echogarden](https://github.com/echogarden-project/espeak-ng-emscripten). ভাষার ডাটা ছেঁটে ছোট করা | GPL-3.0, `espeak-COPYING.txt` |
| `bn.onnx` | [Piper](https://huggingface.co/rhasspy/piper-voices) bn_BD google, int8 করা | তথ্য: OpenSLR 37, CC BY-SA 4.0 |
| `zh.onnx`, `ar.onnx` | Piper zh_CN huayan, ar_JO kareem, int8 করা | [Piper voices](https://huggingface.co/rhasspy/piper-voices)-এর MODEL_CARD দেখুন |
| `ort*` | [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) | MIT |
