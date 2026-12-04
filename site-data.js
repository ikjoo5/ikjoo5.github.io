// 이 파일에서 사이트의 문구와 링크를 수정할 수 있습니다.
// PDF는 assets/ 폴더에 올린 뒤 "assets/파일명.pdf"로 연결하세요.
window.SITE_DATA = {
  name: "Ikjoo Oh",
  degree: "Undergraduate student at the University of Wisconsin–Madison",
  major: "Computer Sciences and Data Science",
  certificate: "Economic Analytics",
  email: "ioh22@wisc.edu",
  github: "https://github.com/ikjoo5",
  linkedin: "https://kr.linkedin.com/in/ikjoo-oh-4814643ab/ko",
  cvUrl: "assets/CV_IkjooOh.pdf",
  bio: [
    "My research interests include computer vision, language models, vision-language models (VLMs), and foundation models.",
    [
      "I’m an undergraduate researcher in the FEAP Lab at UW–Madison, where I’m advised by Professor ",
      { text: "Hantang Qin", url: "https://scholar.google.com/citations?user=GJ1sXOUAAAAJ&hl=en" },
      ". I work closely with ",
      { text: "Pengyu Zhang", url: "https://scholar.google.com/citations?user=SIP-HDIAAAAJ&hl=en" },
      " on vision-language models that analyze microscope images of electrohydrodynamic prints and recommend adjustments to the printing process."
    ],
    [
      "Previously, I worked with Professor ",
      { text: "Taehoon Ko", url: "https://scholar.google.com/scholar?q=author%3A%22Taehoon+Ko%22+medical+informatics" },
      " in the BIDA Lab at the Catholic University of Korea. I used a large language model with retrieval-augmented generation to map hospitals’ local clinical terms to SNOMED CT. In a separate study, I compared tree-based models (CatBoost and XGBoost) with neural networks (TabNet and SAINT) for predicting co-occurring chronic diseases from electronic health records."
    ],
    "In industry, I’m currently an intern on the AI Orchestration Team at CNAPS.AI, where I use prompt length to guide model selection and adjust inference depth."
  ],
  authorUrls: {
    "Ikjoo Oh": "https://ikjoo5.github.io/",
    "Chansik Kim": "https://orcid.org/0009-0003-9727-2183",
    "Taehoon Ko": "https://orcid.org/0000-0002-4045-0036",
    "Kanghyuck Lee": "https://orcid.org/0009-0006-4257-4776",
    "Eunsik Choi": "https://orcid.org/0009-0006-8504-4636",
    "Sung-Hwan Kim": "https://cuk.elsevierpure.com/en/persons/sung-hwan-kim-2/"
  },
  publications: [
    {
      id: "clinical-terminology",
      title: "Evaluation of RAG-Based Approach for SNOMED CT Concept Mapping of Multi-Institutional Local Clinical Terminology",
      authors: ["Chansik Kim", "Ikjoo Oh", "Jiho Kim", "Taehoon Ko"],
      presentation: "AMIA 2026 Oral Presentation",
      venue: "JAMIA R&R",
      description: "Hospitals use different names for the same clinical concept. We combined lexical and semantic search, then reranked the candidate SNOMED CT concepts to match each local term.",
      image: "assets/research/terminology.png",
      imageAlt: "Slide 12. Dense and BM25 retrieval find candidate SNOMED CT concepts. A cross-encoder reranks the candidates for evaluation and expert review.",
      figureUrl: "assets/AMIA-2026-S116.pdf#page=12",
      links: { slides: "assets/AMIA-2026-S116.pdf" }
    },
    {
      id: "manufacturing-monitoring",
      title: "An Online Vision-Language Monitoring and Advisory System for Micro- and Nano-Manufacturing",
      authors: ["P. Zhang", "H. Ouidadi", "Ikjoo Oh", "J. Yun", "H. Qin"],
      venue: "IISE Annual Conference, 2027 (Abstract submitted)",
      description: "We use a vision-language model to inspect microscope images of electrohydrodynamic prints. The system assesses print quality and recommends changes to the printing process.",
      links: {}
    },
    {
      id: "solar-filament",
      title: "Borrowing Shapes Across Instruments: Synthetic Training Images for Solar Filament Instance Segmentation",
      authors: ["Ikjoo Oh", "Taegwon Kang", "Seohee Min"],
      venue: "arXiv:2611.38633 (2026)",
      description: "We created synthetic training images by pasting GONG filament cutouts onto solar backgrounds and rendering CHASE filament outlines with contrast measured in GONG observations. On 91 GONG development images, the full model scored 0.4819 in panoptic quality, compared with 0.4719 for the original ensemble.",
      image: "assets/research/solar.jpg",
      imageAlt: "Dark filaments near the solar limb in a GONG H-alpha observation from June 4, 2010.",
      imageCredit: "GONG/NSO observation from SWEFil, Antonio Reche and Consuelo Cid (CC BY 4.0). Cropped. View the observation credits and data.",
      figureUrl: "https://github.com/ikjoo5/solar_filament/blob/main/docs/assets/readme/README.md#observation-and-annotation-credits",
      links: { paper: "https://arxiv.org/abs/2611.38633", code: "https://github.com/ikjoo5/solar_filament" }
    },
    {
      id: "chronic-diseases",
      title: "Predicting comorbid chronic diseases using multi-label learning with electronic health records",
      authors: ["Ikjoo Oh", "Kanghyuck Lee", "Eunsik Choi", "In Yong Choi", "Sung-Hwan Kim", "Taehoon Ko"],
      venue: "Manuscript under review",
      description: "We compared tree-based and neural models for predicting four co-occurring chronic diseases from electronic health records. We used SHAP to identify which patient features contributed to each prediction.",
      image: "assets/research/chronic.png",
      imageAlt: "Figure 3a compares Hamming loss across models for predicting four chronic diseases.",
      links: {}
    }
  ],
  projects: [
    {
      id: "esports-analytics",
      title: "WardSense: Multimodal AI-Based Esports Analytics Platform",
      description: "I combined image detections, API data, and player positions over time to support in-game queries. Refining the training data and adding synthetic examples raised detection accuracy from roughly 30–40% to 90%.",
      links: { demo: "https://drive.google.com/file/d/1qm6iOK8sWV6NazBAXK6lxzYuvGZUpwUI/view?usp=drive_link" }
    },
    {
      id: "solar-challenge",
      title: "Solar Filament Segmentation Challenge 2026",
      description: "I combined YOLO26s-seg and a ConvNeXt-Tiny U-Net to segment filaments in full-resolution solar images. The pipeline achieved a panoptic quality score of 0.49.",
      links: { code: "https://github.com/ikjoo5/solar_filament" }
    },
    {
      id: "ovarian-tumor",
      title: "Ovarian Tumor Segmentation and Cancer Subtype Classification",
      description: "I built a Mask R-CNN baseline to segment ovarian lesions on MRI, CT, and ultrasound, with the goal of distinguishing four malignant subtypes. Because lesions looked different across modalities, I narrowed the task to detecting ovarian cancer on CT. I used a denoising autoencoder to preprocess the CT scans and achieved 84% accuracy on this binary task.",
      links: {}
    },
    {
      id: "retail-movement",
      title: "tracker.ai: Vision-Based Retail Movement Analytics",
      description: "I built a pipeline that tracks people in retail footage, projects their paths onto a floor plan, and visualizes where they spend time in an interactive 3D heatmap.",
      links: { code: "https://github.com/ikjoo5/tracker.ai" }
    },
    {
      id: "bank-retention",
      title: "Bank Customer Retention Using Reinforcement Learning",
      description: "I built a reinforcement learning prototype to explore customer-retention decisions using simulated banking data. A Streamlit interface shows how the policy responds to different customer states.",
      links: {}
    }
  ]
};
