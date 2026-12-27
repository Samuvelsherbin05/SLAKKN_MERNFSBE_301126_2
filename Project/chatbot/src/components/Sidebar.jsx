function Sidebar({onNewChat}) {
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-5">

     <button onClick={onNewChat} className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg mb-6">
        +New chat
     </button>

      <h2 className="text-slate-400 text-sm mb-4">
        Recent Chats
      </h2>

      <div className="space-y-3">
        <p className="p-3 bg-slate-800 rounded-lg">
          JavaScript
        </p>

        <p className="p-3 hover:bg-slate-800 rounded-lg">
          React JS
        </p>

        <p className="p-3 hover:bg-slate-800 rounded-lg">
          HTML & CSS
        </p>
      </div>

    </div>
  );
}

export default Sidebar;