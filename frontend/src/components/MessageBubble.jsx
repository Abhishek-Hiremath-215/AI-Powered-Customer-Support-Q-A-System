// export default function MessageBubble({ role, content }) {
//   const isUser = role === "user";
//   return (
//     <div className={`flex ${isUser ? "justify-end" : "justify-start"} w-full`}>
//       <div className={`flex items-end ${isUser ? "flex-row-reverse" : "flex-row"} max-w-[85%]`}>
//         {/* Optional: Avatar */}
//         {!isUser && (
//           <div className="flex-shrink-0 mr-2">
//             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold shadow">
//               <span role="img" aria-label="bot">🤖</span>
//             </div>
//           </div>
//         )}
//         {/* Message Bubble */}
//         <div
//           className={`
//             px-4 py-2 rounded-2xl shadow
//             ${isUser
//               ? "bg-blue-600 text-white rounded-br-sm"
//               : "bg-gray-100 text-gray-900 rounded-bl-sm border border-blue-100"}
//           `}
//           style={{
//             wordBreak: "break-word",
//             whiteSpace: "pre-wrap",
//             fontSize: "1rem",
//             lineHeight: "1.5",
//             margin: isUser ? "0 0 0 32px" : "0 32px 0 0",
//             boxShadow: isUser ? "0 2px 4px 0 rgba(37,99,235,0.12)" : "0 2px 4px 0 rgba(59,130,246,0.07)",
//           }}
//         >
//           {content}
//         </div>
//       </div>
//     </div>
//   );
// }


export default function MessageBubble({ role, content }) {
  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`max-w-[80%] rounded-2xl px-5 py-3.5 shadow-md ${
          role === "user"
            ? "bg-gradient-to-r from-pink-100 to-rose-100 text-gray-700 border border-pink-200"
            : "bg-white text-gray-700 border border-purple-100"
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="text-xl">
            {role === "user" ? "👤" : "🤖"}
          </span>
          <div className="flex-1">
            <div className="text-xs font-semibold mb-2 text-gray-600">
              {role === "user" ? "You" : "AI Assistant"}
            </div>
            <div className="text-sm leading-relaxed whitespace-pre-wrap font-light">
              {content || "..."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
