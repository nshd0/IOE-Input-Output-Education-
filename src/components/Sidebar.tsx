import { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  ShieldCheck, 
  ChevronRight,
  Menu,
  Settings,
  HelpCircle,
  Bell
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole, NAVIGATION_PERMISSIONS } from '@/types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
}

const navItems = [
  { id: 'teacher', icon: BookOpen, label: 'TeacherOS', color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'parent', icon: Users, label: 'ParentConnect', color: 'text-orange-600', bg: 'bg-orange-50' },
  { id: 'student', icon: GraduationCap, label: 'StudentSpace', color: 'text-green-600', bg: 'bg-green-50' },
  { id: 'admin', icon: ShieldCheck, label: 'AdminSuite', color: 'text-purple-600', bg: 'bg-purple-50' },
];

export function Sidebar({ activeTab, setActiveTab, role }: SidebarProps) {
  const filteredNavItems = navItems.filter(item => 
    NAVIGATION_PERMISSIONS[item.id].includes(role)
  );

  return (
    <div 
      id="sidebar"
      className="h-screen w-24 border-r border-white/10 bg-ioe-black flex flex-col items-center justify-between py-12 shrink-0 overflow-hidden"
    >
      <div className="text-2xl font-black tracking-tighter text-white">IOE</div>
      
      <div className="flex -rotate-90 flex-row gap-12 whitespace-nowrap label-mono text-white/20">
        <span>Education Autonomous</span>
        <span>Est. 2026</span>
      </div>

      <nav className="flex flex-col gap-8">
        {filteredNavItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "p-3 transition-all duration-300 relative group",
              activeTab === item.id ? "text-ioe-orange" : "text-white/40 hover:text-white"
            )}
            title={item.label}
          >
            <item.icon className="w-6 h-6" />
            {activeTab === item.id && (
              <motion.div 
                layoutId="sidebar-active"
                className="absolute -right-[12px] top-1/2 -translate-y-1/2 w-1 h-8 bg-ioe-orange"
              />
            )}
            <div className="absolute left-16 px-4 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
              {item.label}
            </div>
          </button>
        ))}
      </nav>

      <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center">
        <div className="h-2 w-2 bg-ioe-orange rounded-full animate-pulse" />
      </div>
    </div>
  );
}
