import React, { useState } from 'react';
import { ShieldAlert, Users, Activity, Cpu, Database, AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';

export const AdminWorkspace: React.FC = () => {
  const [users, setUsers] = useState([
    { id: 'usr-1', name: 'Authorized Owner', email: 'owner@aurix.ai', role: 'owner', status: 'active', requests: 1240 },
    { id: 'usr-2', name: 'Lead Financial Analyst', email: 'admin@aurix.ai', role: 'admin', status: 'active', requests: 840 },
    { id: 'usr-3', name: 'Commerce Student 01', email: 'student1@university.edu', role: 'public', status: 'active', requests: 210 },
    { id: 'usr-4', name: 'Corporate Auditor', email: 'auditor@corporate.com', role: 'public', status: 'active', requests: 460 },
  ]);

  const stats = [
    { label: 'Total Registered Users', value: '4,892', change: '+12% this week', color: 'text-aurix-cyan' },
    { label: 'AI Calculation Requests', value: '184,200', change: '100% verified math', color: 'text-emerald-400' },
    { label: 'Token Consumption (Month)', value: '14.2M', change: 'Within budget threshold', color: 'text-aurix-sakura' },
    { label: 'System Uptime', value: '99.98%', change: 'All 9 agents operational', color: 'text-aurix-white' },
  ];

  const auditLogs = [
    { time: '18:10:22', action: 'Model Rolled Over', user: 'owner@aurix.ai', detail: 'Activated LoRA fine-tuned v2.4' },
    { time: '17:45:00', action: 'Dataset Approved', user: 'admin@aurix.ai', detail: 'CBSE Double-Entry Accounting Q&A (14,500 rows)' },
    { time: '16:30:12', action: 'RAG Knowledge Re-indexed', user: 'System', detail: '14 PDF & XLSX documents embedded into pgvector' },
    { time: '15:12:45', action: 'Security Audit', user: 'System', detail: 'Cross-user tenant isolation check: Passed' }
  ];

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-rose-500/30 shadow-[0_0_35px_rgba(244,63,94,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-rose-400 text-xs font-mono tracking-wider mb-2">
            <ShieldAlert className="w-4 h-4" />
            ADMINISTRATIVE COMMAND & AUDIT CENTRE
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
            Executive Control Centre
          </h2>
          <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
            Real-time telemetry, model deployment gates, access control, token telemetry, and immutable audit logging.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-xl bg-aurix-card border border-aurix-border text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Security Subsystem: All Guardrails Enforced
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        {stats.map((st, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-2xl border border-aurix-border">
            <span className="text-[10px] text-aurix-muted uppercase tracking-wider block mb-1">{st.label}</span>
            <div className={`text-2xl font-bold mb-1 ${st.color}`}>{st.value}</div>
            <span className="text-[10px] text-aurix-darkMuted">{st.change}</span>
          </div>
        ))}
      </div>

      {/* User Management Table */}
      <div className="glass-panel p-5 rounded-2xl border border-aurix-border overflow-x-auto space-y-3">
        <h3 className="text-sm font-mono font-bold text-aurix-white uppercase tracking-wider flex items-center gap-2">
          <Users className="w-4 h-4 text-aurix-cyan" />
          User Permissions & Role Assignment
        </h3>

        <table className="w-full text-xs text-left border-collapse font-mono">
          <thead>
            <tr className="bg-aurix-card/80 text-aurix-cyan border-b border-aurix-border">
              <th className="py-2.5 px-3">User Name</th>
              <th className="py-2.5 px-3">Email</th>
              <th className="py-2.5 px-3">Role</th>
              <th className="py-2.5 px-3">Requests</th>
              <th className="py-2.5 px-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-aurix-border/30">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-aurix-card/40 transition-colors">
                <td className="py-3 px-3 text-aurix-white font-bold">{u.name}</td>
                <td className="py-3 px-3 text-aurix-muted">{u.email}</td>
                <td className="py-3 px-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                    u.role === 'owner'
                      ? 'bg-aurix-sakura/20 text-aurix-sakura border border-aurix-sakura/40'
                      : u.role === 'admin'
                      ? 'bg-aurix-cyan/20 text-aurix-cyan border border-aurix-cyan/40'
                      : 'bg-aurix-card text-aurix-muted'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="py-3 px-3 text-emerald-300 font-bold">{u.requests}</td>
                <td className="py-3 px-3 text-right">
                  <span className="text-emerald-400 flex items-center justify-end gap-1 text-[10px]">
                    <CheckCircle className="w-3 h-3" />
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Audit Logs */}
      <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-3 font-mono text-xs">
        <h3 className="text-sm font-bold text-aurix-sakura uppercase tracking-wider flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Immutable Security & Model Audit Trail
        </h3>
        <div className="space-y-2">
          {auditLogs.map((log, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/30 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="flex items-center gap-2">
                <span className="text-aurix-muted text-[10px]">{log.time}</span>
                <span className="text-aurix-cyan font-bold">{log.action}:</span>
                <span className="text-aurix-white font-sans">{log.detail}</span>
              </div>
              <span className="text-aurix-darkMuted text-[10px]">Operator: {log.user}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
