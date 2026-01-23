import { useEffect, useState } from "react";
import io from "socket.io-client";

// Connect to your backend server
const socket = io.connect("http://localhost:3001");

function App() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const sendMessage = () => {
    if (message !== "") {
      const messageData = {
        author: "Me",
        message: message,
        time: new Date().toLocaleTimeString(),
      };

      // Send the message to the backend
      socket.emit("send_message", messageData);
      
      // Update our own screen
      setChatHistory((list) => [...list, messageData]);
      setMessage(""); // Clear the input
    }
  };

  useEffect(() => {
    // Listen for messages from others
    socket.on("receive_message", (data) => {
      setChatHistory((list) => [...list, data]);
    });
    
    // Cleanup the listener when component unmounts
    return () => socket.off("receive_message");
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Chatty Invention 🚀</h2>
      <div style={{ border: "1px solid #ddd", height: "300px", overflowY: "scroll", padding: "10px" }}>
        {chatHistory.map((content, index) => (
          <div key={index}>
            <strong>{content.author}:</strong> {content.message} 
            <span style={{ fontSize: "10px", marginLeft: "10px" }}>{content.time}</span>
          </div>
        ))}
      </div>
      <input
        type="text"
        value={message}
        placeholder="Type a message..."
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
