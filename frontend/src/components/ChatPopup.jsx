// import { useEffect, useRef, useState } from "react";
// import { createSession, sendMessage, enhancePrompt } from "../api/userApi.js";
// import MessageBubble from "./MessageBubble.jsx";

// export default function ChatPopup({ open, onClose }) {
//   const [session, setSession] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("chat_session") || "null");
//     } catch {
//       return null;
//     }
//   });
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollIntoView({ behavior: "smooth" });
//     }
//   }, [messages]);

//   const start = async () => {
//     const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//     if (!name.trim() || !emailOk) return;
//     setLoading(true);
//     try {
//       const data = await createSession(name.trim(), email.trim());
//       setSession(data);
//       localStorage.setItem("chat_session", JSON.stringify(data));
//     } catch (e) {
//       alert("Failed to start session");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEnhance = async () => {
//     if (!input.trim() || loading) return;
//     const originalInput = input;
//     setInput("✨ Enhancing...");
//     setLoading(true);
//     try {
//       const enhanced = await enhancePrompt(originalInput.trim());
//       setInput(enhanced);
//     } catch (e) {
//       console.error("Failed to enhance prompt", e);
//       alert("Could not enhance prompt at this time.");
//       setInput(originalInput); // Restore original input on error
//     } finally {
//       setLoading(false);
//     }
//   };

//   const send = async () => {
//     const text = input.trim();
//     if (!text || !session || loading) return;

//     const userMessage = { role: "user", content: text, id: Date.now() };
//     const assistantPlaceholder = { role: "assistant", content: "", id: Date.now() + 1 };

//     setMessages((p) => [...p, userMessage, assistantPlaceholder]);
//     setInput("");
//     setLoading(true);

//     try {
//       // The sendMessage function now handles streaming internally
//       await sendMessage(session.session_token, text, (chunk) => {
//         // This callback updates the content of the placeholder message in real-time
//         setMessages((prevMessages) =>
//           prevMessages.map((msg) =>
//             msg.id === assistantPlaceholder.id
//               ? { ...msg, content: msg.content + chunk }
//               : msg
//           )
//         );
//       });
//     } catch (e) {
//       localStorage.removeItem("chat_session");
//       setSession(null);
//       alert("Session expired or an error occurred. Please start again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!open) return null;

//   return (
//     <div
//       className="fixed bottom-6 right-6 z-[1002]"
//       style={{
//         width: 370,
//         maxWidth: "95vw",
//         height: 540,
//         borderRadius: 18,
//         boxShadow: "0 8px 32px 6px rgba(0,0,0,0.15)",
//         background: "#fff",
//         display: "flex",
//         flexDirection: "column",
//         border: "1px solid #e5e7eb",
//         overflow: "hidden",
//       }}
//     >
//       <div className="flex items-center justify-between px-4 py-2 border-b bg-white">
//         <div className="font-semibold">Chat</div>
//         <button
//           onClick={onClose}
//           className="text-gray-500 hover:text-gray-700 text-lg font-bold"
//         >
//           ✕
//         </button>
//       </div>

//       {!session ? (
//         <div className="p-4 space-y-3 flex-1 flex flex-col justify-center">
//           <input
//             className="w-full border rounded px-3 py-2"
//             placeholder="Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//           <input
//             className="w-full border rounded px-3 py-2"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <button
//             onClick={start}
//             disabled={loading}
//             className="w-full bg-blue-600 text-white rounded px-3 py-2 hover:bg-blue-700 disabled:opacity-50"
//           >
//             {loading ? "Starting..." : "Start chat"}
//           </button>
//         </div>
//       ) : (
//         <div className="flex flex-col flex-1">
//           <div
//             className="flex-1 overflow-y-auto p-3 space-y-2 bg-white"
//             style={{
//               maxHeight: 375,
//               minHeight: 160
//             }}
//           >
//             {messages.map((m) => (
//               <MessageBubble key={m.id} role={m.role} content={m.content} />
//             ))}
//             {loading && messages[messages.length -1]?.role === 'assistant' && (
//               <div className="text-xs text-gray-500">Assistant is typing…</div>
//             )}
//             <div ref={scrollRef} />
//           </div>
//           <div className="p-3 border-t flex gap-2 bg-white">
//             <input
//               className="flex-1 border rounded px-3 py-2"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && !loading && send()}
//               placeholder="Type your message…"
//               disabled={loading}
//             />
//             <button
//               onClick={handleEnhance}
//               disabled={loading || !input.trim()}
//               className="bg-purple-600 text-white rounded px-3 py-2 hover:bg-purple-700 disabled:bg-gray-400 transition-colors"
//               title="Enhance Prompt"
//             >
//               ✨
//             </button>
//             <button
//               onClick={send}
//               disabled={loading || !input.trim()}
//               className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
//             >
//               Send
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import { useEffect, useRef, useState } from "react";
import { createSession, sendMessage, enhancePrompt, fetchHistory } from "../api/userApi.js";
import MessageBubble from "./MessageBubble.jsx";

export default function ChatPopup({ open, onClose }) {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("chat_session") || "null");
    } catch {
      return null;
    }
  });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    const loadHistory = async () => {
      if (session?.session_token && messages.length === 0) {
        try {
          const history = await fetchHistory(session.session_token);
          setMessages(history);
        } catch (e) {
          console.error("Failed to load history", e);
        }
      }
    };
    if (open) {
      loadHistory();
    }
  }, [open, session]);

  const start = async () => {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name.trim() || !emailOk) return;
    setLoading(true);
    try {
      const data = await createSession(name.trim(), email.trim());
      setSession(data);
      localStorage.setItem("chat_session", JSON.stringify(data));
    } catch (e) {
      alert("Failed to start session");
    } finally {
      setLoading(false);
    }
  };

  const handleEnhance = async () => {
    if (!input.trim() || loading) return;
    const originalInput = input;
    setInput("✨ Enhancing...");
    setLoading(true);
    try {
      const enhanced = await enhancePrompt(originalInput.trim());
      setInput(enhanced);
    } catch (e) {
      console.error("Failed to enhance prompt", e);
      alert("Could not enhance prompt at this time.");
      setInput(originalInput);
    } finally {
      setLoading(false);
    }
  };

  const send = async () => {
    const text = input.trim();
    if (!text || !session || loading) return;
    const userMessage = { role: "user", content: text, id: Date.now() };
    const assistantPlaceholder = { role: "assistant", content: "", id: Date.now() + 1 };
    setMessages((p) => [...p, userMessage, assistantPlaceholder]);
    setInput("");
    setLoading(true);
    try {
      await sendMessage(session.session_token, text, (chunk) => {
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === assistantPlaceholder.id ? { ...msg, content: msg.content + chunk } : msg
          )
        );
      });
    } catch (e) {
      localStorage.removeItem("chat_session");
      setSession(null);
      alert("Session expired or an error occurred. Please start again.");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[1002] flex items-center justify-center bg-slate-900/20 backdrop-blur-sm p-4 animate-in fade-in duration-500">
      <div className="glass-card rounded-[2.5rem] w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden font-['Outfit'] neon-glow shadow-indigo-500/5">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-xl px-8 py-7 flex items-center justify-between border-b border-slate-200">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-100 shadow-indigo-500/10">
              <span className="text-3xl text-indigo-600">🤖</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">SmartSupport <span className="text-indigo-600 font-light opacity-80 italic">AI</span></h2>
              <p className="text-indigo-600/60 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Intelligence Stream Active</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-12 h-12 bg-slate-50 hover:bg-slate-100 rounded-2xl flex items-center justify-center transition-all duration-300 text-slate-400 hover:text-slate-900 border border-slate-200"
          >
            <span className="text-2xl">✕</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col overflow-hidden bg-slate-50/50">
          {!session ? (
            <div className="p-10 flex-1 flex flex-col justify-center h-full max-w-lg mx-auto w-full">
              <div className="text-center mb-10">
                <h3 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">Establish Connection</h3>
                <p className="text-slate-600 font-medium">Link your session to the neural network</p>
              </div>

              <div className="space-y-5">
                <div className="group">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-4 group-focus-within:text-indigo-600 transition-colors">Digital Identity</label>
                  <input
                    type="text"
                    placeholder="Physical Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-6 py-4.5 rounded-[1.25rem] border border-slate-200 focus:border-indigo-500/30 focus:outline-none bg-white font-bold text-slate-900 placeholder:text-slate-400 transition-all shadow-xl shadow-slate-950/5"
                  />
                </div>
                <div className="group">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-4 group-focus-within:text-indigo-600 transition-colors">Neural Address</label>
                  <input
                    type="email"
                    placeholder="Email Protocol"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-6 py-4.5 rounded-[1.25rem] border border-slate-200 focus:border-indigo-500/30 focus:outline-none bg-white font-bold text-slate-900 placeholder:text-slate-400 transition-all shadow-xl shadow-slate-950/5"
                  />
                </div>
                <button
                  onClick={start}
                  disabled={loading || !name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
                  className="w-full mt-6 bg-indigo-600 text-white rounded-[1.25rem] px-8 py-5 font-black hover:bg-slate-900 transition-all duration-500 text-lg flex items-center justify-center gap-3 shadow-2xl shadow-indigo-600/20 active:scale-95 disabled:opacity-30"
                >
                  {loading ? "Syncing..." : <>Start Transmission <span className="text-xl">⚡</span></>}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mb-8 border border-slate-100 shadow-2xl shadow-indigo-500/10">
                      <span className="text-5xl animate-pulse">🛰️</span>
                    </div>
                    <h4 className="text-2xl font-bold mb-3 text-slate-900">System Ready</h4>
                    <p className="text-slate-600 max-w-[240px] font-medium leading-relaxed">Awaiting your data packet instruction...</p>
                  </div>
                ) : (
                  messages.map((m) => (
                    <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4 duration-500`}>
                      <div className={`max-w-[85%] px-6 py-4 rounded-3xl text-sm font-medium leading-relaxed ${
                        m.role === 'user' 
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                          : 'bg-white border border-slate-100 text-slate-900 shadow-xl shadow-slate-950/5'
                      }`}>
                        {m.content}
                      </div>
                    </div>
                  ))
                )}
                <div ref={scrollRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-slate-200 bg-white/80 backdrop-blur-xl p-8">
                <div className="flex gap-4">
                  <div className="flex-1 relative group">
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          send();
                        }
                      }}
                      placeholder="Enter command query..."
                      disabled={loading}
                      className="w-full px-6 py-5 pr-14 rounded-[1.25rem] border border-slate-200 focus:border-indigo-500/30 focus:outline-none bg-slate-50 text-slate-900 font-medium resize-none transition-all duration-300 min-h-[68px] max-h-[160px] shadow-inner"
                      rows={1}
                    />
                    <button
                      onClick={handleEnhance}
                      disabled={loading || !input.trim()}
                      className="absolute right-5 top-5 text-indigo-600/50 hover:text-indigo-600 disabled:opacity-20 transition-all hover:scale-125"
                      title="Neural Enhancement"
                    >
                      <span className="text-xl italic">✨</span>
                    </button>
                  </div>
                  <button
                    onClick={send}
                    disabled={loading || !input.trim()}
                    className="w-16 h-16 bg-slate-900 text-white rounded-[1.25rem] flex items-center justify-center disabled:opacity-20 transition-all duration-500 shadow-2xl hover:bg-indigo-600 shadow-slate-900/20 transition-all"
                  >
                    <span className="text-3xl font-bold">{loading ? "..." : "↑"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>


    </div>
  );
}


