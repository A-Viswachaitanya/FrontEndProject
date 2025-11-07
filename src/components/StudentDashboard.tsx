import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./custom/Dialog";
import { Button } from "./custom/Button";
import { Textarea } from "./custom/Textarea";
import { Label } from "./custom/Label";
import { Input } from "./custom/Input";
import { useToast } from "./custom/Toast";
import { Progress } from "./custom/Progress";
import DataManager from "../utils/dataManager";

export function StudentDashboard({ userName, userEmail, onLogout }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionText, setSubmissionText] = useState("");
  const [submissionFile, setSubmissionFile] = useState("");
  const [assignments, setAssignments] = useState([]);
  const [gradedAssignments, setGradedAssignments] = useState([]);
  const [showEnrollDialog, setShowEnrollDialog] = useState(false);
  const [showCourseContentDialog, setShowCourseContentDialog] = useState(false);
  const [selectedCourseContent, setSelectedCourseContent] = useState(null);
  const toast = useToast();

  // Get student data
  const [student, setStudent] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    loadStudentData();
  }, [userEmail]);

  const loadStudentData = () => {
    const students = DataManager.getStudents();
    const currentStudent = students.find(s => s.email === userEmail) || students[0];
    setStudent(currentStudent);
    setEnrolledCourses(currentStudent?.enrolledCourses || []);
  };

  const courses = DataManager.getCourses()
    .filter(c => enrolledCourses.includes(c.title))
    .map(c => ({
      id: c.id,
      title: c.title,
      teacher: "Dr. Smith",
      progress: Math.floor(Math.random() * 50 + 40),
      emoji: c.emoji,
      color: "#acacac"
    }));

  // Load assignments
  useEffect(() => {
    loadAssignments();
  }, [userEmail]);

  const loadAssignments = () => {
    const pending = DataManager.getStudentAssignments(userEmail, enrolledCourses);
    const graded = DataManager.getStudentGrades(userEmail);
    setAssignments(pending);
    setGradedAssignments(graded);
  };

  const handleContinueCourse = (course) => {
    const content = DataManager.getCourseContent(course.title);
    if (content && content.modules.length > 0) {
      setSelectedCourseContent(content);
      setShowCourseContentDialog(true);
    } else {
      toast.info("No content available yet for this course");
    }
  };

  const handleEnrollCourse = (courseTitle) => {
    DataManager.enrollStudent(userEmail, courseTitle);
    loadStudentData();
    loadAssignments();
    toast.success(`Enrolled in ${courseTitle}!`);
    setShowEnrollDialog(false);
  };

  const handleUnenrollCourse = (courseTitle) => {
    DataManager.unenrollStudent(userEmail, courseTitle);
    loadStudentData();
    loadAssignments();
    toast.success(`Unenrolled from ${courseTitle}`);
  };

  const handleSubmitAssignment = () => {
    if (submissionText || submissionFile) {
      if (selectedAssignment) {
        const submission = {
          id: Date.now(),
          assignmentId: selectedAssignment.id,
          studentName: userName,
          studentEmail: userEmail,
          submissionText: submissionText,
          fileName: submissionFile,
          submittedDate: new Date().toISOString().split('T')[0],
          status: "submitted"
        };
        
        DataManager.addSubmission(submission);
        toast.success("Assignment submitted successfully!");
        
        // Reload assignments
        loadAssignments();
        
        setSelectedAssignment(null);
        setSubmissionText("");
        setSubmissionFile("");
      }
    } else {
      toast.error("Please add your submission or attach a file");
    }
  };

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    toast.info(`Navigated to ${tab}`);
  };

  const allAssignments = [...assignments, ...gradedAssignments];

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
          <button onClick={() => handleNavClick("dashboard")} className="box-border content-stretch flex flex-col items-start min-w-[78.28px] px-0 py-[16px] relative self-stretch shrink-0">
            <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0">
              {activeTab === "dashboard" && <div className="absolute border-[#4299e1] border-[0px_0px_3px] border-solid inset-0 pointer-events-none" />}
              <div className={`flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-nowrap ${activeTab === "dashboard" ? "text-[#4299e1]" : "text-[#666666]"}`}>
                <p className="leading-[normal] whitespace-pre">Dashboard</p>
              </div>
            </div>
          </button>
          <button onClick={() => handleNavClick("courses")} className="box-border content-stretch flex flex-col items-start min-w-[85.36px] px-0 py-[16px] relative self-stretch shrink-0">
            <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0">
              {activeTab === "courses" && <div className="absolute border-[#4299e1] border-[0px_0px_3px] border-solid inset-0 pointer-events-none" />}
              <div className={`flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-nowrap ${activeTab === "courses" ? "text-[#4299e1]" : "text-[#666666]"}`}>
                <p className="leading-[normal] whitespace-pre">My Courses</p>
              </div>
            </div>
          </button>
          <button onClick={() => handleNavClick("assignments")} className="box-border content-stretch flex flex-col items-start min-w-[91.59px] px-0 py-[16px] relative self-stretch shrink-0">
            <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0">
              {activeTab === "assignments" && <div className="absolute border-[#4299e1] border-[0px_0px_3px] border-solid inset-0 pointer-events-none" />}
              <div className={`flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-nowrap ${activeTab === "assignments" ? "text-[#4299e1]" : "text-[#666666]"}`}>
                <p className="leading-[normal] whitespace-pre">Assignments</p>
              </div>
            </div>
          </button>
          <button onClick={() => handleNavClick("grades")} className="box-border content-stretch flex flex-col items-start px-0 py-[16px] relative self-stretch shrink-0">
            <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0">
              {activeTab === "grades" && <div className="absolute border-[#4299e1] border-[0px_0px_3px] border-solid inset-0 pointer-events-none" />}
              <div className={`flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-nowrap ${activeTab === "grades" ? "text-[#4299e1]" : "text-[#666666]"}`}>
                <p className="leading-[normal] whitespace-pre">Grades</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Main Content */}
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
              <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[368px]">
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
                    <p className="leading-[normal]">{courses.length}</p>
                  </div>
                </div>
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
                    <p className="leading-[normal]">Enrolled Courses</p>
                  </div>
                </div>
              </div>
              <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[368px]">
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
                    <p className="leading-[normal]">{gradedAssignments.length}</p>
                  </div>
                </div>
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
                    <p className="leading-[normal]">Completed Assignments</p>
                  </div>
                </div>
              </div>
              <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[368px]">
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
                    <p className="leading-[normal]">{assignments.length}</p>
                  </div>
                </div>
                <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
                    <p className="leading-[normal]">Pending Assignments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* My Courses Section */}
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
            <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
              <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[24px] w-full">
                <p className="leading-[normal]">My Courses</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start justify-center relative shrink-0 w-full">
              {courses.map((course) => (
                <div key={course.id} className="bg-white box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[362.66px]">
                  <div className="bg-[#acacac] box-border content-stretch flex h-[100px] items-center justify-center pb-[32.5px] pt-[31.5px] px-0 relative shrink-0 w-full">
                    <div className="basis-0 flex flex-col font-['Arial:Narrow',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[32px] text-center text-white">
                      <p className="leading-[normal]">{course.emoji}</p>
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
                            <p className="leading-[normal]">{course.teacher}</p>
                          </div>
                        </div>
                        <div className="box-border content-stretch flex flex-col gap-[8px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                            <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
                              <p className="leading-[normal]">Progress: {course.progress}%</p>
                            </div>
                          </div>
                          <div className="bg-slate-200 h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full">
                            <div className="absolute bg-[#4299e1] bottom-0 left-0 rounded-[4px] top-0" style={{ right: `${100 - course.progress}%` }} />
                          </div>
                        </div>
                        <div className="box-border content-stretch flex gap-[16px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full">
                          <button onClick={() => handleContinueCourse(course)} className="bg-[#4299e1] box-border content-stretch flex flex-col items-center min-w-[96.05px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0 hover:bg-[#3182ce] transition-colors">
                            <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white">
                              <p className="leading-[normal] whitespace-pre">Continue</p>
                            </div>
                          </button>
                          <button onClick={() => { setSelectedCourse(course); }} className="bg-slate-200 box-border content-stretch flex flex-col items-center min-w-[119.75px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0 hover:bg-slate-300 transition-colors">
                            <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center text-nowrap">
                              <p className="leading-[normal] whitespace-pre">View Details</p>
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

          {/* Recent Assignments Section */}
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full">
            <div className="size-full">
              <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[32px] relative w-full">
                <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[24px] w-full">
                    <p className="leading-[normal]">Recent Assignments</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  {allAssignments.slice(0, 5).map((assignment, index) => (
                    <button
                      key={assignment.id}
                      onClick={() => assignment.status === "pending" ? setSelectedAssignment(assignment) : toast.info(`Grade: ${assignment.grade}`)}
                      className={`box-border content-stretch flex items-center px-0 py-[16px] relative shrink-0 w-full text-left hover:bg-slate-50 transition-colors ${index < allAssignments.length - 1 ? "border-b border-[#f0f0f0]" : ""}`}
                    >
                      <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0">
                        <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[16px] w-full">
                            <p className="leading-[normal]">{assignment.title}</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
                            <p className="leading-[normal]">{assignment.course}</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f56565] text-[13.6px] w-full">
                            <p className="leading-[normal]">Due: {assignment.due}</p>
                          </div>
                        </div>
                      </div>
                      <div className={`${assignment.status === "pending" ? "bg-[#fed7d7]" : "bg-[#bee3f8]"} box-border content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[20px] shrink-0`}>
                        <div className={`flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12.8px] text-nowrap ${assignment.status === "pending" ? "text-[#c53030]" : "text-[#2c5282]"}`}>
                          <p className="leading-[normal] whitespace-pre">{assignment.status === "pending" ? "Pending" : "Graded"}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "courses" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full p-8">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>All My Courses</div>
              <Button onClick={() => setShowEnrollDialog(true)}>+ Enroll in Course</Button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
              {courses.map((course) => (
                <div key={course.id} style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '24px' }}>
                  <div style={{ fontSize: '32px', marginBottom: '16px', textAlign: 'center' }}>{course.emoji}</div>
                  <div style={{ fontSize: '20px', marginBottom: '8px', fontWeight: 600 }}>{course.title}</div>
                  <p style={{ color: '#6b7280', marginBottom: '16px' }}>{course.teacher}</p>
                  <Progress value={course.progress} style={{ marginBottom: '8px' }} />
                  <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>Progress: {course.progress}%</p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Button onClick={() => handleContinueCourse(course)} style={{ flex: 1 }}>Continue Learning</Button>
                    <Button variant="outline" onClick={() => handleUnenrollCourse(course.title)} style={{ flex: 1 }}>Unenroll</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "assignments" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full p-8">
            <div style={{ fontSize: '24px', marginBottom: '24px', fontWeight: 600 }}>All Assignments</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {allAssignments.map((assignment) => (
                <div key={assignment.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <div style={{ fontSize: '20px', marginBottom: '8px', fontWeight: 600 }}>{assignment.title}</div>
                      <p style={{ color: '#6b7280', marginBottom: '4px' }}>{assignment.course}</p>
                      <p style={{ color: '#ef4444' }}>Due: {assignment.due}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {assignment.status === "pending" ? (
                        <Button onClick={() => setSelectedAssignment(assignment)}>Submit</Button>
                      ) : (
                        <div style={{ backgroundColor: '#dbeafe', color: '#1e40af', padding: '8px 16px', borderRadius: '6px' }}>
                          Grade: {assignment.grade}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "grades" && (
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]">
          <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full p-8">
            <div style={{ fontSize: '24px', marginBottom: '24px', fontWeight: 600 }}>My Grades</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {courses.map((course) => {
                const courseGrades = gradedAssignments.filter(a => a.course === course.title);
                const avgGrade = courseGrades.length > 0 
                  ? Math.round(courseGrades.reduce((sum, a) => sum + parseInt(a.grade?.split('/')[0] || '0'), 0) / courseGrades.length)
                  : 0;
                
                return (
                  <div key={course.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '24px' }}>
                    <div style={{ fontSize: '20px', marginBottom: '16px', fontWeight: 600 }}>{course.title}</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                      <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '8px' }}>
                        <p style={{ fontSize: '32px', fontWeight: 700, color: '#16a34a' }}>
                          {avgGrade >= 90 ? 'A' : avgGrade >= 80 ? 'B' : avgGrade >= 70 ? 'C' : 'D'}
                        </p>
                        <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>Overall Grade</p>
                      </div>
                      <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#eff6ff', borderRadius: '8px' }}>
                        <p style={{ fontSize: '32px', fontWeight: 700, color: '#2563eb' }}>{avgGrade}%</p>
                        <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>Average Score</p>
                      </div>
                      <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#faf5ff', borderRadius: '8px' }}>
                        <p style={{ fontSize: '32px', fontWeight: 700, color: '#9333ea' }}>{courseGrades.length}</p>
                        <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>Graded Assignments</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Course Details Dialog */}
      <Dialog open={selectedCourse !== null} onOpenChange={() => setSelectedCourse(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedCourse?.title}</DialogTitle>
            <DialogDescription>
              Course taught by {selectedCourse?.teacher}
            </DialogDescription>
          </DialogHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '8px' }}>Course Progress</div>
              <Progress value={selectedCourse?.progress || 0} style={{ marginBottom: '8px' }} />
              <p style={{ fontSize: '14px', color: '#6b7280' }}>{selectedCourse?.progress}% Complete</p>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '8px' }}>Recent Modules</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: '#f9fafb', borderRadius: '6px' }}>
                  <span>Module 1: Introduction</span>
                  <span style={{ color: '#16a34a' }}>✓ Completed</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: '#f9fafb', borderRadius: '6px' }}>
                  <span>Module 2: Advanced Topics</span>
                  <span style={{ color: '#2563eb' }}>→ In Progress</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: '#f9fafb', borderRadius: '6px' }}>
                  <span>Module 3: Final Project</span>
                  <span style={{ color: '#9ca3af' }}>○ Locked</span>
                </div>
              </div>
            </div>
            <Button onClick={() => { setSelectedCourse(null); toast.success("Continuing course..."); }} style={{ width: '100%' }}>
              Continue Learning
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Assignment Submission Dialog */}
      <Dialog open={selectedAssignment !== null} onOpenChange={() => setSelectedAssignment(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedAssignment?.title}</DialogTitle>
            <DialogDescription>
              {selectedAssignment?.course} • Due: {selectedAssignment?.due}
            </DialogDescription>
          </DialogHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {selectedAssignment?.description && (
              <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
                <div style={{ fontWeight: 600, marginBottom: '4px' }}>Description</div>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>{selectedAssignment.description}</p>
              </div>
            )}
            <div>
              <Label htmlFor="submission">Your Submission</Label>
              <Textarea
                id="submission"
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                placeholder="Type your answer here or upload a file below..."
                style={{ minHeight: '150px', marginTop: '8px' }}
              />
            </div>
            <div>
              <Label htmlFor="file">Attach File (Optional)</Label>
              <Input
                id="file"
                type="file"
                onChange={(e) => {
                  const files = (e.target as HTMLInputElement).files;
                  setSubmissionFile(files?.[0]?.name || "");
                }}
                style={{ marginTop: '8px' }}
              />
              {submissionFile && <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>File: {submissionFile}</p>}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button onClick={handleSubmitAssignment} style={{ flex: 1 }}>
                Submit Assignment
              </Button>
              <Button variant="outline" onClick={() => setSelectedAssignment(null)} style={{ flex: 1 }}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Course Enrollment Dialog */}
      <Dialog open={showEnrollDialog} onOpenChange={setShowEnrollDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Enroll in Course</DialogTitle>
            <DialogDescription>
              Browse available courses and enroll
            </DialogDescription>
          </DialogHeader>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {DataManager.getCourses().filter(c => c.status === "active").map((course) => {
                const isEnrolled = enrolledCourses.includes(course.title);
                return (
                  <div key={course.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                          <span style={{ fontSize: '24px' }}>{course.emoji}</span>
                          <div style={{ fontWeight: 600, fontSize: '18px' }}>{course.title}</div>
                        </div>
                        <p style={{ color: '#6b7280', marginBottom: '4px', fontSize: '14px' }}>{course.semester}</p>
                        <p style={{ color: '#6b7280', fontSize: '14px' }}>{course.description}</p>
                        <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '8px' }}>{course.students} students enrolled</p>
                      </div>
                      <div>
                        {isEnrolled ? (
                          <Button variant="outline" onClick={() => handleUnenrollCourse(course.title)} style={{ fontSize: '14px', padding: '6px 16px' }}>
                            Unenroll
                          </Button>
                        ) : (
                          <Button onClick={() => handleEnrollCourse(course.title)} style={{ fontSize: '14px', padding: '6px 16px' }}>
                            Enroll
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <Button onClick={() => setShowEnrollDialog(false)} style={{ width: '100%' }}>
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Course Content Dialog */}
      <Dialog open={showCourseContentDialog} onOpenChange={setShowCourseContentDialog}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>{selectedCourseContent?.courseTitle}</DialogTitle>
            <DialogDescription>
              Course Content & Modules
            </DialogDescription>
          </DialogHeader>
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            {selectedCourseContent?.modules.map((module: any) => (
              <div key={module.id} style={{ marginBottom: '24px', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px' }}>
                <div style={{ fontWeight: 600, fontSize: '18px', marginBottom: '8px' }}>{module.title}</div>
                <p style={{ color: '#6b7280', marginBottom: '16px', fontSize: '14px' }}>{module.description}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {module.lessons.map((lesson: any) => (
                    <div key={lesson.id} style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 500, marginBottom: '4px' }}>{lesson.title}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {lesson.type === "video" ? "📹" : lesson.type === "quiz" ? "📝" : "📖"} {lesson.type} • {lesson.duration}
                        </div>
                      </div>
                      <Button variant="outline" onClick={() => toast.info(`Opening: ${lesson.title}`)} style={{ fontSize: '14px', padding: '6px 12px' }}>
                        Start
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Button onClick={() => setShowCourseContentDialog(false)} style={{ width: '100%' }}>
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
