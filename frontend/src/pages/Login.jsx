// import { useState } from "react";
// import { adminLogin } from "../api/adminApi";

// export default function Login({ onAuthed }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [busy, setBusy] = useState(false);

//   const submit = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       const res = await adminLogin(email, password);
//       localStorage.setItem("admin_token", res.access_token);
//       onAuthed();
//     } catch (e) {
//       alert("Login failed");
//     } finally {
//       setBusy(false);
//     }
//   };

//   return (
//     <div className="max-w-sm mx-auto mt-24 border rounded p-6 shadow">
//       <h1 className="text-xl font-semibold mb-4">Admin Login</h1>
//       <form onSubmit={submit} className="space-y-3">
//         <input className="w-full border rounded px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
//         <input className="w-full border rounded px-3 py-2" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
//         <button className="w-full bg-blue-600 text-white rounded px-3 py-2 hover:bg-blue-700 disabled:opacity-50" disabled={busy}>
//           {busy ? "Signing in..." : "Sign in"}
//         </button>
//       </form>
//     </div>
//   );
// }



import { useState } from "react";
import { adminLogin } from "../api/adminApi";

export default function Login({ onAuthed }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await adminLogin(email, password);
      localStorage.setItem("admin_token", res.access_token);
      onAuthed();
    } catch (e) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-md">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-white px-8 py-10 text-center border-b border-slate-100">
            <div className="w-20 h-20 bg-indigo-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/10">
              <span className="text-4xl">🤖</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Admin Portal</h1>
            <p className="text-sm text-slate-400 font-black uppercase tracking-[0.2em]">
              Executive Authorization Required
            </p>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="p-8 space-y-6">
            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 rounded-r-2xl px-5 py-4">
                <div className="flex items-center">
                  <span className="text-red-500 mr-3 text-xl">⚠️</span>
                  <p className="text-red-700 text-sm font-light">{error}</p>
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">
                Email Address
              </label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  📧
                </span>
                <input
                  type="email"
                  className="w-full pl-12 pr-6 py-4 rounded-2xl border border-slate-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/5 focus:outline-none bg-white text-slate-900 font-bold transition-all placeholder:text-slate-300"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">
                Secure Password
              </label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  🔒
                </span>
                <input
                  type="password"
                  className="w-full pl-12 pr-6 py-4 rounded-2xl border border-slate-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/5 focus:outline-none bg-white text-slate-900 font-bold transition-all placeholder:text-slate-300"
                  placeholder="Enter your security key"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 text-white rounded-2xl px-6 py-5 font-black uppercase tracking-[0.2em] text-xs hover:bg-indigo-600 shadow-xl shadow-slate-900/10 hover:shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 active:scale-[0.98]"
              disabled={busy}
            >
              {busy ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="text-xl">⏳</span>
                  Signing in...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span className="text-xl">🚀</span>
                  Sign in to Dashboard
                </span>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="bg-slate-50/50 px-8 py-5 border-t border-slate-100">
            <p className="text-[10px] text-slate-400 text-center font-black uppercase tracking-widest">
              🔒 256-bit encrypted secure session
            </p>
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-xl shadow-slate-900/5">
          <div className="flex items-start gap-4">
            <span className="text-2xl mt-1">💡</span>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Authorization Assistance</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Contact the neural systems administrator if you require access elevation or credential recovery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
