// ╔══════════════════════════════════════════════════════════════╗
// ║  🎯 EDIT SEMUA DI SINI — Save, refresh browser, done.      ║
// ║  Dipakai bareng index.html dan index-3d.html, jadi cukup    ║
// ║  edit sekali di file ini untuk mengubah kedua halaman.      ║
// ╚══════════════════════════════════════════════════════════════╝

const CONFIG = {

  // ─── 👤 INFO DASAR ───
  name: "Fitri Maharani",
  logoFirst: "Fitri",
  logoAccent: "Maharani",
  resumeFile: "Fitri-Maharani-CV.pdf",               // isi nama file PDF kalau CV siap; kosong = tombol Download CV disembunyikan

  // ─── 📸 FOTO CAROUSEL ───
  // Taruh file foto di folder yang sama, lalu tambahin namanya di sini.
  // Auto-slide tiap 4 detik, bisa juga geser manual / klik dot.
  // Minimal 1 foto, maksimal bebas.
  photos: [
    "fitri-about.jpg",
    // "foto1.jpg",
    // "foto2.jpg",
    // "foto3.jpg",
    // "foto4.jpg",
    // "foto-lulus.jpg",
    // "foto-presentasi.jpg",
  ],
  photoAutoSlideSeconds: 4,  // ganti angka = ganti kecepatan auto-slide

  // ─── 🏠 HERO ───
  hero: {
    tag: "Apple Developer Institute · AIML",
    headlines: [
      "Hey, I'm",
      "Fitri Maharani.",
      "I teach machines to see,",
      "hear, and think.",
    ],
    description:
      "iOS developer with a thing for machine learning. I build apps where " +
      "AI does the heavy lifting, from reading damaged receipts to " +
      "understanding spoken food orders. Currently at Apple Developer Institute for AI/ML.",
    buttons: {
      primary: { text: "See My Work", link: "#projects" },
      secondary: { text: "Let's Talk", link: "#contact" },
      resume: true,
    },
    // ↓ dipakai index.html (tampilan clay)
    roles: ["AI/ML Engineer", "iOS Developer", "Computer Vision", "LLMs & RAG", "Speech AI"],
    bio:
      "<b>Telecommunication Engineering</b> graduate, now an <b>AI/ML Engineer learner</b> at the " +
      "<b>Apple Developer Institute for AIML</b>. I build AI that feels natural in everyday life, across " +
      "<b>computer vision, speech, LLMs and RAG</b>, and take models from raw data all the way into " +
      "<b>native iOS and macOS apps</b>.",
  },

  // ─── 🧩 WHAT I DO ─── (kartu warna-warni; toy = bentuk mainan clay: ring, mic, chat, bars, phone, cube, ball, spark)
  capabilities: {
    intro: "From the first dataset to a model running inside a native app, plus the networking know-how from my telecom roots.",
    items: [
      { title: "Computer Vision",  text: "Detection, tracking, cross-camera re-ID and image restoration.",                toy: "lens"  },
      { title: "Speech & Audio",   text: "Real-time voice pipelines, from voice activity detection to spoken replies.",   toy: "mic"   },
      { title: "LLMs & RAG",       text: "Local LLMs and hybrid retrieval that stay grounded in your own material.",      toy: "chat"  },
      { title: "Predictive ML",    text: "Scraping, cleaning and training tabular models, then shipping them on device.", toy: "bars"  },
      { title: "iOS & macOS Apps", text: "Native SwiftUI apps that put the model where people actually use it.",          toy: "phone" },
      { title: "Networking",       text: "LAN and WLAN deployment, Ruckus access points and PRTG monitoring.",            toy: "wifi"  },
    ],
    closing: { title: "From raw data to a model in your pocket.", tag: "Telecom roots, AI focus" },
  },

  // ─── 🛤 JOURNEY ─── (timeline di bagian About, urutan di sini = urutan tampil, terbaru di atas)
  journey: [
    { when: "Apr 2026 – now", title: "AI/ML Engineer Learner",           where: "Apple Developer Institute for AIML" },
    { when: "Feb – Jul 2024", title: "Hardware Development Intern",      where: "Omah IoT · Polines Data Center" },
    { when: "2021 – 2025",    title: "D4 Telecommunication Engineering", where: "Politeknik Negeri Semarang" },
  ],

  // ─── 👤 ABOUT ───
  about: {
    title: "From hydroponics\nto AI pipelines.",
    stats: [
      { number: "7",  label: "Projects" },
      { number: "1",  label: "Publication" },
      { number: "4",  label: "AI domains" },
    ],
    paragraphs: [
      'I started my journey building <span class="hl">IoT systems for hydroponic farms</span>, connecting sensors, syncing edge-to-cloud data, and figuring out how to make plants healthier with code. That curiosity led me straight into machine learning.',

      'Now I\'m at the <span class="hl">Apple Developer Institute for AI/ML</span>, where I\'ve built production-ready iOS apps powered by computer vision, NLP, and audio processing. I\'ve trained models from scratch, deployed them on-device via Core ML and ONNX, and built full-stack AI pipelines with RAG, vector databases, and local LLMs.',

      'I\'m the kind of developer who <span class="hl">deliberately avoids the easy route</span>. I skipped Apple\'s Vision framework to learn how OCR actually works at the model level. I believe understanding the fundamentals makes you build better things.',
    ],
    badges: [
      { icon: "🍎", text: "Apple Developer Institute", color: "teal" },
      { icon: "📄", text: "Published Researcher",      color: "amber" },
      { icon: "🎓", text: "Teaching Assistant",         color: "accent" },
    ],
  },

  // ─── 🛠 SKILLS ───
  skills: {
    title: "Four AI domains.\nOne full stack.",
    categories: [
      { label: "Apple / iOS",          items: ["Swift","SwiftUI","Foundation Models","SwiftData","Core ML","ONNX Runtime","Xcode","CocoaPods"] },
      { label: "Machine Learning & AI", items: ["Python","PyTorch","XGBoost","NAFNet","PaddleOCR","MLX","Qwen2.5-VL","Gemma 3","SileroVAD","RAG"] },
      { label: "Backend & Data",        items: ["FastAPI","ChromaDB","BM25","HuggingFace","REST API"] },
      { label: "IoT & Hardware",        items: ["Arduino","ESP32","Edge Computing","MQTT","Sensor Integration"] },
    ],
  },

  // ─── 💼 PROJECTS ───
  // Setiap project punya: image (screenshot) dan demoVideo (link video/gif)
  // Kosongkan = tampil icon. Isi nanti kalau sudah punya screenshot/video.
  projects: {
    sectionLabel: "Apple Developer Institute · AIML",
    title: "Projects that ship.",

    featured: {
      type: "Computer Vision · Challenge 2",
      title: "U See: How People Move Through a Space",
      description:
        "A macOS app that turns ordinary multi-camera CCTV footage into movement " +
        "patterns on a floor plan: YOLO11s detection, BoT-SORT tracking, OSNet re-ID, " +
        "then paths, heatmaps, and zones. Every choice was measured on Wildtrack and a " +
        "hand-labeled office pantry; one tracker setting added 10 IDF1 points, more than any model swap. " +
        "People are pixelated in every output, and a local Qwen3-8B chatbot answers questions.",
      icon: "📹",
      image: "usee-featured.jpg",
      demoVideo: "",   // ← nanti: link demo
      tags: ["YOLO11s","BoT-SORT","OSNet Re-ID","Homography","DeepLabV3","Qwen3-8B","SwiftUI"],
      links: [{ label: "GitHub →", url: "https://github.com/glxy-sn/path-simulation" }],
      // ↓ Isi ini = muncul di popup detail. Dikosongkan = nggak tampil.
      detail: {
        overview: [
          "Understanding how people move through an area helps architects improve how it is designed and managed, but observing those patterns by hand is slow. With insights from Prof. Astrid and Dr. Stephanus Evert Indrawan (Department of Architecture, Ciputra University), we explored how computer vision can do that observing for them.",
          "U See takes footage from several existing CCTV cameras, detects and tracks every visitor, fuses the same person across cameras, and projects everyone onto the floor plan. The results become three views: object detection, movement patterns, and crowd analytics (foot traffic and time spent).",
          "Built with Shafa Tiara and Daffa Ashdaqfillah. I worked on the ML pipeline (detection, tracking, and cross-camera re-ID) and the on-device chatbot that answers questions about each analysis.",
        ],
        highlights: [
          { label: "Tracking IDF1, one setting", value: "40→50" },
          { label: "ID switches", value: "−29%" },
          { label: "Detector recall, real pantry", value: "0.82" },
        ],
        sections: [
          { title: "Pipeline", text: "YOLO detects people in each camera, BoT-SORT keeps their IDs over time with OSNet appearance features, and a homography projects each person's feet onto the floor plan. Paths, heatmaps, zone counts and time spent come from those floor-plan tracks. A local Qwen3-8B answers questions about each analysis." },
          { title: "Benchmark", text: "Four notebooks, each starting from the last one's finding. Detectors and trackers were scored on Wildtrack (7 calibrated cameras, human ground truth) with precision/recall, IDF1, HOTA and ID switches. Six Re-ID models were scored with mAP, two of them trained on Kaggle. Then the system moved to a real office pantry, where 106 people were labeled by hand." },
          { title: "What it found", text: "About 1 in 4 people stays hidden behind others, and no detector setting fixed it (recall 0.774), so the tracker has to remember them. Opening BoT-SORT's Re-ID gates took IDF1 from 40.1 to 49.8 and cut ID switches 29%; swapping the Re-ID model from worst to best added about 1 point. The CLIP-ReID I trained had the best mAP (49.0) but the worst IDF1 (41.9): a component metric didn't predict the system. In the pantry, the tracker's default threshold silently dropped 40% of detections, mostly seated people." },
          { title: "Honest limits", text: "Cross-camera matching in the pantry was right only 14–20% of the time, so same-person links across those cameras can't be trusted yet. Counts and heatmaps don't depend on identity, so they hold up. Identity metrics come from Wildtrack only; the pantry has labels for detection, not identity. The app ships the smaller yolo11s and OSNet x0.25 for speed, not the best research picks." },
        ],
        images: ["usee-benchmark.jpg", "usee-detection.jpg", "usee-paths.jpg", "usee-heatmap.jpg"],
        video: "",       // ← nanti: rekaman aplikasi
      },
    },

    cards: [
      {
        type: "Computer Vision · Challenge 4",
        title: "Mining Machine States from PTZ CCTV",
        description:
          "Turns pan-tilt-zoom mining CCTV into per-second machine states (loading, queue, dumping, digging, idle) " +
          "and loading-cycle metrics, for an industry partner. A tracker that compensates for camera moves took ID " +
          "accuracy from 0.62 to 0.80 IDF1, and the state rules reach 0.866 macro F1 against hand-reviewed video.",
        icon: "⛏️",
        image: "mining-card.jpg",
        demoVideo: "",
        tags: ["Object Tracking","ByteTrack","Optical Flow","Homography","Pose Estimation","YOLO"],
        links: [],
        detail: {
          overview: [
            "Mining supervisors want cycle numbers per truck and excavator: how long loading took, how long trucks queued, how many scoops each truck got. " +
            "The site cameras pan and zoom several times a minute, which breaks standard trackers. This project turns that video into states and cycles a dashboard can use.",
          ],
          highlights: [
            { label: "Tracking IDF1, PTZ video", value: "0.62→0.80" },
            { label: "State macro F1 (target 0.85)", value: "0.866" },
            { label: "Loadings with scoop count ±1", value: "20/22" },
          ],
          sections: [
            { title: "Pipeline", text: "A detector finds excavators and dump trucks. The tracker is ByteTrack plus camera-motion compensation (Lucas-Kanade optical flow + RANSAC), re-linking after big pans and zooms (SIFT homography + Hungarian matching), track linking and gap filling. Rule-based states are assigned every second from box motion, distance to the nearest excavator, dump-body height and arm movement, then smoothed into loading cycles. An excavator pose model times each scoop." },
            { title: "Benchmark", text: "Tracking: a 14.4-minute PTZ recording with 39 machines whose IDs were reviewed by hand (39,573 boxes). States: four test videos (about 50 minutes, 90,153 reviewed boxes) scored second by second. Scoops: 22 truck loadings with 54 annotated scoops." },
            { title: "What it found", text: "Camera-motion compensation was the biggest win: machines keeping their ID through a big camera move went from 16 to 61 of 115, and ID switches fell from 83 to 34. BoT-SORT's appearance re-ID lost both trucks in a crossing clip, so ByteTrack stayed. Thirteen versions of the state rules took macro F1 from 0.779 to 0.866 (accuracy 0.905). The pose model raised scoop-timing recall from 0.54 to 0.72." },
            { title: "Honest limits", text: "Excavator digging is the weakest state (F1 0.64), partly because reviewers labeled the gap between two trucks as loading. Bulldozers were dropped: the detector learned about six specific bulldozers and recognized 0 of 12 new ones. Accuracy falls on a medium-distance dump-area camera (macro F1 0.755)." },
            { title: "Team & credit", text: "A team project with an industry partner, using public and team-labeled footage. I worked on the PTZ tracking, the state rules and their evaluation, alongside detector and pose experiments; labeling and the deployed detector were shared team work." },
          ],
          images: ["mining-benchmark.jpg"],
          video: "",
        },
      },
      {
        type: "macOS Tool · Open Source",
        title: "Claude Ping: Never Miss a Finished Answer",
        description:
          "A macOS tool that puts a big, click-through border around the screen when " +
          "Claude finishes or needs you, with a card that jumps straight to the right " +
          "window. It listens to Claude Code, Claude Desktop and claude.ai, and adds a " +
          "menu bar meter for the 5-hour usage limit. Everything is event-driven, so " +
          "it uses no CPU while Claude is idle.",
        icon: "🟢",
        image: "claudeping-card.jpg",
        demoVideo: "",
        tags: ["Lua","Hammerspoon","Claude Code Hooks","macOS Accessibility","Bash","Open Source"],
        links: [{ label: "GitHub →", url: "https://github.com/Fitrim1411/claude-ping" }],
        // ↓ Isi ini = muncul di popup detail. Dikosongkan = nggak tampil.
        detail: {
          overview: [
            "I often asked Claude something, switched to another window, and forgot to come back. macOS notifications were too easy to miss. Claude Ping makes it impossible to miss: a thick colored border around every screen (green for done, orange for a question, red for an error) and a card listing every session that is waiting. Click a row and it jumps to that exact window, even on a second display.",
            "Each Claude app needed its own signal. Claude Code uses its official hooks, which send one tiny request to a local server in Hammerspoon. Claude Desktop has no hooks and runs its Code tab in a VM, so the module reads the Stop and Send buttons through macOS Accessibility, but only after you leave the window and only while Claude is answering. claude.ai uses an optional userscript.",
            "The menu bar also shows how much of the 5-hour limit is used and how long until it resets, refreshed once each time Claude finishes. Nothing polls in the background: idle CPU stays at 0%, and one Claude Desktop check takes about 10–20 ms.",
          ],
          highlights: [ { label: "Signal sources", value: "3 apps" }, { label: "Idle CPU", value: "0%" }, { label: "Lua module", value: "1,160 lines" } ],
          images: ["claudeping-hero.jpg", "claudeping-how-it-works.jpg", "claudeping-usage-meter.jpg"],
          video: "",
        },
      },
      {
        type: "On-device LLM · Challenge 3",
        title: "littlebrain: Remember What You Read",
        description:
          "An iPhone app that turns whatever you read, like a Google AI Mode answer, " +
          "an article or a screenshot, into flashcards, then brings them back on a " +
          "Leitner schedule through interactive notifications and a widget. Cards are " +
          "written by Apple's on-device Foundation Models, and every model output is " +
          "checked in Swift before it reaches the screen.",
        icon: "🌱",
        image: "littlebrain-card.jpg?v=2",
        demoVideo: "",
        tags: ["Foundation Models","Translation","SwiftData","App Intents","WidgetKit","SwiftUI"],
        links: [{ label: "GitHub →", url: "https://github.com/Fitrim1411/littlebrain" }],
        // ↓ Isi ini = muncul di popup detail. Dikosongkan = nggak tampil.
        detail: {
          overview: [
            "Most of what we read on a phone is gone a few days later. littlebrain catches it where it happens: select text in any app and share it, or share a screenshot and the text is read automatically. The note is saved right away, and its cards follow in the background.",
            "Every model call runs on-device with Apple's Foundation Models. The model doesn't accept Indonesian input, so Indonesian material goes through Apple's Translation framework first and the cards come back in Indonesian. Rules that code can decide, like no yes/no questions, live in a Swift verifier instead of the prompt. Written as a prompt rule, it still let six yes/no cards through in one run. As code, it lets through none.",
            "Cards come back through interactive notifications you can answer without opening the app, a widget, and the app itself. Five Leitner boxes space each card out from 1 to 30 days.",
          ],
          highlights: [
            { label: "Yes/no cards after the Swift Verifier", value: "5→0" },
            { label: "Card score, rubric 5–15", value: "9.5→10.4" },
            { label: "Unit tests", value: "406" },
          ],
          sections: [
            { title: "Evaluation", text: "12 test notes (Indonesian, English, long, conceptual, throwaway, duplicate, broken OCR, mixed) run on a real iPhone, because Foundation Models fails every request in the simulator. Each card is scored by hand on five criteria (source, depth, clarity, worth remembering, format), 1–3 each. Four defects are also checked by code on every run and must stay at zero: yes/no answers, duplicate options, answers that repeat the question, and over-long questions." },
            { title: "What it found", text: "Forbidding yes/no cards more firmly in the prompt made things slightly worse (average 9.5 → 9.41, yes/no cards 5 → 6). Moving the same rule into a Swift Verifier rejected all of them, and the average rose to 10.38 over 21 cards. Running identical code twice gave 11.08 and 9.44, a bigger swing than the fix itself, so every change is now judged over at least three runs, and gaps under 1.5 points count as unmeasured." },
            { title: "Honest limits", text: "The average is still under the 11 target. What code can check now lives in code; what needs judgment, like whether a train timetable is worth remembering or whether a question goes deep enough, the small on-device model still often gets wrong. 15 experiments are logged, including the ones that were rolled back." },
          ],
          images: ["littlebrain-benchmark.jpg", "littlebrain-capture.jpg?v=2", "littlebrain-review.jpg?v=2", "littlebrain-track.jpg?v=2"],
          video: "",
        },
      },
      {
        type: "Audio · Challenge 1",
        title: "Pezen: The AI Waiter That Actually Listens",
        description:
          "An iPad table app where diners order by talking. My part is the voice pipeline: Whisper and Llama 3.2 3B on Apple Silicon turn " +
          "\"es teh dua, ayam goreng satu jangan pedas\" into exact cart actions and a spoken reply. " +
          "A 32-case benchmark (12 held out) took the same model from 34% to 63% correct orders.",
        icon: "🎙️",
        image: "pezen-card.jpg",
        demoVideo: "",   // ← nanti: rekaman iPad Simulator
        tags: ["Whisper · MLX","Llama 3.2","Speech-to-Text","Evaluation","FastAPI","SwiftUI"],
        links: [{ label: "GitHub →", url: "https://github.com/Fitrim1411/pezen-ai-waiter" }],
        // ↓ Isi ini = muncul di popup detail. Dikosongkan = nggak tampil.
        detail: {
          overview: [
            "Diners order by talking to an iPad on the table. The app records until they stop talking and sends the audio to the pipeline. " +
            "The pipeline turns it into cart actions (add, remove, change quantity, notes like \"jangan pedas\", checkout) and a short reply the iPad reads aloud.",
          ],
          highlights: [
            { label: "Correct orders, same 3B model", value: "34→63%" },
            { label: "Median reply on a Mac", value: "4.7 s" },
            { label: "Whisper WER, formal speech", value: "0.03" },
          ],
          video: "",       // ← nanti: "pezen-demo.mp4#t=0.1"
          sections: [
            { title: "Pipeline", text: "FastAPI server on Apple Silicon. Audio checks (length, loudness, clipping), then Whisper large-v3-turbo (MLX), then Llama 3.2 3B (MLX, 4-bit) writes JSON with dish names. The server matches names to menu ids, keeps notes, and drops anything not on the menu or sold out. It follows the team's app contract, so the iPad uses it by setting its AI Waiter URL." },
            { title: "Benchmark", text: "A case passes only if the exact cart actions come back. 20 test cases cover orders, multi-item, notes, quantity changes, removals, clear, checkout, questions, ambiguity, and self-repair. 12 more were written before tuning and never used to tune. Speech is checked separately with WER on formal and slang Indonesian." },
            { title: "What it found", text: "The old server.py was secretly starting a different file. Small LLMs can't copy 24-character MongoDB ids, so they wrote \"A\" or \"C\" and every action was thrown away. Letting the model write the dish name took Llama 3.2 3B from 34% to 63%. Qwen2.5 7B reaches 72% but takes 10.5 s per reply, too slow for a conversation, so the 3B model stays the default." },
            { title: "Honest limits", text: "Self-repair inside one sentence (\"dua eh tiga\") still often keeps both. Ambiguous items (\"mau mie satu\") get guessed instead of asked. Slang speech has 0.21 WER, and the speech check uses 10 synthetic voices, not real diners." },
            { title: "Team & credit", text: "Pezen was a team project. The iPad app, on-device MLX pipeline, and Rust backend were built by Kemal Dwi Heldy Muhammad and the team. I built the server-side voice pipeline and its benchmark (v2 shown here)." },
          ],
          images: ["pezen-benchmark.jpg", "pezen-poster.jpg", "pezen-how.jpg"],
        },
      },
      {
        type: "NLP · Challenge 1",
        title: "LearnToRecall: Chat With Your Textbook",
        description:
          "A macOS app: open a school textbook, turn any pages into flashcards, and chat with the whole book with page citations. " +
          "Hybrid RAG (BM25 + multilingual embeddings, RRF) with Gemma 3 4B runs fully offline on the Mac. " +
          "Benchmarks drove the design: 100% page retrieval and 15/15 off-topic questions refused.",
        icon: "🧠",
        image: "ltr-card.jpg",
        demoVideo: "learntorecall-demo.mp4",
        tags: ["RAG","Hybrid Search","Gemma 3 · MLX","Evaluation","SwiftUI"],
        links: [{ label: "GitHub →", url: "https://github.com/Fitrim1411/learn-to-recall" }],
        // ↓ Isi ini = muncul di popup detail. Dikosongkan = nggak tampil.
        detail: {
          overview: [
            "Students review from their own textbooks, but most AI tools answer from general knowledge and can make things up. " +
            "LearnToRecall only answers from the uploaded book, cites the page, and says so when the book doesn't cover a question.",
          ],
          highlights: [
            { label: "Right page in the top 4", value: "100%" },
            { label: "Answers citing the right page", value: "93%" },
            { label: "Off-topic questions refused", value: "15/15" },
          ],
          video: "learntorecall-demo.mp4#t=0.1",
          sections: [
            { title: "Pipeline", text: "A SwiftUI macOS app talks to a local FastAPI backend. PyMuPDF text, then 3-sentence sliding windows per page. BM25 and multilingual MiniLM embeddings are fused with Reciprocal Rank Fusion, and Gemma 3 4B (MLX, 8-bit) answers from the top 4 chunks with (Halaman X) citations. Flashcards come from the same model, about 7 s per page." },
            { title: "Benchmark", text: "70 hand-checked questions over a 280-page Indonesian social-studies textbook (1,496 chunks), plus 15 off-topic questions. It measures retrieval (Hit@4, MRR) and grounding (does the answer cite the source page, does it refuse what the book doesn't cover)." },
            { title: "What it found", text: "The v1 hybrid search did worse than keywords alone (81% vs 96%) because its embedder was English-only. A multilingual model of the same size brought it to 100%. The 4B model never answered off-topic questions from memory, at the cost of refusing 10% of answerable ones." },
            { title: "Honest limits", text: "The questions were LLM-written from book passages and hand-filtered, so they share wording with the text. Real student phrasing will be harder than this set." },
            { title: "Team & credit", text: "v1 (poster below) was a team project. The macOS app was built by my teammate Khresna Sariyanto. v2 is my rewrite of the backend and the benchmark, plus fixes so the app runs on it: whole-book chat, a back button, and a fix for an MLX GPU crash on background jobs." },
          ],
          images: ["ltr-benchmark.jpg", "ltr-poster.jpg"],
        },
      },
      {
        type: "Tabular ML · Challenge 1",
        title: "House Price Predictor: A Price Range You Can Trust",
        description:
          "Predicts house prices across 15 Central Java cities from 12K scraped listings. " +
          "A leak-free XGBoost pipeline gives a price plus an 80% range calibrated with " +
          "conformal prediction. It runs on device in Core ML, and you can try it in the browser.",
        icon: "🏠",
        image: "house-card.jpg",
        demoVideo: "house-price-demo.mp4",
        tags: ["XGBoost","Conformal Prediction","SHAP","Core ML","SwiftUI","Web Scraping"],
        links: [
          { label: "Try it live →", url: "https://fitrim1411.github.io/house-price-jateng/" },
          { label: "GitHub →", url: "https://github.com/Fitrim1411/house-price-jateng" },
        ],
        // ↓ Isi ini = muncul di popup detail. Dikosongkan = nggak tampil.
        detail: {
          overview: [
            "Listing prices in Central Java vary widely, so it is hard to tell whether a price is fair for the size and city. " +
            "This project goes from scraped listings to a model in your pocket, and it reports a range alongside the price.",
          ],
          highlights: [
            { label: "Median error on unseen homes", value: "22.8%" },
            { label: "Real prices inside the 80% range", value: "81%" },
            { label: "Clean listings · 15 cities", value: "4,472" },
          ],
          video: "house-price-demo.mp4#t=0.1",
          sections: [
            { title: "Data", text: "Scraped 12,404 rumah123 listings, then cleaned them to 4,472 typical homes. Invalid rows were removed, IQR set the model scope, and only cities with at least 50 listings were kept." },
            { title: "Modeling", text: "The data is split 80/20 by city before anything else. City is target-encoded on the train split only, and the model predicts log price. Ridge, Random Forest and XGBoost were compared with 5-fold CV, and XGBoost was tuned with a 60-trial random search." },
            { title: "Uncertainty", text: "P10 and P90 quantile models are calibrated with conformalized quantile regression. Coverage on the held-out test set rose from 71% to 81%, against an 80% target." },
            { title: "Explainability", text: "SHAP shows that building area (40%), land area (25%) and city (22%) drive the price. Bedrooms and bathrooms add little once size is known." },
            { title: "Shipping", text: "The same trees ship twice: as 3 Core ML models in a SwiftUI app, and as JSON for an in-browser demo. Both are checked against Python. The Core ML converter drops XGBoost's base score, so it is written into the model spec by hand." },
            { title: "What changed from v1", text: "The first version (poster below) reported R² 0.66, but the city encoding and the tuning both used test data. After rebuilding without that leakage, R² is 0.58 and the price range is new. The lower number is the one that holds up on unseen homes." },
          ],
          images: ["house-pipeline.jpg", "house-poster.jpg"],
        },
      },
      {
        type: "Computer Vision · Challenge 1",
        title: "Receipt Scanner: Measured, Not Guessed",
        description:
          "Snap an Indonesian receipt and the app reads the store, items and total on device with Apple Vision. " +
          "I benchmarked every pipeline change on hand-labeled receipts. Total accuracy on held-out receipts went " +
          "from 29% to 65%, and the image-restoration model was removed because the data showed it hurt.",
        icon: "📸",
        image: "receipt-card.jpg",
        demoVideo: "receipt-demo.mp4",
        tags: ["Apple Vision","OCR","Benchmarking","SwiftUI","NAFNet"],
        links: [{ label: "GitHub →", url: "https://github.com/Fitrim1411/StrukScan" }],
        // ↓ Isi ini = muncul di popup detail. Dikosongkan = nggak tampil.
        detail: {
          overview: [
            "A team project at the Apple Developer Institute. The v1 app sent photos to a server that later went offline, so it could no longer read receipts. " +
            "I rebuilt the reading pipeline to run fully on device and measured each choice instead of assuming it helped.",
          ],
          highlights: [
            { label: "Totals right on unseen receipts", value: "65%" },
            { label: "v1 parser, same photos", value: "29%" },
            { label: "Model weight removed from the app", value: "−109 MB" },
          ],
          video: "receipt-demo.mp4",
          sections: [
            { title: "Benchmark", text: "Hand-labeled totals for 60 real receipt photos from a public dataset: 43 for development and 17 held out. The dataset photographs the same receipt several times, so 7 duplicates of dev receipts were removed from the test set to keep it leak-free." },
            { title: "Parser", text: "OCR boxes are de-skewed with the median text slope and grouped into printed rows. The total is read from the right \"total\" row, tolerating OCR slips like \"lotal\", and the app retries other rotations for sideways photos. It is about 150 lines of Swift and the same file runs in the benchmark." },
            { title: "What the data said", text: "Dev accuracy was 84% but held-out was 65%, which is the honest overfitting gap. The 96 MB NAFNet restoration step lowered held-out accuracy to 53% and cost about 1 s per scan, so it was taken out of the app." },
            { title: "Team & credit", text: "The v1 app, the NAFNet model and the PaddleOCR experiments were team work (poster below). The v2 on-device pipeline and the benchmark are mine." },
          ],
          images: ["receipt-benchmark.jpg", "receipt-poster.jpg"],
        },
      },
    ],
  },

  // ─── 📚 RESEARCH ───
  research: {
    title: "Published & peer-reviewed.",
    papers: [
      {
        type: "Undergraduate Thesis", color: "amber",
        title: "AI-Based Early Disease Detection for Hydroponic Lettuce Using IoT",
        description: "Built an end-to-end system that uses artificial intelligence to detect plant diseases early in hydroponic lettuce farms, connected via IoT sensors for real-time monitoring.",
        link: "https://etd.polines.ac.id/index.php?p=show_detail&id=15311&keywords=",
        linkText: "Read Full Thesis →",
      },
      {
        type: "International Journal (IJASEIT)", color: "teal",
        title: "Synchronization of Data Transmission between Edge and Cloud Network in IoT-Based Hydroponic Systems",
        description: "Explored how to reliably sync sensor data between edge devices and cloud infrastructure in hydroponic IoT systems. Published in the International Journal on Advanced Science, Engineering and Information Technology.",
        link: "https://ijaseit.insightsociety.org/index.php/ijaseit/article/view/20326",
        linkText: "Read Publication →",
      },
    ],
  },

  // ─── 📬 CONTACT ───
  contact: {
    title: "Let's build something\nworth shipping.",
    description: "Open for iOS development roles, AI/ML projects, and research collaborations. Whether it's a startup idea or a complex ML pipeline. I'm all ears.",
    links: [
      { icon: "✉",  label: "Email",     value: "fitrim1411@gmail.com", url: "mailto:fitrim1411@gmail.com" },
      { icon: "in", label: "LinkedIn",  value: "/in/fitri-maharani",   url: "https://www.linkedin.com/in/fitri-maharani-0ab984420" },
      { icon: "⌘",  label: "GitHub",    value: "@Fitrim1411",          url: "https://github.com/Fitrim1411" },
      { icon: "◎",  label: "Instagram", value: "@piyuyouw",            url: "https://www.instagram.com/piyuyouw/" },
    ],
  },

  footer: {
    left: "Built from scratch.",
    right: "iOS · AI/ML · IoT",
  },
};
