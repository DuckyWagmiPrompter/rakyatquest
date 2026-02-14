
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db, collection, getDocs, query, orderBy, limit } from '../services/firebase';
import { useAuth } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [recentQuests, setRecentQuests] = useState<any[]>([]);
  const [stats, setStats] = useState({ solved: 0, savings: 'RM 0.00' });

  useEffect(() => {
    const fetchDashboardData = async () => {
        try {
            const allSnap = await getDocs(collection(db, "quests"));
            const solved = allSnap.docs.filter(d => d.data().status === 'solved' && d.data().userId === currentUser?.uid).length;
            
            const q = query(collection(db, "quests"), orderBy("createdAt", "desc"), limit(8));
            const recentSnapshot = await getDocs(q);
            setRecentQuests(recentSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setStats({ solved, savings: `RM ${(solved * 50).toFixed(2)}` }); // Mock logic
        } catch (error) { console.error(error); }
    };
    fetchDashboardData();
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-off-white text-slate-800 font-body relative pb-10">
       <div className="absolute inset-0 bg-grid-pattern pointer-events-none -z-10 opacity-30"></div>
       
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="font-display text-3xl font-bold text-slate-900">Community Hub</h1>
                    <p className="text-slate-500 font-medium">Empowering Malaysia, one quest at a time.</p>
                </div>
                <Link to="/quest" className="bg-royal-blue text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-600 transition-all flex items-center gap-2 w-fit">
                  <span className="material-icons-round">add</span> New Mission
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                <div className="md:col-span-2 bg-white rounded-3xl p-6 shadow-xl shadow-blue-500/5 border border-slate-100 flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg relative flex-shrink-0">
                        <img 
                            src={currentUser?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.email}`} 
                            alt="Profile" 
                            className="w-full h-full rounded-full object-cover"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-royal-blue text-white text-[10px] font-bold px-2 py-1 rounded-lg border-2 border-white">
                            Lvl {currentUser?.level || 1}
                        </div>
                    </div>
                    <div>
                        <h2 className="font-display text-xl font-bold text-slate-900">{currentUser?.displayName || "Citizen"}</h2>
                        <p className="text-xs text-slate-500 font-medium mb-2">Total XP: <span className="text-royal-blue font-bold">{currentUser?.xp || 0}</span></p>
                        <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-royal-blue" style={{ width: `${((currentUser?.xp || 0) % 1000) / 10}%` }}></div>
                        </div>
                    </div>
                </div>
                
                <div className="bg-white rounded-3xl p-6 border border-slate-100 flex flex-col justify-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Missions Solved</p>
                    <h3 className="text-2xl font-display font-bold text-slate-900">{stats.solved}</h3>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-slate-100 flex flex-col justify-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Est. Impact Value</p>
                    <h3 className="text-2xl font-display font-bold text-emerald-600">{stats.savings}</h3>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-3xl p-8 border border-slate-100">
                        <h3 className="font-display text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                          <span className="material-icons-round text-royal-blue">history</span>
                          Mission History
                        </h3>
                        <div className="space-y-4">
                            {recentQuests.filter(q => q.userId === currentUser?.uid).length > 0 ? (
                              recentQuests.filter(q => q.userId === currentUser?.uid).map((quest, i) => (
                                <div key={i} className="group p-4 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 transition-all flex items-center justify-between cursor-pointer" onClick={() => navigate('/solution', { state: { ...quest, questId: quest.id } })}>
                                   <div className="flex items-center gap-4">
                                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${quest.status === 'solved' ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'}`}>
                                         <span className="material-icons-round text-xl">{quest.status === 'solved' ? 'check_circle' : 'pending'}</span>
                                      </div>
                                      <div>
                                         <p className="font-bold text-slate-800">{quest.problem}</p>
                                         <p className="text-[10px] text-slate-500 font-bold uppercase">{quest.location} • {new Date(quest.createdAt?.seconds * 1000).toLocaleDateString()}</p>
                                      </div>
                                   </div>
                                   <div className="text-right">
                                      <p className="text-xs font-bold text-royal-blue">+{quest.xpReward || 0} XP</p>
                                   </div>
                                </div>
                              ))
                            ) : (
                              <div className="text-center py-10">
                                <p className="text-slate-400 font-medium">No missions attempted yet.</p>
                                <Link to="/quest" className="text-royal-blue font-bold text-sm underline mt-2 inline-block">Start your first mission</Link>
                              </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                         <div className="relative z-10">
                            <h3 className="font-display text-lg font-bold mb-4">Citizen Leaderboard</h3>
                            <div className="space-y-4">
                                {[
                                    { name: "Ali_99", xp: 4200, lvl: 5 },
                                    { name: "Siti_Z", xp: 3850, lvl: 4 },
                                    { name: "Muthu.K", xp: 3100, lvl: 4 },
                                    { name: "Lee_W", xp: 2900, lvl: 3 }
                                ].map((p, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-bold text-slate-500">#{i+1}</span>
                                            <p className="text-sm font-bold">{p.name}</p>
                                        </div>
                                        <span className="text-xs font-bold text-emerald-400">{p.xp} XP</span>
                                    </div>
                                ))}
                            </div>
                         </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-slate-100">
                        <h4 className="font-display text-lg font-bold text-slate-800 mb-4">Community Impact</h4>
                        <div className="h-4 w-full bg-slate-100 rounded-full mb-2">
                            <div className="h-full bg-emerald-500 w-[65%] rounded-full"></div>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase">Malaysia-wide Goal: 1M Quests</p>
                    </div>
                </div>
            </div>
       </div>
    </div>
  );
};

export default Dashboard;
