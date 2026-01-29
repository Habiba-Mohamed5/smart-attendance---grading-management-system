
export enum UserRole {
  DOCTOR = 'DOCTOR',
  STUDENT = 'STUDENT'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  LATE = 'LATE',
  ABSENT = 'ABSENT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  studentId?: string; // Only for students
}

export interface Course {
  id: string;
  code: string;
  name: string;
  doctorId: string;
  absenceLimitPercent: number; // e.g., 25 for 25% max allowed absence
}

export interface Section {
  id: string;
  courseId: string;
  name: string;
  dayOfWeek: string;
  startTime: string;
}

export interface Lecture {
  id: string;
  sectionId: string;
  date: string;
  otpCode: string | null;
  otpExpiry: string | null;
  isStarted: boolean;
  isCompleted: boolean;
}

export interface AttendanceRecord {
  id: string;
  lectureId: string;
  studentId: string;
  status: AttendanceStatus;
  timestamp: string;
  score: number; // 1.0, 0.5, or 0.0
}

export interface StudentEnrollment {
  studentId: string;
  sectionId: string;
}

export interface StudentStats {
  studentId: string;
  studentName: string;
  totalLectures: number;
  attendedLectures: number;
  attendancePercentage: number;
  status: 'Allowed' | 'Disqualified';
}
