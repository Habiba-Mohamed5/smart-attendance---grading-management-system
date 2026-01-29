
import React, { useState, useEffect } from 'react';
import { User, Course, Section, Lecture, AttendanceRecord, AttendanceStatus, StudentStats } from '../types';
import { ATTENDANCE_RULES } from '../constants';
import { generateOTP, computeStudentStats } from '../services/attendanceService';
// Added BookOpen and FileText to the lucide-react imports
import { Play, CheckCircle, Clock, Users, Download, AlertCircle, ArrowRight, Save, Trash2, BookOpen, FileText } from 'lucide-react';

interface Props {
  user: User;
}

const DoctorDashboard: React.FC<Props> = ({ user }) => {
  // Mock Data Initialization
  const [courses] = useState<Course[]>([
    { id: 'c1', code: 'CS301', name: 'Software Architecture', doctorId: user.id, absenceLimitPercent: 25 },
    { id: 'c2', code: 'CS402', name: 'Distributed Systems', doctorId: user.id, absenceLimitPercent: 15 },
  ]);

  const [sections] = useState<Section[]>([
    { id: 's1', courseId: 'c1', name: 'Section A', dayOfWeek: 'Monday', startTime: '10:00 AM' },
    { id: 's2', courseId: 'c1', name: 'Section B', dayOfWeek: 'Wednesday', startTime: '02:00 PM' },
  ]);

  const [selectedSection, setSelectedSection] = useState<Section | null>(sections[0]);
  const [activeLecture, setActiveLecture] = useState<Lecture | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  
  // Simulated Attendance Count
  const [attendanceCount, setAttendanceCount] = useState(0);

  // Stats for the selected section
  const [studentStats, setStudentStats] = useState<StudentStats[]>([]);

  useEffect(() => {
    // Generate dummy student stats
    if (selectedSection) {
      const dummy = [
        { studentId: 'stu1', studentName: 'John Doe', totalLectures: 10, attendedLectures: 9, attendancePercentage: 90, status: 'Allowed' },
        { studentId: 'stu2', studentName: 'Jane Smith', totalLectures: 10, attendedLectures: 6, attendancePercentage: 60, status: 'Disqualified' },
        { studentId: 'stu3', studentName: 'Robert Wilson', totalLectures: 10, attendedLectures: 10, attendancePercentage: 100, status: 'Allowed' },
        { studentId: 'stu4', studentName: 'Alex Rivera', totalLectures: 10, attendedLectures: 8, attendancePercentage: 80, status: 'Allowed' },
      ];
      setStudentStats(dummy as any);
    }
  }, [selectedSection]);

  const startLecture = () => {
    if (!selectedSection) return;
    const otp = generateOTP();
    const expiry = new Date(Date.now() + ATTENDANCE_RULES.OTP_DURATION_MINUTES * 60000).toISOString();
    
    setActiveLecture({
      id: `lec_${Date.now()}`,
      sectionId: selectedSection.id,
      date: new Date().toLocaleDateString(),
      otpCode: otp,
      otpExpiry: expiry,
      isStarted: true,
      isCompleted: false
    });

    setAttendanceCount(0);
    // Simulate real-time attendance growth
    const interval = setInterval(() => {
      setAttendanceCount(prev => prev < 24 ? prev + 1 : prev);
    }, 5000);
    
    setTimeout(() => {
       clearInterval(interval);
       endLecture();
    }, ATTENDANCE_RULES.OTP_DURATION_MINUTES * 60000);
  };

  const endLecture = () => {
    setActiveLecture(prev => prev ? { ...prev, isCompleted: true, otpCode: null } : null);
    alert("Lecture time expired. Attendance window closed.");
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert("Attendance exported successfully to CSV/Excel format.");
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Top Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Lecture Management
            </h3>
            <div className="flex gap-2">
              {sections.map(s => (
                <button
                  key={s.id}
                  onClick={() => setSelectedSection(s)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedSection?.id === s.id ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {!activeLecture ? (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-12 text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Play className="w-8 h-8 text-indigo-600 ml-1" />
              </div>
              <h4 className="text-lg font-bold text-slate-700">Ready to start?</h4>
              <p className="text-slate-500 mb-6">Select a section and click below to generate an attendance OTP.</p>
              <button 
                onClick={startLecture}
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 mx-auto"
              >
                <Play className="w-5 h-5 fill-current" />
                Start Today's Lecture
              </button>
            </div>
          ) : (
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <span className="flex items-center gap-1 text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  LIVE SESSION
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div>
                    <p className="text-indigo-600 font-medium text-sm">Attendance One-Time Code</p>
                    <div className="text-5xl font-black tracking-widest text-indigo-900 mt-1 font-mono">
                      {activeLecture.otpCode || 'EXPIRED'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4" />
                    <p className="text-sm font-medium">Expires in: 4m 32s</p>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-100 text-center">
                  <div className="text-3xl font-bold text-slate-800">{attendanceCount}</div>
                  <p className="text-sm text-slate-500">Students Registered</p>
                  <div className="mt-4 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${(attendanceCount / 30) * 100}%` }} />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <button 
                  onClick={endLecture}
                  className="bg-white text-slate-700 border border-slate-200 px-6 py-2 rounded-lg font-semibold hover:bg-slate-50"
                >
                  End Session Early
                </button>
                <button 
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700"
                >
                  View Details
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Stats Summary */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            Quick Alerts
          </h3>
          <div className="space-y-4 flex-1">
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
              <p className="text-amber-800 font-bold text-sm">Disqualification Warning</p>
              <p className="text-amber-700 text-xs mt-1">12 students are exceeding the 25% absence threshold.</p>
              <button className="mt-2 text-xs font-bold text-amber-900 flex items-center gap-1 hover:underline">
                Review Students <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <p className="text-indigo-800 font-bold text-sm">Report Ready</p>
              <p className="text-indigo-700 text-xs mt-1">Last week's attendance report is pending official submission.</p>
              <button className="mt-2 text-xs font-bold text-indigo-900 flex items-center gap-1 hover:underline">
                Generate Report <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="w-full mt-6 bg-slate-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900 disabled:opacity-50 transition-all"
          >
            {isExporting ? <Clock className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
            Export Final Excel
          </button>
        </div>
      </div>

      {/* Student List & Grade Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Section Roster & Grading</h3>
            <p className="text-sm text-slate-500">Live monitoring of attendance status and automatic disqualification logic.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative">
               <input 
                type="text" 
                placeholder="Search student..." 
                className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
               />
               <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Student ID</th>
                <th className="px-6 py-4 text-center">Lectures</th>
                <th className="px-6 py-4 text-center">Attended</th>
                <th className="px-6 py-4">Percentage</th>
                <th className="px-6 py-4">Eligibility</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentStats.map((stat) => (
                <tr key={stat.studentId} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-800">{stat.studentName}</td>
                  <td className="px-6 py-4 text-slate-500 font-mono text-sm">{stat.studentId}</td>
                  <td className="px-6 py-4 text-center text-slate-600">{stat.totalLectures}</td>
                  <td className="px-6 py-4 text-center text-slate-600">{stat.attendedLectures}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${stat.attendancePercentage < 75 ? 'bg-red-500' : 'bg-green-500'}`} 
                          style={{ width: `${stat.attendancePercentage}%` }} 
                        />
                      </div>
                      <span className={`text-sm font-bold ${stat.attendancePercentage < 75 ? 'text-red-600' : 'text-green-600'}`}>
                        {stat.attendancePercentage}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-black uppercase ${stat.status === 'Allowed' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                      {stat.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-indigo-600 p-1">
                      <FileText className="w-4 h-4" />
                    </button>
                    <button className="text-slate-400 hover:text-amber-600 p-1">
                      <Save className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
