import React from 'react';
import { Link } from 'react-router-dom';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] font-body">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-off-white">
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-40"></div>
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-400/10 to-transparent blur-[80px] -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-emerald-400/10 to-transparent blur-[80px] -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-6 animate-float">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">AI Community Assistant Online</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Solve Daily <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-royal-blue to-emerald-500">Problems Instantly</span>
              </h1>
              
              <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Your AI-powered companion for navigating Malaysian life. Report issues, find services, save money, and level up your community impact.
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/quest" className="inline-flex items-center justify-center px-8 py-4 border-b-[4px] border-emerald-700 text-lg font-bold rounded-2xl text-white bg-emerald-600 hover:bg-emerald-500 active:border-b-0 active:translate-y-[4px] transition-all shadow-lg shadow-emerald-200 group">
                  Start Your First Mission
                  <span className="material-icons-round ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
                <Link to="/dashboard" className="inline-flex items-center justify-center px-8 py-4 border border-slate-200 text-lg font-bold rounded-2xl text-slate-600 bg-white hover:bg-slate-50 hover:border-royal-blue hover:text-royal-blue transition-all shadow-sm">
                  See Community Impact
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
                  <div className="flex items-center gap-2">
                     <span className="material-icons-round text-slate-400">shield</span>
                     <span className="text-xs font-bold text-slate-500">Secure & Private</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="material-icons-round text-slate-400">verified</span>
                     <span className="text-xs font-bold text-slate-500">Verified Data</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="material-icons-round text-slate-400">bolt</span>
                     <span className="text-xs font-bold text-slate-500">Powered by Gemini</span>
                  </div>
              </div>
            </div>

            {/* Right Visual: Engagement Preview */}
            <div className="relative w-full max-w-lg mx-auto lg:max-w-none perspective-1000 hidden lg:block">
               {/* Floating Cards */}
               <div className="relative z-10">
                  {/* Main Card */}
                  <div className="glass-card bg-white/90 p-6 rounded-3xl shadow-xl border border-white/50 relative z-20">
                      <div className="flex items-center justify-between mb-6">
                          <h3 className="font-display font-bold text-xl text-slate-800">Community Impact</h3>
                          <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-lg">Live</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div className="bg-blue-50 rounded-2xl p-4">
                              <div className="text-2xl font-bold text-royal-blue mb-1">142k+</div>
                              <div className="text-xs font-bold text-slate-500 uppercase">Problems Solved</div>
                          </div>
                          <div className="bg-emerald-50 rounded-2xl p-4">
                              <div className="text-2xl font-bold text-emerald-600 mb-1">RM 4.2M</div>
                              <div className="text-xs font-bold text-slate-500 uppercase">Total Savings</div>
                          </div>
                      </div>
                      <div className="mt-6 pt-6 border-t border-slate-100">
                          <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Recent Victories</h4>
                          <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                                      <span className="material-icons-round text-sm">lightbulb</span>
                                  </div>
                                  <div>
                                      <p className="text-sm font-bold text-slate-700">Reduced Electric Bill</p>
                                      <p className="text-xs text-slate-500">Ahmad saved RM150/mo</p>
                                  </div>
                              </div>
                              <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                                      <span className="material-icons-round text-sm">directions_car</span>
                                  </div>
                                  <div>
                                      <p className="text-sm font-bold text-slate-700">Pothole Repaired</p>
                                      <p className="text-xs text-slate-500">Jalan Bangsar • 2 days ago</p>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-accent-yellow rounded-2xl rotate-12 -z-10 opacity-20 animate-float"></div>
                  <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-royal-blue rounded-full -z-10 opacity-10 animate-pulse"></div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Motivation / Journey Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <span className="text-emerald-600 font-bold tracking-wider uppercase text-sm">Your Journey</span>
                <h2 className="font-display text-4xl font-bold text-slate-900 mt-2">How It Works</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-gradient-to-r from-blue-100 via-emerald-100 to-blue-100 -z-10 rounded-full"></div>

                {[
                    { title: "Identify Problem", desc: "Tell us what's wrong—from potholes to pricing.", icon: "search", color: "bg-blue-100 text-royal-blue" },
                    { title: "Get AI Strategy", desc: "Receive an actionable, step-by-step game plan.", icon: "psychology", color: "bg-emerald-100 text-emerald-600" },
                    { title: "Earn & Impact", desc: "Execute the plan, save money, and earn XP.", icon: "emoji_events", color: "bg-yellow-100 text-yellow-600" }
                ].map((step, i) => (
                    <div key={i} className="flex flex-col items-center text-center group">
                        <div className={`w-24 h-24 rounded-3xl ${step.color} flex items-center justify-center mb-6 shadow-game group-hover:-translate-y-2 transition-transform duration-300 relative`}>
                            <span className="material-icons-round text-4xl">{step.icon}</span>
                            <div className="absolute -right-2 -bottom-2 w-8 h-8 bg-white rounded-full border-2 border-slate-100 flex items-center justify-center font-bold text-slate-400">
                                {i+1}
                            </div>
                        </div>
                        <h3 className="font-display text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                        <p className="text-slate-500 leading-relaxed max-w-xs">{step.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
         <div className="max-w-7xl mx-auto px-4 text-center">
             <p className="text-slate-400 font-bold uppercase tracking-widest mb-8 text-sm">Trusted By Communities Across Malaysia</p>
             <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                 {/* Mock Logos */}
                 {['Urban Services', 'Rakyat Digital', 'Smart City KL', 'Consumer Watch'].map((name, i) => (
                     <div key={i} className="flex items-center gap-2 text-xl font-bold text-slate-600 font-display">
                         <span className="material-icons-round text-2xl">apartment</span>
                         {name}
                     </div>
                 ))}
             </div>
         </div>
      </section>
    </div>
  );
};

export default Landing;
