import React from 'react';
import {
  LayoutDashboard,
  GraduationCap,
  Briefcase,
  Bot,
  BookOpenCheck,
  TrendingUp,
  LineChart,
  FileText,
  Cpu,
  ShieldAlert,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Flame,
  Layers
} from 'lucide-react';
import { UserRole } from '../../types';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  userRole: UserRole;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  userRole,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'AI Intelligence Hub', icon: LayoutDashboard, category: 'Main' },
    { id: 'student', label: 'Student Commerce', icon: GraduationCap, category: 'Education' },
    { id: 'professional', label: 'Corporate Finance', icon: Briefcase, category: 'Analysis' },
    { id: 'jarvis', label: 'Personal JARVIS', icon: Bot, category: 'Private Companion', ownerOnly: true },
    { id: 'accountancy', label: 'Accountancy Engine', icon: BookOpenCheck, category: 'Calculation' },
    { id: 'economics', label: 'Economics & Stats', icon: TrendingUp, category: 'Calculation' },
    { id: 'market', label: 'Market Intelligence', icon: LineChart, category: 'Research' },
    { id: 'documents', label: 'Document Intelligence', icon: FileText, category: 'RAG' },
    { id: 'training', label: 'AI Training Lab', icon: Cpu, category: 'Machine Learning', adminOnly: true },
    { id: 'admin', label: 'Admin Control Centre', icon: ShieldAlert, category: 'System', adminOnly: true },
    { id: 'settings', label: 'System Settings', icon: Settings, category: 'Configuration' },
  ];

  const filteredNav = navItems.filter((item) => {
    if (item.ownerOnly && userRole !== 'owner') return false;
    if (item.adminOnly && userRole === 'public') return false;
    return true;
  });

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0A101D]/90 backdrop-blur-xl border-r border-aurix-border/50 text-aurix-white">
      {/* Brand Header */}
      <div className="p-4 sm:p-5 flex items-center justify-between border-b border-aurix-border/40">
        <div
          onClick={() => onSelectTab('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-aurix-primary via-aurix-cyan to-aurix-sakura p-[1.5px] shadow-[0_0_15px_rgba(0,217,255,0.4)] group-hover:shadow-[0_0_25px_rgba(255,183,201,0.6)] transition-all">
            <div className="w-full h-full bg-[#080D18] rounded-[10px] flex items-center justify-center">
              <span className="font-display font-black text-aurix-cyan text-base tracking-wider">A</span>
            </div>
          </div>

          {!collapsed && (
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-sm tracking-[0.2em] text-aurix-white">AURIX</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-aurix-cyan/15 text-aurix-cyan font-mono border border-aurix-cyan/30">AI</span>
              </div>
              <span className="text-[9px] font-mono tracking-widest text-aurix-sakura font-medium">FINANCE OS</span>
            </div>
          )}
        </div>

        {/* Desktop Collapse Toggle */}
        <button
          onClick={onToggleCollapse}
          className="hidden md:flex p-1.5 rounded-lg text-aurix-muted hover:text-aurix-white hover:bg-aurix-card/60 transition-colors"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* Mobile Close Button */}
        <button
          onClick={onCloseMobile}
          className="md:hidden p-1.5 rounded-lg text-aurix-muted hover:text-aurix-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav Items List */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {filteredNav.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 relative group ${
                isActive
                  ? 'bg-gradient-to-r from-aurix-primary/25 to-aurix-cyan/10 text-aurix-cyan border border-aurix-cyan/40 shadow-[0_0_15px_rgba(0,217,255,0.15)] font-semibold'
                  : 'text-aurix-muted hover:text-aurix-white hover:bg-aurix-card/50'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-aurix-cyan' : 'text-aurix-muted group-hover:text-aurix-white'}`} />
              
              {!collapsed && (
                <span className="tracking-wide truncate flex-1 text-left">{item.label}</span>
              )}

              {isActive && (
                <div className="w-1.5 h-1.5 rounded-full bg-aurix-cyan shadow-[0_0_8px_#00D9FF] shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* System Status in Footer */}
      {!collapsed && (
        <div className="p-3 m-2 rounded-xl bg-aurix-card/60 border border-aurix-border/40 text-[10px] font-mono text-aurix-muted">
          <div className="flex items-center justify-between mb-1">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              CORE ONLINE
            </span>
            <span className="text-aurix-cyan">v2.4 LTS</span>
          </div>
          <div className="text-[9px] text-aurix-darkMuted">
            Zero Fabricated Math Engine
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col transition-all duration-300 z-30 shrink-0 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[80vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
