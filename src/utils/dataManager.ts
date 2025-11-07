// Data types
export type Course = {
  id: number;
  title: string;
  semester: string;
  students: number;
  assignments: number;
  pendingGrades: number;
  emoji: string;
  status: "active" | "draft";
  description?: string;
};

export type Student = {
  id: number;
  name: string;
  email: string;
  enrolledCourses: string[];
  averageGrade: number;
  status: "active" | "inactive";
};

export type Assignment = {
  id: number;
  title: string;
  course: string;
  dueDate: string;
  description?: string;
  totalStudents: number;
  status: "active" | "closed";
};

export type Submission = {
  id: number;
  assignmentId: number;
  studentName: string;
  studentEmail: string;
  submissionText: string;
  fileName?: string;
  submittedDate: string;
  grade?: number;
  feedback?: string;
  status: "submitted" | "graded";
};

export type GradeEntry = {
  id: number;
  studentName: string;
  studentEmail: string;
  course: string;
  assignment: string;
  grade: number;
  submittedDate: string;
};

export type CourseContent = {
  id: number;
  courseTitle: string;
  modules: Module[];
};

export type Module = {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
  completed?: boolean;
};

export type Lesson = {
  id: number;
  title: string;
  content: string;
  type: "video" | "text" | "quiz";
  duration?: string;
  completed?: boolean;
};

// Initialize default data
const initializeData = () => {
  const courses: Course[] = [
    { id: 1, title: "Mathematics 101", semester: "Fall 2024", students: 3, assignments: 2, pendingGrades: 0, emoji: "📊", status: "active", description: "Introduction to Mathematics" },
    { id: 2, title: "Computer Science Basics", semester: "Fall 2024", students: 2, assignments: 1, pendingGrades: 0, emoji: "💻", status: "active", description: "Fundamentals of Computer Science" },
    { id: 3, title: "Physics Laboratory", semester: "Fall 2024", students: 2, assignments: 1, pendingGrades: 0, emoji: "⚡", status: "active", description: "Hands-on Physics Experiments" },
  ];

  const students: Student[] = [
    { id: 1, name: "John Student", email: "student@email.com", enrolledCourses: ["Mathematics 101", "Computer Science Basics"], averageGrade: 92, status: "active" },
    { id: 2, name: "Emma Wilson", email: "emma@email.com", enrolledCourses: ["Mathematics 101", "Physics Laboratory"], averageGrade: 88, status: "active" },
    { id: 3, name: "Michael Brown", email: "michael@email.com", enrolledCourses: ["Computer Science Basics", "Physics Laboratory"], averageGrade: 95, status: "active" },
  ];

  const assignments: Assignment[] = [
    { id: 1, title: "Algebra Problem Set 1", course: "Mathematics 101", dueDate: "2024-11-20", description: "Complete problems 1-20", totalStudents: 3, status: "active" },
    { id: 2, title: "Calculus Quiz", course: "Mathematics 101", dueDate: "2024-11-25", description: "Chapter 1-3 quiz", totalStudents: 3, status: "active" },
    { id: 3, title: "Programming Assignment 1", course: "Computer Science Basics", dueDate: "2024-11-22", description: "Build a simple calculator", totalStudents: 2, status: "active" },
    { id: 4, title: "Lab Report 1", course: "Physics Laboratory", dueDate: "2024-11-18", description: "Write lab report for experiment 1", totalStudents: 2, status: "active" },
  ];

  const submissions: Submission[] = [];
  const grades: GradeEntry[] = [];

  const courseContents: CourseContent[] = [
    {
      id: 1,
      courseTitle: "Mathematics 101",
      modules: [
        {
          id: 1,
          title: "Module 1: Introduction to Algebra",
          description: "Learn the basics of algebra",
          lessons: [
            { id: 1, title: "Variables and Expressions", content: "Learn about variables and algebraic expressions...", type: "text", duration: "15 min" },
            { id: 2, title: "Solving Equations", content: "Master the art of solving linear equations...", type: "video", duration: "20 min" },
            { id: 3, title: "Practice Quiz", content: "Test your knowledge", type: "quiz", duration: "10 min" }
          ]
        },
        {
          id: 2,
          title: "Module 2: Advanced Topics",
          description: "Dive deeper into mathematical concepts",
          lessons: [
            { id: 4, title: "Quadratic Equations", content: "Understanding quadratic equations and their solutions...", type: "text", duration: "25 min" },
            { id: 5, title: "Graphing Functions", content: "Learn to graph various functions...", type: "video", duration: "30 min" }
          ]
        }
      ]
    },
    {
      id: 2,
      courseTitle: "Computer Science Basics",
      modules: [
        {
          id: 1,
          title: "Module 1: Programming Fundamentals",
          description: "Introduction to programming concepts",
          lessons: [
            { id: 1, title: "Introduction to Programming", content: "What is programming and why is it important...", type: "text", duration: "20 min" },
            { id: 2, title: "Variables and Data Types", content: "Understanding variables and data types in programming...", type: "video", duration: "25 min" }
          ]
        }
      ]
    }
  ];

  return { courses, students, assignments, submissions, grades, courseContents };
};

// Data Manager Class
class DataManager {
  private static STORAGE_KEY = 'cms_data';

  static getData() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing stored data:', e);
      }
    }
    const defaultData = initializeData();
    this.saveData(defaultData);
    return defaultData;
  }

  static saveData(data: any) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  }

  static getCourses(): Course[] {
    return this.getData().courses || [];
  }

  static saveCourses(courses: Course[]) {
    const data = this.getData();
    data.courses = courses;
    this.saveData(data);
  }

  static addCourse(course: Course) {
    const courses = this.getCourses();
    courses.push(course);
    this.saveCourses(courses);
  }

  static updateCourse(courseId: number, updates: Partial<Course>) {
    const courses = this.getCourses();
    const index = courses.findIndex(c => c.id === courseId);
    if (index !== -1) {
      courses[index] = { ...courses[index], ...updates };
      this.saveCourses(courses);
    }
  }

  static deleteCourse(courseId: number) {
    const courses = this.getCourses();
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    // Remove course from student enrollments
    const students = this.getStudents();
    students.forEach(student => {
      student.enrolledCourses = student.enrolledCourses.filter(c => c !== course.title);
    });
    this.saveStudents(students);

    // Delete course
    const filteredCourses = courses.filter(c => c.id !== courseId);
    this.saveCourses(filteredCourses);

    // Delete related assignments
    const assignments = this.getAssignments().filter(a => a.course !== course.title);
    this.saveAssignments(assignments);

    // Delete course content
    const contents = this.getCourseContents().filter(c => c.courseTitle !== course.title);
    this.saveCourseContents(contents);
  }

  static getStudents(): Student[] {
    return this.getData().students || [];
  }

  static saveStudents(students: Student[]) {
    const data = this.getData();
    data.students = students;
    this.saveData(data);
  }

  static enrollStudent(studentEmail: string, courseTitle: string) {
    const students = this.getStudents();
    const student = students.find(s => s.email === studentEmail);
    if (student && !student.enrolledCourses.includes(courseTitle)) {
      student.enrolledCourses.push(courseTitle);
      this.saveStudents(students);

      // Update course student count
      const courses = this.getCourses();
      const course = courses.find(c => c.title === courseTitle);
      if (course) {
        course.students++;
        this.saveCourses(courses);
      }

      // Update assignment total students
      const assignments = this.getAssignments();
      assignments.forEach(a => {
        if (a.course === courseTitle) {
          a.totalStudents++;
        }
      });
      this.saveAssignments(assignments);
    }
  }

  static unenrollStudent(studentEmail: string, courseTitle: string) {
    const students = this.getStudents();
    const student = students.find(s => s.email === studentEmail);
    if (student) {
      student.enrolledCourses = student.enrolledCourses.filter(c => c !== courseTitle);
      this.saveStudents(students);

      // Update course student count
      const courses = this.getCourses();
      const course = courses.find(c => c.title === courseTitle);
      if (course && course.students > 0) {
        course.students--;
        this.saveCourses(courses);
      }

      // Update assignment total students
      const assignments = this.getAssignments();
      assignments.forEach(a => {
        if (a.course === courseTitle && a.totalStudents > 0) {
          a.totalStudents--;
        }
      });
      this.saveAssignments(assignments);
    }
  }

  static getAssignments(): Assignment[] {
    return this.getData().assignments || [];
  }

  static saveAssignments(assignments: Assignment[]) {
    const data = this.getData();
    data.assignments = assignments;
    this.saveData(data);
  }

  static addAssignment(assignment: Assignment) {
    const assignments = this.getAssignments();
    assignments.push(assignment);
    this.saveAssignments(assignments);
    
    // Update course assignment count
    const courses = this.getCourses();
    const course = courses.find(c => c.title === assignment.course);
    if (course) {
      course.assignments++;
      this.saveCourses(courses);
    }
  }

  static deleteAssignment(assignmentId: number) {
    const assignment = this.getAssignments().find(a => a.id === assignmentId);
    const assignments = this.getAssignments().filter(a => a.id !== assignmentId);
    this.saveAssignments(assignments);
    
    // Update course assignment count
    if (assignment) {
      const courses = this.getCourses();
      const course = courses.find(c => c.title === assignment.course);
      if (course && course.assignments > 0) {
        course.assignments--;
        this.saveCourses(courses);
      }
    }
    
    // Delete related submissions
    const submissions = this.getSubmissions().filter(s => s.assignmentId !== assignmentId);
    this.saveSubmissions(submissions);
  }

  static getSubmissions(): Submission[] {
    return this.getData().submissions || [];
  }

  static saveSubmissions(submissions: Submission[]) {
    const data = this.getData();
    data.submissions = submissions;
    this.saveData(data);
  }

  static addSubmission(submission: Submission) {
    const submissions = this.getSubmissions();
    submissions.push(submission);
    this.saveSubmissions(submissions);
  }

  static getSubmissionsByAssignment(assignmentId: number): Submission[] {
    return this.getSubmissions().filter(s => s.assignmentId === assignmentId);
  }

  static getSubmissionsByStudent(studentEmail: string): Submission[] {
    return this.getSubmissions().filter(s => s.studentEmail === studentEmail);
  }

  static updateSubmissionGrade(submissionId: number, grade: number, feedback: string) {
    const submissions = this.getSubmissions();
    const submission = submissions.find(s => s.id === submissionId);
    if (submission) {
      submission.grade = grade;
      submission.feedback = feedback;
      submission.status = "graded";
      this.saveSubmissions(submissions);
      
      // Add to grades
      const assignment = this.getAssignments().find(a => a.id === submission.assignmentId);
      if (assignment) {
        const gradeEntry: GradeEntry = {
          id: Date.now(),
          studentName: submission.studentName,
          studentEmail: submission.studentEmail,
          course: assignment.course,
          assignment: assignment.title,
          grade: grade,
          submittedDate: submission.submittedDate
        };
        const grades = this.getGrades();
        // Remove existing grade for same student/assignment
        const filteredGrades = grades.filter(g => 
          !(g.studentEmail === submission.studentEmail && g.assignment === assignment.title)
        );
        filteredGrades.push(gradeEntry);
        this.saveGrades(filteredGrades);
      }
    }
  }

  static getGrades(): GradeEntry[] {
    return this.getData().grades || [];
  }

  static saveGrades(grades: GradeEntry[]) {
    const data = this.getData();
    data.grades = grades;
    this.saveData(data);
  }

  static getGradesByStudent(studentEmail: string): GradeEntry[] {
    return this.getGrades().filter(g => g.studentEmail === studentEmail);
  }

  static getGradesByCourse(courseTitle: string): GradeEntry[] {
    return this.getGrades().filter(g => g.course === courseTitle);
  }

  static getStudentAssignments(studentEmail: string, enrolledCourses: string[]): any[] {
    const allAssignments = this.getAssignments();
    const submissions = this.getSubmissionsByStudent(studentEmail);
    const submittedIds = submissions.map(s => s.assignmentId);

    return allAssignments
      .filter(a => enrolledCourses.includes(a.course) && !submittedIds.includes(a.id))
      .map(a => ({
        id: a.id,
        title: a.title,
        course: a.course,
        due: a.dueDate,
        status: "pending" as const,
        description: a.description
      }));
  }

  static getStudentGrades(studentEmail: string): any[] {
    const submissions = this.getSubmissionsByStudent(studentEmail).filter(s => s.status === "graded");
    return submissions.map(s => {
      const assignment = this.getAssignments().find(a => a.id === s.assignmentId);
      return {
        id: s.id,
        title: assignment?.title || "Unknown Assignment",
        course: assignment?.course || "Unknown Course",
        due: `Grade: ${s.grade}/100`,
        status: "graded" as const,
        grade: `${s.grade}/100`
      };
    });
  }

  static getCourseContents(): CourseContent[] {
    return this.getData().courseContents || [];
  }

  static saveCourseContents(contents: CourseContent[]) {
    const data = this.getData();
    data.courseContents = contents;
    this.saveData(data);
  }

  static getCourseContent(courseTitle: string): CourseContent | undefined {
    return this.getCourseContents().find(c => c.courseTitle === courseTitle);
  }

  static addCourseContent(courseTitle: string) {
    const contents = this.getCourseContents();
    if (!contents.find(c => c.courseTitle === courseTitle)) {
      contents.push({
        id: Date.now(),
        courseTitle: courseTitle,
        modules: []
      });
      this.saveCourseContents(contents);
    }
  }

  static addModule(courseTitle: string, module: Module) {
    const contents = this.getCourseContents();
    let content = contents.find(c => c.courseTitle === courseTitle);
    if (!content) {
      content = {
        id: Date.now(),
        courseTitle: courseTitle,
        modules: []
      };
      contents.push(content);
    }
    content.modules.push(module);
    this.saveCourseContents(contents);
  }

  static deleteModule(courseTitle: string, moduleId: number) {
    const contents = this.getCourseContents();
    const content = contents.find(c => c.courseTitle === courseTitle);
    if (content) {
      content.modules = content.modules.filter(m => m.id !== moduleId);
      this.saveCourseContents(contents);
    }
  }

  static resetData() {
    const defaultData = initializeData();
    this.saveData(defaultData);
  }
}

export default DataManager;
