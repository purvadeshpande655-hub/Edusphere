from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Text, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(120), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(120), nullable=False)
    role = Column(String(20), nullable=False, default="student")  # 'student', 'faculty', 'admin'
    department = Column(String(80), nullable=True, default="Computer Science & Engineering")
    roll_number = Column(String(40), unique=True, index=True, nullable=True)
    semester = Column(Integer, nullable=True, default=6)
    section = Column(String(10), nullable=True, default="A")
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    attendance_records = relationship("AttendanceRecord", back_populates="student", cascade="all, delete-orphan")
    leave_requests = relationship("LeaveRequest", back_populates="student", cascade="all, delete-orphan")
    submissions = relationship("AssignmentSubmission", back_populates="student", cascade="all, delete-orphan")
    certificates = relationship("Certificate", back_populates="student", cascade="all, delete-orphan")
    question_scores = relationship("QuestionScore", back_populates="student", cascade="all, delete-orphan")
    overall_marks = relationship("StudentOverallMark", back_populates="student", cascade="all, delete-orphan")


class Subject(Base):
    __tablename__ = "subjects"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(20), unique=True, index=True, nullable=False)
    name = Column(String(120), nullable=False)
    department = Column(String(80), default="Computer Science & Engineering")
    semester = Column(Integer, default=6)
    credits = Column(Integer, default=4)
    faculty_id = Column(Integer, ForeignKey("users.id"), nullable=True)

    faculty = relationship("User", foreign_keys=[faculty_id])
    assessments = relationship("Assessment", back_populates="subject", cascade="all, delete-orphan")
    assignments = relationship("Assignment", back_populates="subject", cascade="all, delete-orphan")
    course_outcomes = relationship("CourseOutcome", back_populates="subject", cascade="all, delete-orphan")
    copo_maps = relationship("COPOMap", back_populates="subject", cascade="all, delete-orphan")


class AttendanceRecord(Base):
    __tablename__ = "attendance_records"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    subject_id = Column(Integer, ForeignKey("subjects.id"), nullable=False)
    date = Column(String(20), nullable=False)  # YYYY-MM-DD
    status = Column(String(20), default="present")  # 'present', 'absent', 'on_duty'
    semester = Column(Integer, default=6)
    section = Column(String(10), default="A")

    student = relationship("User", back_populates="attendance_records")
    subject = relationship("Subject")


class LeaveRequest(Base):
    __tablename__ = "leave_requests"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    start_date = Column(String(20), nullable=False)
    end_date = Column(String(20), nullable=False)
    reason = Column(Text, nullable=False)
    status = Column(String(20), default="pending")  # 'pending', 'approved', 'rejected'
    faculty_remarks = Column(Text, nullable=True)
    applied_at = Column(DateTime, default=datetime.utcnow)

    student = relationship("User", back_populates="leave_requests")


class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.id"), nullable=False)
    title = Column(String(100), nullable=False)  # "Unit Test 1", "Sessional 1", "Assignment 1", "End Semester"
    assessment_type = Column(String(30), nullable=False)  # 'unit_test', 'sessional', 'assignment', 'practical', 'end_sem'
    max_marks = Column(Float, default=30.0)
    weightage = Column(Float, default=20.0)
    semester = Column(Integer, default=6)

    subject = relationship("Subject", back_populates="assessments")
    questions = relationship("AssessmentQuestion", back_populates="assessment", cascade="all, delete-orphan")


class AssessmentQuestion(Base):
    __tablename__ = "assessment_questions"

    id = Column(Integer, primary_key=True, index=True)
    assessment_id = Column(Integer, ForeignKey("assessments.id"), nullable=False)
    question_no = Column(String(20), nullable=False)  # "Q1", "Q2", "Q3", "Q4"
    max_marks = Column(Float, nullable=False)
    co_target = Column(String(20), nullable=False)  # "CO1", "CO2", "CO3", "CO4"

    assessment = relationship("Assessment", back_populates="questions")
    scores = relationship("QuestionScore", back_populates="question", cascade="all, delete-orphan")


class QuestionScore(Base):
    __tablename__ = "question_scores"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    question_id = Column(Integer, ForeignKey("assessment_questions.id"), nullable=False)
    marks_obtained = Column(Float, nullable=False)

    student = relationship("User", back_populates="question_scores")
    question = relationship("AssessmentQuestion", back_populates="scores")


class StudentOverallMark(Base):
    __tablename__ = "student_overall_marks"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    subject_id = Column(Integer, ForeignKey("subjects.id"), nullable=False)
    internal_marks = Column(Float, default=0.0)  # out of 30
    assignment_marks = Column(Float, default=0.0) # out of 10
    unit_test_marks = Column(Float, default=0.0)  # out of 20
    practical_marks = Column(Float, default=0.0)  # out of 25
    end_sem_marks = Column(Float, default=0.0)    # out of 70
    total_percentage = Column(Float, default=0.0)
    grade = Column(String(5), default="B")
    sgpa = Column(Float, default=8.0)

    student = relationship("User", back_populates="overall_marks")
    subject = relationship("Subject")


class Assignment(Base):
    __tablename__ = "assignments"

    id = Column(Integer, primary_key=True, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.id"), nullable=False)
    faculty_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=True)
    file_url = Column(String(255), nullable=True)
    due_date = Column(DateTime, nullable=False)
    max_marks = Column(Float, default=10.0)
    created_at = Column(DateTime, default=datetime.utcnow)

    subject = relationship("Subject", back_populates="assignments")
    faculty = relationship("User", foreign_keys=[faculty_id])
    submissions = relationship("AssignmentSubmission", back_populates="assignment", cascade="all, delete-orphan")


class AssignmentSubmission(Base):
    __tablename__ = "assignment_submissions"

    id = Column(Integer, primary_key=True, index=True)
    assignment_id = Column(Integer, ForeignKey("assignments.id"), nullable=False)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    file_url = Column(String(255), nullable=True)
    submission_text = Column(Text, nullable=True)
    submitted_at = Column(DateTime, default=datetime.utcnow)
    marks_awarded = Column(Float, nullable=True)
    feedback = Column(Text, nullable=True)
    status = Column(String(20), default="submitted")  # 'submitted', 'graded', 'late'

    assignment = relationship("Assignment", back_populates="submissions")
    student = relationship("User", back_populates="submissions")


class Certificate(Base):
    __tablename__ = "certificates"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String(150), nullable=False)
    category = Column(String(50), default="Technical")  # Technical, Internship, Research, Sports, Cultural, Social Work, Leadership
    file_url = Column(String(255), nullable=True)
    extracted_name = Column(String(120), nullable=True)
    extracted_org = Column(String(150), nullable=True)
    extracted_date = Column(String(50), nullable=True)
    status = Column(String(20), default="pending")  # 'pending', 'verified', 'rejected'
    faculty_remarks = Column(Text, nullable=True)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    student = relationship("User", back_populates="certificates")


class CourseOutcome(Base):
    __tablename__ = "course_outcomes"

    id = Column(Integer, primary_key=True, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.id"), nullable=False)
    code = Column(String(20), nullable=False)  # "CO1", "CO2", ...
    description = Column(Text, nullable=False)
    target_threshold_pct = Column(Float, default=60.0)

    subject = relationship("Subject", back_populates="course_outcomes")


class ProgramOutcome(Base):
    __tablename__ = "program_outcomes"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(20), unique=True, nullable=False)  # "PO1".."PO12", "PSO1", "PSO2"
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)


class COPOMap(Base):
    __tablename__ = "copo_maps"

    id = Column(Integer, primary_key=True, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.id"), nullable=False)
    co_code = Column(String(20), nullable=False)
    po_code = Column(String(20), nullable=False)
    correlation_level = Column(Integer, default=2)  # 1 (Low), 2 (Medium), 3 (High)

    subject = relationship("Subject", back_populates="copo_maps")
