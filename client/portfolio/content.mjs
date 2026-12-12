const projects = [
  [
    "GenImage Detection Extension (GIDE)",
    null,
    "PyTorch, ONNX Runtime Web, Manifest V3",
    "My bachelor’s thesis explored detecting AI-generated images in the browser. I trained a compact PyTorch classifier on reproducibly generated and curated image data, tested its robustness to web transformations, calibrated its confidence scores and integrated local ONNX inference into a Manifest V3 extension.",
    "Meine Bachelorarbeit untersuchte die Erkennung KI-generierter Bilder im Browser. Ich trainierte einen kompakten PyTorch-Klassifikator auf reproduzierbar generierten und kuratierten Bilddaten, prüfte die Robustheit gegen Web-Transformationen, kalibrierte die Konfidenzen und integrierte die lokale ONNX-Inferenz in eine Manifest-V3-Erweiterung.",
  ],
  [
    "AI-Image-Detector",
    "AI-Image-Detector",
    "Python, TensorFlow/Keras, YOLO, Streamlit",
    "I compared MobileNetV2 and ResNet50 classifiers with a two-stage YOLO → ResNet50 pipeline to assess how face crops affect synthetic-image detection. The repository includes held-out evaluation and a Streamlit interface with Grad-CAM visualisations.",
    "Ich verglich Klassifikatoren auf Basis von MobileNetV2 und ResNet50 mit einer zweistufigen Pipeline aus YOLO und ResNet50, um den Einfluss von Gesichtsausschnitten auf die Erkennung synthetischer Bilder zu prüfen. Das Repository enthält eine Auswertung auf separaten Testdaten und eine Streamlit-Oberfläche mit Grad-CAM-Visualisierungen.",
  ],
  [
    "Ollama Redis RAG Stack",
    "ollama-redis-rag-stack",
    "Ollama, Redis, FastAPI, Docker Compose, Helm",
    "A self-hosted document assistant. The backend parses and chunks documents, embeds them and retrieves context with namespace-scoped cosine similarity search. Responses include source passages. Compose runs the stack locally, while Helm templates and latency metrics support deployment experiments.",
    "Ein selbst gehosteter Dokumentenassistent. Das Backend liest Dokumente ein, zerlegt und vektorisiert sie und sucht passende Passagen per Kosinusähnlichkeit innerhalb eines Namensraums. Antworten enthalten Quellpassagen. Compose startet den lokalen Stack. Helm-Templates und Latenzmetriken unterstützen Deployment-Experimente.",
  ],
  [
    "League of Legends Minimap Tracker",
    "LeagueOfLegendsMinimapTracker",
    "Python, OpenCV, scikit-image, MSS",
    "A live screen-analysis prototype. It isolates the minimap, proposes candidates using colour masks and Hough circles, and matches cropped icons using structural similarity. The prototype turns detections into an overlay and timestamped position data. Five public CSV exports contain 18,380 position records in total.",
    "Ein Prototyp zur Live-Bildschirmanalyse. Er isoliert die Minimap, ermittelt Kandidaten per Farbmaske und Hough-Kreiserkennung und vergleicht Symbolausschnitte über strukturelle Ähnlichkeit. Der Prototyp erzeugt ein Overlay und exportiert Positionszeitreihen. Fünf öffentliche CSV-Exporte enthalten zusammen 18.380 Positionsdatensätze.",
  ],
  [
    "Deepfake Detection",
    "Deepfake-Detection",
    "Python, Hugging Face Datasets, Pillow, DVC",
    "An early-stage research repository focused on dataset preparation. It samples face datasets deterministically and records source metadata and hashes. The public implementation provides reproducible dataset inputs for later training and tracks artefacts with DVC.",
    "Ein Forschungsrepository in einer frühen Phase mit Fokus auf Datenaufbereitung. Es zieht reproduzierbare Stichproben aus Gesichtsdatensätzen und erfasst Herkunftsmetadaten und Hashwerte. Die aufbereiteten Daten bilden die Grundlage für späteres Training. DVC erfasst Daten- und Modellartefakte.",
  ],
  [
    "CineScope",
    "CineScope",
    "Next.js, TypeScript, TMDB, Supabase, OpenRouter",
    "A film and TV discovery app that combines structured catalogue search with an AI assistant. Server-side API routes connect the catalogue, provider availability and watchlists with a schema-validated AI assistant.",
    "Eine Anwendung für Film- und Seriensuche, die strukturierte Katalogsuche mit einem KI-Assistenten verbindet. Serverseitige API-Routen verbinden Katalog, Streaming-Verfügbarkeiten und Watchlists mit einem KI-Assistenten, dessen Ausgaben gegen ein Schema geprüft werden.",
  ],
];

const enbis = "https://conferences.enbis.org/event/63/contributions/948/";
export const links = {
  github: "https://github.com/realr4an",
  linkedin: "https://www.linkedin.com/in/duncan-scholle-21549731a/",
  email: "mailto:duncanscholle@outlook.com",
  enbis,
};

export const copy = {
  en: {
    description:
      "Duncan Scholle builds end-to-end AI systems, from computer vision and model training to retrieval, software integration and deployment.",
    skip: "Skip to content",
    navigation: "Main navigation",
    nav: [
      "About",
      "Expertise",
      "Experience",
      "Personal Projects",
      "Approach",
      "Contact",
    ],
    focus: "AI Engineering · Applied AI · AI Systems & Infrastructure",
    typewriter: {
      prefix: "I",
      phrases: [
        "build end-to-end AI systems.",
        "train and fine-tune neural networks.",
        "combine AI with classical image processing.",
        "optimise inference on target hardware.",
      ],
      pause: "Pause text animation",
      resume: "Resume text animation",
    },
    cta: "Explore my personal projects",
    cv: { en: "English CV (PDF)", de: "German CV (PDF)" },
    thesis: "Bachelor’s thesis",
    stages: [[2, "Data & inputs"], [3, "Model architecture"], [6, "System evaluation"], [7, "Inference & deployment"]],
    about:
      "I build AI systems from dataset preparation and model training to software integration and deployment. Depending on the task, I train a specialist model, fine-tune an existing one or combine foundation models with smaller models and classical algorithms. I follow AI research and market developments, get up to speed on new approaches quickly and test them on concrete problems. Client workflows inform what I build, and benchmarks help me explain the trade-offs in quality, latency, resources and operating cost.",
    expertise: [
      [
        "AI & Model Engineering",
        "Train specialist neural networks and use transfer learning and fine-tuning with PyTorch and TensorFlow/Keras. Use data augmentation and hyperparameter tuning, compare architectures, calibrate confidence and evaluate models on held-out data.",
      ],
      [
        "Computer Vision & Image Processing",
        "Build classification, detection, OCR and video workflows with classical image processing and neural networks. Real-time processing, segmentation and pose estimation in prototypes.",
      ],
      [
        "Generative & Multimodal AI",
        "Serve models locally and integrate foundation models, LLMs and VLMs into workflows. Implement RAG with embeddings and vector retrieval, and validate structured document extraction.",
      ],
      [
        "End-to-End AI Systems Engineering",
        "Turn requirements into hybrid pipelines. Select models, build pre- and post-processing and interfaces, and measure quality and latency across components.",
      ],
      [
        "Cloud Computing & AI Infrastructure",
        "Run services on Linux and GPU infrastructure in cloud or on-premises environments. Use Docker Compose for self-hosting, Kubernetes and Helm in proofs of concept, and fundamentals of cluster orchestration.",
      ],
      [
        "Hardware & Deployment",
        "Optimise ONNX inference across CPU and GPU platforms. Evaluate NVIDIA DGX Spark (ARM64), TensorRT, quantisation and edge deployments.",
      ],
      [
        "Software Engineering",
        "Develop backends, web applications and REST APIs with Python, Java, C#, TypeScript and SQL. Use Git and automated testing.",
      ],
      [
        "Data Science",
        "Design experiments, analyse simulations and quantify uncertainty using statistical models such as GAMLSS. Prepare and visualise data.",
      ],
      [
        "Technical Consulting",
        "Own technical requirements and client coordination. Advise teams on feasibility, architecture and costs, and share findings from model and hardware evaluations.",
      ],
    ],
    jobs: [
      [
        "Junior AI Solutions Consultant",
        "Jun 2026 – present",
        "I independently design and implement AI solutions for international clients. I turn client requirements into model pipelines, build pre- and post-processing and use inference benchmarks to evaluate models, hardware and deployment options. I coordinate implementation across teams and advise clients, sales and domain teams on feasibility and costs. I independently evaluate new models, frameworks, hardware and infrastructure approaches and share findings with colleagues.",
      ],
      [
        "Student Research Assistant, Dortmund University of Applied Sciences and Arts",
        "Jan 2025 – May 2026",
        "Built reproducible analysis workflows for logistics simulations and helped estimate uncertainty in operating curves. Developed a Python tool for analysing relationships between production parameters and material properties.",
      ],
      [
        "Working Student, Software Development, w3logistics AG",
        "Aug 2023 – Dec 2024",
        "Extended warehouse management software, implemented interfaces and data flows, wrote tests and investigated defects. Coordinated requirements and maintenance cases with clients.",
      ],
    ],
    education:
      "B.Sc. Computer Science (Data Science), Dortmund University of Applied Sciences and Arts · Sep 2022 – May 2026",
    research:
      "Co-author of the ENBIS 2025 conference contribution on simulation experiments for order picking systems",
    steps: [
      [
        "Define the problem",
        "Agree on operational requirements, constraints and success criteria.",
      ],
      [
        "Inspect the inputs",
        "Examine data quality, edge cases and the signals available at inference.",
      ],
      [
        "Choose the architecture",
        "Compare classical methods, compact specialist models and foundation models against the use case.",
      ],
      [
        "Shape the pipeline",
        "Build preprocessing and postprocessing that make inputs and outputs reliable.",
      ],
      [
        "Train or combine models",
        "Train a specialist, fine-tune a baseline or integrate existing models where they fit.",
      ],
      [
        "Evaluate the whole system",
        "Measure end-to-end quality and robustness on representative data.",
      ],
      [
        "Optimise for deployment",
        "Measure latency, throughput and resource use on target hardware and check operating costs.",
      ],
      [
        "Implement and iterate",
        "Integrate the system, observe how it performs and improve it using feedback.",
      ],
    ],
    source: "View source",
    contact: "Email me",
    language: "Deutsch",
  },
  de: {
    description:
      "Duncan Scholle entwickelt vollständige KI-Systeme, von Computer Vision und Modelltraining bis zu Retrieval, Softwareintegration und Deployment.",
    skip: "Zum Inhalt springen",
    navigation: "Hauptnavigation",
    nav: [
      "Über mich",
      "Kompetenzen",
      "Erfahrung",
      "Eigene Projekte",
      "Arbeitsweise",
      "Kontakt",
    ],
    focus: "AI Engineering · Applied AI · AI Systems & Infrastructure",
    typewriter: {
      prefix: "Ich",
      phrases: [
        "entwickle vollständige KI-Systeme.",
        "trainiere neuronale Netze.",
        "verbinde KI mit klassischer Bildverarbeitung.",
        "optimiere Inferenz auf Zielhardware.",
      ],
      pause: "Textanimation pausieren",
      resume: "Textanimation fortsetzen",
    },
    cta: "Eigene Projekte ansehen",
    cv: { de: "Lebenslauf Deutsch (PDF)", en: "Lebenslauf Englisch (PDF)" },
    thesis: "Bachelorarbeit",
    stages: [[2, "Daten & Eingaben"], [3, "Modellarchitektur"], [6, "Systemevaluation"], [7, "Inferenz & Deployment"]],
    about:
      "Ich entwickle KI-Systeme von der Datenaufbereitung und dem Modelltraining bis zur Integration und Bereitstellung. Je nach Aufgabe trainiere ich ein spezialisiertes Netz, passe ein vorhandenes Modell an oder kombiniere Foundation Models mit kleineren Modellen und klassischen Algorithmen. Ich verfolge den KI-Markt und aktuelle Forschung, arbeite mich schnell und eigenständig in neue Ansätze ein und prüfe sie anhand konkreter Aufgaben. Kundenprozesse bestimmen die Anforderungen. Benchmarks helfen mir, Entscheidungen zu Qualität, Latenz, Ressourcenbedarf und Betriebskosten zu begründen.",
    expertise: [
      [
        "AI & Model Engineering",
        "Spezialisierte neuronale Netze mit PyTorch und TensorFlow/Keras trainieren und mit Transfer Learning und Fine-Tuning anpassen. Data Augmentation und Hyperparameteroptimierung einsetzen, Architekturen vergleichen, Konfidenzen kalibrieren und Modelle auf separaten Testdaten evaluieren.",
      ],
      [
        "Computer Vision & Image Processing",
        "Klassifikation, Objekterkennung, OCR und Videoanalyse mit klassischer Bildverarbeitung und neuronalen Netzen. Echtzeit-Bildverarbeitung, Segmentierung und Pose Estimation in Prototypen.",
      ],
      [
        "Generative & Multimodal AI",
        "Modelle lokal bereitstellen und Foundation Models, LLMs und VLMs in Workflows integrieren. RAG mit Embeddings und Vektorsuche entwickeln und strukturierte Dokumentenextraktion validieren.",
      ],
      [
        "End-to-End AI Systems Engineering",
        "Aus Anforderungen hybride Pipelines entwickeln. Modelle auswählen, Vor- und Nachverarbeitung sowie Schnittstellen bauen und Qualität und Latenz der gesamten Verarbeitung messen.",
      ],
      [
        "Cloud Computing & AI Infrastructure",
        "Services unter Linux auf GPU-Infrastruktur in der Cloud oder On-Premises betreiben. Self-Hosting mit Docker Compose, Kubernetes und Helm in PoCs sowie Grundlagen der Cluster-Orchestrierung.",
      ],
      [
        "Hardware & Deployment",
        "ONNX-Inferenz auf CPU und GPU hardwareübergreifend optimieren. NVIDIA DGX Spark (ARM64), TensorRT, Quantisierung und Edge-Deployment evaluieren.",
      ],
      [
        "Software Engineering",
        "Backends, Webanwendungen und REST-APIs mit Python, Java, C#, TypeScript und SQL entwickeln. Git und automatisierte Tests einsetzen.",
      ],
      [
        "Data Science",
        "Versuche planen, Simulationen auswerten und Unsicherheit mit statistischen Modellen wie GAMLSS quantifizieren. Daten aufbereiten und visualisieren.",
      ],
      [
        "Technical Consulting",
        "Technische Anforderungen und Kundenabstimmung eigenständig übernehmen. Teams zu Machbarkeit, Architektur und Kosten beraten und Ergebnisse aus Modell- und Hardwaretests weitergeben.",
      ],
    ],
    jobs: [
      [
        "Junior AI Solutions Consultant",
        "Seit Juni 2026",
        "Ich entwickle und implementiere KI-Lösungen eigenständig für internationale Kunden. Aus den Anforderungen konzipiere ich Modell-Pipelines, entwickle Vor- und Nachverarbeitung und evaluiere Modelle, Hardware und Betriebsoptionen mit Inferenz-Benchmarks. Ich koordiniere die Umsetzung bereichsübergreifend und berate Kunden, Vertrieb und Fachbereiche zu Machbarkeit und Kosten. Neue Modelle, Frameworks, Hardware und Infrastrukturkonzepte evaluiere ich eigenständig und teile die Erkenntnisse intern.",
      ],
      [
        "Studentische Hilfskraft Forschung, Fachhochschule Dortmund",
        "Jan. 2025 – Mai 2026",
        "Ich baute reproduzierbare Analyseabläufe für Logistiksimulationen auf und arbeitete an Unsicherheitsbändern für logistische Kennlinien. Außerdem entwickelte ich ein Python-Tool zur Analyse des Zusammenhangs zwischen Produktionsparametern und Materialeigenschaften.",
      ],
      [
        "Werkstudent Anwendungsentwicklung, w3logistics AG",
        "August 2023 – Dezember 2024",
        "Ich erweiterte Warehouse-Management-Software, implementierte Schnittstellen und Datenflüsse, schrieb Tests und analysierte Fehler. Anforderungen und Wartungsfälle klärte ich direkt mit Kunden.",
      ],
    ],
    education:
      "B.Sc. Informatik (Data Science), Fachhochschule Dortmund · Sept. 2022 – Mai 2026",
    research:
      "Co-Autor des ENBIS-2025-Konferenzbeitrags über Simulationsexperimente für Kommissioniersysteme",
    steps: [
      [
        "Problem verstehen",
        "Anforderungen, Randbedingungen und Erfolgskriterien konkretisieren.",
      ],
      [
        "Eingabedaten analysieren",
        "Datenqualität, Grenzfälle und bei der Inferenz verfügbare Signale prüfen.",
      ],
      [
        "Architektur auswählen",
        "Klassische Verfahren, kompakte Spezialmodelle und Foundation Models für den Anwendungsfall vergleichen.",
      ],
      [
        "Pipeline entwickeln",
        "Vor- und Nachverarbeitung auf zuverlässige Eingaben und verwertbare Ausgaben ausrichten.",
      ],
      [
        "Modelle trainieren oder kombinieren",
        "Spezialmodelle trainieren, Basismodelle fine-tunen oder vorhandene Modelle integrieren.",
      ],
      [
        "Gesamtsystem evaluieren",
        "Qualität und Robustheit der gesamten Verarbeitungskette an repräsentativen Daten messen.",
      ],
      [
        "Inferenz und Betrieb optimieren",
        "Latenz, Durchsatz und Ressourcenbedarf auf der Zielhardware messen und Betriebskosten prüfen.",
      ],
      [
        "Implementieren und verbessern",
        "Das System in den Prozess integrieren, seinen Betrieb beobachten und Rückmeldungen einarbeiten.",
      ],
    ],
    source: "Zum Quellcode",
    contact: "E-Mail schreiben",
    language: "English",
  },
};

export function projectsFor(language) {
  return projects.map(([title, repository, stack, en, de]) => ({
    title,
    repository,
    stack,
    description: language === "en" ? en : de,
  }));
}
