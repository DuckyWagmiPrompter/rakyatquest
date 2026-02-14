import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, createUserWithEmailAndPassword, updateProfile } from '../services/firebase';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Create user
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      // Update profile with name
      if (user) {
         await updateProfile(user, { 
             displayName: name,
             photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(' ', '')}`
         });
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to create account.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-off-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative font-body overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <h2 className="text-center font-display text-3xl font-bold text-slate-900">
          Join the Alliance
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already a member? <Link to="/login" className="font-bold text-royal-blue hover:text-blue-500">Log in here</Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-4 shadow-xl shadow-emerald-500/5 rounded-3xl sm:px-10 border border-slate-100">
          <form className="space-y-5" onSubmit={handleSignup}>
            {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl border border-red-100 flex items-center gap-2 font-bold">
                    <span className="material-icons-round text-sm">error</span>
                    {error}
                </div>
            )}
            
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                Citizen Name / Alias
              </label>
              <div className="mt-1 relative">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="appearance-none block w-full px-4 py-3 border-2 border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-0 focus:border-royal-blue sm:text-sm transition-colors"
                  placeholder="e.g. Captain Malaysia"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="material-icons-round text-slate-400">badge</span>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                Email Address
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-4 py-3 border-2 border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-0 focus:border-royal-blue sm:text-sm transition-colors"
                  placeholder="citizen@malaysia.my"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="material-icons-round text-slate-400">email</span>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                Password
              </label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-4 py-3 border-2 border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-0 focus:border-royal-blue sm:text-sm transition-colors"
                  placeholder="Create a strong password"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="material-icons-round text-slate-400">lock</span>
                </div>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-4 px-4 border-b-[4px] border-emerald-700 rounded-xl shadow-lg shadow-emerald-200 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:border-b-0 active:translate-y-[4px] transition-all disabled:opacity-70 disabled:cursor-wait"
              >
                {loading ? 'Registering Citizen...' : 'Create Account'}
              </button>
            </div>
          </form>
          
          <div className="mt-6 text-center">
               <p className="text-xs text-slate-400">By joining, you agree to uphold the community standards of RakyatQuest.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;