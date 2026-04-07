// import { useState } from "react";
// import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
// import FloatingChatButton from "./components/FloatingChatButton";
// import ChatPopup from "./components/ChatPopup";
// import Login from "./pages/Login";
// import Admin from "./pages/Admin";

// function Shell() {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <header className="p-4 border-b bg-white flex items-center justify-between">
//         <div className="font-semibold">SmartSupport AI</div>
//         <nav className="space-x-4">
//           <button onClick={() => navigate("/")} className="text-blue-600 hover:underline">Home</button>
//           <button onClick={() => navigate("/login")} className="text-blue-600 hover:underline">Admin</button>
//         </nav>
//       </header>

//       <main className="p-6">
//         <Routes>
//           <Route path="/" element={<div className="text-gray-700">Welcome. Use the chat button to start.</div>} />
//           <Route path="/login" element={<Login onAuthed={() => navigate("/admin")} />} />
//           <Route path="/admin" element={<Admin />} />
//         </Routes>
//       </main>

//       <FloatingChatButton onClick={() => setOpen(true)} />
//       <ChatPopup open={open} onClose={() => setOpen(false)} />
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Shell />
//     </BrowserRouter>
//   );
// }



import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import FloatingChatButton from "./components/FloatingChatButton";
import ChatPopup from "./components/ChatPopup";
import Login from "./pages/Login";
import Admin from "./pages/Admin";

function Shell() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-100 selection:text-indigo-900 font-['Outfit'] antialiased">
      {/* Background Decorative Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-200/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      <header className="sticky top-0 z-50 px-6 py-5 bg-white/80 backdrop-blur-xl border-b border-slate-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => navigate("/")}>
            <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-100 shadow-indigo-500/10 group-hover:scale-105 transition-transform duration-300">
              <span className="text-indigo-600 text-xl">🤖</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                SmartSupport <span className="text-indigo-600 font-light italic">AI</span>
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">The future of assistance</p>
            </div>

          </div>
          <nav className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="px-6 py-2.5 rounded-full text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-semibold text-sm"
            >
              Home
            </button>
            <button
              onClick={() => navigate("/admin/login")}
              className="px-6 py-2.5 rounded-full bg-slate-900 text-white hover:bg-indigo-600 transition-all font-semibold text-sm shadow-xl shadow-slate-900/10"
            >
              Admin Dashboard
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 relative z-10">
        <Routes>
          <Route
            path="/"
            element={
              <div className="pt-20 pb-32">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
                    <div className="lg:col-span-7">
                      <h2 className="text-6xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-8">
                        Elevate Support with <br/>
                        <span className="text-gradient italic">Infinite Intelligence</span>
                      </h2>
                      
                      <p className="text-xl text-slate-600 font-medium leading-relaxed mb-10 max-w-xl">
                        A state-of-the-art AI support platform designed for the next generation of customer experience. Secure, contextual, and built for your data.
                      </p>

                      <div className="flex flex-col sm:flex-row gap-5 mb-20">
                        <button 
                          onClick={() => setOpen(true)}
                          className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold shadow-2xl shadow-indigo-600/20 hover:bg-slate-900 transition-all text-lg group active:scale-95"
                        >
                          Launch Demo Bot <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5 relative mt-20 lg:mt-0">
                      {/* Main Card */}
                      <div className="glass-card rounded-[3rem] p-10 relative z-20 overflow-hidden group transform hover:-rotate-1 transition-transform duration-700 neon-glow">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-emerald-500 opacity-50"></div>
                        
                        <div className="flex items-center gap-4 mb-10">
                          <div className="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center border border-indigo-500/30">
                            <span className="text-3xl">🧠</span>
                          </div>
                          <div>
                            <p className="text-lg font-bold">Neural Engine</p>
                            <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">v4.0 Core Protocol</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="h-3 bg-slate-100/50 rounded-full w-full"></div>
                          <div className="h-3 bg-slate-100/50 rounded-full w-[80%]"></div>
                          <div className="h-3 bg-slate-100/50 rounded-full w-[60%]"></div>
                        </div>

                        <div className="mt-12 p-6 bg-slate-900 rounded-3xl border border-white/5 relative group-hover:border-indigo-500/30 transition-colors shadow-2xl">
                          <p className="text-[10px] text-indigo-400 font-black mb-4 uppercase tracking-[0.2em]">Response Stream</p>
                          <p className="text-sm text-slate-300 leading-relaxed font-medium">
                            "I've analyzed your documentation cluster. Neural paths are optimized for instant delivery."
                          </p>
                        </div>
                      </div>

                      {/* Floating Decorative Elements */}
                      <div className="absolute -top-12 -right-12 bg-white rounded-3xl p-6 border border-slate-100 shadow-2xl animate-bounce duration-slow flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-2xl">🌱</div>
                        <div>
                          <p className="font-black text-xs text-slate-900">Self-Learning</p>
                          <p className="text-[10px] text-emerald-600 font-bold uppercase">99.8% Precision</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            }
          />
          <Route path="/admin/login" element={<Login onAuthed={() => navigate("/admin")} />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <FloatingChatButton onClick={() => setOpen(true)} />
      <ChatPopup open={open} onClose={() => setOpen(false)} />
    </div>
  );
}


export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
