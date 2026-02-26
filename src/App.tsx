import React, { useState, useEffect, useMemo } from 'react';
import { 
  User, 
  Droplets, 
  Sun, 
  Moon, 
  Calendar, 
  Settings, 
  CheckCircle2, 
  Circle,
  ShieldCheck,
  Flame,
  Palette,
  Download,
  Info,
  TrendingUp,
  Star,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  ListChecks
} from 'lucide-react';
import { 
  format, 
  differenceInDays, 
  parseISO, 
  isSameDay, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  addMonths, 
  subMonths,
  isSameMonth,
  startOfWeek,
  endOfWeek
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  cn, 
  type UserProfile, 
  type DailyLog, 
  type SkinType, 
  type AcneSeverity, 
  type Theme,
  SKIN_CARE_METHODS,
  WEEKLY_ROUTINE,
  PRODUCT_RECOMMENDATIONS
} from './types';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('kuzão_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [logs, setLogs] = useState<DailyLog[]>(() => {
    const saved = localStorage.getItem('kuzão_logs');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'routine' | 'history' | 'settings'>('dashboard');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    if (user) localStorage.setItem('kuzão_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('kuzão_logs', JSON.stringify(logs));
  }, [logs]);

  const handleRegister = (data: Partial<UserProfile>) => {
    const newUser: UserProfile = {
      name: data.name || 'Usuário',
      skinType: data.skinType || 'combination',
      severity: data.severity || 'moderate',
      startDate: new Date().toISOString(),
      theme: 'blue'
    };
    setUser(newUser);
  };

  const toggleLog = (type: 'morning' | 'evening') => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const existingLog = logs.find(l => l.date === today);

    if (existingLog) {
      setLogs(logs.map(l => l.date === today ? {
        ...l,
        [type === 'morning' ? 'morningDone' : 'eveningDone']: !l[type === 'morning' ? 'morningDone' : 'eveningDone']
      } : l));
    } else {
      setLogs([...logs, {
        date: today,
        morningDone: type === 'morning',
        eveningDone: type === 'evening'
      }]);
    }
  };

  const setSkinRating = (rating: number) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const existingLog = logs.find(l => l.date === today);

    if (existingLog) {
      setLogs(logs.map(l => l.date === today ? { ...l, skinRating: rating } : l));
    } else {
      setLogs([...logs, {
        date: today,
        morningDone: false,
        eveningDone: false,
        skinRating: rating
      }]);
    }
  };

  const getThemeClasses = () => {
    if (!user) return 'bg-slate-50 text-slate-900';
    switch (user.theme) {
      case 'black': return 'bg-zinc-950 text-zinc-100 selection:bg-zinc-800';
      case 'white': return 'bg-white text-zinc-900 selection:bg-zinc-100';
      case 'blue': return 'bg-blue-50 text-blue-900 selection:bg-blue-100';
      default: return 'bg-slate-50 text-slate-900';
    }
  };

  const getCardClasses = () => {
    if (!user) return 'bg-white border-slate-200';
    switch (user.theme) {
      case 'black': return 'bg-zinc-900 border-zinc-800 text-zinc-100';
      case 'white': return 'bg-zinc-50 border-zinc-200 text-zinc-900';
      case 'blue': return 'bg-white border-blue-100 text-blue-900';
      default: return 'bg-white border-slate-200';
    }
  };

  const getAccentClasses = () => {
    if (!user) return 'bg-blue-600 text-white';
    switch (user.theme) {
      case 'black': return 'bg-zinc-100 text-zinc-950';
      case 'white': return 'bg-zinc-900 text-white';
      case 'blue': return 'bg-blue-600 text-white';
      default: return 'bg-blue-600 text-white';
    }
  };

  const chartData = useMemo(() => {
    return logs
      .filter(l => l.skinRating)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-14) // Last 14 ratings
      .map(l => ({
        date: format(parseISO(l.date), 'dd/MM'),
        rating: l.skinRating
      }));
  }, [logs]);

  if (!user) {
    return <Onboarding onComplete={handleRegister} />;
  }

  const firstLogDate = logs.length > 0 ? parseISO(logs.sort((a,b) => a.date.localeCompare(b.date))[0].date) : parseISO(user.startDate);
  const daysSinceStart = differenceInDays(new Date(), firstLogDate) + 1;
  const todayLog = logs.find(l => l.date === format(new Date(), 'yyyy-MM-dd'));

  return (
    <div className={cn("min-h-screen transition-colors duration-300 font-sans", getThemeClasses())}>
      {/* Header */}
      <header className={cn("sticky top-0 z-10 p-4 border-b backdrop-blur-md", 
        user.theme === 'black' ? 'border-zinc-800 bg-zinc-950/80' : 
        user.theme === 'white' ? 'border-zinc-100 bg-white/80' : 
        'border-blue-100 bg-blue-50/80'
      )}>
        <div className="max-w-md mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight">KuzãoScare</h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-sm font-bold">
              <Flame size={16} />
              {daysSinceStart} Dias
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <section className={cn("p-6 rounded-3xl border shadow-sm", getCardClasses())}>
                <h2 className="text-sm font-medium opacity-60 uppercase tracking-widest mb-1">Olá, {user.name}</h2>
                <p className="text-2xl font-bold mb-4">Sua pele está em foco hoje.</p>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => toggleLog('morning')}
                    className={cn(
                      "flex flex-col items-center p-4 rounded-2xl border transition-all",
                      todayLog?.morningDone ? "bg-amber-500/10 border-amber-500/50 text-amber-600" : "border-zinc-200 opacity-60"
                    )}
                  >
                    <Sun className="mb-2" />
                    <span className="text-xs font-bold uppercase">Manhã</span>
                    {todayLog?.morningDone ? <CheckCircle2 size={16} className="mt-1" /> : <Circle size={16} className="mt-1" />}
                  </button>
                  <button 
                    onClick={() => toggleLog('evening')}
                    className={cn(
                      "flex flex-col items-center p-4 rounded-2xl border transition-all",
                      todayLog?.eveningDone ? "bg-indigo-500/10 border-indigo-500/50 text-indigo-600" : "border-zinc-200 opacity-60"
                    )}
                  >
                    <Moon className="mb-2" />
                    <span className="text-xs font-bold uppercase">Noite</span>
                    {todayLog?.eveningDone ? <CheckCircle2 size={16} className="mt-1" /> : <Circle size={16} className="mt-1" />}
                  </button>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="font-bold flex items-center gap-2">
                  <TrendingUp size={20} className="text-blue-500" />
                  Como está sua pele hoje?
                </h3>
                <div className={cn("p-4 rounded-2xl border flex justify-between items-center", getCardClasses())}>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setSkinRating(rating)}
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                        todayLog?.skinRating === rating 
                          ? "bg-blue-500 text-white scale-110 shadow-lg" 
                          : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"
                      )}
                    >
                      <Star size={18} fill={todayLog?.skinRating === rating ? "currentColor" : "none"} />
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-center opacity-50 uppercase font-bold tracking-widest">
                  1: Muito Irritada • 5: Excelente
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="font-bold flex items-center gap-2">
                  <ShieldCheck size={20} className="text-emerald-500" />
                  Status da Pele
                </h3>
                <div className={cn("p-4 rounded-2xl border flex items-center justify-between", getCardClasses())}>
                  <div>
                    <p className="text-sm opacity-60">Tipo de Pele</p>
                    <p className="font-bold capitalize">{user.skinType === 'oily' ? 'Oleosa' : user.skinType === 'dry' ? 'Seca' : user.skinType === 'combination' ? 'Mista' : 'Sensível'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-60">Gravidade Acne</p>
                    <p className="font-bold capitalize">{user.severity === 'mild' ? 'Leve' : user.severity === 'moderate' ? 'Moderada' : 'Severa'}</p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'routine' && (
            <motion.div
              key="routine"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Plano de Cuidados</h2>
                <p className="opacity-60 text-sm">Personalizado para pele {user.skinType}.</p>
              </div>

              <div className="space-y-8">
                {/* Daily Routine */}
                <div className="space-y-4">
                  <h3 className="font-bold flex items-center gap-2 text-blue-500">
                    <ListChecks size={20} /> Rotina Diária
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-widest opacity-50 flex items-center gap-2">
                        <Sun size={14} /> Manhã
                      </h4>
                      <div className="space-y-2">
                        {SKIN_CARE_METHODS[user.skinType].morning.map((step, i) => (
                          <div key={i} className={cn("p-4 rounded-xl border flex gap-3 items-start", getCardClasses())}>
                            <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {i + 1}
                            </div>
                            <p className="text-sm leading-relaxed">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-widest opacity-50 flex items-center gap-2">
                        <Moon size={14} /> Noite
                      </h4>
                      <div className="space-y-2">
                        {SKIN_CARE_METHODS[user.skinType].evening.map((step, i) => (
                          <div key={i} className={cn("p-4 rounded-xl border flex gap-3 items-start", getCardClasses())}>
                            <div className="w-6 h-6 rounded-full bg-indigo-500/10 text-indigo-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {i + 1}
                            </div>
                            <p className="text-sm leading-relaxed">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Weekly Routine */}
                <div className="space-y-4">
                  <h3 className="font-bold flex items-center gap-2 text-purple-500">
                    <Calendar size={20} /> Plano Semanal
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {WEEKLY_ROUTINE[user.skinType].map((item, i) => (
                      <div key={i} className={cn("p-4 rounded-xl border flex justify-between items-center", getCardClasses())}>
                        <span className="font-bold text-xs uppercase text-purple-500">{item.day}</span>
                        <span className="text-sm opacity-80">{item.task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="space-y-4">
                  <h3 className="font-bold flex items-center gap-2 text-emerald-500">
                    <ShoppingBag size={20} /> Recomendações
                  </h3>
                  <div className="space-y-2">
                    {PRODUCT_RECOMMENDATIONS[user.skinType].map((prod, i) => (
                      <div key={i} className={cn("p-4 rounded-xl border flex flex-col", getCardClasses())}>
                        <span className="text-[10px] font-bold uppercase opacity-50">{prod.category}</span>
                        <span className="text-sm font-bold">{prod.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Acompanhamento</h2>
                <p className="opacity-60 text-sm">Visualize sua consistência e evolução.</p>
              </div>

              {/* Progress Chart */}
              <section className="space-y-4">
                <h3 className="font-bold flex items-center gap-2">
                  <TrendingUp size={20} className="text-blue-500" />
                  Evolução da Pele
                </h3>
                <div className={cn("p-4 rounded-2xl border h-64", getCardClasses())}>
                  {chartData.length > 1 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={user.theme === 'black' ? '#333' : '#eee'} />
                        <XAxis dataKey="date" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis domain={[1, 5]} fontSize={10} tickLine={false} axisLine={false} ticks={[1, 2, 3, 4, 5]} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: user.theme === 'black' ? '#18181b' : '#fff',
                            border: 'none',
                            borderRadius: '12px',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                          }}
                        />
                        <Area type="monotone" dataKey="rating" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRating)" strokeWidth={3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-40 p-8">
                      <Star size={32} className="mb-2" />
                      <p className="text-sm">Avalie sua pele por pelo menos 2 dias para ver o gráfico.</p>
                    </div>
                  )}
                </div>
              </section>

              {/* Calendar View */}
              <section className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold flex items-center gap-2">
                    <Calendar size={20} className="text-purple-500" />
                    Calendário de Cuidados
                  </h3>
                  <div className="flex gap-2">
                    <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-1 rounded-lg hover:bg-zinc-100"><ChevronLeft size={20} /></button>
                    <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-1 rounded-lg hover:bg-zinc-100"><ChevronRight size={20} /></button>
                  </div>
                </div>
                
                <div className={cn("p-4 rounded-2xl border", getCardClasses())}>
                  <div className="text-center font-bold mb-4 capitalize">
                    {format(currentMonth, 'MMMM yyyy', { locale: ptBR })}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => (
                      <div key={d} className="text-center text-[10px] font-bold opacity-30 py-2">{d}</div>
                    ))}
                    {(() => {
                      const start = startOfWeek(startOfMonth(currentMonth));
                      const end = endOfWeek(endOfMonth(currentMonth));
                      const days = eachDayOfInterval({ start, end });
                      
                      return days.map((day, i) => {
                        const dateStr = format(day, 'yyyy-MM-dd');
                        const log = logs.find(l => l.date === dateStr);
                        const isCurrentMonth = isSameMonth(day, currentMonth);
                        const isToday = isSameDay(day, new Date());
                        
                        const completion = (log?.morningDone ? 1 : 0) + (log?.eveningDone ? 1 : 0);
                        
                        return (
                          <div 
                            key={i} 
                            className={cn(
                              "aspect-square rounded-lg flex flex-col items-center justify-center relative transition-all",
                              !isCurrentMonth && "opacity-10",
                              isToday && "ring-2 ring-blue-500 ring-offset-2 ring-offset-transparent"
                            )}
                          >
                            <span className="text-xs font-medium mb-1">{format(day, 'd')}</span>
                            <div className="flex gap-0.5">
                              <div className={cn("w-1.5 h-1.5 rounded-full", log?.morningDone ? "bg-amber-500" : "bg-zinc-200")} />
                              <div className={cn("w-1.5 h-1.5 rounded-full", log?.eveningDone ? "bg-indigo-500" : "bg-zinc-200")} />
                            </div>
                            {log?.skinRating && (
                              <div className="absolute top-0.5 right-0.5 text-[8px] font-bold text-blue-500">
                                {log.skinRating}
                              </div>
                            )}
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>
                <div className="flex justify-center gap-6 text-[10px] font-bold uppercase tracking-widest opacity-50">
                  <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500" /> Manhã</div>
                  <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-500" /> Noite</div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Configurações</h2>
              </div>

              <section className="space-y-4">
                <h3 className="font-bold flex items-center gap-2">
                  <Palette size={20} /> Tema do Usuário
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {(['blue', 'black', 'white'] as Theme[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setUser({ ...user, theme: t })}
                      className={cn(
                        "p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all",
                        user.theme === t ? "border-blue-500 ring-2 ring-blue-500/20" : "border-zinc-200",
                        t === 'black' ? "bg-zinc-900 text-white" : t === 'white' ? "bg-white text-zinc-900" : "bg-blue-50 text-blue-900"
                      )}
                    >
                      <div className={cn("w-6 h-6 rounded-full border", t === 'black' ? "bg-zinc-950" : t === 'white' ? "bg-white" : "bg-blue-500")} />
                      <span className="text-xs font-bold capitalize">{t === 'blue' ? 'Azul' : t === 'black' ? 'Preto' : 'Branco'}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="font-bold flex items-center gap-2">
                  <Download size={20} /> Aplicativo
                </h3>
                <div className={cn("p-4 rounded-2xl border space-y-3", getCardClasses())}>
                  <p className="text-sm opacity-70">Para usar como aplicativo no seu celular:</p>
                  <ol className="text-xs space-y-2 list-decimal list-inside opacity-70">
                    <li>Abra este site no navegador do celular</li>
                    <li>Toque no ícone de compartilhar ou menu (três pontos)</li>
                    <li>Selecione "Adicionar à Tela de Início"</li>
                  </ol>
                  <button className={cn("w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2", getAccentClasses())}>
                    <Download size={16} /> Versão PWA
                  </button>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="font-bold flex items-center gap-2">
                  <Info size={20} /> Direitos Autorais
                </h3>
                <div className={cn("p-4 rounded-2xl border text-xs opacity-60 leading-relaxed", getCardClasses())}>
                  <p>© 2026 KuzãoScare. Todos os direitos reservados.</p>
                  <p className="mt-2">Esta aplicação foi desenvolvida sob medida. Apenas o proprietário original possui direitos de modificação e atualização.</p>
                  <p className="mt-2">Desenvolvido para: va0102033@gmail.com</p>
                </div>
              </section>

              <button 
                onClick={() => {
                  if(confirm('Deseja realmente resetar seus dados?')) {
                    localStorage.clear();
                    window.location.reload();
                  }
                }}
                className="w-full py-4 text-red-500 font-bold text-sm"
              >
                Resetar Todos os Dados
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <nav className={cn("fixed bottom-0 left-0 right-0 p-4 border-t backdrop-blur-lg", 
        user.theme === 'black' ? 'bg-zinc-950/90 border-zinc-800' : 
        user.theme === 'white' ? 'bg-white/90 border-zinc-100' : 
        'bg-blue-50/90 border-blue-100'
      )}>
        <div className="max-w-md mx-auto flex justify-around items-center">
          <NavButton 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
            icon={<Sun size={24} />}
            label="Hoje"
          />
          <NavButton 
            active={activeTab === 'routine'} 
            onClick={() => setActiveTab('routine')}
            icon={<Droplets size={24} />}
            label="Plano"
          />
          <NavButton 
            active={activeTab === 'history'} 
            onClick={() => setActiveTab('history')}
            icon={<Calendar size={24} />}
            label="Histórico"
          />
          <NavButton 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
            icon={<Settings size={24} />}
            label="Ajustes"
          />
        </div>
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-all",
        active ? "text-blue-600 scale-110" : "opacity-40"
      )}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    </button>
  );
}

function Onboarding({ onComplete }: { onComplete: (data: any) => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    skinType: 'combination' as SkinType,
    severity: 'moderate' as AcneSeverity
  });

  return (
    <div className="min-h-screen bg-blue-600 text-white p-8 flex flex-col justify-center font-sans">
      <div className="max-w-md mx-auto w-full space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-black tracking-tighter italic">KuzãoScare</h1>
          <p className="text-blue-100 font-medium">Seu guia definitivo contra acne.</p>
        </header>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <label className="block text-sm font-bold uppercase tracking-widest text-blue-200">Como devemos te chamar?</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Seu nome"
                  className="w-full bg-blue-700 border-none rounded-2xl p-4 text-xl font-bold placeholder:text-blue-400 focus:ring-2 focus:ring-white outline-none"
                />
              </div>
              <button 
                disabled={!formData.name}
                onClick={() => setStep(2)}
                className="w-full bg-white text-blue-600 py-4 rounded-2xl font-black text-lg shadow-xl disabled:opacity-50"
              >
                CONTINUAR
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <label className="block text-sm font-bold uppercase tracking-widest text-blue-200">Qual o seu tipo de pele?</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['oily', 'dry', 'combination', 'sensitive'] as SkinType[]).map((type) => (
                    <button
                      key={type}
                      onClick={() => setFormData({ ...formData, skinType: type })}
                      className={cn(
                        "p-4 rounded-2xl border-2 transition-all font-bold text-sm",
                        formData.skinType === type ? "bg-white text-blue-600 border-white" : "border-blue-500 text-blue-100"
                      )}
                    >
                      {type === 'oily' ? 'Oleosa' : type === 'dry' ? 'Seca' : type === 'combination' ? 'Mista' : 'Sensível'}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => setStep(3)}
                className="w-full bg-white text-blue-600 py-4 rounded-2xl font-black text-lg shadow-xl"
              >
                CONTINUAR
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <label className="block text-sm font-bold uppercase tracking-widest text-blue-200">Gravidade da Acne?</label>
                <div className="space-y-3">
                  {(['mild', 'moderate', 'severe'] as AcneSeverity[]).map((sev) => (
                    <button
                      key={sev}
                      onClick={() => setFormData({ ...formData, severity: sev })}
                      className={cn(
                        "w-full p-4 rounded-2xl border-2 transition-all font-bold text-left flex items-center justify-between",
                        formData.severity === sev ? "bg-white text-blue-600 border-white" : "border-blue-500 text-blue-100"
                      )}
                    >
                      <span>{sev === 'mild' ? 'Leve (Cravos e poucas espinhas)' : sev === 'moderate' ? 'Moderada (Espinhas frequentes)' : 'Severa (Nódulos e inflamação)'}</span>
                      {formData.severity === sev && <CheckCircle2 size={20} />}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => onComplete(formData)}
                className="w-full bg-emerald-400 text-white py-4 rounded-2xl font-black text-lg shadow-xl"
              >
                COMEÇAR JORNADA
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="pt-12 text-center opacity-40 text-[10px] font-bold uppercase tracking-widest">
          © 2026 KuzãoScare • Direitos Autorais Reservados
        </footer>
      </div>
    </div>
  );
}
