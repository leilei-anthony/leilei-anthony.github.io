const education = [
    {
        title: "Nara Institute of Science and Technology (NAIST) | Prospective PhD Student",
        desc: "Provisionally selected for the NAIST International Scholar Program, doctoral course, starting October 2027.",
        date: "Oct. 2027 (Expected)"
    },
    {
        title: "De La Salle University | BSMS Computer Science",
        desc: "Consistent Dean's Lister with a CGPA of 3.5/4.0. Relevant coursework: Large Language Models, Machine Learning, Affective Computing and Multimodal Interactions, Design and Analysis of Algorithms, Advanced Software Engineering, Advanced Database Systems, Statistical Modeling and Simulation.",
        date: "2022 – 2027 (Expected)"
    }
];

const experience = [
    {
        title: "NAIST, HAI Lab | Research Intern (JST Y-Tec Program)",
        desc: "Conducted research on applying Large Language Models (LLMs) to hydrology and Disaster Risk Reduction and Management (DRRM) at the Human-AI Interaction (HAI) Laboratory, as a selected participant in the JST Y-Tec exchange program.",
        date: "Jul. 2026 – Aug. 2026"
    },
    {
        title: "O-COCOSDA 2026 | Sub-reviewer",
        desc: "Served as a sub-reviewer for papers submitted to O-COCOSDA 2026, evaluating research on speech databases, speech I/O systems, and assessment.",
        date: "2026"
    },
    {
        title: "AILRIC 2026 | Reviewer, Student Research Workshop",
        desc: "Reviewed submitted papers for the AILRIC 2026 Student Research Workshop, evaluating research quality and providing feedback to emerging researchers in AI and language technology.",
        date: "Jun. 2026"
    },
    {
        title: "VISON Technologies Corporation | Computer Vision Module Developer",
        desc: "Optimized License Plate Recognition (LPR) modules using Python and OpenCV, resulting in an 80% increase in character detection accuracy. Engineered image preprocessing pipelines to mitigate environmental noise and lighting variability.",
        link: "https://www.linkedin.com/company/vison-tech/posts/?feedView=all",
        date: "Aug. 2025 – Dec. 2025"
    },
    {
        title: "TE3D House | Researcher",
        desc: "Developed an emotion recognition pipeline achieving 89% accuracy on the DAiSEE dataset. Processed and labeled over 9,000 frames of video data for multi-modal affective computing models.",
        link: "https://www.dlsu.edu.ph/research/research-centers/adric/te3d/",
        date: "Nov. 2024 – Present"
    },
    {
        title: "Philippine Computing Science Congress | Editor",
        desc: "Systematized the compilation and formatting of accepted research papers using LaTeX for the PCSC 2025 and PCSC 2026 (26th PCSC, Davao City) proceedings. Facilitated technical review workflows to resolve manuscript compilation errors.",
        link: "https://pcsc2026.uic.edu.ph/",
        date: "2025 – 2026"
    }
];

const projects = [
    {
        title: "Agentic LLM-as-a-Judge",
        desc: "Developed a modular agentic framework featuring a short-term memory store and specialized linguistic tools using a fine-tuned LLaMA-3-8B model and conducted a comparative analysis using Spearman's rank correlation finding that agentic workflows are superior in qualitative explainability and pragmatic error detection to Prompt-Engineered systems."
    },
    {
        title: "Distributed Web Scraper",
        desc: "Engineered a high-performance Master-Worker distributed architecture using Proxmox and Pyro5 RMI to bypass the Python GIL, achieving a throughput of 3,951 pages in 10 minutes."
    },
    {
        title: "Recallify: Spaced-Repetition Platform",
        desc: "Architected end-to-end system logic and established DevOps infrastructure, including a Git-based CI/CD pipeline and Jest testing suite for implementation of a custom Spaced-Repetition System algorithm to optimize memory retention."
    },
    {
        title: "Kiku: Primed Listening",
        desc: "Developed an open-source Chrome extension for YouTube and Netflix that automates dialogue-based playback control for language learning, maintaining a 5-star rating on the Chrome Web Store.",
        link: "https://leilei-anthony.github.io/kiku-landing-page/"
    }
];

const papers = [
    {
        title: "Temporal Sampling Strategies for Engagement Detection (ICCE 2026)",
        desc: "Temporal Sampling Strategies for Student Engagement Detection. Presented at the Learning Behavior & AI Agency (LBAA) Joint Workshop, 34th International Conference on Computers in Education (ICCE 2026), Christchurch, New Zealand.",
        link: "https://open-aied.github.io/LBAA-ICCE2026/",
        date: "2026"
    },
    {
        title: "When More is Less (PERSUASIVE 2026)",
        desc: "Sensitivity Analysis of Geometric Landmarks, Facial Action Units, and Label Binarization for Affective State Recognition. Presented at the 21st International Conference on Persuasive Technology (Persuasive 2026), Hakodate, Japan.",
        date: "2026"
    },
    {
        title: "Quantum vs. Classical ML for Emotion Recognition (TENCON 2026)",
        desc: "A Comparative Study of Quantum and Classical Machine Learning for Academic Emotion Recognition. Presented at the 2026 IEEE Region 10 Conference (TENCON 2026), Bali, Indonesia.",
        date: "2026"
    },
    {
        title: "Agentic vs. Prompt-Engineered LLM Judges",
        desc: "Design and Comparison of Agentic and Prompt-Engineered LLM Judges for English-Filipino Translation Evaluation.",
        date: "2025"
    }
];

const leadership = [
    {
        title: "Student Volunteer Tutor | QuERST Summer Virtual Tutorial (SVT), DLSU",
        desc: "Tutored an incoming Grade 5 student in daily one-on-one sessions over four weeks, reinforcing prerequisite mathematics skills for QuERST's SDG 4 (Quality Education) initiative.",
        date: "Apr. 2026 – May 2026"
    },
    {
        title: "AVP Creatives | Society of Proactive Role Models INspiring Total Development (SPRINT), DLSU",
        desc: "Collaborated with the Executive Board to translate organizational goals into creative strategies and managed high-pressure deadlines.",
        date: "Aug. 2024 – Present"
    },
    {
        title: "Head of Creatives | SERVIR under the Office of the Associate Dean in Academics, DLSU",
        desc: "Spearheaded marketing for the AMPLIFY youth symposium (150+ delegates) and mentored a creatives team for 10+ annual events.",
        date: "Oct. 2023 – Present"
    },
    {
        title: "Creatives Executive | Student Discipline Formation Unit Paragons, DLSU",
        desc: "Elevated social media presence through targeted informational campaigns and project managed advocacy runs.",
        date: "Oct. 2023 – Present"
    },
    {
        title: "Integrated Marketing Communications Executive | Computer Studies Government, DLSU",
        desc: "Managed the communication pipeline for 1,000+ students and collaborated on high-quality visual assets.",
        date: "Jul. 2023 – Jul. 2024"
    }
];

const stack = [
    {
        title: "Languages",
        desc: "English, Filipino, Japanese (Intermediate)"
    },
    {
        title: "Technical",
        desc: "Python, Java, SQL, JavaScript, C, C++, Prolog, Go"
    },
    {
        title: "AI & Machine Learning",
        desc: "LLMs, Agentic Frameworks, RAG, Prompt Engineering, Sentiment Analysis, PyTorch, Hugging Face Transformers, OpenCV, Scikit-learn, Pandas, NumPy"
    },
    {
        title: "Platforms & Design",
        desc: "Google Colab, Git, GitHub, Hugging Face, Proxmox, Figma, Adobe Illustrator, Canva"
    },
    {
        title: "Interests",
        desc: "Snoopy, Spider-Man, Sabrina Carpenter, Language Learning, Graphic Design, Boxing, Gym"
    }
];