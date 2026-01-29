
export const ATTENDANCE_RULES = {
  OTP_DURATION_MINUTES: 5,
  LATE_THRESHOLD_MINUTES: 10,
  SCORES: {
    PRESENT: 1.0,
    LATE: 0.5,
    ABSENT: 0.0
  },
  DEFAULT_ABSENCE_LIMIT: 25, // 25%
};

export const MOCK_DATA = {
  CURRENT_USER_DOCTOR: {
    id: 'doc_1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.j@university.edu',
    role: 'DOCTOR'
  },
  CURRENT_USER_STUDENT: {
    id: 'stu_1',
    name: 'Alex Rivera',
    email: 'alex.r@student.univ.edu',
    studentId: '2023-00451',
    role: 'STUDENT'
  }
};
