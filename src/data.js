export const users = [
  { id: "USR001", name: "Abhay Pratap Singh", email: "abhay@smartcampus.com", password: "abha2005", role: "admin" },
  { id: "USR002", name: "Monu Thakur", email: "monu@campus.com", password: "monu2005", role: "faculty" },
  { id: "USR003", name: "Prashant Singh", email: "prashant@campus.com", password: "student123", role: "student", studentId: "STU001" },
  { id: "USR004", name: "Ajay Pratap Singh", email: "ajay@campus.com", password: "accounts123", role: "accountant" },
  { id: "USR005", name: "Aarav Pratap singh", email: "aarav@campus.com", password: "parent123", role: "parent", studentId: "STU001" }
];
export const feeStructures = [
  { course: "BCA", annualFee: 50000 },
  { course: "MCA", annualFee: 80000 },
  { course: "B.Tech", annualFee: 120000 },
];
export const findFeeStructure = (course) => {
  const normalizedCourse = course?.trim().toUpperCase().replace(/[.\s-]/g, "");
  return feeStructures.find(
    (structure) =>
      structure.course.toUpperCase().replace(/[.\s-]/g, "") === normalizedCourse,
  );
};

export const seed = {
  sc_users: users,
  sc_students: [
    { id: "STU001", name: "Ajay Pratap Singh", email: "Ajay@gmail.com", phone: "9876543000", courseId: "BCA", department: "Computer Science", semester: 1, status: "Active" },
    { id: "STU002", name: "Aarav Pratap Singh", email: "Aarav@gmail.com", phone: "9876501000", courseId: "BCA", department: "Computer Science", semester: 1, status: "Active" },
    { id: "STU003", name: "monu Singh", email: "monu@gmail.com", phone: "9876512300", courseId: "MCA", department: "Management", semester: 3, status: "Active" }
  ],
  sc_faculty: [
    { id: "FAC001", name: "Amit Verma", email: "amit@college.com", department: "Computer Science", subjects: ["React.js", "Python"], status: "Active" },
    { id: "FAC002", name: "Kp Singh", email: "kp@college.com", department: "Management", subjects: ["Marketing", "Finance"], status: "Active" }
  ],
  sc_admissions: [
    { id: "ADM001", name: "Rahul Sharma", email: "rahul@gmail.com", course: "BCA", status: "Approved", date: "2026-07-10" },
    { id: "ADM002", name: "Meera Joshi", email: "meera@gmail.com", course: "BCA", status: "Pending", date: "2026-11-28" },
    { id: "ADM003", name: "Kunal Gupta", email: "kunal@gmail.com", course: "MBA", status: "Pending", date: "2026-11-29" }
  ],
  sc_attendance: [
    { id: "ATT1", studentId: "STU001", subject: "React.js", date: "2026-12-01", status: "Present" },
    { id: "ATT2", studentId: "STU001", subject: "React.js", date: "2026-11-30", status: "Present" },
    { id: "ATT3", studentId: "STU001", subject: "node.js", date: "2026-12-01", status: "Absent" }
  ],
  sc_payments: [
    { id: "PAY001", studentId: "STU001", totalFee: 60000, paidAmount: 35000, receipt: "REC001", date: "2026-11-21", method: "UPI" },
    { id: "PAY002", studentId: "STU002", totalFee: 60000, paidAmount: 60000, receipt: "REC002", date: "2026-11-20", method: "Cash" }
  ],
  sc_examinations: [{ id: "EX1", name: "Semester 1 End Term", subject: "React.js", date: "2026-12-12", status: "Scheduled" }],
  sc_results: [
    { id: "RS1", studentId: "STU001", subject: "React.js", marks: 88, maxMarks: 100, grade: "A" },
    { id: "RS2", studentId: "STU001", subject: "Python", marks: 76, maxMarks: 100, grade: "B+" }
  ],
  sc_timetables: [
    { id: "TT1", day: "Monday", time: "09:00 - 10:30", subject: "React.js", room: "Lab 204", faculty: "Amit Verma", course: "BCA" },
    { id: "TT2", day: "Monday", time: "11:00 - 12:30", subject: "Python", room: "Lab 205", faculty: "Amit Verma", course: "BCA" }
  ],
  sc_assignments: [
    {
      id: "ASN001",
      title: "Build a Student Registration App",
      subject: "React.js",
      course: "BCA",
      dueDate: "2026-12-20",
      totalMarks: 20,
      status: "Published",
      description:
        "Create a responsive student registration app that collects student details and displays submitted records.",
      instructions: [
        "Build a form with name, email, phone number, and course fields.",
        "Validate required fields and show clear error messages.",
        "Display submitted students in a list or table.",
        "Make the layout usable on desktop and mobile screens.",
      ],
      deliverables: [
        "React source code",
        "A short README with setup steps",
        "Screenshots of the form and student list",
      ],
    },
    {
      id: "ASN002",
      title: "Create a Library Management Dashboard",
      subject: "React.js",
      course: "BCA",
      dueDate: "2026-12-24",
      totalMarks: 25,
      status: "Published",
      description:
        "Design a dashboard for tracking a small library's books, availability, and issued-book records.",
      instructions: [
        "Show book title, author, category, and availability.",
        "Add a search field to find books by title or author.",
        "Provide a clear visual status for available and issued books.",
        "Use reusable React components for the dashboard sections.",
      ],
      deliverables: [
        "React source code",
        "A short README with setup steps",
        "Screenshots of the dashboard and search results",
      ],
    },
    {
      id: "ASN003",
      title: "Build a Student Attendance Tracker",
      subject: "React.js",
      course: "BCA",
      dueDate: "2026-12-28",
      totalMarks: 25,
      status: "Published",
      description:
        "Create a simple attendance tracker that lets a teacher record and review student attendance.",
      instructions: [
        "Display a class roster with each student's name.",
        "Allow the teacher to mark each student present or absent.",
        "Show a summary of present and absent students.",
        "Keep the interface clear and responsive on smaller screens.",
      ],
      deliverables: [
        "React source code",
        "A short README with setup steps",
        "Screenshots showing the roster and attendance summary",
      ],
    },
  ],
  sc_submissions: [],
  sc_notifications: [
    { id: "NT001", title: "Python examination schedule", message: "The Python examination will be held on 28 November 2026.", audience: "All Students", read: false, date: "2026-11-20" },
    { id: "NT002", title: "Fee payment reminder", message: "Annual course fee payment is mandatory. Please submit the applicable fee for your department.", audience: "Student", read: false, date: "2026-11-27" }
  ],
  sc_departments: [{ id: "DEP001", name: "Computer Science", head: "Dr. Arun Mehta" }, { id: "DEP002", name: "Management", head: "Prof. Kavita Rao" }]
};

export function init() {
  if (!sessionStorage.getItem("smart-campus-reset-v1")) {
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("sc_")) localStorage.removeItem(key);
    });
    sessionStorage.setItem("smart-campus-reset-v1", "true");
  }
  Object.entries(seed).forEach(([k, v]) => {
    if (localStorage.getItem(k) == null)
      localStorage.setItem(k, JSON.stringify(v));
  });
  const storedUsers = read("sc_users");
  const updatedUsers = seed.sc_users.map((user) => {
    const stored = storedUsers.find((item) => item.id === user.id);
    return stored ? { ...stored, ...user } : user;
  });
  if (JSON.stringify(storedUsers) !== JSON.stringify(updatedUsers)) {
    write("sc_users", updatedUsers);
  }
  const storedAssignments = read("sc_assignments");
  const updatedAssignments = [
    ...storedAssignments,
    ...seed.sc_assignments.filter(
      (assignment) =>
        !storedAssignments.some((stored) => stored.id === assignment.id),
    ),
  ];
  if (JSON.stringify(storedAssignments) !== JSON.stringify(updatedAssignments)) {
    write("sc_assignments", updatedAssignments);
  }
}
export const read = (k) => JSON.parse(localStorage.getItem(k) || "[]");
export const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
export const money = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
export const calculateTotal = (items, field) =>
  items.reduce((total, item) => total + Number(item[field] || 0), 0);
