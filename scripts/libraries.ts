/**
 * The zig-utils libraries, as one list.
 *
 * The deploy config, the docs build script and the marketing page all read
 * from here so they cannot disagree about which libraries exist or where their
 * documentation is published.
 *
 * `slug` is BOTH the documentation subdomain (`<slug>.zig-utils.org`) and the
 * `dist/` directory the built site lands in. `repo` is the GitHub repository
 * the docs are cloned from — note that these are not always `zig-<slug>`.
 */
export interface Library {
  /** Documentation subdomain + dist directory name. */
  slug: string
  /** `owner/name` on GitHub. */
  repo: string
  /** Display name, as the library is referred to in prose. */
  name: string
  /** One line, used as the docs site description. */
  tagline: string
  /** Grouping on the marketing page. */
  category: Category
  /** False when the package is not in the Pantry registry, so no install command is shown. */
  pantry?: false
}

export type Category =
  | 'Runtime & engines'
  | 'AI & media'
  | 'Search & maps'
  | 'Networking'
  | 'Security'
  | 'Text & data'
  | 'Building applications'
  | 'Wearables'
  | 'Testing, benchmarking & release'

/** Section order on the marketing page. */
export const CATEGORIES: Category[] = [
  'Runtime & engines',
  'AI & media',
  'Search & maps',
  'Networking',
  'Security',
  'Text & data',
  'Building applications',
  'Wearables',
  'Testing, benchmarking & release',
]

export const LIBRARIES: Library[] = [
  {
    slug: 'js',
    repo: 'zig-utils/zig-js',
    name: 'zig-js',
    tagline: 'A pure-Zig JavaScript engine with a JavaScriptCore-shaped C API.',
    category: 'Runtime & engines',
  },
  {
    slug: 'gc',
    repo: 'zig-utils/zig-gc',
    name: 'zig-gc',
    tagline: 'A precise, tri-color mark-sweep garbage collector, generic over an embedder binding.',
    category: 'Runtime & engines',
  },
  {
    slug: 'tensor',
    repo: 'zig-utils/zig-tensor',
    name: 'zig-tensor',
    tagline: 'Pure-Zig tensor, quantized GEMM, Conv1d, BiLSTM, STFT/Mel, autograd, and Apple Metal runtime shared across zig-utils AI libraries.',
    category: 'AI & media',
    pantry: false,
  },
  {
    slug: 'tts',
    repo: 'zig-utils/zig-tts',
    name: 'zig-tts',
    tagline: 'Pure-Zig voice creation and hybrid TTS (Kokoro-82M, VITS/Piper, zero-download Klatt formant, SLERP voice blending, cloning, and Voice Designer Studio).',
    category: 'AI & media',
    pantry: false,
  },
  {
    slug: 'ocr',
    repo: 'zig-utils/zig-ocr',
    name: 'zig-ocr',
    tagline: 'OCR and handwriting recognition with a built-in trainer. Reads Kraken and Tesseract models.',
    category: 'AI & media',
  },
  {
    slug: 'speech-recognition',
    repo: 'zig-utils/zig-speech-recognition',
    name: 'zig-speech-recognition',
    tagline: 'Speech-to-text that loads Whisper models directly, with streaming and word timestamps.',
    category: 'AI & media',
  },
  {
    slug: 'audio',
    repo: 'zig-utils/zig-audio',
    name: 'zig-audio',
    tagline: 'Audio codecs, DSP, FFT and resampling. Reads WAV, FLAC, MP3, Ogg, M4A, WebM and more.',
    category: 'AI & media',
  },
  {
    slug: 'video',
    repo: 'zig-utils/zig-video',
    name: 'zig-video',
    tagline: 'Video containers, codecs, filters, color, subtitles and streaming in one library.',
    category: 'AI & media',
    pantry: false,
  },
  {
    slug: 'camera',
    repo: 'zig-utils/zig-camera',
    name: 'zig-camera',
    tagline: 'Raspberry Pi 5 camera capture and recording on top of libcamera. Not yet measured on hardware.',
    category: 'AI & media',
    pantry: false,
  },
  {
    slug: 'search',
    repo: 'zig-utils/zig-search',
    name: 'zig-search',
    tagline: 'A disk-first full-text and vector search engine that also speaks the Typesense and Meilisearch APIs.',
    category: 'Search & maps',
    pantry: false,
  },
  {
    slug: 'search-engine',
    repo: 'zig-utils/zig-search-engine',
    name: 'zig-search-engine',
    tagline: 'Search-engine integrations for Zig services. Declare a collection as a schema.',
    category: 'Search & maps',
    pantry: false,
  },
  {
    slug: 'routing',
    repo: 'zig-utils/zig-routing',
    name: 'zig-routing',
    tagline: 'A port of the Valhalla routing engine, aiming for the same HTTP API. In early development.',
    category: 'Search & maps',
    pantry: false,
  },
  {
    slug: 'http',
    repo: 'zig-utils/zig-http',
    name: 'zig-http',
    tagline: 'An HTTP/1.1 server with one event loop per worker thread and no allocation once warm.',
    category: 'Networking',
  },
  {
    slug: 'tls',
    repo: 'zig-utils/zig-tls',
    name: 'zig-tls',
    tagline: 'Pure Zig TLS 1.3 and 1.2 — client and server, non-blocking I/O, STARTTLS.',
    category: 'Networking',
  },
  {
    slug: 'sftp',
    repo: 'zig-utils/zig-sftp',
    name: 'zig-sftp',
    tagline: 'An SFTP v3 server library and CLI with strict path confinement.',
    category: 'Networking',
  },
  {
    slug: 'anti-virus',
    repo: 'zig-utils/zig-anti-virus',
    name: 'zig-anti-virus',
    tagline: 'A low-memory anti-malware engine that reads ClamAV signatures and speaks the clamd protocol.',
    category: 'Security',
    pantry: false,
  },
  {
    slug: 'waf',
    repo: 'zig-utils/zig-waf',
    name: 'zig-waf',
    tagline: 'An embeddable web application firewall targeting ModSecurity 3 / Coraza semantics.',
    category: 'Security',
    pantry: false,
  },
  {
    slug: 'injection',
    repo: 'zig-utils/zig-injection',
    name: 'zig-injection',
    tagline: 'Allocation-free SQLi and XSS detection, behaviorally compatible with libinjection 4.',
    category: 'Security',
  },
  {
    slug: 'regex',
    repo: 'zig-utils/zig-regex',
    name: 'zig-regex',
    tagline: 'A linear-time Thompson NFA paired with a backtracking engine for lookaround and backreferences.',
    category: 'Text & data',
  },
  {
    slug: 'xml',
    repo: 'zig-utils/zig-xml',
    name: 'zig-xml',
    tagline: 'A lenient, allocation-light XML/HTML pull tokenizer built for untrusted markup.',
    category: 'Text & data',
  },
  {
    slug: 'mime',
    repo: 'zig-utils/zig-mime',
    name: 'zig-mime',
    tagline: 'A streaming, allocation-free MIME parser that tolerates malformed input.',
    category: 'Text & data',
  },
  {
    slug: 'faker',
    repo: 'zig-utils/zig-faker',
    name: 'zig-faker',
    tagline: 'Realistic fake data for tests, seeds and prototypes — 20+ categories across 55 locales.',
    category: 'Text & data',
  },
  {
    slug: 'cli',
    repo: 'zig-utils/zig-cli',
    name: 'zig-cli',
    tagline: 'Type-safe, compile-time validated CLIs. Define options as a struct.',
    category: 'Building applications',
  },
  {
    slug: 'config',
    repo: 'zig-utils/zig-config',
    name: 'zig-config',
    tagline: 'A smart configuration loader — files, home directory, env vars and defaults, deep-merged.',
    category: 'Building applications',
  },
  {
    slug: 'error-handling',
    repo: 'zig-utils/zig-error-handling',
    name: 'zig-error-handling',
    tagline: 'A Result(T, E) type with chainable map / andThen and zero runtime overhead.',
    category: 'Building applications',
  },
  {
    // Formerly cwcss/zig-crosswind. The docs keep the original subdomain so
    // existing links to crosswind.zig-utils.org still work.
    slug: 'crosswind',
    repo: 'zig-utils/zig-css',
    name: 'zig-css',
    tagline: 'Tailwind-compatible utility classes to CSS in one native binary, with a CSS parser and minifier.',
    category: 'Building applications',
  },
  {
    slug: 'oura',
    repo: 'zig-utils/zig-oura',
    name: 'zig-oura',
    tagline: 'Oura Ring BLE authentication, history sync and event decoding. Experimental.',
    category: 'Wearables',
  },
  {
    slug: 'garmin',
    repo: 'zig-utils/zig-garmin',
    name: 'zig-garmin',
    tagline: 'Garmin BLE framing, GFDI file transfer and telemetry decoding. Experimental.',
    category: 'Wearables',
    pantry: false,
  },
  {
    slug: 'test-framework',
    repo: 'zig-utils/zig-test-framework',
    name: 'zig-test-framework',
    tagline: 'Jest/Vitest-style testing for Zig: describe/it, matchers, mocks, snapshots and coverage.',
    category: 'Testing, benchmarking & release',
  },
  {
    slug: 'benchmarks',
    repo: 'zig-utils/zig-benchmarks',
    name: 'zig-benchmarks',
    tagline: 'A mitata-inspired benchmark harness with high-precision timing and percentile statistics.',
    category: 'Testing, benchmarking & release',
  },
  {
    slug: 'bump',
    repo: 'zig-utils/zig-bump',
    name: 'zig-bump',
    tagline: 'One command to bump the version in build.zig.zon — interactive, with commit, tag and push.',
    category: 'Testing, benchmarking & release',
  },
  {
    slug: 'changelog',
    repo: 'zig-utils/zig-changelog',
    name: 'zig-changelog',
    tagline: 'Generate changelogs from conventional commits, as a library or a CLI.',
    category: 'Testing, benchmarking & release',
  },
  {
    slug: 'starter',
    repo: 'zig-utils/zig-starter',
    name: 'zig-starter',
    tagline: 'A production-ready template wiring the collection together for a new library or CLI.',
    category: 'Testing, benchmarking & release',
  },
]
