
export interface User {
  id: string; // Changed to string
  username: string;
  password?: string;
  role: string;
  school_id: string | null; // Changed to string
  schoolName?: string;
  schoolCode?: string;
}

export interface AuthResponse {
  token: string;
  user?: User;
  error?: string;
}

export interface SchoolSummary {
  id: string; // Changed to string
  name: string;
  schoolCode: string;
}

export interface CounselorProfile {
  fullName: string;
  jobNumber: string;
  phoneNumber: string;
  email: string;
  schoolName: string;
  schoolCode: string;
  educationalOffice: string;
  academicCycle: string;
  academicYear: string;
  principalName: string;
  photo?: string;
}

export interface CounselingSession {
  id?: string; // Changed to string (optional)
  title: string;
  date: string;
  type: 'individual' | 'group';
  summary: string;
  recommendations?: string;
  status?: 'implemented' | 'not_implemented';
}

export interface GuidanceProgram {
  id?: string; // Changed to string (optional)
  title: string;
  execution_date: string;
  objectives: string;
  target_group: string;
  performance_indicators?: string;
  status: 'completed' | 'ongoing';
  semester: '1' | '2' | '3';
}

export interface BehavioralCase {
  id?: string; // Changed to string (optional)
  problem: string;
  status: string;
  suggested_action: string;
  source?: 'student' | 'parent' | 'teacher';
  semester?: string;
}

export interface EmSATScore {
  subject: string;
  score: number;
  taken: boolean;
}

export interface AdmissionTest {
  id: string;
  name: string; // IELTS, TOEFL, SAT, ACT
  score: string;
  date?: string;
}

export interface UniversityRegistration {
  attended_intro_session: boolean;
  external_scholarship?: { country: string; university: string; major: string };
  internal_universities?: { university: string; major: string }[];
}

export interface CareerPath {
  interests: string;
  preferred_subjects: string;
  strengths: string;
  desired_major: string;
  volunteering_history: string;
}

export interface FollowUpPlan {
  week: string;
  task: string;
  note: string;
  responsible: string;
}

export interface AcademicSubject {
  name: string;
  grade: string;
  comment: string;
}

export interface AcademicRecord {
  id: string;
  term: string;
  gpa: string;
  subjects: AcademicSubject[];
}

export interface Student {
  id: string; // Changed to string
  school_id: string; // Changed to string
  full_name: string;
  national_id: string;
  passport_no?: string;
  gender?: 'male' | 'female';
  phone?: string;
  parent_phone?: string;
  grade?: string;
  class?: string;
  stream?: 'general' | 'advanced' | 'elite';
  email_student?: string;
  email_parent?: string;
  photo_path?: string;
  notes?: string;
  
  sessions?: CounselingSession[];
  cases?: BehavioralCase[];
  programs?: GuidanceProgram[];
  followup_plan?: FollowUpPlan[];
  recommendations?: string;
  
  emsat_scores?: EmSATScore[];
  admission_tests?: AdmissionTest[]; 
  academic_records?: AcademicRecord[]; // Added for GPA and Subject tracking
  career_path?: CareerPath;
  university_registration?: UniversityRegistration;
  emergency_cases?: BehavioralCase[];
  workshops?: { title: string; date: string }[];
}

export interface FailingSubject {
    id: string;
    subject: string;
    failingGrade: number;
    previousGrade?: number;
    currentGrade?: number;
    teacherName: string;
    strengths?: string;
    weaknesses?: string;
    rootCause?: string;
    actions?: string[];
}

export interface FailingStudentRecord {
    id: string;
    school_id: string; // Changed to string
    studentName: string;
    grade: string;
    cycle: '1' | '2' | '3';
    className: string;
    stream: 'general' | 'advanced';
    studentPhone: string;
    parentPhone: string;
    subjects: FailingSubject[];
    actionsTaken?: string[];
    finalOutcome: 'closed' | 'ongoing' | 'change_stream';
    updatedAt: string;
    fileAttachment?: string;
    fileName?: string;
}

export interface DashboardStats {
  totalStudents: number;
  casesOpen: number;
  sessionsThisMonth: number;
  totalSchools?: number;
  studentsAtRisk?: number;
  reportCounts?: Record<string, number>;
  totalFailingStudents?: number;
}

export interface GenericReportItem {
  id: string;
  school_id?: string;
  studentIds?: string[];
  studentNames?: string[];

  // Common fields used in reports
  title?: string;
  date?: string;
  topic?: string;
  problem?: string;
  notes?: string;
  result?: string;
  action?: string;

  // Allow other dynamic fields
  [key: string]: any;
}
