// Seed data for Computer Science (Grades 4, 5, 6, 7, 8, 9, 11)
// Each grade contains two projects and its corresponding video asset.

const SEED_PROJECTS = [
  // Grade 4 - grade4 video.mp4
  {
    id: "cs-g4-p1",
    subject: "Computer Science",
    grade: "4",
    title: "Building My First Network",
    description: "Students learned basic networking concepts by designing a visual network model, developing their presentation and digital design skills.",
    outcomes: [
      "Understand basic networking concepts",
      "Design a visual network diagram using PowerPoint",
      "Develop presentation and digital design skills"
    ],
    video_url: "videos/grade4 video.mp4",
    video_label: "Grade 4 Showcase Video (grade4 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Created using PowerPoint with visual icons representing connected devices.",
    status: "published"
  },
  {
    id: "cs-g4-p2",
    subject: "Computer Science",
    grade: "4",
    title: "Microsoft Word Project",
    description: "Students practiced creating and formatting documents, improving their digital literacy and ability to communicate their work.",
    outcomes: [
      "Create and structure a document in Microsoft Word",
      "Practice typing and text formatting",
      "Communicate ideas clearly in written form"
    ],
    video_url: "videos/grade4 video.mp4",
    video_label: "Grade 4 Showcase Video (grade4 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Focused on document layout, typing accuracy, and visual formatting.",
    status: "published"
  },

  // Grade 5 - grade5 projects .mp4
  {
    id: "cs-g5-p1",
    subject: "Computer Science",
    grade: "5",
    title: "Online Security",
    description: "Students explored online risks and personal data protection, developing their digital awareness and research skills.",
    outcomes: [
      "Identify potential online risks",
      "Apply practical strategies to protect personal data",
      "Strengthen digital safety awareness and research skills"
    ],
    video_url: "videos/grade5 projects .mp4",
    video_label: "Grade 5 Showcase Video (grade5 projects .mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Presented through student slides covering safe online habits and privacy protection.",
    status: "published"
  },
  {
    id: "cs-g5-p2",
    subject: "Computer Science",
    grade: "5",
    title: "My Moving Sprite",
    description: "Students created a Scratch animation, developing basic coding, sequencing, and logical thinking skills.",
    outcomes: [
      "Select custom sprites and backdrops in Scratch",
      "Sequence coding blocks to animate movement, speech, and thoughts",
      "Build foundational coding and logical thinking skills"
    ],
    video_url: "videos/grade5 projects .mp4",
    video_label: "Grade 5 Showcase Video (grade5 projects .mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Built in Scratch using motion, looks, and control blocks.",
    status: "published"
  },

  // Grade 6 - grade6 video.mp4
  {
    id: "cs-g6-p1",
    subject: "Computer Science",
    grade: "6",
    title: "Sports Event Data",
    description: "Students cleaned and organized data using Excel, improving their data management and analytical skills.",
    outcomes: [
      "Clean and organize raw sports event data in Microsoft Excel",
      "Structure tables for clarity and readability",
      "Develop data management and analytical skills"
    ],
    video_url: "videos/grade6 video.mp4",
    video_label: "Grade 6 Showcase Video (grade6 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Worked with spreadsheet tables to clean and categorize event records.",
    status: "published"
  },
  {
    id: "cs-g6-p2",
    subject: "Computer Science",
    grade: "6",
    title: "Space Explorer Game",
    description: "Students developed a Scratch game using variables, loops, and conditions, strengthening their programming and problem-solving skills.",
    outcomes: [
      "Create an interactive space game in Scratch",
      "Use variables such as score and energy along with loops and conditions",
      "Strengthen programming logic and problem-solving skills"
    ],
    video_url: "videos/grade6 video.mp4",
    video_label: "Grade 6 Showcase Video (grade6 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Interactive Scratch game tracking player score and energy states.",
    status: "published"
  },

  // Grade 7 - grade7 video.mp4
  {
    id: "cs-g7-p1",
    subject: "Computer Science",
    grade: "7",
    title: "My Favorite Things",
    description: "Students created interactive Google Forms, developing their digital organization and collaboration skills.",
    outcomes: [
      "Design and customize an interactive Google Form",
      "Add clear titles, descriptions, and varied question types",
      "Practice digital organization and pair collaboration"
    ],
    video_url: "videos/grade7 video.mp4",
    video_label: "Grade 7 Showcase Video (grade7 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Completed in pairs with tailored form themes and multiple question formats.",
    status: "published"
  },
  {
    id: "cs-g7-p2",
    subject: "Computer Science",
    grade: "7",
    title: "Two Connected Screens",
    description: "Students designed a two-screen mobile app, learning interface design, screen navigation, and basic programming.",
    outcomes: [
      "Design a two-screen mobile interface in MIT App Inventor",
      "Connect screens using interactive button navigation",
      "Apply foundational mobile UI and event-driven programming concepts"
    ],
    video_url: "videos/grade7 video.mp4",
    video_label: "Grade 7 Showcase Video (grade7 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Built with MIT App Inventor linking two screens via button actions.",
    status: "published"
  },

  // Grade 8 - grade8 video.mp4
  {
    id: "cs-g8-p1",
    subject: "Computer Science",
    grade: "8",
    title: "Excel Functions – Food Categories",
    description: "Students applied Excel functions to organize and analyze data, improving their spreadsheet and analytical skills.",
    outcomes: [
      "Apply Excel functions to food category datasets",
      "Organize and summarize quantitative information",
      "Strengthen spreadsheet modeling and analytical skills"
    ],
    video_url: "videos/grade8 video.mp4",
    video_label: "Grade 8 Showcase Video (grade8 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Focused on Excel functions for grouping and analyzing food category data.",
    status: "published"
  },
  {
    id: "cs-g8-p2",
    subject: "Computer Science",
    grade: "8",
    title: "My Shopping List",
    description: "Students built an app using MIT App Inventor and TinyDB, learning interface design and basic data storage.",
    outcomes: [
      "Build a shopping list mobile app with checkboxes in MIT App Inventor",
      "Persist checked items and user selections using TinyDB",
      "Learn mobile interface design and local data storage"
    ],
    video_url: "videos/grade8 video.mp4",
    video_label: "Grade 8 Showcase Video (grade8 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Uses checkboxes and TinyDB so saved list states remain intact across sessions.",
    status: "published"
  },

  // Grade 9 - grade9 video.mp4
  {
    id: "cs-g9-p1",
    subject: "Computer Science",
    grade: "9",
    title: "Network Security Report",
    description: "Students explored network protection measures, developing their research, critical thinking, and report-writing skills.",
    outcomes: [
      "Analyze network security needs for a small business environment",
      "Recommend employee account security improvements and additional safeguards",
      "Develop research, critical thinking, and technical report-writing skills"
    ],
    video_url: "videos/grade9 video.mp4",
    video_label: "Grade 9 Showcase Video (grade9 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Structured report covering small-business network defense and account protection.",
    status: "published"
  },
  {
    id: "cs-g9-p2",
    subject: "Computer Science",
    grade: "9",
    title: "AI in Our Daily Life",
    description: "Students investigated everyday AI applications, understanding their benefits and challenges while improving their research and presentation skills.",
    outcomes: [
      "Explain core artificial intelligence concepts and real-world applications",
      "Evaluate key benefits and ethical or practical challenges of AI",
      "Enhance research synthesis and presentation skills"
    ],
    video_url: "videos/grade9 video.mp4",
    video_label: "Grade 9 Showcase Video (grade9 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Presentation examining everyday AI use cases alongside benefits and challenges.",
    status: "published"
  },

  // Grade 11 - grade11 video.mp4
  {
    id: "cs-g11-p1",
    subject: "Computer Science",
    grade: "11",
    title: "Emerging Technology and Technology Law",
    description: "Students explored future technologies or app privacy policies, developing their research, analytical, and digital awareness skills.",
    outcomes: [
      "Investigate future technology impacts on software or draft a privacy policy in Word",
      "Analyze legal, ethical, and privacy considerations in technology",
      "Strengthen research, analytical, and digital awareness skills"
    ],
    video_url: "videos/grade11 video.mp4",
    video_label: "Grade 11 Showcase Video (grade11 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Completed in Microsoft Word focusing on emerging tech implications or privacy policies.",
    status: "published"
  },
  {
    id: "cs-g11-p2",
    subject: "Computer Science",
    grade: "11",
    title: "OpenCV Image Processing",
    description: "Students used Python and OpenCV to edit and display images, gaining practical coding and image-processing skills.",
    outcomes: [
      "Write Python code in Google Colab using OpenCV and Matplotlib",
      "Perform image transformations such as a 90-degree rotation and render output",
      "Gain practical programming and digital image-processing skills"
    ],
    video_url: "videos/grade11 video.mp4",
    video_label: "Grade 11 Showcase Video (grade11 video.mp4)",
    teacher_name: "Sadeem Abdullah",
    additional_info: "Implemented in Google Colab using Python, OpenCV (90-degree rotation), and Matplotlib.",
    status: "published"
  }
];

if (typeof window !== "undefined") {
  window.SEED_PROJECTS = SEED_PROJECTS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SEED_PROJECTS };
}
