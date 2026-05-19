import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { LessonPlanner } from '@/components/teacheros/LessonPlanner';
import { AssessmentGenerator } from '@/components/teacheros/AssessmentGenerator';
import { FeedbackAgent } from '@/components/teacheros/FeedbackAgent';
import { StudentDashboard } from '@/components/studentspace/StudentDashboard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  Search, 
  Calendar, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  BookOpen,
  Users,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { UserRole, NAVIGATION_PERMISSIONS } from '@/types';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function App() {
  const [activeTab, setActiveTab] = useState('teacher');
  const [userRole, setUserRole] = useState<UserRole>('ADMIN');

  const handleRoleChange = (newRole: UserRole) => {
    setUserRole(newRole);
    // If current tab is not allowed for new role, switch to first allowed tab
    if (!NAVIGATION_PERMISSIONS[activeTab].includes(newRole)) {
      const firstAllowed = Object.entries(NAVIGATION_PERMISSIONS).find(([_, roles]) => 
        roles.includes(newRole)
      );
      if (firstAllowed) setActiveTab(firstAllowed[0]);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'teacher':
        return <TeacherOS role={userRole} />;
      case 'parent':
        return <PlaceholderSection title="ParentConnect" icon={Users} description="Building progress trackers and school-home communication bots." />;
      case 'student':
        return <StudentDashboard role={userRole} />;
      case 'admin':
        return <PlaceholderSection title="AdminSuite" icon={ShieldCheck} description="SQAAF documentation and NEP planning tools for administrators." />;
      default:
        return <TeacherOS role={userRole} />;
    }
  };

  return (
    <div className="flex h-screen bg-ioe-black overflow-hidden font-sans text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={userRole} />
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Massive Header */}
        <header className="flex items-end justify-between border-b border-white/10 p-10 shrink-0">
          <div className="space-y-2">
            <h1 className="heading-bold text-[84px]">
              {activeTab}<span className="text-ioe-orange">OS</span>
            </h1>
            <p className="label-mono">India's First Agentic AI Education Platform</p>
          </div>
          <div className="flex flex-col items-end gap-6 text-right">
            <div className="flex items-center gap-4">
              <div className="label-mono opacity-50">Active Identity:</div>
              <Select value={userRole} onValueChange={(val) => handleRoleChange(val as UserRole)}>
                <SelectTrigger className="w-[180px] rounded-none border-white/10 bg-white/5 h-10 label-mono !text-xs">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent className="rounded-none border-white/10 bg-ioe-dark text-white">
                  <SelectItem value="ADMIN">ADMINISTRATOR</SelectItem>
                  <SelectItem value="TEACHER">EDUCATOR</SelectItem>
                  <SelectItem value="PARENT">GUARDIAN</SelectItem>
                  <SelectItem value="STUDENT">LEARNER</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-light tabular-nums">03.26</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-ioe-orange">Launch Phase 01</div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto scroll-smooth">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Metrics */}
        <footer className="flex items-center justify-between border-t border-white/10 bg-ioe-dark p-8 shrink-0">
          <div className="flex items-center gap-12">
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-widest text-ioe-orange">Next Milestone</div>
              <div className="text-lg font-black uppercase">Phase 02: ParentConnect MVP</div>
            </div>
            <div className="h-10 w-[1px] bg-white/10"></div>
            <div className="flex gap-4">
              <div className="h-2 w-2 bg-white"></div>
              <div className="h-2 w-2 bg-white/20"></div>
              <div className="h-2 w-2 bg-white/20"></div>
              <div className="h-2 w-2 bg-white/20"></div>
              <div className="h-2 w-2 bg-white/20"></div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="label-mono">Revenue Target</div>
            <div className="text-xl font-bold italic tracking-tighter text-white">₹50 LAKHS ARR</div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function TeacherOS({ role }: { role: UserRole }) {
  const isAdmin = role === 'ADMIN';

  return (
    <div className="grid h-full grid-cols-4 divide-x divide-white/10">
      <div className="col-span-4 p-8 border-b border-white/10 bg-ioe-dark/30">
        <div className="flex items-center justify-between mb-8">
           <div className="label-mono opacity-50">
             {isAdmin ? "Global School Dashboard • View All Teachers" : "Educator Dashboard • View Personal Mastery"}
           </div>
           {isAdmin && (
             <Button variant="outline" className="rounded-none border-ioe-orange/30 text-ioe-orange h-8 text-[10px] uppercase font-black tracking-widest">
               Export Compliance Report
             </Button>
           )}
        </div>
        <Tabs defaultValue="planner" className="w-full">
          <TabsList className="bg-white/5 border-none p-1 h-12 rounded-none mb-8 inline-flex">
            <TabsTrigger value="planner" className="rounded-none px-8 data-[state=active]:bg-ioe-orange data-[state=active]:text-black label-mono !text-inherit">
              Planner
            </TabsTrigger>
            <TabsTrigger value="assessment" className="rounded-none px-8 data-[state=active]:bg-ioe-orange data-[state=active]:text-black label-mono !text-inherit">
              Quizzer
            </TabsTrigger>
            <TabsTrigger value="feedback" className="rounded-none px-8 data-[state=active]:bg-ioe-orange data-[state=active]:text-black label-mono !text-inherit">
              Feedback
            </TabsTrigger>
          </TabsList>

          <TabsContent value="planner" className="mt-0 outline-none">
            <LessonPlanner />
          </TabsContent>
          <TabsContent value="assessment" className="mt-0 outline-none">
            <AssessmentGenerator />
          </TabsContent>
          <TabsContent value="feedback" className="mt-0 outline-none">
            <FeedbackAgent />
          </TabsContent>
        </Tabs>
      </div>

      {/* Grid items from the design */}
      <MetricCard 
        index="01" 
        title={isAdmin ? "Total Lessons" : "My Lessons"} 
        metric={isAdmin ? "1,240" : "42"} 
        label="Monthly Output" 
        color="hover:bg-white hover:text-black" 
      />
      <MetricCard 
        index="02" 
        title={isAdmin ? "Staff Engagement" : "Time Saved"} 
        metric={isAdmin ? "94%" : "≥5 hrs"} 
        label={isAdmin ? "Active Staff" : "Saved/Week"} 
      />
      <MetricCard 
        index="03" 
        title={isAdmin ? "Institution Gap" : "Curiosity"} 
        metric={isAdmin ? "12%" : "≥30%"} 
        label={isAdmin ? "Average Gap" : "Gap Closure"} 
        active 
      />
      <MetricCard 
        index="04" 
        title="Efficiency" 
        metric="≥80%" 
        label="Platform Gains" 
      />
    </div>
  );
}

function MetricCard({ index, title, metric, label, active, color }: { index: string, title: string, metric: string, label: string, active?: boolean, color?: string }) {
  return (
    <div className={cn(
      "group relative flex flex-col justify-between p-8 transition-colors duration-300 h-64",
      active ? "bg-ioe-orange text-black" : "bg-transparent text-white",
      color
    )}>
      <div>
        <div className={cn("mb-4 label-mono !text-current opacity-40", active && "opacity-60")}>Product {index}</div>
        <h3 className="text-3xl font-black leading-tight uppercase tracking-tight">{title}</h3>
      </div>
      <div className="metric-value">{metric}</div>
      <div className={cn("absolute bottom-8 right-8 label-mono !text-current", !active && "opacity-40")}>{label}</div>
    </div>
  );
}

function PlaceholderSection({ title, icon: Icon, description }: { title: string, icon: any, description: string }) {
  return (
    <div className="h-full flex items-center justify-center p-20 bg-ioe-dark/30">
       <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-none flex items-center justify-center mb-8 rotate-3 hover:rotate-0 transition-transform duration-500">
            <Icon className="w-12 h-12 text-ioe-orange" />
          </div>
          <h2 className="heading-bold text-6xl mb-6">{title}</h2>
          <p className="text-lg text-white/50 max-w-xl mx-auto leading-relaxed uppercase tracking-wide font-light">
            {description}
          </p>
          <div className="mt-12 flex gap-4">
            <Button className="h-14 px-10 rounded-none bg-white text-black font-black uppercase tracking-widest hover:bg-ioe-orange transition-colors">
              Notify Me
            </Button>
            <Button variant="outline" className="h-14 px-10 rounded-none border-white/20 font-black uppercase tracking-widest hover:bg-white hover:text-black">
              Roadmap
            </Button>
          </div>
       </div>
    </div>
  );
}
