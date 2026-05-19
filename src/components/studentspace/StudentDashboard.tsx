import { motion } from 'motion/react';
import { Trophy, Medal, Star, Flame, Target, Zap, ShieldAlert, UserCog, History } from 'lucide-react';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types';

const LEADERBOARD_DATA = [
  { rank: 1, name: 'Arjun S.', karma: 2450, avatar: 'AS', change: 'up' },
  { rank: 2, name: 'Priya K.', karma: 2310, avatar: 'PK', change: 'down' },
  { rank: 3, name: 'Rahul V.', karma: 2190, avatar: 'RV', change: 'stable' },
  { rank: 4, name: 'Meera J.', karma: 1850, avatar: 'MJ', change: 'up' },
  { rank: 5, name: 'Ishaan M.', karma: 1720, avatar: 'IM', change: 'down' },
];

const BADGES = [
  { id: 1, icon: Flame, label: '7 Day Streak', color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 2, icon: Zap, label: 'Fast Learner', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { id: 3, icon: Target, label: 'Bullseye', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 4, icon: Star, label: 'Top 1%', color: 'text-purple-500', bg: 'bg-purple-500/10' },
];

export function StudentDashboard({ role }: { role: UserRole }) {
  const isAdminOrTeacher = role === 'ADMIN' || role === 'TEACHER';

  return (
    <div className="grid h-full grid-cols-4 divide-x divide-white/10">
      {/* Left Column: Progress & Karma */}
      <div className="col-span-3 p-12 space-y-12 overflow-y-auto">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="heading-bold text-[64px]">Student<span className="text-ioe-orange">Hub</span></h2>
            <p className="label-mono">
              {isAdminOrTeacher ? "Viewing as Administrator • Student: Aryan (8-B)" : "Welcome back, Aryan • Grade 8-B"}
            </p>
          </div>
          <div className="text-right">
            <div className="label-mono mb-2">Karma Balance</div>
            <div className="text-6xl font-black italic tracking-tighter text-ioe-orange">1,240 XP</div>
          </div>
        </div>

        {isAdminOrTeacher && (
          <div className="p-8 border-2 border-dashed border-ioe-orange/30 bg-ioe-orange/5 space-y-6">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-ioe-orange" />
              <h3 className="text-lg font-black uppercase tracking-tight">Administrative Controls</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <AdminAction icon={UserCog} label="Adjust Karma" />
              <AdminAction icon={Target} label="Override Quests" />
              <AdminAction icon={History} label="View Activity Log" />
            </div>
          </div>
        )}

        {/* Quest Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-2xl font-black uppercase tracking-tighter">Active Quests</h3>
            <span className="label-mono text-ioe-orange">3 Tasks Pending</span>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <QuestCard 
              title="Photosynthesis Deep Dive" 
              subject="Science" 
              reward="+50 Karma" 
              progress={65} 
            />
            <QuestCard 
              title="Trigonometry Basics" 
              subject="Math" 
              reward="+75 Karma" 
              progress={30} 
            />
          </div>
        </div>

        {/* Badges Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-2xl font-black uppercase tracking-tighter">Milestone Badges</h3>
            <span className="label-mono">12/48 Unlocked</span>
          </div>
          <div className="flex gap-4">
            {BADGES.map((badge) => (
              <div key={badge.id} className="group relative">
                <div className={cn("w-20 h-20 flex items-center justify-center border border-white/10 transition-all duration-500 hover:scale-110 hover:border-ioe-orange", badge.bg)}>
                  <badge.icon className={cn("w-8 h-8", badge.color)} />
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap label-mono text-[8px]">
                  {badge.label}
                </div>
              </div>
            ))}
            <div className="w-20 h-20 flex items-center justify-center border border-white/5 bg-white/5 opacity-50 grayscale">
              <Trophy className="w-8 h-8 text-white/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Leaderboard */}
      <div className="col-span-1 bg-ioe-dark/30 p-8 flex flex-col">
        <div className="mb-8">
          <h3 className="text-xl font-black uppercase tracking-tighter mb-1">Leaderboard</h3>
          <p className="label-mono text-[9px]">Global Ranking • Term 1</p>
        </div>

        <div className="flex-1 space-y-4">
          {LEADERBOARD_DATA.map((user) => (
            <div key={user.rank} className={cn(
              "p-4 border flex items-center justify-between transition-colors",
              user.name.includes('Aryan') ? "border-ioe-orange bg-ioe-orange/10" : "border-white/5 bg-white/5 hover:bg-white/10"
            )}>
              <div className="flex items-center gap-4">
                <span className="text-xs font-black italic opacity-40">#{user.rank}</span>
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center font-bold text-xs">
                  {user.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold tracking-tight">{user.name}</div>
                  <div className="text-[10px] font-mono opacity-50">{user.karma} Karma</div>
                </div>
              </div>
              {user.change === 'up' && <div className="text-[8px] text-green-500">▲</div>}
              {user.change === 'down' && <div className="text-[8px] text-red-500">▼</div>}
            </div>
          ))}

          {/* Current User Static State */}
          <div className="mt-12 p-6 border-2 border-ioe-orange bg-ioe-orange/5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="label-mono !text-ioe-orange">Your Rank</span>
              <span className="text-2xl font-black italic">#42</span>
            </div>
            <div className="h-1 w-full bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-ioe-orange"
                initial={{ width: 0 }}
                animate={{ width: '42%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
            <p className="text-[9px] label-mono">Top 15% of your school</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuestCard({ title, subject, reward, progress }: { title: string, subject: string, reward: string, progress: number }) {
  return (
    <div className="p-8 border border-white/10 bg-white/5 hover:border-ioe-orange transition-all duration-300 group">
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="label-mono !text-ioe-orange mb-1">{subject}</div>
          <h4 className="text-xl font-black uppercase tracking-tight leading-none group-hover:text-ioe-orange transition-colors">{title}</h4>
        </div>
        <div className="label-mono text-[10px] bg-white text-black px-2 py-0.5">{reward}</div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between label-mono text-[9px] opacity-40">
          <span>Completion</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full bg-white/10">
          <motion.div 
            className="h-full bg-white"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
}

function AdminAction({ icon: Icon, label }: { icon: any, label: string }) {
  return (
    <button className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 hover:bg-ioe-orange hover:text-black transition-all group">
      <Icon className="w-5 h-5 opacity-50 group-hover:opacity-100" />
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </button>
  );
}
