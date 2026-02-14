import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { updateProfile, updatePassword } from '../services/firebase';

const Profile: React.FC = () => {
  const { currentUser, loading } = useAuth();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  useEffect(() => {
    if (!loading && !currentUser) {
      navigate('/login');
    } else if (currentUser) {
      setDisplayName(currentUser.displayName || '');
    }
  }, [currentUser, loading, navigate]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      if (displayName !== currentUser.displayName) {
          await updateProfile(currentUser, { displayName });
      }
      
      if (newPassword) {
          await updatePassword(currentUser, newPassword);
          setNewPassword('');
      }

      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  const randomizeAvatar = async () => {
      const randomSeed = Math.random().toString(36).substring(7);
      const newPhotoURL = `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomSeed}`;
      setSaving(true);
      try {
          await updateProfile(currentUser, { photoURL: newPhotoURL });
          setMessage({ type: 'success', text: 'New look acquired!' });
      } catch (e) {
          setMessage({ type: 'error', text: 'Failed to update avatar.' });
      } finally {
          setSaving(false);
      }
  };

  if (loading || !currentUser) return null;

  return (
    <div className="min-h-[calc(100vh-80px)] bg-off-white py-12 px-4 sm:px-6 lg:px-8 relative font-body">
       <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20"></div>

       <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
              <h1 className="font-display text-3xl font-bold text-slate-900">Citizen Profile</h1>
              <p className="text-slate-500">Manage your identity and security settings.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
              
              {/* Identity Card */}
              <div className="md:col-span-1">
                  <div className="bg-white rounded-3xl p-6 shadow-xl shadow-blue-500/5 border border-slate-100 flex flex-col items-center text-center h-full">
                      <div className="relative group cursor-pointer mb-4">
                          <div className="w-32 h-32 rounded-full border-4 border-slate-50 shadow-inner overflow-hidden bg-slate-100">
                              <img 
                                  src={currentUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.email}`} 
                                  alt="Profile" 
                                  className="w-full h-full object-cover"
                              />
                          </div>
                          <button 
                             onClick={randomizeAvatar}
                             disabled={saving}
                             className="absolute bottom-0 right-0 w-10 h-10 bg-royal-blue text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform disabled:opacity-50"
                             title="Randomize Avatar"
                          >
                              <span className="material-icons-round text-lg">shuffle</span>
                          </button>
                      </div>
                      
                      <h2 className="font-display text-xl font-bold text-slate-900 break-words w-full">{currentUser.displayName || 'Citizen'}</h2>
                      <p className="text-sm text-slate-400 font-medium mb-6 break-all">{currentUser.email}</p>

                      <div className="w-full grid grid-cols-2 gap-2 mt-auto">
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                              <div className="text-royal-blue font-bold text-lg">Lvl 1</div>
                              <div className="text-[10px] text-slate-400 uppercase font-bold">Rank</div>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                              <div className="text-emerald-500 font-bold text-lg">0 XP</div>
                              <div className="text-[10px] text-slate-400 uppercase font-bold">Experience</div>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Edit Form */}
              <div className="md:col-span-2">
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                      <div className="flex items-center justify-between mb-6">
                          <h3 className="font-display text-xl font-bold text-slate-800">Account Details</h3>
                          <button 
                             onClick={() => setIsEditing(!isEditing)}
                             className={`text-sm font-bold px-4 py-2 rounded-xl transition-colors ${isEditing ? 'bg-slate-100 text-slate-600' : 'bg-blue-50 text-royal-blue'}`}
                          >
                              {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                          </button>
                      </div>

                      {message && (
                          <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 font-bold text-sm ${message.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-red-50 border-red-100 text-red-600'}`}>
                              <span className="material-icons-round">{message.type === 'success' ? 'check_circle' : 'error'}</span>
                              {message.text}
                          </div>
                      )}

                      <form onSubmit={handleUpdateProfile} className="space-y-6">
                          <div>
                              <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide mb-2">
                                  Citizen Name
                              </label>
                              <input 
                                  type="text"
                                  value={displayName}
                                  onChange={(e) => setDisplayName(e.target.value)}
                                  disabled={!isEditing}
                                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:border-royal-blue focus:ring-0 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                              />
                          </div>

                          <div>
                              <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide mb-2">
                                  Email Address
                              </label>
                              <input 
                                  type="email"
                                  value={currentUser.email}
                                  disabled={true}
                                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl px-4 py-3 text-slate-500 cursor-not-allowed"
                              />
                              <p className="text-xs text-slate-400 mt-2">Email address cannot be changed currently.</p>
                          </div>

                          {isEditing && (
                              <div className="pt-6 border-t border-slate-100">
                                  <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide mb-2">
                                      New Password <span className="text-slate-400 font-normal lowercase">(optional)</span>
                                  </label>
                                  <input 
                                      type="password"
                                      value={newPassword}
                                      onChange={(e) => setNewPassword(e.target.value)}
                                      placeholder="Leave blank to keep current"
                                      className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:border-royal-blue focus:ring-0 transition-all"
                                  />
                              </div>
                          )}

                          {isEditing && (
                              <div className="pt-4 flex justify-end">
                                  <button 
                                      type="submit"
                                      disabled={saving}
                                      className="px-6 py-3 bg-royal-blue text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-600 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-wait flex items-center gap-2"
                                  >
                                      {saving ? 'Saving...' : 'Save Changes'}
                                      {!saving && <span className="material-icons-round text-sm">save</span>}
                                  </button>
                              </div>
                          )}
                      </form>
                  </div>
              </div>
          </div>
       </div>
    </div>
  );
};

export default Profile;