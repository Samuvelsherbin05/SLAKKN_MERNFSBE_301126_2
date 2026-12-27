import { useState, useEffect } from "react";

function ChatBox({ clearChat, resetClearChat }) {

  const [message, setMessage] = useState("");

  const [chats, setChats] = useState(() => {
    const savedChats = localStorage.getItem("smartbot-chats");
    return savedChats ? JSON.parse(savedChats) : [];
  });

  // Load and save chat history
  useEffect(() => {
    localStorage.setItem(
      "smartbot-chats",
      JSON.stringify(chats)
    );
  }, [chats]);

  // New Chat functionality
  useEffect(() => {
    if (clearChat) {
      setChats([]);
      setMessage("");
      resetClearChat();
    }
  }, [clearChat, resetClearChat]);

  // Bot automatic reply
  const getBotReply = (text) => {

    const msg = text.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello! Welcome to SmartBot AI. 😊";
    }

    if (msg.includes("javascript")) {
      return "JavaScript is a programming language used to make websites interactive.";
    }

    if (msg.includes("react")) {
      return "React is a JavaScript library used to build user interfaces.";
    }

    if (msg.includes("html")) {
      return "HTML is used to create the structure of web pages.";
    }

    if (msg.includes("css")) {
      return "CSS is used to style and design web pages.";
    }

    if (msg.includes("your name")) {
      return "I am SmartBot AI, your virtual assistant!";
    }

    return "Sorry, I don't know that yet. Try asking about HTML, CSS, JavaScript or React.";
  };

  // Send Message
  const sendMessage = () => {

    if (message.trim() === "") return;

    const userMessage = {
      text: message,
      sender: "user"
    };

    const botMessage = {
      text: getBotReply(message),
      sender: "bot"
    };

    setChats([...chats, userMessage, botMessage]);

    setMessage("");
  };

  return (
    <div className="flex-1 min-h-screen bg-slate-950 text-white flex flex-col">

      <div className="p-5 border-b border-slate-800">
        <h2 className="text-xl font-semibold">
          New Conversation
        </h2>
      </div>

      <div className="flex-1 p-6 space-y-4 overflow-y-auto">

        {chats.map((chat, index) => (

          <div
            key={index}
            className={`p-4 rounded-xl max-w-md ${
              chat.sender === "user"
                ? "bg-blue-600 ml-auto"
                : "bg-slate-800"
            }`}
          >
            {chat.text}
          </div>

        ))}

      </div>

      <div className="p-6">

        <div className="max-w-3xl mx-auto flex gap-3">

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Message SmartBot AI..."
            className="flex-1 bg-slate-800 p-4 rounded-xl outline-none border border-slate-700"
          />

          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default ChatBox;