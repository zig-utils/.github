<h1 align="center">zig-utils</h1>

<p align="center">
  <b>Batteries for Zig.</b><br>
  Fast, focused libraries and tools, from a JavaScript engine and speech recognition down to the small pieces you reach for every day.
</p>

<p align="center">
  <a href="https://zig-utils.org">Website and docs</a> ·
  <a href="https://zig-utils.org/discord">Discord</a> ·
  <a href="https://github.com/orgs/zig-utils/repositories">Repositories</a>
</p>

---

Everything here is **written in Zig** and **open source**, and avoids third-party dependencies unless noted. Libraries build on each other where it helps, so `zig-js` runs its regular expressions on `zig-regex`.

## 🚀 Runtime & Engines

| Project | What it is |
| --- | --- |
| [**zig-js**](https://github.com/zig-utils/zig-js) | A pure Zig JavaScript engine with WebAssembly, a JIT, no GIL, and a JavaScriptCore-shaped C API. Passes its configured test262 corpus, 53,175 of 53,175. [Docs](https://js.zig-utils.org) |
| [**zig-gc**](https://github.com/zig-utils/zig-gc) | A precise tri-color mark-sweep garbage collector, generic over an embedder binding. Non-moving by default, with opt-in compaction. [Docs](https://gc.zig-utils.org) |

## 🎙️ AI & Media

| Project | What it is |
| --- | --- |
| [**zig-tensor**](https://github.com/zig-utils/zig-tensor) | Pure-Zig tensor, quantized GEMM (F32/F16/BF16/Q4_0–Q8_0/K-Quants), Conv1d, BiLSTM, AdaIN/Snake, STFT/Mel, autograd, and Apple Metal runtime shared across zig-utils AI libraries. |
| [**zig-tts**](https://github.com/zig-utils/zig-tts) | Pure-Zig voice creation and hybrid TTS (Kokoro-82M, VITS/Piper, zero-download Klatt formant), SLERP voice blending, voice cloning, character FX mastering, OpenAI HTTP API, and Voice Designer Studio. |
| [**zig-ocr**](https://github.com/zig-utils/zig-ocr) | OCR and handwriting recognition with a built-in trainer. Reads Kraken and Tesseract models, and exports hOCR, ALTO, and PageXML. |
| [**zig-speech-recognition**](https://github.com/zig-utils/zig-speech-recognition) | Speech-to-text that loads Whisper models directly, with streaming, word timestamps, LoRA training, and an OpenAI-compatible server. |
| [**zig-audio**](https://github.com/zig-utils/zig-audio) | Audio codecs, DSP, FFT, and resampling. Reads WAV, FLAC, MP3, Ogg, M4A, WebM, and more. |
| [**zig-video**](https://github.com/zig-utils/zig-video) | Video containers, codecs, filters, color, subtitles, and streaming in one library. |
| [**zig-camera**](https://github.com/zig-utils/zig-camera) | Raspberry Pi 5 camera capture and recording on top of libcamera, with a TypeScript/Bun API. *Not yet measured on physical hardware.* |

## 🔎 Search & Maps

| Project | What it is |
| --- | --- |
| [**zig-search**](https://github.com/zig-utils/zig-search) | A disk-first full-text and vector search engine that also speaks the Typesense and Meilisearch HTTP APIs. Runs as a server or embeds in Zig, C, and Bun. |
| [**zig-search-engine**](https://github.com/zig-utils/zig-search-engine) | A typed client layer for search servers: declare a collection as a schema and a driver builds it. *Typesense first.* [Docs](https://search-engine.zig-utils.org) |
| [**zig-routing**](https://github.com/zig-utils/zig-routing) | A port of the Valhalla routing engine, aiming for the same HTTP API at higher speed. *In early development.* |

## 🌐 Networking

| Project | What it is |
| --- | --- |
| [**zig-http**](https://github.com/zig-utils/zig-http) | An HTTP/1.1 server with one event loop per worker thread, in-place parsing, and no allocation once warm. |
| [**zig-tls**](https://github.com/zig-utils/zig-tls) | TLS 1.3 and 1.2 for clients and servers, with post-quantum key exchange, non-blocking I/O, STARTTLS, and session resumption. [Docs](https://tls.zig-utils.org) |
| [**zig-sftp**](https://github.com/zig-utils/zig-sftp) | An SFTP v3 server library and CLI with strict path confinement. Plugs into OpenSSH as a subsystem. |

## 🛡️ Security

| Project | What it is |
| --- | --- |
| [**zig-anti-virus**](https://github.com/zig-utils/zig-anti-virus) | A low-memory anti-malware engine and daemon that reads ClamAV signatures and speaks the clamd protocol. *Release candidate.* |
| [**zig-waf**](https://github.com/zig-utils/zig-waf) | An embeddable web application firewall built around OWASP CRS 4, with Nginx, Caddy, Envoy, and HAProxy integrations. *Pre-alpha.* [Docs](https://waf.zig-utils.org) |
| [**zig-injection**](https://github.com/zig-utils/zig-injection) | Allocation-free SQL injection and XSS detection, targeting libinjection 4 behavior. Zig and C APIs. [Docs](https://injection.zig-utils.org) |

## 🔤 Text & Data

| Project | What it is |
| --- | --- |
| [**zig-regex**](https://github.com/zig-utils/zig-regex) | A linear-time Thompson NFA paired with a backtracking engine for lookaround, backreferences, and named groups. [Docs](https://regex.zig-utils.org) |
| [**zig-xml**](https://github.com/zig-utils/zig-xml) | A lenient, allocation-light XML and HTML tokenizer for untrusted markup, with HTML5 character-reference decoding. [Docs](https://xml.zig-utils.org) |
| [**zig-mime**](https://github.com/zig-utils/zig-mime) | A streaming, allocation-free MIME parser that tolerates the malformed input real mail and uploads contain. |
| [**zig-faker**](https://github.com/zig-utils/zig-faker) | Realistic, reproducible fake data across more than 20 categories and 55 locales. [Docs](https://faker.zig-utils.org) |

## 🧰 Application Development

| Project | What it is |
| --- | --- |
| [**zig-cli**](https://github.com/zig-utils/zig-cli) | Type-safe, compile-time validated command-line interfaces with routing, help output, and interactive prompts. [Docs](https://cli.zig-utils.org) |
| [**zig-config**](https://github.com/zig-utils/zig-config) | A typed configuration loader that deep-merges files, environment variables, and defaults. [Docs](https://config.zig-utils.org) |
| [**zig-css**](https://github.com/zig-utils/zig-css) | Tailwind-compatible utility classes to CSS in one native binary, with a CSS parser and minifier. |
| [**zig-error-handling**](https://github.com/zig-utils/zig-error-handling) | A `Result(T, E)` type with mapping, chaining, and pattern matching, at no runtime cost. [Docs](https://error-handling.zig-utils.org) |

## ⌚ Wearables

| Project | What it is |
| --- | --- |
| [**zig-oura**](https://github.com/zig-utils/zig-oura) | Oura Ring BLE authentication, lossless history sync, and event decoding, with C, Swift, and TypeScript bindings. *Experimental; hardware validation is still required.* |
| [**zig-garmin**](https://github.com/zig-utils/zig-garmin) | Garmin BLE framing, GFDI file transfer, and telemetry decoding, with a TypeScript session client. *Experimental; hardware validation is still required.* |

## 🔬 Testing & Benchmarking

| Project | What it is |
| --- | --- |
| [**zig-test-framework**](https://github.com/zig-utils/zig-test-framework) | Jest and Vitest-style testing with matchers, mocks, snapshots, coverage, and watch mode. [Docs](https://test-framework.zig-utils.org) |
| [**zig-benchmarks**](https://github.com/zig-utils/zig-benchmarks) | High-precision benchmarking with percentile statistics and clean terminal output. [Docs](https://benchmarks.zig-utils.org) |

## 📦 Release Tooling

| Project | What it is |
| --- | --- |
| [**zig-bump**](https://github.com/zig-utils/zig-bump) | Bump the version in `build.zig.zon`, with optional commit, tag, and push. [Docs](https://bump.zig-utils.org) |
| [**zig-changelog**](https://github.com/zig-utils/zig-changelog) | Generate changelogs from conventional commits, as a library or a CLI. [Docs](https://changelog.zig-utils.org) |
| [**zig-starter**](https://github.com/zig-utils/zig-starter) | A library template with tests, a C ABI, a Bun binding, and prebuilt releases already set up. [Docs](https://starter.zig-utils.org) |

## Getting Started

Add a library with the Zig package manager:

```sh
zig fetch --save=regex git+https://github.com/zig-utils/zig-regex#v0.5.5
```

Then import it in your `build.zig`:

```zig
const regex = b.dependency("regex", .{
    .target = target,
    .optimize = optimize,
});

exe.root_module.addImport("regex", regex.module("regex"));
```

Many are also published to [Pantry](https://github.com/pantry-pm/pantry), for example `pantry add zig-regex`. Check each repository for its module name, install steps, and minimum Zig version.

## Contributing

Issues and pull requests are welcome on every repository. Good first steps: pick an open issue, add a test case, or improve documentation. If you are unsure where something belongs, ask in Discord.

## About This Repository

This repository holds the [organization profile](profile/README.md), the [zig-utils.org](https://zig-utils.org) site, and the build for each library's documentation site. The documented libraries are listed in [`scripts/libraries.ts`](scripts/libraries.ts).

## Community

- 💬 [zig-utils Discord](https://zig-utils.org/discord): questions, design discussion, and release news
- 💬 [Stacks Discord](https://stacksjs.com/discord): the wider community behind these projects
- 🐛 GitHub Issues on the relevant repository: bugs and feature requests

<p align="center">Made with 💙</p>
