
import { ATTENDANCE_RULES } from '../constants';
import { AttendanceStatus, AttendanceRecord, StudentStats } from '../types';

export const generateOTP = (): string => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const calculateAttendanceScore = (status: AttendanceStatus): number => {
  switch (status) {
    case AttendanceStatus.PRESENT: return ATTENDANCE_RULES.SCORES.PRESENT;
    case AttendanceStatus.LATE: return ATTENDANCE_RULES.SCORES.LATE;
    case AttendanceStatus.ABSENT: return ATTENDANCE_RULES.SCORES.ABSENT;
    default: return 0;
  }
};

export const computeStudentStats = (
  studentId: string, 
  studentName: string,
  records: AttendanceRecord[], 
  totalLectures: number,
  limitPercent: number
): StudentStats => {
  const attendedCount = records.filter(r => r.studentId === studentId && r.status !== AttendanceStatus.ABSENT).length;
  const totalScore = records.filter(r => r.studentId === studentId).reduce((acc, curr) => acc + curr.score, 0);
  
  // Real world logic: Percentage is often based on presence, but grading might use score
  const attendancePercentage = totalLectures > 0 ? (attendedCount / totalLectures) * 100 : 100;
  const absencePercentage = 100 - attendancePercentage;

  return {
    studentId,
    studentName,
    totalLectures,
    attendedLectures: attendedCount,
    attendancePercentage: parseFloat(attendancePercentage.toFixed(2)),
    status: absencePercentage > limitPercent ? 'Disqualified' : 'Allowed'
  };
};
