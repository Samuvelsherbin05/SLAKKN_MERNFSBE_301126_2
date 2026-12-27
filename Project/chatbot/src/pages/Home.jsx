import { useState } from "react";
import ChatBox from "../components/Chatbox";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Home = () => {

  const [clearChat, setClearChat] = useState(false);

  const handleNewChat = () => {
    setClearChat(true);
  };

  const resetClearChat = () => {
    setClearChat(false);
  };

  return (
    <div className="min-h-screen bg-slate-950">

      <Navbar />

      <div className="flex">

        <Sidebar onNewChat={handleNewChat} />

        <ChatBox
          clearChat={clearChat}
          resetClearChat={resetClearChat}
        />

      </div>

    </div>
  );
};

export default Home;