export const bio = {
  name: "Danusha Sivathasan",
  initials: "DS",
  role: "Information Technology Undergraduate",
  university: "Rajarata University of Sri Lanka",
  faculty: "Faculty of Applied Sciences",
  department: "Department of Computing",
  batch: "2021/2022",
  subject: "Information Technology",
  location: "Jaffna, Sri Lanka",
  intro:
    "I explore Artificial Intelligence, Computer Vision and Image Processing through software development.",
  about:
    "I’m an IT undergraduate at Rajarata University of Sri Lanka. I’m interested in how computers interpret images and how that understanding can help people learn. My research and software development come together in TATAVISION, where I explore how to break a reference image into manageable drawing steps.",
  email: "danushasivathasan@gmail.com",
  LinkedIn: "https://www.linkedin.com/in/danusha-sivathasan/",
  GitHub: "https://github.com/danusha2021",
  portrait: "/assets/profile/danusha.png",
  cv: "/assets/cv/Danusha_Sivathasan_CV.pdf",
};
export const skills = [
  ["Programming", "Python", "Java", "C", "C++", "JavaScript"],
  ["AI & Computer Vision", "OpenCV", "PyTorch", "TensorFlow", "Keras"],
  ["Web", "HTML", "CSS", "React", "Node.js", "Express.js", "Flask"],
  ["Mobile", "Android Studio", "XML"],
  ["Database & Tools", "MySQL", "Git", "GitHub"],
];
export const projects = [
  {
    title: "TATAVISION",
    subtitle: "AI-Assisted Drawing Guidance System",
    category: "AI & Vision",
    description:
      "Our team built a system that turns a reference image into four drawing stages, from basic shapes to colouring.",
    stages: ["Shapes", "Curves", "Shading", "Colouring"],
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MySQL",
      "Python",
      "Flask",
      "SAM",
      "Depth Anything V2",
    ],
    image: "",
  },
  {
    title: "Sparkling Handwritten Digits Recognizer",
    category: "AI & Vision",
    description:
      "I worked with a team on a convolutional neural network to recognise handwritten digits from 0 to 9.",
    stack: ["Python", "TensorFlow", "Keras"],
    image: "",
  },
  {
    title: "Daily Water Intake Logger",
    category: "Mobile",
    description:
      "I built an Android app for logging water intake, setting hydration goals and tracking progress throughout the day.",
    stack: ["Java", "XML", "SQLite", "Android Studio"],
    image: "",
  },
];
export type Evidence = { src: string; label: string };
export const paper = {
  title:
    "A Progressive AI-Assisted Drawing Guidance Framework Using Multi-Stage Image Analysis",
  conference: "IEEE ICAC 2026",
  role: "Research Co-author",
  project: projects[0].title,
  evidence: [] as Evidence[],
};
export const innorbit = {
  event: "INNORBIT 2026",
  role: "Fifth Place",
  project: paper.project,
  evidence: [] as Evidence[],
};
export const honours = [
  innorbit,
  {
    event: "RUSLXtreme 2024",
    role: "Third Place",
    project: "",
    evidence: [] as Evidence[],
  },
];
