/**
 * Initial Grade Catalog & Preloaded Computer Projects
 * Used as fallback if Supabase is not yet connected, matching the SQL seed data.
 */
window.GRADES_META = [
  { grade: "Grade 4",  slug: "grade-4",  short: "G4",  label: "Grade 4",  color: "#0F6E8C", w: "clamp(62px,10.5vw,86px)", h: "clamp(195px,32vw,268px)" },
  { grade: "Grade 5",  slug: "grade-5",  short: "G5",  label: "Grade 5",  color: "#1B7F79", w: "clamp(66px,11vw,92px)",   h: "clamp(208px,34vw,286px)" },
  { grade: "Grade 6",  slug: "grade-6",  short: "G6",  label: "Grade 6",  color: "#2E7D4F", w: "clamp(60px,10vw,84px)",   h: "clamp(190px,31vw,260px)" },
  { grade: "Grade 7",  slug: "grade-7",  short: "G7",  label: "Grade 7",  color: "#A66A12", w: "clamp(68px,11.5vw,94px)", h: "clamp(215px,35vw,296px)" },
  { grade: "Grade 8",  slug: "grade-8",  short: "G8",  label: "Grade 8",  color: "#B8532A", w: "clamp(62px,10.5vw,86px)", h: "clamp(200px,33vw,274px)" },
  { grade: "Grade 9",  slug: "grade-9",  short: "G9",  label: "Grade 9",  color: "#8E3B5E", w: "clamp(66px,11vw,92px)",   h: "clamp(212px,34vw,290px)" },
  { grade: "Grade 11", slug: "grade-11", short: "G11", label: "Grade 11", color: "#3D4E8A", w: "clamp(70px,12vw,98px)",   h: "clamp(220px,36vw,304px)" }
];

window.SEED_PROJECTS = [
  {
    id: "seed-g4-1",
    grade: "Grade 4",
    title: "Building My First Network",
    description: "Students create a PowerPoint presentation that illustrates a simple computer network. They identify desktop computers, a switch, a router, and a tablet, and show how devices connect through wired and wireless connections. They also animate data packets to demonstrate how information travels across a network.",
    outcomes: [
      "Identify the main devices in a simple computer network.",
      "Understand wired and wireless connections.",
      "Explain how data packets travel between devices.",
      "Use PowerPoint shapes, images, connections, and animations to create a visual network model."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:00:00Z",
    updated_at: "2026-01-10T08:00:00Z"
  },
  {
    id: "seed-g4-2",
    grade: "Grade 4",
    title: "Report in Word",
    description: "Students complete the textbook project on page 108 using Microsoft Word. They create a finished document following the textbook instructions and record a short video explaining their work in their own words.",
    outcomes: [
      "Apply Microsoft Word skills to complete a practical task.",
      "Follow written instructions to produce a finished document.",
      "Explain their work and communicate their ideas confidently."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "Note: The specific task details from textbook page 108 can be added later by the teacher.",
    status: "published",
    created_at: "2026-01-10T08:05:00Z",
    updated_at: "2026-01-10T08:05:00Z"
  },
  {
    id: "seed-g5-1",
    grade: "Grade 5",
    title: "Online Security Presentation",
    description: "Students create a presentation about online security. They explain why online security matters, identify a risk associated with a software program, and present practical ideas for protecting personal information and staying safe online.",
    outcomes: [
      "Understand the importance of online security.",
      "Identify potential online risks.",
      "Suggest practical ways to protect personal information.",
      "Organize information into clear and visually consistent presentation slides.",
      "Use images responsibly and credit their owners."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:10:00Z",
    updated_at: "2026-01-10T08:10:00Z"
  },
  {
    id: "seed-g5-2",
    grade: "Grade 5",
    title: "My Moving Sprite",
    description: "Students create a Scratch animation using a new sprite and backdrop. They arrange programming blocks to make the sprite move, think, turn around, return to its position, and say "Hello!".",
    outcomes: [
      "Select and customize a sprite and backdrop.",
      "Arrange programming blocks in the correct sequence.",
      "Use Motion and Looks blocks.",
      "Understand how events and instructions control a sprite.",
      "Develop sequencing and logical thinking skills."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:15:00Z",
    updated_at: "2026-01-10T08:15:00Z"
  },
  {
    id: "seed-g6-1",
    grade: "Grade 6",
    title: "Clean and Organize Sports Event Data",
    description: "Students use Microsoft Excel to clean and organize a spreadsheet containing student ticket information for different sports events. They apply consistent formatting, change the date format to Long Date, remove the row containing missing data, and organize the spreadsheet.",
    outcomes: [
      "Recognize incomplete and inconsistent data.",
      "Format spreadsheet information consistently.",
      "Identify and remove incomplete records.",
      "Improve data quality and organization.",
      "Understand why accurate data matters."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:20:00Z",
    updated_at: "2026-01-10T08:20:00Z"
  },
  {
    id: "seed-g6-2",
    grade: "Grade 6",
    title: "Space Explorer Game",
    description: "Students create a Space Explorer game in Scratch by following the textbook project. The game uses score and energy variables, loops, and if-then conditions, with code for different sprites and the game stage.",
    outcomes: [
      "Create a working game using Scratch.",
      "Use variables to manage score and energy.",
      "Apply loops and conditional statements.",
      "Understand how different sprites and scripts interact.",
      "Explain how the game works."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:25:00Z",
    updated_at: "2026-01-10T08:25:00Z"
  },
  {
    id: "seed-g7-1",
    grade: "Grade 7",
    title: "Google Forms – My Favorite Things",
    description: "Working in pairs, students create a Google Form titled "My Favorite Things". They customize the theme, add a title and description, and organize six or more questions into two sections. They use different question types, including short answer, multiple choice, checkboxes, and dropdown.",
    outcomes: [
      "Create and customize an online form.",
      "Organize questions into sections.",
      "Choose suitable question types.",
      "Collect information digitally.",
      "Collaborate with a partner."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:30:00Z",
    updated_at: "2026-01-10T08:30:00Z"
  },
  {
    id: "seed-g7-2",
    grade: "Grade 7",
    title: "Two Connected Screens",
    description: "Students design a two-screen application using MIT App Inventor. The first screen includes a button that opens the second screen. Students create their own design and content, using the Login Page example from class as inspiration.",
    outcomes: [
      "Design a simple multi-screen application.",
      "Use visual components to create an interface.",
      "Add a button to navigate between screens.",
      "Use Blocks to control application behavior.",
      "Develop creativity and problem-solving skills."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:35:00Z",
    updated_at: "2026-01-10T08:35:00Z"
  },
  {
    id: "seed-g8-1",
    grade: "Grade 8",
    title: "Excel Functions – Food Categories",
    description: "Students use Microsoft Excel functions to organize and analyze a food categories dataset. They apply TRANSPOSE, UNIQUE, FILTER, and XLOOKUP to rearrange data, identify unique categories, filter fruit items, and find the category of Pasta.",
    outcomes: [
      "Use Excel functions to manipulate data.",
      "Apply TRANSPOSE to rearrange information.",
      "Use UNIQUE to extract distinct values.",
      "Use FILTER to display selected records.",
      "Use XLOOKUP to retrieve information.",
      "Understand how formulas make data analysis more efficient."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:40:00Z",
    updated_at: "2026-01-10T08:40:00Z"
  },
  {
    id: "seed-g8-2",
    grade: "Grade 8",
    title: "Shopping List",
    description: "Students create a one-screen shopping list application using MIT App Inventor and TinyDB. The app includes three CheckBox components representing different shopping items. TinyDB saves each item's checked or unchecked status and retrieves it when the application is reopened.",
    outcomes: [
      "Design a simple application interface.",
      "Use CheckBox components.",
      "Understand local data storage using TinyDB.",
      "Save and retrieve information.",
      "Understand how applications retain data after closing."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:45:00Z",
    updated_at: "2026-01-10T08:45:00Z"
  },
  {
    id: "seed-g9-1",
    grade: "Grade 9",
    title: "Network Security Report",
    description: "Students create a Microsoft Word report about network security measures for a small business. They recommend ways to improve employee account security, describe two additional security measures, and explain one advantage and one disadvantage of these measures.",
    outcomes: [
      "Understand network security measures.",
      "Research ways to protect employee accounts.",
      "Make security recommendations.",
      "Evaluate advantages and disadvantages.",
      "Develop research and report-writing skills."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:50:00Z",
    updated_at: "2026-01-10T08:50:00Z"
  },
  {
    id: "seed-g9-2",
    grade: "Grade 9",
    title: "Artificial Intelligence in Our Daily Life",
    description: "Students create a PowerPoint presentation explaining Artificial Intelligence and its applications in everyday life. They include real-life examples such as voice assistants, content recommendations, and facial recognition, and discuss the benefits and challenges of AI.",
    outcomes: [
      "Explain Artificial Intelligence in their own words.",
      "Identify AI applications in everyday life.",
      "Provide real-life examples.",
      "Discuss the benefits and challenges of AI.",
      "Develop research and presentation skills."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T08:55:00Z",
    updated_at: "2026-01-10T08:55:00Z"
  },
  {
    id: "seed-g11-1",
    grade: "Grade 11",
    title: "Emerging Technology and Technology Law",
    description: "Students complete one of two Microsoft Word tasks.
Task 1: Predict how emerging technologies such as Artificial Intelligence, cloud computing, and Augmented Reality could influence the features and performance of a drawing application over the next five to ten years.
Task 2: Create a privacy policy for a drawing mobile application, covering data protection, intellectual property, and user rights.",
    outcomes: [
      "Understand emerging technologies and their possible impact.",
      "Connect technological innovation with legal and ethical responsibilities.",
      "Explore data protection and intellectual property.",
      "Communicate technical and legal ideas clearly."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T09:00:00Z",
    updated_at: "2026-01-10T09:00:00Z"
  },
  {
    id: "seed-g11-2",
    grade: "Grade 11",
    title: "OpenCV Functions",
    description: "Students work in Google Colab with Python, OpenCV, and Matplotlib. They arrange shuffled code snippets in the correct order, upload the image file flowers.jpg, rotate the image by 90 degrees, and display the result.",
    outcomes: [
      "Read and arrange code in the correct logical sequence.",
      "Use Python in Google Colab.",
      "Apply OpenCV functions to process an image.",
      "Use Matplotlib to display the output.",
      "Test and understand a simple image-processing program."
    ],
    video_url: "",
    teacher_name: "",
    additional_info: "",
    status: "published",
    created_at: "2026-01-10T09:05:00Z",
    updated_at: "2026-01-10T09:05:00Z"
  }
];
