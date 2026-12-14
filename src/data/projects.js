export const projectsData = [
  {
    id: "mindsync-forensic-workstation",
    title: "MindSync AI Forensic Composite & Biometric Evidence Workstation",
    shortDescription: "End-to-end computer vision and generative AI pipeline converting structured 9-attribute facial schemas into 1024×1024 composites via SDXL Lightning, LoRA, MediaPipe, and Real-ESRGAN 4K upscaling.",
    description: "Built an end-to-end computer vision and generative AI pipeline in Python, PyTorch, FastAPI, and Docker, converting structured 9-attribute facial schemas into 1024×1024 composites via SDXL Lightning and LoRA. Engineered pixel-accurate image refinement combining MediaPipe 468-landmark feathered masking, OpenCV geometry remapping, and tiled PyTorch Real-ESRGAN 4K upscaling to preserve unmasked regions without visual artefacts.",
    techStack: ["Python", "PyTorch", "OpenCV", "MediaPipe", "Hugging Face Diffusers", "Real-ESRGAN", "FastAPI", "Docker"],
    githubUrl: "https://github.com/nithinreddy18/MindSync---AI-Forensic-Composite-Biometric-Evidence-Workstation",
    repoName: "nithinreddy18/MindSync---AI-Forensic-Composite-Biometric-Evidence-Workstation",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "scalable-rag-system",
    title: "Scalable Retrieval & Generation System",
    shortDescription: "Production-grade RAG pipeline using FastAPI and Docker to automate complex knowledge retrieval from heterogeneous industrial data formats.",
    description: "Developed a production-grade RAG pipeline using FastAPI and Docker to automate complex knowledge retrieval from heterogeneous industrial data formats (PDF, CSV, HTML). Engineered a multi-stage retrieval architecture using Sentence-Transformers and Cross-Encoder Reranking, deploying an instruction-tuned Mistral 7B to reduce hallucinations by 45%.",
    techStack: ["Python", "FastAPI", "Docker", "Hugging Face", "Mistral 7B", "Sentence-Transformers", "Ollama"],
    githubUrl: "https://github.com/nithinreddy18/scalable-enterprise-rag",
    repoName: "nithinreddy18/scalable-enterprise-rag",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "unibike-fleet-analytics",
    title: "UniBike Fleet & Repair Analytics Platform",
    shortDescription: "Full-stack AI mobility tracking application with a responsive React frontend and FastAPI backend, reducing average fleet downtime by 20%.",
    description: "Engineered a full-stack AI mobility tracking application with a responsive React frontend, FastAPI backend, and automated CI/CD pipelines, reducing average fleet downtime by 20%. Built a production RAG agent leveraging Llama 3.1 and ChromaDB to automatically synthesize maintenance manuals, successfully deflecting an estimated 25% of manual support tickets.",
    techStack: ["Python", "React", "Tailwind CSS", "FastAPI", "LangChain", "Llama 3.1", "ChromaDB", "GitHub Actions"],
    githubUrl: "https://github.com/nithinreddy18/UniBike-Fleet-Repair-Analytics",
    repoName: "nithinreddy18/UniBike-Fleet-Repair-Analytics",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "time-series-forecasting",
    title: "Large-Scale Time Series Forecasting for Perishable Goods",
    shortDescription: "End-to-end PyTorch predictive analytics system for inventory optimization, processing over 8.2 million complex records.",
    description: "Developed an end-to-end PyTorch predictive analytics system for inventory optimization, processing and analyzing over 8.2 million complex time-series records. Designed LSTM and Random Forest architectures alongside robust data preprocessing pipelines for missing-value imputation, achieving 95%+ test coverage to guarantee gradient stability.",
    techStack: ["Python", "PyTorch", "Scikit-learn", "Pandas", "Polars", "LSTM", "Random Forest"],
    githubUrl: "https://github.com/nithinreddy18/Large-Scale-Time-Series-Forecasting-System",
    repoName: "nithinreddy18/Large-Scale-Time-Series-Forecasting-System",
    imageUrl: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "face-mask-detection",
    title: "Real-Time Face Mask Detection System",
    shortDescription: "Real-time computer vision pipeline for automated face mask compliance detection in high-traffic environments.",
    description: "Designed and deployed a real-time computer vision pipeline for automated face mask compliance detection, enabling scalable public safety monitoring in high-traffic environments. Engineered a lightweight CNN-based classification model using TensorFlow, integrated with OpenCV for efficient video stream processing and low-latency inference. Optimized model performance through data augmentation, preprocessing, and hyperparameter tuning, achieving 95% accuracy under varied lighting and occlusion conditions.",
    techStack: ["Python", "TensorFlow", "OpenCV"],
    githubUrl: "https://github.com/nithinreddy18/Real-Time-Face-Mask-Detection-System",
    repoName: "nithinreddy18/Real-Time-Face-Mask-Detection-System",
    imageUrl: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "ai-content-detection",
    title: "AI Content Detection (RoBERTa – NLP)",
    shortDescription: "NLP-based classifier to detect AI-generated text for academic and professional use cases achieving 94% accuracy.",
    description: "Developed an NLP-based classifier to detect AI-generated text for academic and professional use cases. Performed data preprocessing, feature engineering, and model evaluation. Achieved 94% classification accuracy and validated results using precision and recall metrics.",
    techStack: ["Python", "NLP", "RoBERTa", "Transformers", "Scikit-learn", "Machine Learning"],
    githubUrl: "https://github.com/nithinreddy18/AI_Content_detection",
    repoName: "nithinreddy18/AI_Content_detection",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "technical-doc-generator",
    title: "AI-assisted technical documentation generator",
    shortDescription: "Orchestration layer to automate the transformation of raw source code into structured technical documentation using CodeT5.",
    description: "Built an orchestration layer to automate the transformation of raw source code into structured technical documentation using CodeT5. Applied AST-based parsing and contextual extraction to refine data before embedding, ensuring that the AI agent maintained structural logic in the generated output. Integrated a FastAPI backend to serve documentation as a RESTful service, reducing manual drafting time for engineering teams by 40%.",
    techStack: ["Python", "FastAPI", "Transformers", "NLP", "REST APIs"],
    githubUrl: "https://github.com/nithinreddy18/AI-Assisted-Technical-Documentation-Generator",
    repoName: "nithinreddy18/AI-Assisted-Technical-Documentation-Generator",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "hand-gesture-media",
    title: "Hand Gesture Media Control",
    shortDescription: "Enables media control using hand gestures detected by a webcam with MediaPipe.",
    description: "This project enables media control (volume adjustment, play/pause, next/previous track) using hand gestures detected by a webcam. The system tracks hand landmarks using MediaPipe and allows you to control your media player by performing simple hand gestures such as opening and closing the hand, as well as gestures involving finger distances.",
    techStack: ["Python", "MediaPipe", "OpenCV"],
    githubUrl: "https://github.com/nithinreddy18/Media_control_using_hand_gestures",
    repoName: "nithinreddy18/Media_control_using_hand_gestures",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop"
  }
];
