export const personalInfo = {
  name: "Aido Luthfi Al Hakim",
  role: "I really like AI and currently learning more about it.",
  email: "luthfiaido123@gmail.com",
  phone: "+62-812-5929-2786",
  github: "https://github.com/luthfai",
  linkedin: "https://linkedin.com/in/luthfiaido",
  summary: "Aspiring AI Researcher with a strong foundation in applied Computer Vision. Currently pursuing my studies, I bring hands-on engineering experience in building real-world systems—from pose estimation for humanoid robots to industrial quality inspection and IoT edge deployments. My background in optimizing models via PyTorch, ROS2, and Jetson/TensorRT has given me a deep appreciation for the challenges of noisy data and hardware constraints. I am now channeling this practical expertise into foundational AI research, driven to bridge the gap between theoretical machine learning and stable, real-world autonomy."
};

export const experience = [
  {
    id: 1,
    company: "Advisor Lauren (Dolfin)",
    role: "Data Engineer & Machine Learning Intern",
    period: "Dec 2024 - Aug 2025",
    type: "Hybrid",
    highlights: [
      "Evaluated YOLO and InternLV3 detectors for wind turbine root/tip completeness verification.",
      "Automated the CV QA workflow by parsing API results, surfacing FP/FN cases, and reorganizing images.",
      "Built an automated daily ETL pipeline (scheduled Python scripts → preprocess → Google Cloud Storage) for stock market data ingestion."
    ]
  },
  {
    id: 2,
    company: "Polinema Robotics",
    role: "Team Lead / Software Developer",
    period: "Nov 2022 - Aug 2024",
    type: "On-site",
    highlights: [
      "Developed perception pipeline with custom-trained YOLOv8, optimized for Jetson Xavier (TensorRT) for ABU Robocon.",
      "Architected full compute and sensor stack for an Autonomous Underwater Vehicle using Jetson Nano and IMU.",
      "Developed synchronized motion playback for two Robotis OP3 humanoid robots using pose retargeting."
    ]
  },
  {
    id: 3,
    company: "Bangkit Academy (Google, GoTo, Traveloka)",
    role: "Machine Learning Cohort",
    period: "Feb 2024 - Jul 2024",
    type: "Remote",
    highlights: [
      "Completed 900-hour curriculum in ML, Deep Learning, and MLOps.",
      "Contributed to the AlifLam Arabic Handwriting App capstone, training CNN models and deploying to mobile."
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "QC Vision API for Wind Turbine Inspection",
    year: "2025",
    description: "Built a production-oriented API pipeline to evaluate turbine inspection images for quality issues using a ViT model. Achieved 93% accuracy for backlight and 84% for flare.",
    tags: ["Computer Vision", "ViT", "API", "Python"]
  },
  {
    id: 2,
    title: "Pose Estimation for Humanoid Motion",
    year: "2024 - 2025",
    description: "Applied temporal refinement on pose sequences to smooth 3D motions and implemented forward/inverse kinematics to translate human poses to Robotis OP3 joint commands.",
    tags: ["Pose Estimation", "Kinematics", "Robotics", "Python"]
  },
  {
    id: 3,
    title: "Autonomous Driving Unity Simulator + ROS2",
    year: "2024",
    description: "Developed a perception stack with CNN/YOLO classifiers and constructed a ROS 2 node graph with PID controllers for closed-loop autonomous driving simulation.",
    tags: ["ROS2", "Unity", "YOLO", "PID Control"]
  }
];

export const education = [
  {
    id: 1,
    institution: "State Polytechnic of Malang",
    degree: "Informatics Engineering",
    gpa: "3.91/4.00",
    period: "Aug 2021 - Jul 2025"
  },
  {
    id: 2,
    institution: "Hanyang University ERICA",
    degree: "Computer Science (Exchange)",
    gpa: "4.17/4.50",
    period: "Sep 2024 - Dec 2024"
  }
];

export const publications = [
  {
    id: 1,
    title: "Pose to Robot Motion for Indonesian Traditional Dance on ROBOTIS-OP3: A Practical Pipeline with Three-Dimensional Pose, Temporal Refinement, and Lightweight Inverse Kinematics",
    conference: "IEEE ICTS",
    year: "2025",
    link: "https://ieeexplore.ieee.org/document/11369517"
  }
];

