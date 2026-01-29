
import React from 'react';
import { Database, Server, ShieldCheck, Zap, Layers, FileSpreadsheet, Code2 } from 'lucide-react';

const ArchitectureDocs: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <section>
        <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
          <Layers className="w-8 h-8 text-indigo-600" />
          System Architecture
        </h2>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-slate-600 leading-relaxed mb-6">
            The Smart Attendance System is designed using a **N-Tier Layered Architecture** to ensure clean separation of concerns, scalability, and security. It avoids heavy client-side logic to prevent manipulation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 rounded-xl w-fit"><Zap className="w-6 h-6 text-indigo-600" /></div>
              <h4 className="font-bold text-slate-800">Presentation Layer</h4>
              <p className="text-xs text-slate-500">React-based SPA with Role-Based Access Control (RBAC). Real-time status updates via WebSockets.</p>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 rounded-xl w-fit"><Server className="w-6 h-6 text-indigo-600" /></div>
              <h4 className="font-bold text-slate-800">Business Logic Layer</h4>
              <p className="text-xs text-slate-500">ASP.NET Core / Node.js services handling OTP generation, time-window validation, and scoring algorithms.</p>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 rounded-xl w-fit"><Database className="w-6 h-6 text-indigo-600" /></div>
              <h4 className="font-bold text-slate-800">Data Persistence</h4>
              <p className="text-xs text-slate-500">Relational DB (PostgreSQL/SQL Server) with ACID compliance for sensitive attendance records.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
          <Database className="w-6 h-6 text-indigo-600" />
          Entity-Relationship Diagram (ERD) Schema
        </h3>
        <div className="bg-slate-900 p-8 rounded-2xl text-slate-300 font-mono text-sm overflow-x-auto">
          <pre>{`
Table Users {
  ID: UUID [PK]
  Email: String [Unique]
  Role: Enum (DOCTOR, STUDENT)
  HashedPassword: String
  DeviceFingerprint: String // Security
}

Table Courses {
  ID: UUID [PK]
  Code: String
  Name: String
  DoctorID: UUID [FK -> Users.ID]
  AbsenceLimit: Integer // Default 25%
}

Table Sections {
  ID: UUID [PK]
  CourseID: UUID [FK]
  Name: String
  Schedule: JSON
}

Table Lectures {
  ID: UUID [PK]
  SectionID: UUID [FK]
  OTP_Code: String
  StartTime: DateTime
  ExpiryTime: DateTime
  IsCompleted: Boolean
}

Table AttendanceRecords {
  ID: UUID [PK]
  LectureID: UUID [FK]
  StudentID: UUID [FK]
  Status: Enum (PRESENT, LATE, ABSENT)
  Score: Float // 1.0, 0.5, 0.0
  Timestamp: DateTime
  ClientIP: String // Audit Trail
}
          `}</pre>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-indigo-600" />
          Anti-Cheating Mechanisms
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white border border-slate-200 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">Time-Bound Submission</h4>
            <p className="text-sm text-slate-500">Attendance OTPs expire server-side after 5 minutes. No late submissions are accepted once the token is invalidated in the Redis cache / Database.</p>
          </div>
          <div className="p-6 bg-white border border-slate-200 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">Session Fingerprinting</h4>
            <p className="text-sm text-slate-500">Each submission captures the user's session ID and hardware identifier. One account = One active session = One device per lecture.</p>
          </div>
          <div className="p-6 bg-white border border-slate-200 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">Server-Side Validation</h4>
            <p className="text-sm text-slate-500">Scores are calculated on the server using strictly defined business rules, not on the client. UI merely reflects the state.</p>
          </div>
          <div className="p-6 bg-white border border-slate-200 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">Comprehensive Audit Log</h4>
            <p className="text-sm text-slate-500">Every submission (success or fail) is logged with IP, timestamp, and result for future academic disputes.</p>
          </div>
        </div>
      </section>

      <section className="bg-indigo-900 p-12 rounded-3xl text-white">
        <div className="max-w-2xl">
          <h3 className="text-3xl font-black mb-6">Tech Stack Recommendation</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-4">
              <div className="bg-indigo-800 p-2 rounded-lg"><Code2 className="w-6 h-6" /></div>
              <div>
                <p className="font-bold">Backend: ASP.NET Core 8</p>
                <p className="text-sm text-indigo-200">High-performance, strongly typed, enterprise-grade.</p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <div className="bg-indigo-800 p-2 rounded-lg"><Database className="w-6 h-6" /></div>
              <div>
                <p className="font-bold">DB: SQL Server / PostgreSQL</p>
                <p className="text-sm text-indigo-200">Relational integrity for grading and student data.</p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <div className="bg-indigo-800 p-2 rounded-lg"><FileSpreadsheet className="w-6 h-6" /></div>
              <div>
                <p className="font-bold">Export: ClosedXML / ExcelJS</p>
                <p className="text-sm text-indigo-200">Structured Excel generation for official university archives.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default ArchitectureDocs;
