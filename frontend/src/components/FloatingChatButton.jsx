// export default function FloatingChatButton({ onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-blue-600 text-white text-2xl shadow-lg z-[1001] hover:bg-blue-700 active:scale-95 transition"
//       aria-label="Open chat"
//     >
//       💬
//     </button>
//   );
// }



export default function FloatingChatButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 hover:bg-slate-900 text-white rounded-full shadow-2xl shadow-indigo-600/20 flex items-center justify-center transition-all duration-500 hover:scale-110 border-2 border-white z-50 active:scale-95 group"
      aria-label="Open chat"
    >
      <span className="text-3xl group-hover:rotate-12 transition-transform duration-300">💬</span>
    </button>
  );
}
