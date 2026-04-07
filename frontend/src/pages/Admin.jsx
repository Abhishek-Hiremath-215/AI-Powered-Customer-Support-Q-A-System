// import { useEffect, useState, useCallback } from "react";
// import {
//   listUsers,
//   userSessions,
//   sessionMessages,
//   uploadFile,
//   addUrl,
//   addQA,
//   getQAs,
//   deleteQA,
//   getFiles,
//   getUrls,
// } from "../api/adminApi.js"; // <-- FIXED: Added .js extension to resolve import error
// import { useNavigate } from "react-router-dom";

// export default function Admin() {
//   const navigate = useNavigate();
//   const [token] = useState(() => localStorage.getItem("admin_token") || "");
//   const [users, setUsers] = useState([]);
//   const [selUser, setSelUser] = useState(null);
//   const [sessions, setSessions] = useState([]);
//   const [selSession, setSelSession] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [file, setFile] = useState(null);
//   const [url, setUrl] = useState("");
//   const [error, setError] = useState("");
  
//   // Data Source States
//   const [qas, setQAs] = useState([]);
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [addedUrls, setAddedUrls] = useState([]);

//   const [newQuestion, setNewQuestion] = useState("");
//   const [newAnswer, setNewAnswer] = useState("");
//   const [isAddingQA, setIsAddingQA] = useState(false);

//   const formatTimestamp = (timestamp) => {
//     return new Date(timestamp).toLocaleString("en-IN", {
//       timeZone: "Asia/Kolkata",
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });
//   };
  
//   const fetchData = useCallback(() => {
//     if (!token) return;
//     Promise.all([
//       listUsers(token),
//       getQAs(token),
//       getFiles(token),
//       getUrls(token),
//     ])
//       .then(([usersData, qasData, filesData, urlsData]) => {
//         setUsers(usersData);
//         setQAs(qasData);
//         setUploadedFiles(filesData);
//         setAddedUrls(urlsData);
//       })
//       .catch((err) => {
//         console.error("❌ Failed to load data:", err.message);
//         setError("Unauthorized or failed to load data. Please log in again.");
//         localStorage.removeItem("admin_token");
//         setTimeout(() => navigate("/admin/login"), 1500);
//       });
//   }, [token, navigate]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const loadSessions = async (u) => {
//     setSelUser(u);
//     setSelSession(null);
//     setMessages([]);
//     try {
//       const s = await userSessions(u.id, token);
//       setSessions(s);
//     } catch (err) {
//       console.error("❌ Failed to load sessions:", err.message);
//       setError("Failed to fetch sessions");
//     }
//   };

//   const loadMessages = async (s) => {
//     setSelSession(s);
//     try {
//       const m = await sessionMessages(s.id, token);
//       setMessages(m);
//     } catch (err) {
//       console.error("❌ Failed to load messages:", err.message);
//       setError("Failed to fetch messages");
//     }
//   };

//   const handleAddQA = async () => {
//     if (!newQuestion.trim() || !newAnswer.trim()) return;
//     setIsAddingQA(true);
//     try {
//       await addQA({ question: newQuestion.trim(), answer: newAnswer.trim() }, token);
//       setNewQuestion("");
//       setNewAnswer("");
//       alert("✅ Q&A added successfully");
//       fetchData(); // Refresh all data
//     } catch (err) {
//       alert("Failed to add Q&A: " + err.message);
//     } finally {
//       setIsAddingQA(false);
//     }
//   };

//   const handleDeleteQA = async (qaId) => {
//     if (!window.confirm("Are you sure you want to delete this Q&A?")) return;
//     try {
//       await deleteQA(qaId, token);
//       alert("✅ Q&A deleted successfully");
//       fetchData(); // Refresh all data
//     } catch (err) {
//       alert("Failed to delete Q&A: " + err.message);
//     }
//   };

//   const onUpload = async () => {
//     if (!file) return;
//     try {
//       await uploadFile(file, token);
//       alert("✅ File ingested successfully");
//       setFile(null);
//       document.querySelector('input[type="file"]').value = ""; // Clear file input
//       fetchData(); // Refresh all data
//     } catch (err) {
//       alert("Upload failed: " + err.message);
//     }
//   };

//   const onAddUrl = async () => {
//     if (!url.trim()) return;
//     try {
//       await addUrl(url.trim(), token);
//       alert("✅ URL ingested successfully");
//       setUrl("");
//       fetchData(); // Refresh all data
//     } catch (err) {
//       alert("Failed to add URL: " + err.message);
//     }
//   };

//   if (!token) {
//      return (
//       <div className="p-6 flex flex-col items-center justify-center min-h-screen">
//         <div className="bg-white rounded-lg shadow-lg p-8 text-center">
//           <h1 className="text-2xl font-bold mb-4">SmartSupport AI Admin Panel</h1>
//           <p className="mb-6 text-gray-600">❌ Authentication required to access admin panel</p>
//           <button
//             onClick={() => navigate("/admin/login")}
//             className="bg-blue-600 text-white rounded px-6 py-3 hover:bg-blue-700 transition-colors"
//           >
//             Go to Login
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-4 min-h-screen bg-gray-50">
//       <div className="mb-6">
//         <h1 className="text-3xl font-bold text-gray-800">SmartSupport AI Admin Dashboard</h1>
//         <p className="text-gray-600 mt-2">Manage customer sessions and knowledge base sources</p>
//       </div>

//       {error && (
//         <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
//           <strong>Error:</strong> {error}
//         </div>
//       )}

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Users Panel */}
//         <div className="bg-white border rounded-lg p-4 shadow-sm">
//           <div className="flex items-center justify-between mb-3">
//             <h2 className="text-lg font-semibold text-gray-800">👥 Users</h2>
//             <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">
//               {users.length} total
//             </span>
//           </div>
//           <div className="space-y-2 max-h-[70vh] overflow-y-auto">
//             {users.length === 0 ? (
//               <p className="text-gray-500 text-center py-4">No customers found</p>
//             ) : (
//               users.map((u) => (
//                 <button
//                   key={u.id}
//                   onClick={() => loadSessions(u)}
//                   className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
//                     selUser?.id === u.id 
//                       ? "bg-blue-100 border-blue-300 border" 
//                       : "hover:bg-gray-50 border border-transparent"
//                   }`}
//                 >
//                   <div className="font-medium text-gray-900">{u.name}</div>
//                   <div className="text-sm text-gray-600">{u.email}</div>
//                 </button>
//               ))
//             )}
//           </div>
//         </div>

//         {/* Sessions Panel */}
//         <div className="bg-white border rounded-lg p-4 shadow-sm">
//           <div className="flex items-center justify-between mb-3">
//             <h2 className="text-lg font-semibold text-gray-800">💬 Chat Sessions</h2>
//             {selUser && (
//               <span className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded">
//                 {sessions.length} sessions
//               </span>
//             )}
//           </div>
//           <div className="space-y-2 max-h-[70vh] overflow-y-auto">
//             {!selUser ? (
//               <p className="text-gray-500 text-center py-4">Select a customer to view sessions</p>
//             ) : sessions.length === 0 ? (
//               <p className="text-gray-500 text-center py-4">No sessions found</p>
//             ) : (
//               sessions.map((s) => (
//                 <button
//                   key={s.id}
//                   onClick={() => loadMessages(s)}
//                   className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
//                     selSession?.id === s.id 
//                       ? "bg-green-100 border-green-300 border" 
//                       : "hover:bg-gray-50 border border-transparent"
//                   }`}
//                 >
//                   <div className="font-mono text-sm font-medium">
//                     #{s.session_token.slice(0, 8)}
//                   </div>
//                   <div className="text-xs text-gray-600">
//                     {formatTimestamp(s.created_at)}
//                   </div>
//                 </button>
//               ))
//             )}
//           </div>
//         </div>

//         {/* Messages Panel */}
//         <div className="bg-white border rounded-lg p-4 shadow-sm">
//           <div className="flex items-center justify-between mb-3">
//             <h2 className="text-lg font-semibold text-gray-800">💭 Session Messages</h2>
//             {selSession && (
//               <span className="bg-purple-100 text-purple-800 text-sm px-2 py-1 rounded">
//                 {messages.length} messages
//               </span>
//             )}
//           </div>
//           <div className="bg-gray-50 border rounded-lg p-3 max-h-[60vh] overflow-y-auto mb-4">
//             {!selSession ? (
//               <div className="text-center py-8">
//                 <div className="text-gray-400 mb-2">💬</div>
//                 <p className="text-gray-500">Select a session to view messages</p>
//               </div>
//             ) : messages.length === 0 ? (
//               <div className="text-center py-8">
//                 <div className="text-gray-400 mb-2">📭</div>
//                 <p className="text-gray-500">No messages in this session</p>
//               </div>
//             ) : (
//               messages.map((m) => (
//                 <div key={m.id} className={`mb-3 p-2 rounded ${
//                   m.role === 'user' 
//                     ? 'bg-blue-100 border-l-4 border-blue-400' 
//                     : 'bg-white border-l-4 border-green-400'
//                 }`}>
//                   <div className="text-xs font-semibold mb-1">
//                     {m.role === 'user' ? '👤 Customer' : '🤖 AI Bot'}
//                   </div>
//                   <div className="text-sm">{m.content}</div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
      
//       {/* Knowledge Base Sources - Full Width */}
//       <div className="mt-6 bg-white border rounded-lg p-6 shadow-sm">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">📚 Knowledge Base Sources</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* File & URL Ingestion */}
//           <div>
//             <div className="mb-4 p-4 bg-gray-50 rounded-lg border">
//               <h4 className="font-semibold mb-3 text-sm text-gray-700">📄 Upload Document</h4>
//               <div className="flex flex-col gap-2">
//                 <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="text-sm border rounded p-1 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
//                 <button onClick={onUpload} disabled={!file} className="bg-blue-600 text-white rounded px-3 py-2 text-sm hover:bg-blue-700 disabled:bg-gray-400">Upload File</button>
//               </div>
//             </div>
//             <div className="p-4 bg-gray-50 rounded-lg border">
//               <h4 className="font-semibold mb-3 text-sm text-gray-700">🔗 Add Web Content</h4>
//               <div className="flex flex-col gap-2">
//                 <input placeholder="https://example.com/page" value={url} onChange={(e) => setUrl(e.target.value)} className="border rounded px-3 py-2 text-sm" />
//                 <button onClick={onAddUrl} disabled={!url.trim()} className="bg-green-600 text-white rounded px-3 py-2 text-sm hover:bg-green-700 disabled:bg-gray-400">Add URL</button>
//               </div>
//             </div>
//           </div>
//           {/* Uploaded Sources Display */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="border rounded-lg p-3 bg-white">
//               <h4 className="font-semibold text-sm mb-2">Ingested Files ({uploadedFiles.length})</h4>
//               <div className="max-h-40 overflow-y-auto space-y-1 pr-2">
//                 {uploadedFiles.length > 0 ? (
//                   uploadedFiles.map(f => <div key={f.id} className="text-xs truncate bg-gray-50 p-1 rounded" title={f.source}>📄 {f.source}</div>)
//                 ) : <div className="text-xs text-gray-400 text-center py-4">No files uploaded yet.</div>}
//               </div>
//             </div>
//             <div className="border rounded-lg p-3 bg-white">
//               <h4 className="font-semibold text-sm mb-2">Ingested URLs ({addedUrls.length})</h4>
//               <div className="max-h-40 overflow-y-auto space-y-1 pr-2">
//                 {addedUrls.length > 0 ? (
//                   addedUrls.map(u => <div key={u.id} className="text-xs truncate bg-gray-50 p-1 rounded" title={u.source}>🔗 {u.source}</div>)
//                 ) : <div className="text-xs text-gray-400 text-center py-4">No URLs added yet.</div>}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Q&A Management Section - Full Width */}
//       <div className="mt-6 bg-white border rounded-lg p-6 shadow-sm">
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-bold text-gray-800">❓ Question & Answer Management</h2>
//           <span className="bg-indigo-100 text-indigo-800 text-sm px-3 py-1 rounded">
//             {qas.length} Q&A pairs
//           </span>
//         </div>

//         {/* Add New Q&A Form */}
//         <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
//           <h3 className="font-semibold mb-3 text-indigo-800">➕ Add New Q&A Pair</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 ❓ Question
//               </label>
//               <textarea
//                 value={newQuestion}
//                 onChange={(e) => setNewQuestion(e.target.value)}
//                 placeholder="Enter the customer question..."
//                 className="w-full border rounded px-3 py-2 text-sm min-h-[100px] resize-none"
//                 rows={4}
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 ✅ Answer
//               </label>
//               <textarea
//                 value={newAnswer}
//                 onChange={(e) => setNewAnswer(e.target.value)}
//                 placeholder="Enter the AI bot response..."
//                 className="w-full border rounded px-3 py-2 text-sm min-h-[100px] resize-none"
//                 rows={4}
//               />
//             </div>
//           </div>
//           <div className="mt-4 flex justify-end">
//             <button
//               onClick={handleAddQA}
//               disabled={!newQuestion.trim() || !newAnswer.trim() || isAddingQA}
//               className="bg-indigo-600 text-white rounded px-6 py-2 hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
//             >
//               {isAddingQA ? '⏳ Adding...' : '➕ Add Q&A Pair'}
//             </button>
//           </div>
//         </div>

//         {/* Existing Q&A List */}
//         <div className="space-y-4 max-h-[50vh] overflow-y-auto">
//           {qas.length === 0 ? (
//             <div className="text-center py-12">
//               <div className="text-gray-400 mb-4 text-4xl">❓</div>
//               <p className="text-gray-500 text-lg">No Q&A pairs added yet</p>
//               <p className="text-gray-400 text-sm">Add your first question and answer above</p>
//             </div>
//           ) : (
//             qas.map((qa, index) => (
//               <div key={qa.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
//                 <div className="flex justify-between items-start mb-3">
//                   <span className="bg-gray-100 text-gray-800 text-xs font-bold px-2 py-1 rounded">
//                     Q&A #{index + 1}
//                   </span>
//                   <button
//                     onClick={() => handleDeleteQA(qa.id)}
//                     className="text-red-500 hover:text-red-700 text-sm"
//                     title="Delete Q&A"
//                   >
//                     🗑️ Delete
//                   </button>
//                 </div>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r">
//                     <div className="text-xs font-bold text-blue-600 mb-2">❓ QUESTION</div>
//                     <div className="text-sm text-gray-800 whitespace-pre-wrap">
//                       {qa.question}
//                     </div>
//                   </div>
                  
//                   <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded-r">
//                     <div className="text-xs font-bold text-green-600 mb-2">✅ ANSWER</div>
//                     <div className="text-sm text-gray-800 whitespace-pre-wrap">
//                       {qa.answer}
//                     </div>
//                   </div>
//                 </div>

//                 {qa.created_at && (
//                   <div className="mt-3 text-xs text-gray-500">
//                     Created: {formatTimestamp(qa.created_at)}
//                   </div>
//                 )}
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



import { useEffect, useState, useCallback } from "react";
import {
  listUsers,
  userSessions,
  sessionMessages,
  uploadFile,
  addUrl,
  addQA,
  getQAs,
  deleteQA,
  getFiles,
  getUrls,
} from "../api/adminApi.js";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();
  const [token] = useState(() => localStorage.getItem("admin_token") || "");
  const [users, setUsers] = useState([]);
  const [selUser, setSelUser] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [selSession, setSelSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  
  // Data Source States
  const [qas, setQAs] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [addedUrls, setAddedUrls] = useState([]);

  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [isAddingQA, setIsAddingQA] = useState(false);

  // Active section state for sidebar navigation
  const [activeSection, setActiveSection] = useState("users");

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };
  
  const fetchData = useCallback(() => {
    if (!token) return;
    Promise.all([
      listUsers(token),
      getQAs(token),
      getFiles(token),
      getUrls(token),
    ])
      .then(([usersData, qasData, filesData, urlsData]) => {
        setUsers(usersData);
        setQAs(qasData);
        setUploadedFiles(filesData);
        setAddedUrls(urlsData);
      })
      .catch((err) => {
        console.error("❌ Failed to load data:", err.message);
        setError("Unauthorized or failed to load data. Please log in again.");
        localStorage.removeItem("admin_token");
        setTimeout(() => navigate("/admin/login"), 1500);
      });
  }, [token, navigate]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const loadSessions = async (u) => {
    setSelUser(u);
    setSelSession(null);
    setMessages([]);
    try {
      const s = await userSessions(u.id, token);
      setSessions(s);
    } catch (err) {
      console.error("❌ Failed to load sessions:", err.message);
      setError("Failed to fetch sessions");
    }
  };

  const loadMessages = async (s) => {
    setSelSession(s);
    try {
      const m = await sessionMessages(s.id, token);
      setMessages(m);
    } catch (err) {
      console.error("❌ Failed to load messages:", err.message);
      setError("Failed to fetch messages");
    }
  };

  const handleAddQA = async () => {
    if (!newQuestion.trim() || !newAnswer.trim()) return;
    setIsAddingQA(true);
    try {
      await addQA({ question: newQuestion.trim(), answer: newAnswer.trim() }, token);
      setNewQuestion("");
      setNewAnswer("");
      alert("✅ Q&A added successfully");
      fetchData();
    } catch (err) {
      alert("Failed to add Q&A: " + err.message);
    } finally {
      setIsAddingQA(false);
    }
  };

  const handleDeleteQA = async (qaId) => {
    if (!window.confirm("Are you sure you want to delete this Q&A?")) return;
    try {
      await deleteQA(qaId, token);
      alert("✅ Q&A deleted successfully");
      fetchData();
    } catch (err) {
      alert("Failed to delete Q&A: " + err.message);
    }
  };

  const onUpload = async () => {
    if (!file) return;
    try {
      await uploadFile(file, token);
      alert("✅ File ingested successfully");
      setFile(null);
      document.querySelector('input[type="file"]').value = "";
      fetchData();
    } catch (err) {
      alert("Upload failed: " + err.message);
    }
  };

  const onAddUrl = async () => {
    if (!url.trim()) return;
    try {
      await addUrl(url.trim(), token);
      alert("✅ URL ingested successfully");
      setUrl("");
      fetchData();
    } catch (err) {
      alert("Failed to add URL: " + err.message);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-['Outfit']">
        <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] shadow-2xl p-16 max-w-lg w-full text-center border border-slate-200 neon-glow shadow-indigo-500/5">
          <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-xl shadow-indigo-500/10">
            <span className="text-5xl">🔐</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Executive Vault</h1>
          <p className="text-slate-400 font-black uppercase tracking-[0.2em] mb-12 text-xs">Biometric/Token Authorization Required</p>
          
          <div className="bg-slate-50 rounded-2xl p-8 mb-12 border border-slate-100 text-left">
            <h3 className="text-slate-900 font-bold mb-2 flex items-center gap-2">
              <span className="text-indigo-600">●</span> Intelligence Access
            </h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              This terminal is restricted to level-4 administrative entities. Any unauthorized entry attempts are logged to the neural core.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/login")}
            className="w-full bg-slate-900 text-white rounded-[1.25rem] px-10 py-5 font-black uppercase tracking-[0.2em] text-xs hover:bg-indigo-600 shadow-2xl shadow-slate-900/10 hover:shadow-indigo-500/20 transition-all duration-500 active:scale-[0.98]"
          >
            Initiate Authorization Stream
          </button>
        </div>
      </div>
    );
  }

  const sidebarItems = [
    { id: "overview", icon: "📊", label: "Overview", section: "overview" },
    { id: "users", icon: "👥", label: "Users & Sessions", section: "users" },
    { id: "knowledge", icon: "📚", label: "Knowledge Base", section: "knowledge" },
    { id: "qa", icon: "❓", label: "Q&A Management", section: "qa" },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-['Outfit'] text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-slate-200 shadow-2xl flex flex-col z-20">
        {/* Logo/Brand */}
        <div className="p-10 border-b border-slate-200 bg-slate-50/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="text-white text-xl">🤖</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              SmartSupport <span className="text-indigo-600 font-light italic text-xl">AI</span>
            </h1>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-extrabold">Executive Control Panel</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.section)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
                activeSection === item.section
                  ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/20 translate-x-1"
                  : "text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-bold text-sm tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>


        {/* Footer */}
        <div className="p-6 border-t border-white/5">
          <button
            onClick={() => {
              localStorage.removeItem("admin_token");
              navigate("/admin/login");
            }}
            className="w-full flex items-center gap-3 px-5 py-3 rounded-2xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all font-bold text-sm"
          >
            <span className="text-xl">🚪</span>
            <span>Logout Signal</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50">
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-10 px-10 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 tracking-tight">
                {activeSection === "overview" && "System Overview"}
                {activeSection === "users" && "Intelligence Feed"}
                {activeSection === "knowledge" && "Neural Core"}
                {activeSection === "qa" && "Knowledge Graph"}
              </h2>
              <p className="text-sm text-slate-500 mt-2 font-black uppercase tracking-[0.2em]">
                {activeSection === "overview" && "Real-time performance metrics"}
                {activeSection === "users" && "Active user sessions and neural logs"}
                {activeSection === "knowledge" && "Manage data ingestion sources"}
                {activeSection === "qa" && "Configure response patterns"}
              </p>
            </div>
            <button
              onClick={fetchData}
              className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10 active:scale-95"
            >
              <span>🔄 Sync Nodes</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8">
          {error && (
            <div className="mb-8 bg-rose-50 border-l-4 border-rose-500 rounded-2xl px-8 py-6 shadow-xl shadow-rose-100/50 animate-in slide-in-from-top duration-500">
              <div className="flex items-center">
                <span className="text-rose-500 mr-4 text-3xl">🚫</span>
                <div>
                  <p className="font-bold text-rose-700">System Interruption</p>
                  <p className="text-rose-600/80 text-sm font-medium">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Overview Section */}
          {activeSection === "overview" && (
            <div className="space-y-12">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="glass-card rounded-[2.5rem] p-8 group hover:scale-[1.02] transition-all duration-300 neon-glow shadow-indigo-500/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Total Users</p>
                      <p className="text-4xl font-bold text-slate-900 tracking-tighter">{users.length}</p>
                    </div>
                    <div className="w-16 h-16 bg-white text-indigo-600 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500 shadow-lg">
                      <span className="text-3xl">👥</span>
                    </div>
                  </div>
                </div>
                
                <div className="glass-card rounded-[2.5rem] p-8 group hover:scale-[1.02] transition-all duration-300 neon-glow shadow-indigo-500/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Neural Pairs</p>
                      <p className="text-4xl font-bold text-slate-900 tracking-tighter">{qas.length}</p>
                    </div>
                    <div className="w-16 h-16 bg-white text-emerald-600 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500 shadow-lg">
                      <span className="text-3xl">🧠</span>
                    </div>
                  </div>
                </div>
                
                <div className="glass-card rounded-[2.5rem] p-8 group hover:scale-[1.02] transition-all duration-300 neon-glow shadow-indigo-500/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Data Ingested</p>
                      <p className="text-4xl font-bold text-slate-900 tracking-tighter">{uploadedFiles.length}</p>
                    </div>
                    <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shadow-lg">
                      <span className="text-3xl">📄</span>
                    </div>
                  </div>
                </div>
                
                <div className="glass-card rounded-[2.5rem] p-8 group hover:scale-[1.02] transition-all duration-300 neon-glow shadow-indigo-500/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Web Protocols</p>
                      <p className="text-4xl font-bold text-slate-900 tracking-tighter">{addedUrls.length}</p>
                    </div>
                    <div className="w-16 h-16 bg-white text-amber-600 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-500 shadow-lg">
                      <span className="text-3xl">🌐</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="glass-card rounded-[3rem] border-slate-200 p-12 shadow-indigo-500/5">
                <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">System Access Points</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <button
                    onClick={() => setActiveSection("users")}
                    className="flex items-center gap-5 p-7 rounded-[2rem] bg-white hover:bg-indigo-600 group transition-all duration-500 border border-slate-200 shadow-xl shadow-slate-950/5"
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform">👥</span>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 group-hover:text-white transition-colors">Users & Sessions</p>
                      <p className="text-xs text-slate-500 group-hover:text-indigo-100 transition-colors">Manage active neural logs</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveSection("knowledge")}
                    className="flex items-center gap-5 p-7 rounded-[2rem] bg-white hover:bg-blue-600 group transition-all duration-500 border border-slate-200 shadow-xl shadow-slate-950/5"
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform">📚</span>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 group-hover:text-white transition-colors">Neural Core</p>
                      <p className="text-xs text-slate-500 group-hover:text-blue-100 transition-colors">Ingest external datasets</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveSection("qa")}
                    className="flex items-center gap-5 p-7 rounded-[2rem] bg-white hover:bg-purple-600 group transition-all duration-500 border border-slate-200 shadow-xl shadow-slate-950/5"
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform">❓</span>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 group-hover:text-white transition-colors">Knowledge Graph</p>
                      <p className="text-xs text-slate-500 group-hover:text-purple-100 transition-colors">Response pattern logic</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Users & Sessions Section */}
          {activeSection === "users" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Users Panel */}
              <div className="glass-card rounded-[2.5rem] overflow-hidden neon-glow shadow-indigo-500/5 flex flex-col h-[75vh]">
                <div className="bg-white/80 backdrop-blur-xl px-8 py-6 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="text-slate-900 font-bold flex items-center gap-3">
                    <span className="text-xl">👥</span> Intelligence Feed
                  </h3>
                  <span className="bg-indigo-50 text-indigo-600 text-[10px] font-black px-4 py-2 rounded-full border border-indigo-100 uppercase tracking-widest">
                    {users.length} Nodes
                  </span>
                </div>
                <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-slate-50/20">
                  {users.length === 0 ? (
                    <div className="text-center py-20">
                      <span className="text-6xl mb-6 block opacity-10">👤</span>
                      <p className="text-slate-500 font-medium">Neural network empty</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {users.map((u) => (
                        <button
                          key={u.id}
                          onClick={() => loadSessions(u)}
                          className={`w-full text-left px-6 py-5 rounded-3xl transition-all duration-300 group relative overflow-hidden ${
                            selUser?.id === u.id
                              ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/20"
                              : "bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 shadow-sm"
                          }`}
                        >
                          <div className={`font-bold text-sm ${selUser?.id === u.id ? "text-white" : "text-slate-900"}`}>{u.name}</div>
                          <div className={`text-xs mt-1 font-medium ${selUser?.id === u.id ? "text-indigo-100" : "text-slate-500"}`}>{u.email}</div>
                          {selUser?.id === u.id && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xl font-bold">→</div>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Sessions Panel */}
              <div className="glass-card rounded-[2.5rem] overflow-hidden neon-glow shadow-indigo-500/5 flex flex-col h-[75vh]">
                <div className="bg-white/80 backdrop-blur-xl px-8 py-6 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="text-slate-900 font-bold flex items-center gap-3">
                    <span className="text-xl">💬</span> Activity Logs
                  </h3>
                  {selUser && (
                    <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-4 py-2 rounded-full border border-emerald-100 uppercase tracking-widest">
                      {sessions.length} Streams
                    </span>
                  )}
                </div>
                <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-slate-50/20">
                  {!selUser ? (
                    <div className="text-center py-20">
                      <span className="text-6xl mb-6 block opacity-10">🛰️</span>
                      <p className="text-slate-500 font-medium">Select identity node</p>
                    </div>
                  ) : sessions.length === 0 ? (
                    <div className="text-center py-20">
                      <span className="text-6xl mb-6 block opacity-10">📭</span>
                      <p className="text-slate-500 font-medium">No transmission history</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {sessions.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => loadMessages(s)}
                          className={`w-full text-left px-6 py-5 rounded-3xl transition-all duration-300 group relative overflow-hidden ${
                            selSession?.id === s.id
                              ? "bg-emerald-600 text-white shadow-xl shadow-emerald-500/20"
                              : "bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 shadow-sm"
                          }`}
                        >
                          <div className={`font-mono text-[10px] font-black uppercase tracking-widest ${selSession?.id === s.id ? "text-white" : "text-emerald-600"}`}>
                            Stream #{s.session_token.slice(0, 12)}
                          </div>
                          <div className={`text-xs mt-2 font-bold ${selSession?.id === s.id ? "text-emerald-50" : "text-slate-500"}`}>
                            {formatTimestamp(s.created_at)}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Messages Panel */}
              <div className="glass-card rounded-[2.5rem] overflow-hidden neon-glow shadow-indigo-500/5 flex flex-col h-[75vh]">
                <div className="bg-white/80 backdrop-blur-xl px-8 py-6 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="text-slate-900 font-bold flex items-center gap-3">
                    <span className="text-xl">💭</span> Neural Output
                  </h3>
                  {selSession && (
                    <span className="bg-blue-50 text-blue-600 text-[10px] font-black px-4 py-2 rounded-full border border-blue-100 uppercase tracking-widest">
                      {messages.length} Packets
                    </span>
                  )}
                </div>
                <div className="p-8 overflow-y-auto custom-scrollbar flex-1 bg-slate-50/40">
                  {!selSession ? (
                    <div className="text-center py-20">
                      <span className="text-6xl mb-6 block opacity-10">🧠</span>
                      <p className="text-slate-500 font-medium">Select stream packet</p>
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="text-center py-20">
                      <span className="text-6xl mb-6 block opacity-10">📭</span>
                      <p className="text-slate-500 font-medium">Packet stream empty</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {messages.map((m) => (
                        <div
                          key={m.id}
                          className={`p-6 rounded-[2rem] border animate-in slide-in-from-bottom-2 duration-300 ${
                            m.role === "user"
                              ? "bg-indigo-600/10 border-indigo-500/20 text-indigo-100"
                              : "bg-slate-900 border-white/5 text-slate-200 shadow-xl"
                          }`}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-lg">{m.role === "user" ? "👤" : "🤖"}</span>
                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${m.role === "user" ? "text-indigo-600" : "text-emerald-600"}`}>
                              {m.role === "user" ? "Input Source" : "AI Core Output"}
                            </span>
                          </div>
                          <div className="text-sm leading-relaxed font-medium">{m.content}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Knowledge Base Section */}
          {activeSection === "knowledge" && (
            <div className="glass-card rounded-[3rem] p-12 neon-glow">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Upload Section */}
                <div className="space-y-8">
                  <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 shadow-inner group">
                    <div className="flex items-center mb-8">
                      <span className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 text-3xl mr-5 border border-slate-100 shadow-lg">
                        📄
                      </span>
                      <h4 className="text-xl font-bold text-slate-900 tracking-tight">Data Ingestion Protocol</h4>
                    </div>
                    <div className="relative">
                      <input
                        type="file"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="w-full text-sm border border-slate-200 rounded-2xl p-4 bg-white text-slate-600 file:mr-6 file:py-3 file:px-8 file:rounded-xl file:border-0 file:text-xs file:font-black file:uppercase file:tracking-widest file:bg-blue-600 file:text-white hover:file:bg-slate-900 hover:file:text-white file:cursor-pointer transition-all hover:border-blue-500/30"
                      />
                    </div>
                    <button
                      onClick={onUpload}
                      disabled={!file}
                      className="w-full mt-6 bg-blue-600 text-white rounded-2xl px-6 py-4.5 font-black uppercase tracking-widest text-xs hover:bg-slate-900 disabled:opacity-20 transition-all duration-500 shadow-xl shadow-blue-500/10 active:scale-95"
                    >
                      {file ? "Execute Sync" : "Awaiting File Selection"}
                    </button>
                  </div>

                  <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 shadow-inner group">
                    <div className="flex items-center mb-8">
                      <span className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-600 text-3xl mr-5 border border-slate-100 shadow-lg">
                        🔗
                      </span>
                      <h4 className="text-xl font-bold text-slate-900 tracking-tight">Stream Web Component</h4>
                    </div>
                    <input
                      type="url"
                      placeholder="Transmission Source URL..."
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="w-full border border-slate-200 rounded-2xl px-6 py-4.5 text-sm bg-white text-slate-900 placeholder:text-slate-400 focus:border-emerald-500/30 focus:outline-none transition-all font-medium"
                    />
                    <button
                      onClick={onAddUrl}
                      disabled={!url.trim()}
                      className="w-full mt-6 bg-emerald-600 text-white rounded-2xl px-6 py-4.5 font-black uppercase tracking-widest text-xs hover:bg-slate-900 disabled:opacity-20 transition-all duration-500 shadow-xl shadow-emerald-500/10 active:scale-95"
                    >
                      {url.trim() ? "Add Stream" : "URL Required"}
                    </button>
                  </div>
                </div>

                {/* Sources Display */}
                <div className="grid grid-cols-1 gap-8">
                  <div className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 flex flex-col h-[600px]">
                    <div className="flex items-center justify-between mb-8 px-2">
                      <h4 className="font-black text-[10px] text-slate-400 uppercase tracking-[0.3em]">Knowledge Lattice</h4>
                      <div className="flex gap-3">
                         <span className="bg-blue-50 text-blue-600 text-[10px] font-black px-4 py-2 rounded-full border border-blue-100 uppercase tracking-widest">
                          {uploadedFiles.length} Files
                        </span>
                        <span className="bg-amber-50 text-amber-600 text-[10px] font-black px-4 py-2 rounded-full border border-amber-100 uppercase tracking-widest">
                          {addedUrls.length} URLs
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
                      {[...uploadedFiles.map(f => ({...f, type: 'file'})), ...addedUrls.map(u => ({...u, type: 'url'}))].length > 0 ? (
                        [...uploadedFiles.map(f => ({...f, type: 'file'})), ...addedUrls.map(u => ({...u, type: 'url'}))].map((item) => (
                          <div
                            key={item.id}
                            className="text-xs bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between group hover:border-indigo-500/30 transition-all cursor-default shadow-lg shadow-slate-950/5"
                          >
                            <div className="flex items-center gap-4 truncate mr-4">
                              <span className="text-lg opacity-40">{item.type === 'file' ? '📄' : '🔗'}</span>
                              <span className="text-slate-900 font-bold truncate">{item.source}</span>
                            </div>
                            <span className={`text-[9px] font-black px-3 py-1 rounded-md uppercase tracking-widest ${item.type === 'file' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
                              {item.type}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center opacity-20">
                          <span className="text-7xl block mb-6">🛰️</span>
                          <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Awaiting Ingestion</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Q&A Management Section */}
          {/* Q&A Management Section */}
          {activeSection === "qa" && (
            <div className="glass-card rounded-[3rem] p-12 neon-glow">
              {/* Add New Q&A */}
              <div className="bg-slate-50 rounded-[2.5rem] p-10 mb-12 border border-slate-100 shadow-inner">
                <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-4">
                  <span className="text-2xl">➕</span> Response Pattern Logic
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="group">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-2 group-focus-within:text-indigo-600 transition-colors">
                      Input Trigger (Question)
                    </label>
                    <textarea
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      placeholder="Transmission pattern to match..."
                      className="w-full border border-slate-200 rounded-3xl px-6 py-5 text-sm min-h-[160px] resize-none focus:border-indigo-500/30 focus:outline-none bg-white text-slate-900 font-medium shadow-xl shadow-slate-950/5"
                      rows={5}
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-2 group-focus-within:text-emerald-600 transition-colors">
                      Neural Response (Answer)
                    </label>
                    <textarea
                      value={newAnswer}
                      onChange={(e) => setNewAnswer(e.target.value)}
                      placeholder="AI Core response packet..."
                      className="w-full border border-slate-200 rounded-3xl px-6 py-5 text-sm min-h-[160px] resize-none focus:border-emerald-500/30 focus:outline-none bg-white text-slate-900 font-medium shadow-xl shadow-slate-950/5"
                      rows={5}
                    />
                  </div>
                </div>
                <div className="mt-8 flex justify-end">
                  <button
                    onClick={handleAddQA}
                    disabled={!newQuestion.trim() || !newAnswer.trim() || isAddingQA}
                    className="bg-slate-900 text-white rounded-2xl px-12 py-4.5 font-black uppercase tracking-widest text-xs hover:bg-indigo-600 transition-all duration-500 shadow-2xl active:scale-95"
                  >
                    {isAddingQA ? "Syncing..." : "Execute Definition"}
                  </button>
                </div>
              </div>

              {/* Existing Q&A List */}
              <div className="space-y-6 max-h-[800px] overflow-y-auto custom-scrollbar pr-4">
                {qas.length === 0 ? (
                  <div className="text-center py-20 opacity-20">
                    <span className="text-8xl block mb-6">❓</span>
                    <p className="text-sm font-black uppercase tracking-[0.3em] text-slate-500">Knowledge Graph Empty</p>
                  </div>
                ) : (
                  qas.map((qa, index) => (
                    <div
                      key={qa.id}
                      className="bg-white rounded-[2.5rem] p-10 border border-slate-100 hover:border-indigo-500/20 transition-all duration-500 group shadow-xl shadow-slate-950/5"
                    >
                      <div className="flex justify-between items-center mb-8">
                        <span className="bg-slate-50 text-slate-500 text-[10px] font-black px-5 py-2.5 rounded-full border border-slate-200 uppercase tracking-widest">
                          Logic Pair #{index + 1}
                        </span>
                        <button
                          onClick={() => handleDeleteQA(qa.id)}
                          className="text-rose-600/60 hover:text-rose-600 hover:bg-rose-50 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                        >
                          Erase Node
                        </button>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 group-hover:border-indigo-500/10 transition-colors">
                          <div className="text-[10px] font-black text-indigo-600 mb-4 uppercase tracking-[0.2em] opacity-60">Trigger</div>
                          <div className="text-sm text-slate-900 leading-relaxed font-bold">
                            "{qa.question}"
                          </div>
                        </div>

                        <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 group-hover:border-emerald-500/10 transition-colors">
                          <div className="text-[10px] font-black text-emerald-600 mb-4 uppercase tracking-[0.2em] opacity-60">Output</div>
                          <div className="text-sm text-slate-600 leading-relaxed font-medium">
                            {qa.answer}
                          </div>
                        </div>
                      </div>

                      {qa.created_at && (
                        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-opacity">
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Protocol Established: {formatTimestamp(qa.created_at)}
                          </span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </main>


    </div>
  );
}
