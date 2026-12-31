from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime

# --- Auth Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str
    user: Dict[str, Any]

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    role: str = "student"
    department: Optional[str] = "Computer Science & Engineering"
    roll_number: Optional[str] = None
    semester: Optional[int] = 6
    section: Optional[str] = "A"

class UserOut(BaseModel):
    id: int
    email: str
    full_name: str
    role: str
    department: Optional[str]
    roll_number: Optional[str]
    semester: Optional[int]
    section: Optional[str]

    class Config:
        from_attributes = True

# --- Attendance Schemas ---
class AttendanceMarkItem(BaseModel):
    student_id: int
    status: str  # 'present', 'absent', 'on_duty'

class BulkAttendanceCreate(BaseModel):
    subject_id: int
    date: str
    semester: int = 6
    section: str = "A"
    records: List[AttendanceMarkItem]

class SkipClassCalcRequest(BaseModel):
    subject_id: Optional[int] = None
    classes_to_skip: int = 1

class SkipClassCalcResponse(BaseModel):
    current_percentage: float
    attended_classes: int
    total_classes: int
    max_skippable_classes: int
    target_threshold: float = 75.0
    impact_after_skip: float
    classes_needed_if_below: int
    status_summary: str
    table_projection: List[Dict[str, Any]]

class LeaveRequestCreate(BaseModel):
    start_date: str
    end_date: str
    reason: str

class LeaveRequestUpdate(BaseModel):
    status: str  # 'approved', 'rejected'
    faculty_remarks: Optional[str] = None

# --- Marks & CO-PO Schemas ---
class QuestionScoreInput(BaseModel):
    student_id: int
    question_id: int
    marks_obtained: float

class AssessmentCreate(BaseModel):
    subject_id: int
    title: str
    assessment_type: str
    max_marks: float = 30.0
    weightage: float = 20.0
    semester: int = 6

class QuestionMappingInput(BaseModel):
    assessment_id: int
    question_no: str
    max_marks: float
    co_target: str

class COAttainmentResponse(BaseModel):
    subject_code: str
    subject_name: str
    target_threshold_pct: float
    co_attainments: Dict[str, float]  # e.g. {"CO1": 82.5, "CO2": 76.0}
    po_attainments: Dict[str, float]  # e.g. {"PO1": 80.2, "PO2": 83.1}
    class_struggles: List[Dict[str, Any]]
    recommendations: List[str]

# --- Assignments Schemas ---
class AssignmentCreate(BaseModel):
    subject_id: int
    title: str
    description: Optional[str] = None
    due_date: datetime
    max_marks: float = 10.0
    file_url: Optional[str] = None

class AssignmentGradeInput(BaseModel):
    marks_awarded: float
    feedback: Optional[str] = None

# --- Certificates Schemas ---
class CertificateUpdate(BaseModel):
    status: str  # 'verified', 'rejected'
    category: Optional[str] = None
    faculty_remarks: Optional[str] = None

# --- AI & Analytics Schemas ---
class WhatIfRequest(BaseModel):
    student_id: int
    subject_id: int
    hypothetical_sessional_marks: Optional[float] = None  # e.g. 28/30
    hypothetical_assignment_marks: Optional[float] = None # e.g. 10/10
    hypothetical_upcoming_attended: Optional[int] = None   # e.g. 5
    hypothetical_upcoming_total: Optional[int] = None      # e.g. 5

class WhatIfResponse(BaseModel):
    base_predicted_internal: float
    new_predicted_internal: float
    score_delta: float
    projected_total_percentage: float
    projected_grade: str
    explanation: str

class StudentPerformanceAnalysis(BaseModel):
    student_id: int
    student_name: str
    roll_number: str
    current_sgpa: float
    attendance_rate: float
    strong_subjects: List[Dict[str, Any]]
    improvement_needed: List[Dict[str, Any]]
    ai_recommendations: List[str]
    shap_contributions: List[Dict[str, Any]]
    predicted_internal: float
    is_at_risk: bool
    risk_factors: List[str]
