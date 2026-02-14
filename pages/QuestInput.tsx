
import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { LocationState } from '../types';
import { db, collection, addDoc, Timestamp } from '../services/firebase';
import { useAuth } from '../context/AuthContext';

const QuestInput: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, loading } = useAuth();
  const [problem, setProblem] = useState('');
  const [location, setLocation] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
      if (!loading && !currentUser) {
          navigate('/login');
      }
  }, [currentUser, loading, navigate]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem || !location) return;

    setIsSubmitting(true);
    
    try {
        const docRef = await addDoc(collection(db, "quests"), {
            problem,
            location,
            imageEvidence: image,
            status: 'analyzing',
            createdAt: Timestamp.now(),
            xpReward: 0,
            impactScore: 0,
            userId: currentUser?.uid || 'anonymous'
        });

        navigate('/solution', { state: { problem, location, image, questId: docRef.id } });
    } catch (error) {
        console.error("Error creating quest:", error);
        navigate('/solution', { state: { problem, location, image } });
    }
  };

  if (loading || !currentUser) return null;

  return (
    <div className="min-h-[calc(100vh-80px)] bg-off-white flex flex-col items-center py-10 px-4 relative overflow-hidden font-body">
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30"></div>
        
        <div className="max-w-3xl w-full relative z-10">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
                    <span className="material-icons-round text-orange-500 animate-pulse">local_fire_department</span>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Daily Streak</p>
                        <p className="text-sm font-bold text-slate-800">1 Day</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                     <span className="text-xs font-bold text-royal-blue">Mission Status: Pending</span>
                     <div className="w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                         <div className="w-0 h-full bg-royal-blue rounded-full"></div>
                     </div>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border-2 border-slate-100 overflow-hidden relative">
                 <div className="bg-slate-50 border-b border-slate-100 px-8 py-6 flex items-center justify-between">
                     <div>
                         <h1 className="font-display text-2xl font-bold text-slate-800">Mission Brief</h1>
                         <p className="text-sm text-slate-500 font-medium">Define your objective, {currentUser.displayName || "Agent"}.</p>
                     </div>
                     <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-royal-blue">
                         <span className="material-icons-round">edit_note</span>
                     </div>
                 </div>

                 <form onSubmit={handleSubmit} className="p-8 space-y-8">
                    <div className="space-y-3">
                        <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                            <span className="text-red-500 mr-1">*</span>Problem Description
                        </label>
                        <div className="relative">
                            <textarea 
                                value={problem}
                                onChange={(e) => setProblem(e.target.value)}
                                required
                                className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 text-lg text-slate-800 placeholder:text-slate-400 focus:border-royal-blue focus:ring-0 transition-all resize-none min-h-[120px] leading-relaxed shadow-inner outline-none" 
                                placeholder="E.g., Pot hole at Jalan Bangsar, or My water bill is unusually high..."
                            ></textarea>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                            Image Evidence <span className="text-slate-400 normal-case font-normal">(Optional but recommended)</span>
                        </label>
                        <div 
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full h-40 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-royal-blue hover:bg-blue-50 transition-all group overflow-hidden"
                        >
                          {image ? (
                            <img src={image} alt="Preview" className="w-full h-full object-cover" />
                          ) : (
                            <>
                              <span className="material-icons-round text-3xl text-slate-400 group-hover:text-royal-blue transition-colors">add_a_photo</span>
                              <span className="text-sm font-bold text-slate-500 mt-2">Upload or capture photo</span>
                            </>
                          )}
                        </div>
                        <input 
                          type="file" 
                          accept="image/*" 
                          capture="environment" 
                          ref={fileInputRef} 
                          className="hidden" 
                          onChange={handleImageChange}
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                            <span className="text-red-500 mr-1">*</span>Mission Location
                        </label>
                        <select 
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                            className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl px-5 py-4 text-slate-700 font-medium focus:border-royal-blue focus:ring-0 transition-all cursor-pointer hover:bg-white appearance-none outline-none"
                        >
                            <option value="" disabled>Select State / Territory</option>
                            {Object.values(LocationState).map((state) => (
                                <option key={state} value={state}>{state}</option>
                            ))}
                        </select>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-100">
                             <span className="material-icons-round text-sm">stars</span>
                             <span className="font-bold">Reward: Up to +1000 XP</span>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className={`w-full md:w-auto px-8 py-4 border-b-[4px] border-royal-blue-dark text-lg font-display font-bold rounded-2xl text-white bg-royal-blue hover:bg-blue-600 active:border-b-0 active:translate-y-[4px] transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-wait' : ''}`}
                        >
                            {isSubmitting ? 'Initializing AI...' : 'Get AI Strategy'}
                        </button>
                    </div>
                 </form>
            </div>
        </div>
    </div>
  );
};

export default QuestInput;
