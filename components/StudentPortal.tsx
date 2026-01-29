
import React, { useState } from 'react';
import { User, AttendanceRecord, AttendanceStatus } from '../types';
import { Clock, CheckCircle, AlertCircle, Send, History, MapPin } from 'lucide-react';

interface Props {
  user: User;
}

const StudentPortal: React.FC<Props> = ({ user }) => {
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [history] = useState<AttendanceRecord[]>([
    { id: '1', lectureId: 'l1', studentId: user.id, status: AttendanceStatus.PRESENT, timestamp: '2024-05-20 10:05', score: 1.0 },
    { id: '2', lectureId: 'l2', studentId: user.id, status: AttendanceStatus.LATE, timestamp: '2024-05-22 10:12', score: 0.5 },
    { id: '3', lectureId: 'l3', studentId: user.id, status: AttendanceStatus.PRESENT, timestamp: '2024-05-24 10:02', score: 1.0 },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return;
    
    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmissionStatus('success');
      setTimeout(() => {
        setSubmissionStatus('idle');
        setOtp('');
      }, 3000);
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Active Attendance Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-indigo-100 p-3 rounded-xl">
            <Clock className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800">Mark Attendance</h3>
            <p className="text-slate-500 text-sm">CS301 Software Architecture - Section A</p>
          </div>
        </div>

        {submissionStatus === 'success' ? (
          <div className="bg-green-50 border border-green-100 p-8 rounded-xl text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h4 className="text-xl font-bold text-green-800">Attendance Recorded!</h4>
            <p className="text-green-700 mt-1">Successfully marked as 'Present' for today's lecture.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Enter OTP Code</label>
              <input 
                type="text" 
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.toUpperCase())}
                placeholder="6-Digit Code"
                className="w-full text-center text-4xl font-black tracking-[0.5em] py-6 border-2 border-slate-200 rounded-xl focus:border-indigo-600 focus:ring-0 transition-all font-mono uppercase"
              />
            </div>

            <div className="flex items-start gap-3 bg-amber-50 p-4 rounded-xl border border-amber-100">
              <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
              <div className="text-xs text-amber-800 leading-relaxed">
                <p className="font-bold mb-1">Security Notice:</p>
                Attendance is bound to your account and device session. Attempting to submit for another user will result in disqualification. Time limit: 5 minutes.
              </div>
            </div>

            <button 
              type="submit"
              disabled={otp.length !== 6 || isSubmitting}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? <Clock className="w-6 h-6 animate-spin" /> : <Send className="w-5 h-5" />}
              {isSubmitting ? 'Validating...' : 'Submit Attendance'}
            </button>
          </form>
        )}
      </div>

      {/* History Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-600" />
            Attendance History
          </h3>
          <span className="text-xs font-bold text-slate-500">Last 30 Days</span>
        </div>
        <div className="divide-y divide-slate-100">
          {history.map((record) => (
            <div key={record.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${record.status === AttendanceStatus.PRESENT ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                  {record.status === AttendanceStatus.PRESENT ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                </div>
                <div>
                  <p className="font-bold text-slate-800">Lecture Session #{record.lectureId}</p>
                  <p className="text-xs text-slate-500">{record.timestamp}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${record.status === AttendanceStatus.PRESENT ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {record.status}
                </span>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">Score: {record.score.toFixed(1)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentPortal;
