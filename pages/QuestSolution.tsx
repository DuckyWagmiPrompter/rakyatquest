
import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { analyzeQuestProblem } from '../services/geminiService';
import { QuestSolution as QuestSolutionType, SolutionStep } from '../types';
import { db, doc, updateDoc, updateUserXP } from '../services/firebase';
import { useAuth } from '../context/AuthContext';

const QuestSolution: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { problem, location: problemLocation, image, questId } = location.state as { problem: string; location: string; image?: string; questId?: string } || { problem: '', location: '' };
  
  const [solution, setSolution] = useState<QuestSolutionType & { groundingSources?: any[] } | null>(null);
  const [steps, setSteps] = useState<SolutionStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    if (problem && problemLocation) {
      analyzeQuestProblem(problem, problemLocation, image)
        .then(async (generatedSolution) => {
            setSolution(generatedSolution);
            setSteps(generatedSolution.steps || []);
            if (questId) {
                try {
                    await updateDoc(doc(db, "quests", questId), {
                        solution: generatedSolution,
                        status: 'in-progress',
                        xpReward: generatedSolution.xpReward,
                        impactScore: generatedSolution.impactScore,
                        estimatedSavings: generatedSolution.estimatedSavings
                    });
                } catch (e) { console.error(e); }
            }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [problem, problemLocation, image, questId]);

  const toggleStep = async (index: number) => {
    const updatedSteps = [...steps];
    updatedSteps[index].isCompleted = !updatedSteps[index].isCompleted;
    setSteps(updatedSteps);
    
    if (questId) {
        await updateDoc(doc(db, "quests", questId), { "solution.steps": updatedSteps });
    }
  };

  const claimMission = async () => {
    if (!solution || !currentUser) return;
    setCompleting(true);
    try {
        await updateUserXP(currentUser.uid, solution.xpReward);
        if (questId) {
            await updateDoc(doc(db, "quests", questId), { status: 'solved' });
        }
        navigate('/dashboard');
    } catch (e) {
        console.error(e);
    } finally {
        setCompleting(false);
    }
  };

  const completedCount = steps.filter(s => s.isCompleted).length;
  const isAllDone = steps.length > 0 && completedCount === steps.length;

  if (loading) {
      return (
          <div className="min-h-screen bg-off-white flex flex-col items-center justify-center p-4 text-center">
              <div className="w-24 h-24 relative mb-8">
                  <div className="absolute inset-0 border-8 border-slate-200 rounded-full"></div>
                  <div className="absolute inset-0 border-8 border-t-royal-blue rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                      <span className="material-icons-round text-3xl text-royal-blue animate-pulse">psychology</span>
                  </div>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-800 animate-pulse">AI Strategizing...</h2>
              <p className="text-slate-500 mt-2 max-w-md mx-auto">Mining Malaysian utility databases and local agency logs for your mission in {problemLocation}.</p>
          </div>
      );
  }

  if (!solution) return <div className="p-10 text-center">Failed to generate solution. <Link to="/quest" className="text-royal-blue font-bold underline">Retry Mission</Link></div>;

  return (
    <div className="min-h-screen bg-off-white font-body pb-20">
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                    <span className="material-icons-round">rocket</span>
                </div>
                <div>
                    <h1 className="font-display text-lg md:text-xl font-bold text-slate-900 leading-tight line-clamp-1">{solution.title}</h1>
                    <div className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <span className="material-icons-round text-[10px]">location_on</span> {problemLocation}
                    </div>
                </div>
             </div>
             <div className="flex items-center gap-4">
                 <div className="hidden sm:flex flex-col items-end">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Progress</span>
                     <div className="text-royal-blue font-bold text-sm">
                        {completedCount}/{steps.length}
                     </div>
                 </div>
                 <Link to="/quest" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold text-sm transition-colors">Abort</Link>
             </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <div className="bg-gradient-to-br from-royal-blue to-indigo-600 rounded-3xl p-6 md:p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                                <span className="material-icons-round text-2xl">auto_awesome</span>
                            </div>
                            <div>
                                <h2 className="font-display text-xl font-bold mb-1">Intelligence Summary</h2>
                                <p className="text-blue-100 text-sm leading-relaxed">{solution.summary}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="font-display text-lg font-bold text-slate-800 mb-4 px-1">Action Plan</h3>
                    <div className="space-y-4">
                        {steps.map((step, idx) => (
                            <div 
                              key={idx} 
                              onClick={() => toggleStep(idx)}
                              className={`group bg-white border-2 rounded-2xl p-5 shadow-sm transition-all cursor-pointer flex gap-4 ${step.isCompleted ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-100 hover:border-royal-blue/30'}`}
                            >
                                 <div className="flex-shrink-0 mt-1">
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${step.isCompleted ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 group-hover:border-royal-blue'}`}>
                                        {step.isCompleted && <span className="material-icons-round text-white text-xs">check</span>}
                                    </div>
                                 </div>
                                 <div>
                                    <h4 className={`font-bold text-lg mb-1 transition-colors ${step.isCompleted ? 'text-emerald-700 line-through' : 'text-slate-800'}`}>{step.title}</h4>
                                    <p className={`text-sm leading-relaxed ${step.isCompleted ? 'text-emerald-600/70' : 'text-slate-500'}`}>{step.description}</p>
                                 </div>
                            </div>
                        ))}
                    </div>
                </div>

                {solution.groundingSources && solution.groundingSources.length > 0 && (
                  <div className="bg-slate-100 p-6 rounded-3xl border border-slate-200">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">search</span>
                      Grounding Sources
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {solution.groundingSources.map((source, i) => (
                        source.web && (
                          <a key={i} href={source.web.uri} target="_blank" rel="noopener noreferrer" className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:text-royal-blue hover:border-royal-blue transition-all">
                            {source.web.title}
                          </a>
                        )
                      ))}
                    </div>
                  </div>
                )}
            </div>

            <div className="space-y-6">
                <div className="bg-white rounded-3xl p-6 shadow-game border border-slate-100 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
                    <div className="mb-4">
                        <span className="inline-block p-3 rounded-full bg-emerald-50 text-emerald-600 mb-2">
                            <span className="material-icons-round text-3xl">savings</span>
                        </span>
                        <h3 className="text-slate-500 font-bold text-xs uppercase tracking-widest">Potential Value</h3>
                        <div className="font-display font-bold text-3xl text-slate-900 mt-1">{solution.estimatedSavings}</div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 mb-6">
                        <div>
                            <div className="text-2xl font-bold text-royal-blue">+{solution.xpReward}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase">XP REWARD</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-orange-500">{solution.impactScore}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase">IMPACT</div>
                        </div>
                    </div>

                    <button 
                      onClick={claimMission}
                      disabled={!isAllDone || completing}
                      className={`w-full py-4 font-bold rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${isAllDone ? 'bg-emerald-500 text-white shadow-emerald-200 hover:bg-emerald-600' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                    >
                        {completing ? 'Processing...' : 'Claim Mission Complete'}
                        {!completing && isAllDone && <span className="material-icons-round">emoji_events</span>}
                    </button>
                    {!isAllDone && <p className="text-[10px] text-slate-400 mt-3 font-bold uppercase tracking-wider">Complete all steps to claim reward</p>}
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-4">Nearby Agencies</h4>
                    <div className="space-y-4">
                        {(solution.agencies || []).map((agency, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                                <div>
                                    <p className="text-sm font-bold text-slate-800">{agency.name}</p>
                                    <p className="text-[10px] text-slate-500">{agency.distance} • {agency.rating} ⭐</p>
                                </div>
                                <span className="material-icons-round text-royal-blue text-sm">directions</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default QuestSolution;
