import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./custom/Dialog";
import { Button } from "./custom/Button";
import { Input } from "./custom/Input";
import { Label } from "./custom/Label";
import { Textarea } from "./custom/Textarea";
import { useToast } from "./custom/Toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./custom/Select";
import DataManager from "../utils/dataManager";

export function TeacherDashboard({ userName, onLogout }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showCreateCourse, setShowCreateCourse] = useState(false);
  const [showCreateAssignment, setShowCreateAssignment] = useState(false);
  const [showGradeDialog, setShowGradeDialog] = useState(false);
  const [showStudentDialog, setShowStudentDialog] = useState(false);
  const [showSubmissionsDialog, setShowSubmissionsDialog] = useState(false);
  const [showCourseContentDialog, setShowCourseContentDialog] = useState(false);
  const [showGradebookDialog, setShowGradebookDialog] = useState(false);
  const [showAddModuleDialog, setShowAddModuleDialog] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [grade, setGrade] = useState("");
  const [feedback, setFeedback] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [newModuleTitle, setNewModuleTitle] = useState("");
  const [newModuleDescription, setNewModuleDescription] = useState("");
  const toast = useToast();
  
  // Form states
  const [newCourseTitle, setNewCourseTitle] = useState("");
  const [newCourseSemester, setNewCourseSemester] = useState("");
  const [newCourseDescription, setNewCourseDescription] = useState("");
  const [newAssignmentTitle, setNewAssignmentTitle] = useState("");
  const [newAssignmentCourse, setNewAssignmentCourse] = useState("");
  const [newAssignmentDueDate, setNewAssignmentDueDate] = useState("");
  const [newAssignmentDescription, setNewAssignmentDescription] = useState("");

  // Load data from DataManager
  const [courses, setCourses] = useState<Course[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [grades, setGrades] = useState<any[]>([]);

  const activities: Activity[] = [
    { id: 1, title: "New submission received", course: "Computer Science Basics", time: "2 hours ago", action: "View", actionType: "view" },
    { id: 2, title: "New student enrolled", course: "Mathematics 101", time: "5 hours ago", action: "View", actionType: "view" },
    { id: 3, title: "Message received", course: "Mathematics 101", time: "1 day ago", action: "Reply", actionType: "reply" },
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setCourses(DataManager.getCourses());
    setStudents(DataManager.getStudents());
    setAssignments(DataManager.getAssignments());
    setGrades(DataManager.getGrades());
  };

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    loadData(); // Refresh data when switching tabs
    toast.info(`Navigated to ${tab}`);
  };

  const handleCreateCourse = () => {
    if (newCourseTitle && newCourseSemester) {
      const newCourse: Course = {
        id: Date.now(),
        title: newCourseTitle,
        semester: newCourseSemester,
        students: 0,
        assignments: 0,
        pendingGrades: 0,
        emoji: "📚",
        status: "draft",
        description: newCourseDescription
      };
      DataManager.addCourse(newCourse);
      loadData();
      toast.success(`Course "${newCourseTitle}" created successfully!`);
      setShowCreateCourse(false);
      setNewCourseTitle("");
      setNewCourseSemester("");
      setNewCourseDescription("");
    } else {
      toast.error("Please fill in all required fields");
    }
  };

  const handleCreateAssignment = () => {
    if (newAssignmentTitle && newAssignmentCourse && newAssignmentDueDate) {
      const course = courses.find(c => c.title === newAssignmentCourse);
      const newAssignment: Assignment = {
        id: Date.now(),
        title: newAssignmentTitle,
        course: newAssignmentCourse,
        dueDate: newAssignmentDueDate,
        description: newAssignmentDescription,
        totalStudents: course?.students || 0,
        status: "active"
      };
      DataManager.addAssignment(newAssignment);
      loadData();
      toast.success(`Assignment "${newAssignmentTitle}" created successfully!`);
      setShowCreateAssignment(false);
      setSelectedCourse(null);
      setNewAssignmentTitle("");
      setNewAssignmentCourse("");
      setNewAssignmentDueDate("");
      setNewAssignmentDescription("");
    } else {
      toast.error("Please fill in all required fields");
    }
  };

  const handleViewSubmissions = (assignment: Assignment) => {
    const subs = DataManager.getSubmissionsByAssignment(assignment.id);
    setSubmissions(subs);
    setSelectedAssignment(assignment);
    setShowSubmissionsDialog(true);
  };

  const handleGradeSubmission = (submission: Submission) => {
    setSelectedSubmission(submission);
    setGrade(submission.grade?.toString() || "");
    setFeedback(submission.feedback || "");
    setShowGradeDialog(true);
  };

  const handleSubmitGrade = () => {
    if (grade && selectedSubmission) {
      DataManager.updateSubmissionGrade(selectedSubmission.id, parseInt(grade), feedback);
      loadData();
      toast.success("Grade submitted successfully!");
      setShowGradeDialog(false);
      setGrade("");
      setFeedback("");
      setSelectedSubmission(null);
      // Refresh submissions
      if (selectedAssignment) {
        const subs = DataManager.getSubmissionsByAssignment(selectedAssignment.id);
        setSubmissions(subs);
      }
    } else {
      toast.error("Please enter a grade");
    }
  };

  const handleManageCourse = (course: Course) => {
    setSelectedCourse(course);
  };

  const handleDeleteCourse = (courseId: number) => {
    DataManager.deleteCourse(courseId);
    loadData();
    toast.success("Course deleted successfully!");
  };

  const handleDeleteAssignment = (assignmentId: number) => {
    DataManager.deleteAssignment(assignmentId);
    loadData();
    toast.success("Assignment deleted successfully!");
  };

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setShowStudentDialog(true);
  };

  const handleViewCourseContent = (course: Course) => {
    setSelectedCourse(course);
    // Ensure course content exists
    if (!DataManager.getCourseContent(course.title)) {
      DataManager.addCourseContent(course.title);
    }
    setShowCourseContentDialog(true);
  };

  const handleViewGradebook = (course: Course) => {
    setSelectedCourse(course);
    setShowGradebookDialog(true);
  };

  const handleAddModule = () => {
    if (selectedCourse && newModuleTitle) {
      const newModule = {
        id: Date.now(),
        title: newModuleTitle,
        description: newModuleDescription,
        lessons: []
      };
      DataManager.addModule(selectedCourse.title, newModule);
      toast.success("Module added successfully!");
      setNewModuleTitle("");
      setNewModuleDescription("");
      setShowAddModuleDialog(false);
    } else {
      toast.error("Please enter a module title");
    }
  };

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAssignments = assignments.filter(assignment => 
    assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    assignment.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate submission counts for assignments
  const assignmentsWithSubmissions = assignments.map(a => {
    const subs = DataManager.getSubmissionsByAssignment(a.id);
    return { ...a, submissions: subs.length };
  });

  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[32px] pt-0 px-0 relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(245, 245, 245) 0%, rgb(245, 245, 245) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      {/* Header */}
      <div className="bg-white relative shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-full">
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex items-center justify-between px-[32px] py-[16px] relative w-full">
            <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0">
              <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4a5568] text-[24px] text-nowrap">
                <p className="leading-[normal] whitespace-pre">CMS</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[15.99px] items-center relative shrink-0">
              <div className="box-border content-stretch flex flex-col items-start min-w-[76.47px] pb-px pt-0 px-0 relative shrink-0">
                <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333333] text-[16px] text-nowrap">
                  <p className="leading-[normal] whitespace-pre">{userName}</p>
                </div>
              </div>
              <button onClick={onLogout} className="bg-[#e53e3e] box-border content-stretch flex flex-col items-center justify-center px-[16px] py-[8px] relative rounded-[4px] shrink-0 hover:bg-[#c53030] transition-colors">
                <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[13.3px] text-center text-nowrap text-white">
                  <p className="leading-[normal] whitespace-pre">Logout</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white h-[51px] relative shrink-0 w-full">
        <div className="absolute border-[0px_0px_1px] border-slate-200 border-solid inset-0 pointer-events-none" />
        <div className="absolute content-stretch flex gap-[32px] items-start left-[32px] right-[32px] top-0">
          {["dashboard", "courses", "students", "assignments", "grades", "analytics"].map((tab) => (
            <button 
              key={tab}
              onClick={() => handleNavClick(tab)} 
              className="box-border content-stretch flex flex-col items-start px-0 py-[16px] relative self-stretch shrink-0"
            >
              <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0">
                {activeTab === tab && <div className="absolute border-[#4299e1] border-[0px_0px_3px] border-solid inset-0 pointer-events-none" />}
                <div className={`flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-nowrap capitalize ${activeTab === tab ? "text-[#4299e1]" : "text-[#666666]"}`}>
                  <p className="leading-[normal] whitespace-pre">{tab === "dashboard" ? "Dashboard" : tab === "courses" ? "My Courses" : tab.charAt(0).toUpperCase() + tab.slice(1)}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content - Dashboard Tab */}
      {activeTab === "dashboard" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          {/* Welcome Section */}
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full">
            <div className="size-full">
              <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[32px] relative w-full">
                <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[32px] w-full">
                    <p className="leading-[normal]">Welcome back, {userName}!</p>
                  </div>
                </div>
                <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] w-full">
                    <p className="leading-[normal]">Manage your courses and track student progress</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overview Section */}
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
            <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
              <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[24px] w-full">
                <p className="leading-[normal]">Overview</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full">
              <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[275px]">
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
                    <p className="leading-[normal]">{courses.length}</p>
                  </div>
                </div>
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
                    <p className="leading-[normal]">Total Courses</p>
                  </div>
                </div>
              </div>
              <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[275px]">
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
                    <p className="leading-[normal]">{students.length}</p>
                  </div>
                </div>
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
                    <p className="leading-[normal]">Total Students</p>
                  </div>
                </div>
              </div>
              <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[275px]">
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
                    <p className="leading-[normal]">{DataManager.getSubmissions().filter(s => s.status === "submitted").length}</p>
                  </div>
                </div>
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
                    <p className="leading-[normal]">Pending Grades</p>
                  </div>
                </div>
              </div>
              <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[275px]">
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
                    <p className="leading-[normal]">{assignments.length}</p>
                  </div>
                </div>
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
                    <p className="leading-[normal]">Total Assignments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* My Courses Section */}
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0">
                <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[24px]">
                  <p className="leading-[normal]">My Courses</p>
                </div>
              </div>
              <button onClick={() => setShowCreateCourse(true)} className="bg-[#4299e1] box-border content-stretch flex items-center px-[16px] py-[8px] relative rounded-[4px] shrink-0 hover:bg-[#3182ce] transition-colors">
                <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white">
                  <p className="leading-[normal] whitespace-pre">+ Create Course</p>
                </div>
              </button>
            </div>
            <div className="content-stretch flex gap-[24px] items-start justify-center relative shrink-0 w-full flex-wrap">
              {courses.slice(0, 3).map((course) => (
                <div key={course.id} className="bg-white box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[362.66px]">
                  <div className="bg-[#acacac] relative w-full">
                    <div className="box-border content-stretch flex h-[100px] items-center justify-center pb-[32.5px] pt-[31.5px] px-0 relative shrink-0 w-full">
                      <div className="basis-0 flex flex-col font-['Arial:Narrow',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[32px] text-center text-white">
                        <p className="leading-[normal]">{course.emoji}</p>
                      </div>
                    </div>
                    <div className={`absolute top-[8px] right-[8px] ${course.status === "active" ? "bg-green-500" : "bg-orange-500"} box-border content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[20px] shrink-0`}>
                      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-white text-[12.8px] text-nowrap">
                        <p className="leading-[normal] whitespace-pre uppercase">{course.status}</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full">
                    <div className="size-full">
                      <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative w-full">
                        <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[19.2px] w-full">
                            <p className="leading-[normal]">{course.title}</p>
                          </div>
                        </div>
                        <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] w-full">
                            <p className="leading-[normal]">{course.semester} • {course.students} students enrolled</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
                            <p className="leading-[normal]">{course.assignments} assignments</p>
                          </div>
                        </div>
                        <div className="box-border content-stretch flex gap-[16px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full">
                          <button onClick={() => handleManageCourse(course)} className="bg-[#4299e1] box-border content-stretch flex flex-col items-center min-w-[96.05px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0 hover:bg-[#3182ce] transition-colors">
                            <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white">
                              <p className="leading-[normal] whitespace-pre">Manage</p>
                            </div>
                          </button>
                          <button onClick={() => toast.info(`Viewing ${course.title}...`)} className="bg-slate-200 box-border content-stretch flex flex-col items-center min-w-[119.75px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0 hover:bg-slate-300 transition-colors">
                            <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center text-nowrap">
                              <p className="leading-[normal] whitespace-pre">View</p>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full">
            <div className="size-full">
              <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[32px] relative w-full">
                <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[24px] w-full">
                    <p className="leading-[normal]">Recent Activity</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  {activities.map((activity, index) => (
                    <div key={activity.id} className={`box-border content-stretch flex items-center px-0 py-[16px] relative shrink-0 w-full ${index < activities.length - 1 ? "border-b border-[#f0f0f0]" : ""}`}>
                      <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0">
                        <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[16px] w-full">
                            <p className="leading-[normal]">{activity.title}</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
                            <p className="leading-[normal]">{activity.course}</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[13.6px] w-full">
                            <p className="leading-[normal]">{activity.time}</p>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => toast.info(activity.action + " clicked")}
                        className={`${
                          activity.actionType === "grade" ? "bg-[#fed7d7] text-[#c53030]" : 
                          activity.actionType === "view" ? "bg-[#bee3f8] text-[#2c5282]" : 
                          "bg-[#c6f6d5] text-[#22543d]"
                        } box-border content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[20px] shrink-0 hover:opacity-80 transition-opacity`}
                      >
                        <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12.8px] text-nowrap">
                          <p className="leading-[normal] whitespace-pre">{activity.action}</p>
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* COURSES TAB */}
      {activeTab === "courses" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>All Courses</div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <Input 
                  placeholder="Search courses..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ width: '300px' }}
                />
                <Button onClick={() => setShowCreateCourse(true)}>+ Create Course</Button>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
              {filteredCourses.map((course) => (
                <div key={course.id} style={{ border: '1px solid #e5e7eb', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'white' }}>
                  <div style={{ backgroundColor: '#acacac', padding: '32px', textAlign: 'center', fontSize: '48px', position: 'relative' }}>
                    {course.emoji}
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      backgroundColor: course.status === 'active' ? '#10b981' : '#f59e0b',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      textTransform: 'uppercase',
                      fontWeight: 600
                    }}>
                      {course.status}
                    </div>
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>{course.title}</div>
                    <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '12px' }}>{course.semester}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                        <span style={{ color: '#6b7280' }}>Students:</span>
                        <span style={{ fontWeight: 600 }}>{course.students}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                        <span style={{ color: '#6b7280' }}>Assignments:</span>
                        <span style={{ fontWeight: 600 }}>{course.assignments}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Button onClick={() => handleManageCourse(course)} style={{ flex: 1 }}>Manage</Button>
                      <Button variant="outline" onClick={() => handleDeleteCourse(course.id)} style={{ flex: 1 }}>Delete</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div style={{ textAlign: 'center', padding: '48px', color: '#6b7280' }}>
                <p>No courses found. Create your first course to get started!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STUDENTS TAB */}
      {activeTab === "students" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>All Students</div>
              <Input 
                placeholder="Search students..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '300px' }}
              />
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                    <th style={{ textAlign: 'left', padding: '12px', fontWeight: 600, color: '#374151' }}>Name</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontWeight: 600, color: '#374151' }}>Email</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontWeight: 600, color: '#374151' }}>Enrolled Courses</th>
                    <th style={{ textAlign: 'center', padding: '12px', fontWeight: 600, color: '#374151' }}>Avg Grade</th>
                    <th style={{ textAlign: 'center', padding: '12px', fontWeight: 600, color: '#374151' }}>Status</th>
                    <th style={{ textAlign: 'center', padding: '12px', fontWeight: 600, color: '#374151' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '16px', fontWeight: 500 }}>{student.name}</td>
                      <td style={{ padding: '16px', color: '#6b7280' }}>{student.email}</td>
                      <td style={{ padding: '16px', color: '#6b7280' }}>{student.enrolledCourses.length} courses</td>
                      <td style={{ padding: '16px', textAlign: 'center', fontWeight: 600, color: student.averageGrade >= 90 ? '#10b981' : student.averageGrade >= 80 ? '#3b82f6' : '#f59e0b' }}>
                        {student.averageGrade}%
                      </td>
                      <td style={{ padding: '16px', textAlign: 'center' }}>
                        <span style={{
                          backgroundColor: student.status === 'active' ? '#d1fae5' : '#fee2e2',
                          color: student.status === 'active' ? '#065f46' : '#991b1b',
                          padding: '4px 12px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 600,
                          textTransform: 'capitalize'
                        }}>
                          {student.status}
                        </span>
                      </td>
                      <td style={{ padding: '16px', textAlign: 'center' }}>
                        <Button onClick={() => handleViewStudent(student)} style={{ fontSize: '14px', padding: '6px 16px' }}>View Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredStudents.length === 0 && (
              <div style={{ textAlign: 'center', padding: '48px', color: '#6b7280' }}>
                <p>No students found.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ASSIGNMENTS TAB */}
      {activeTab === "assignments" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>All Assignments</div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <Input 
                  placeholder="Search assignments..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ width: '300px' }}
                />
                <Button onClick={() => setShowCreateAssignment(true)}>+ Create Assignment</Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {assignmentsWithSubmissions.filter(a => 
                a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                a.course.toLowerCase().includes(searchQuery.toLowerCase())
              ).map((assignment) => (
                <div key={assignment.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <div style={{ fontSize: '20px', fontWeight: 600 }}>{assignment.title}</div>
                        <span style={{
                          backgroundColor: assignment.status === 'active' ? '#d1fae5' : '#fee2e2',
                          color: assignment.status === 'active' ? '#065f46' : '#991b1b',
                          padding: '4px 12px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 600,
                          textTransform: 'uppercase'
                        }}>
                          {assignment.status}
                        </span>
                      </div>
                      <p style={{ color: '#6b7280', marginBottom: '12px' }}>{assignment.course}</p>
                      <div style={{ display: 'flex', gap: '24px', fontSize: '14px' }}>
                        <div>
                          <span style={{ color: '#6b7280' }}>Due Date: </span>
                          <span style={{ fontWeight: 600 }}>{assignment.dueDate}</span>
                        </div>
                        <div>
                          <span style={{ color: '#6b7280' }}>Submissions: </span>
                          <span style={{ fontWeight: 600 }}>{assignment.submissions}/{assignment.totalStudents}</span>
                        </div>
                        <div>
                          <span style={{ color: '#6b7280' }}>Pending: </span>
                          <span style={{ fontWeight: 600, color: '#ef4444' }}>{assignment.totalStudents - assignment.submissions}</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Button onClick={() => handleViewSubmissions(assignment)}>View Submissions</Button>
                      <Button variant="outline" onClick={() => handleDeleteAssignment(assignment.id)}>Delete</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredAssignments.length === 0 && (
              <div style={{ textAlign: 'center', padding: '48px', color: '#6b7280' }}>
                <p>No assignments found. Create your first assignment!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* GRADES TAB */}
      {activeTab === "grades" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>Grade Management</div>
              <Input 
                placeholder="Search grades..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '300px' }}
              />
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                    <th style={{ textAlign: 'left', padding: '12px', fontWeight: 600, color: '#374151' }}>Student</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontWeight: 600, color: '#374151' }}>Course</th>
                    <th style={{ textAlign: 'left', padding: '12px', fontWeight: 600, color: '#374151' }}>Assignment</th>
                    <th style={{ textAlign: 'center', padding: '12px', fontWeight: 600, color: '#374151' }}>Grade</th>
                    <th style={{ textAlign: 'center', padding: '12px', fontWeight: 600, color: '#374151' }}>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((gradeEntry) => (
                    <tr key={gradeEntry.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '16px', fontWeight: 500 }}>{gradeEntry.studentName}</td>
                      <td style={{ padding: '16px', color: '#6b7280' }}>{gradeEntry.course}</td>
                      <td style={{ padding: '16px', color: '#6b7280' }}>{gradeEntry.assignment}</td>
                      <td style={{ padding: '16px', textAlign: 'center' }}>
                        <span style={{
                          backgroundColor: gradeEntry.grade >= 90 ? '#d1fae5' : gradeEntry.grade >= 80 ? '#dbeafe' : gradeEntry.grade >= 70 ? '#fef3c7' : '#fee2e2',
                          color: gradeEntry.grade >= 90 ? '#065f46' : gradeEntry.grade >= 80 ? '#1e40af' : gradeEntry.grade >= 70 ? '#92400e' : '#991b1b',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontWeight: 600
                        }}>
                          {gradeEntry.grade}/100
                        </span>
                      </td>
                      <td style={{ padding: '16px', textAlign: 'center', color: '#6b7280', fontSize: '14px' }}>{gradeEntry.submittedDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {grades.length === 0 && (
              <div style={{ textAlign: 'center', padding: '48px', color: '#6b7280' }}>
                <p>No grades recorded yet.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ANALYTICS TAB */}
      {activeTab === "analytics" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" style={{ padding: '32px' }}>
            <div style={{ fontSize: '24px', fontWeight: 600, marginBottom: '24px' }}>Analytics & Insights</div>

            {/* Overview Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
              <div style={{ backgroundColor: '#eff6ff', padding: '24px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: '32px', fontWeight: 700, color: '#2563eb', marginBottom: '8px' }}>{courses.length}</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Total Courses</div>
              </div>
              <div style={{ backgroundColor: '#f0fdf4', padding: '24px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: '32px', fontWeight: 700, color: '#16a34a', marginBottom: '8px' }}>{students.length}</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Total Students</div>
              </div>
              <div style={{ backgroundColor: '#fef3c7', padding: '24px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: '32px', fontWeight: 700, color: '#ca8a04', marginBottom: '8px' }}>{assignments.length}</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Total Assignments</div>
              </div>
              <div style={{ backgroundColor: '#fae8ff', padding: '24px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: '32px', fontWeight: 700, color: '#9333ea', marginBottom: '8px' }}>
                  {students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.averageGrade, 0) / students.length) : 0}%
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Average Grade</div>
              </div>
            </div>

            {/* Top Performers */}
            {students.length > 0 && (
              <div style={{ marginBottom: '32px' }}>
                <div style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Top Performing Students</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                  {students
                    .filter(s => s.enrolledCourses.length > 0)
                    .sort((a, b) => b.averageGrade - a.averageGrade)
                    .slice(0, 3)
                    .map((student, index) => (
                      <div key={student.id} style={{ border: '2px solid #e5e7eb', borderRadius: '12px', padding: '20px', textAlign: 'center', position: 'relative' }}>
                        <div style={{
                          position: 'absolute',
                          top: '-12px',
                          right: '16px',
                          backgroundColor: index === 0 ? '#fbbf24' : index === 1 ? '#9ca3af' : '#d97706',
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 600
                        }}>
                          #{index + 1}
                        </div>
                        <div style={{ fontSize: '40px', marginBottom: '8px' }}>
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                        </div>
                        <div style={{ fontWeight: 600, marginBottom: '4px' }}>{student.name}</div>
                        <div style={{ fontSize: '24px', fontWeight: 700, color: '#16a34a' }}>{student.averageGrade}%</div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>
                          {student.enrolledCourses.length} courses
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Assignment Completion */}
            <div>
              <div style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Assignment Completion Rate</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                {assignmentsWithSubmissions.map((assignment) => {
                  const completionRate = assignment.totalStudents > 0 
                    ? Math.round((assignment.submissions / assignment.totalStudents) * 100)
                    : 0;
                  return (
                    <div key={assignment.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '20px' }}>
                      <div style={{ fontWeight: 600, marginBottom: '8px' }}>{assignment.title}</div>
                      <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '12px' }}>{assignment.course}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '14px', color: '#6b7280' }}>Completion:</span>
                        <span style={{ fontWeight: 600 }}>{completionRate}%</span>
                      </div>
                      <div style={{ width: '100%', height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ 
                          width: `${completionRate}%`, 
                          height: '100%', 
                          backgroundColor: completionRate === 100 ? '#10b981' : '#6366f1',
                          borderRadius: '4px' 
                        }} />
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>
                        {assignment.submissions} of {assignment.totalStudents} submitted
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Course Dialog */}
      <Dialog open={showCreateCourse} onOpenChange={setShowCreateCourse}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Course</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new course.
            </DialogDescription>
          </DialogHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="course-title">Course Title *</Label>
              <Input
                id="course-title"
                value={newCourseTitle}
                onChange={(e) => setNewCourseTitle(e.target.value)}
                placeholder="e.g., Introduction to Programming"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="course-semester">Semester *</Label>
              <Select value={newCourseSemester} onValueChange={setNewCourseSemester}>
                <SelectTrigger>
                  <SelectValue placeholder="Select semester" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fall 2024">Fall 2024</SelectItem>
                  <SelectItem value="Spring 2025">Spring 2025</SelectItem>
                  <SelectItem value="Summer 2025">Summer 2025</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="course-description">Course Description</Label>
              <Textarea
                id="course-description"
                value={newCourseDescription}
                onChange={(e) => setNewCourseDescription(e.target.value)}
                placeholder="Describe your course..."
                style={{ minHeight: '100px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button onClick={handleCreateCourse} style={{ flex: 1 }}>
                Create Course
              </Button>
              <Button variant="outline" onClick={() => setShowCreateCourse(false)} style={{ flex: 1 }}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Assignment Dialog */}
      <Dialog open={showCreateAssignment} onOpenChange={setShowCreateAssignment}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Assignment</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new assignment.
            </DialogDescription>
          </DialogHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="assignment-title">Assignment Title *</Label>
              <Input
                id="assignment-title"
                value={newAssignmentTitle}
                onChange={(e) => setNewAssignmentTitle(e.target.value)}
                placeholder="e.g., Programming Assignment 1"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="assignment-course">Course *</Label>
              <Select value={newAssignmentCourse} onValueChange={setNewAssignmentCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.filter(c => c.status === 'active').map(course => (
                    <SelectItem key={course.id} value={course.title}>{course.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="assignment-due-date">Due Date *</Label>
              <Input
                id="assignment-due-date"
                type="date"
                value={newAssignmentDueDate}
                onChange={(e) => setNewAssignmentDueDate(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="assignment-description">Description</Label>
              <Textarea
                id="assignment-description"
                value={newAssignmentDescription}
                onChange={(e) => setNewAssignmentDescription(e.target.value)}
                placeholder="Describe the assignment requirements..."
                style={{ minHeight: '100px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button onClick={handleCreateAssignment} style={{ flex: 1 }}>
                Create Assignment
              </Button>
              <Button variant="outline" onClick={() => setShowCreateAssignment(false)} style={{ flex: 1 }}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Submissions Dialog */}
      <Dialog open={showSubmissionsDialog} onOpenChange={setShowSubmissionsDialog}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>{selectedAssignment?.title} - Submissions</DialogTitle>
            <DialogDescription>
              {submissions.length} of {selectedAssignment?.totalStudents} students have submitted
            </DialogDescription>
          </DialogHeader>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {submissions.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {submissions.map((submission) => (
                  <div key={submission.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                      <div>
                        <div style={{ fontWeight: 600, marginBottom: '4px' }}>{submission.studentName}</div>
                        <div style={{ fontSize: '14px', color: '#6b7280' }}>Submitted: {submission.submittedDate}</div>
                      </div>
                      {submission.status === "graded" ? (
                        <div style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '6px 12px', borderRadius: '6px', fontWeight: 600 }}>
                          Grade: {submission.grade}/100
                        </div>
                      ) : (
                        <Button onClick={() => handleGradeSubmission(submission)} style={{ fontSize: '14px', padding: '6px 16px' }}>
                          Grade
                        </Button>
                      )}
                    </div>
                    <div style={{ backgroundColor: '#f9fafb', padding: '12px', borderRadius: '6px', marginBottom: '8px' }}>
                      <div style={{ fontSize: '14px', color: '#374151', whiteSpace: 'pre-wrap' }}>{submission.submissionText}</div>
                    </div>
                    {submission.fileName && (
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>
                        📎 {submission.fileName}
                      </div>
                    )}
                    {submission.feedback && (
                      <div style={{ marginTop: '12px', padding: '12px', backgroundColor: '#eff6ff', borderRadius: '6px' }}>
                        <div style={{ fontWeight: 600, marginBottom: '4px', fontSize: '14px', color: '#1e40af' }}>Teacher Feedback:</div>
                        <div style={{ fontSize: '14px', color: '#374151' }}>{submission.feedback}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '48px', color: '#6b7280' }}>
                <p>No submissions yet</p>
              </div>
            )}
          </div>
          <Button onClick={() => setShowSubmissionsDialog(false)} style={{ width: '100%' }}>
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Grade Submission Dialog */}
      <Dialog open={showGradeDialog} onOpenChange={setShowGradeDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Grade Submission</DialogTitle>
            <DialogDescription>
              {selectedSubmission?.studentName}
            </DialogDescription>
          </DialogHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ padding: '16px', backgroundColor: '#f9fafb', borderRadius: '8px', maxHeight: '200px', overflowY: 'auto' }}>
              <div style={{ fontWeight: 600, marginBottom: '8px' }}>Student Submission</div>
              <p style={{ fontSize: '14px', color: '#6b7280', whiteSpace: 'pre-wrap' }}>
                {selectedSubmission?.submissionText}
              </p>
              {selectedSubmission?.fileName && (
                <div style={{ marginTop: '8px', fontSize: '14px', color: '#6b7280' }}>
                  📎 {selectedSubmission.fileName}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="grade">Grade (out of 100) *</Label>
              <Input
                id="grade"
                type="number"
                min="0"
                max="100"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="Enter grade"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="feedback">Feedback</Label>
              <Textarea
                id="feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Provide feedback to the student..."
                style={{ minHeight: '100px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button onClick={handleSubmitGrade} style={{ flex: 1 }}>
                Submit Grade
              </Button>
              <Button variant="outline" onClick={() => setShowGradeDialog(false)} style={{ flex: 1 }}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Student Details Dialog */}
      <Dialog open={showStudentDialog} onOpenChange={setShowStudentDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedStudent?.name}</DialogTitle>
            <DialogDescription>
              {selectedStudent?.email}
            </DialogDescription>
          </DialogHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              <div style={{ padding: '16px', backgroundColor: '#eff6ff', borderRadius: '8px', textAlign: 'center' }}>
                <p style={{ fontSize: '24px', fontWeight: 700, color: '#2563eb' }}>{selectedStudent?.averageGrade}%</p>
                <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>Average Grade</p>
              </div>
              <div style={{ padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '8px', textAlign: 'center' }}>
                <p style={{ fontSize: '24px', fontWeight: 700, color: '#16a34a' }}>{selectedStudent?.enrolledCourses.length}</p>
                <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>Enrolled Courses</p>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '12px' }}>Enrolled Courses</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedStudent?.enrolledCourses.map((courseName, index) => (
                  <div key={index} style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{courseName}</span>
                    <span style={{ color: '#6b7280', fontSize: '14px' }}>Active</span>
                  </div>
                ))}
              </div>
            </div>
            <Button onClick={() => setShowStudentDialog(false)} style={{ width: '100%' }}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Course Management Dialog */}
      <Dialog open={selectedCourse !== null} onOpenChange={() => setSelectedCourse(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedCourse?.title}</DialogTitle>
            <DialogDescription>
              Course Management Dashboard
            </DialogDescription>
          </DialogHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              <div style={{ padding: '16px', backgroundColor: '#eff6ff', borderRadius: '8px', textAlign: 'center' }}>
                <p style={{ fontSize: '24px', fontWeight: 700, color: '#2563eb' }}>{selectedCourse?.students}</p>
                <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>Students</p>
              </div>
              <div style={{ padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '8px', textAlign: 'center' }}>
                <p style={{ fontSize: '24px', fontWeight: 700, color: '#16a34a' }}>{selectedCourse?.assignments}</p>
                <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>Assignments</p>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '12px' }}>Quick Actions</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                <Button variant="outline" onClick={() => { 
                  const course = selectedCourse;
                  setSelectedCourse(null);
                  setShowCreateAssignment(true); 
                  setNewAssignmentCourse(course?.title || ""); 
                }}>
                  Create Assignment
                </Button>
                <Button variant="outline" onClick={() => { 
                  if (selectedCourse) {
                    const course = selectedCourse;
                    setSelectedCourse(null);
                    handleViewGradebook(course);
                  }
                }}>
                  Gradebook
                </Button>
                <Button variant="outline" onClick={() => { 
                  if (selectedCourse) {
                    const course = selectedCourse;
                    setSelectedCourse(null);
                    handleViewCourseContent(course);
                  }
                }}>
                  Course Content
                </Button>
                <Button variant="outline" onClick={() => { 
                  setSelectedCourse(null); 
                  setActiveTab("students");
                  toast.info("Viewing all students"); 
                }}>
                  View Students
                </Button>
              </div>
            </div>
            <Button onClick={() => setSelectedCourse(null)} style={{ width: '100%' }}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Course Content Dialog */}
      <Dialog open={showCourseContentDialog} onOpenChange={setShowCourseContentDialog}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>{selectedCourse?.title} - Course Content</DialogTitle>
            <DialogDescription>
              Manage course modules and lessons
            </DialogDescription>
          </DialogHeader>
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            {(() => {
              const content = selectedCourse ? DataManager.getCourseContent(selectedCourse.title) : null;
              return content && content.modules.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {content.modules.map((module) => (
                    <div key={module.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '18px', marginBottom: '4px' }}>{module.title}</div>
                          <p style={{ color: '#6b7280', fontSize: '14px' }}>{module.description}</p>
                        </div>
                        <Button variant="outline" onClick={() => {
                          if (selectedCourse) {
                            DataManager.deleteModule(selectedCourse.title, module.id);
                            toast.success("Module deleted");
                            loadData();
                          }
                        }} style={{ fontSize: '14px', padding: '6px 12px' }}>
                          Delete
                        </Button>
                      </div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>
                        {module.lessons.length} lessons
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '48px', color: '#6b7280' }}>
                  <p>No modules yet. Add your first module to get started!</p>
                </div>
              );
            })()}
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
            <Button onClick={() => setShowAddModuleDialog(true)} style={{ flex: 1 }}>
              + Add Module
            </Button>
            <Button variant="outline" onClick={() => setShowCourseContentDialog(false)} style={{ flex: 1 }}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Module Dialog */}
      <Dialog open={showAddModuleDialog} onOpenChange={setShowAddModuleDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Module</DialogTitle>
            <DialogDescription>
              Create a new module for {selectedCourse?.title}
            </DialogDescription>
          </DialogHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="module-title">Module Title *</Label>
              <Input
                id="module-title"
                value={newModuleTitle}
                onChange={(e) => setNewModuleTitle(e.target.value)}
                placeholder="e.g., Module 1: Introduction"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="module-description">Module Description</Label>
              <Textarea
                id="module-description"
                value={newModuleDescription}
                onChange={(e) => setNewModuleDescription(e.target.value)}
                placeholder="Describe what students will learn in this module..."
                style={{ minHeight: '100px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button onClick={handleAddModule} style={{ flex: 1 }}>
                Add Module
              </Button>
              <Button variant="outline" onClick={() => setShowAddModuleDialog(false)} style={{ flex: 1 }}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Gradebook Dialog */}
      <Dialog open={showGradebookDialog} onOpenChange={setShowGradebookDialog}>
        <DialogContent className="sm:max-w-[800px]">
          <DialogHeader>
            <DialogTitle>{selectedCourse?.title} - Gradebook</DialogTitle>
            <DialogDescription>
              View all student grades for this course
            </DialogDescription>
          </DialogHeader>
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            {(() => {
              const courseGrades = selectedCourse ? DataManager.getGradesByCourse(selectedCourse.title) : [];
              const courseStudents = students.filter(s => s.enrolledCourses.includes(selectedCourse?.title || ""));
              
              return courseStudents.length > 0 ? (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                      <th style={{ textAlign: 'left', padding: '12px', fontWeight: 600, color: '#374151' }}>Student</th>
                      <th style={{ textAlign: 'left', padding: '12px', fontWeight: 600, color: '#374151' }}>Assignment</th>
                      <th style={{ textAlign: 'center', padding: '12px', fontWeight: 600, color: '#374151' }}>Grade</th>
                      <th style={{ textAlign: 'center', padding: '12px', fontWeight: 600, color: '#374151' }}>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseGrades.map((gradeEntry) => (
                      <tr key={gradeEntry.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                        <td style={{ padding: '12px', fontWeight: 500 }}>{gradeEntry.studentName}</td>
                        <td style={{ padding: '12px', color: '#6b7280' }}>{gradeEntry.assignment}</td>
                        <td style={{ padding: '12px', textAlign: 'center' }}>
                          <span style={{
                            backgroundColor: gradeEntry.grade >= 90 ? '#d1fae5' : gradeEntry.grade >= 80 ? '#dbeafe' : gradeEntry.grade >= 70 ? '#fef3c7' : '#fee2e2',
                            color: gradeEntry.grade >= 90 ? '#065f46' : gradeEntry.grade >= 80 ? '#1e40af' : gradeEntry.grade >= 70 ? '#92400e' : '#991b1b',
                            padding: '4px 12px',
                            borderRadius: '6px',
                            fontWeight: 600,
                            fontSize: '14px'
                          }}>
                            {gradeEntry.grade}/100
                          </span>
                        </td>
                        <td style={{ padding: '12px', textAlign: 'center', color: '#6b7280', fontSize: '14px' }}>{gradeEntry.submittedDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div style={{ textAlign: 'center', padding: '48px', color: '#6b7280' }}>
                  <p>No grades recorded yet for this course</p>
                </div>
              );
            })()}
          </div>
          <Button onClick={() => setShowGradebookDialog(false)} style={{ width: '100%' }}>
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
