import { useEffect, useRef, useState } from "react";
import { sendMessageToOpenAI } from "./api";

import ChatbotIcon from "./components/ChatbotIcon";
import ChatForm from "./components/ChatForm";
import type { ChatMessageType } from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";

function App() {
  const [chatHistory, setChatHistory] = useState<ChatMessageType[]>([]);
  const [showChatbot, setShowChatbot] = useState<boolean>(false);
  const chatBodyRef = useRef<HTMLDivElement>(null);

  const generateBotResponse = async (history: ChatMessageType[]) => {
    const formattedMessages = history.map((msg) => ({
      role: msg.role === "model" ? "assistant" : "user",
      content: msg.text,
    }));

    const { text, isError } = await sendMessageToOpenAI(formattedMessages);

    setChatHistory((prev) => [
      ...prev.slice(0, -1), // todos menos el último
      { role: "model", text, isError }, // nuevo mensaje
    ]);
  };

  /*const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);*/

  /*const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const response = await sendMessageToOpenAI(input);
    const botMsg = { role: "assistant", content: response };
    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };*/

  useEffect(() => {
    //Auto-scroll whenever chat history updates
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatHistory]);

  return (
    <div className={`container ${showChatbot ? "show-chatbot" : ""}`}>
      <button
        onClick={() => setShowChatbot((prev) => !prev)}
        id="chatbot-toggler"
      >
        <span className="material-symbols-rounded">mode_comment</span>
        <span className="material-symbols-rounded">close</span>
      </button>
      <div className="chatbot-popup">
        {/* Chatbot Header*/}
        <div className="chat-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">Chatbot</h2>
          </div>
          <button
            onClick={() => setShowChatbot((prev) => !prev)}
            className="material-symbols-rounded"
          >
            keyboard_arrow_down
          </button>
        </div>

        {/* Chatbot Body*/}
        <div ref={chatBodyRef} className="chat-body">
          <div className="message bot-message">
            <ChatbotIcon />
            <p className="message-text">
              {" "}
              Hello Truth Seeker 🧠 <br /> What do you want to know today?
            </p>
          </div>
          {/*Render the chat history dynamically */}
          {chatHistory.map((chat, index) => (
            <ChatMessage key={index} chat={chat} />
          ))}
        </div>

        {/* Chatbot Footer*/}
        <div className="chat-footer">
          <ChatForm
            chatHistory={chatHistory}
            setChatHistory={setChatHistory}
            generateBotResponse={generateBotResponse}
          />
        </div>
      </div>

      {/*<div style={{ padding: 24, width: 400, maxWidth: 1000, margin: "auto" }}>
        <h2>Chat con IA</h2>

        <List
          bordered
          style={{ height: 10, overflowY: "auto", marginBottom: 6 }}
          dataSource={messages}
          renderItem={(msg, i) => (
            <List.Item key={i}>
              <Text strong>{msg.role}:</Text>&nbsp;{msg.content}
            </List.Item>
          )}
        />

        <Input.Group compact>
          <Input
            style={{ width: "80%" }}
            placeholder="Escribe tu mensaje..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPressEnter={handleSend}
          />
          <Button type="primary" onClick={handleSend} disabled={loading}>
            {loading ? <Spin size="small" /> : "Enviar"}
          </Button>
        </Input.Group>
      </div>*/}
    </div>
  );
}

export default App;
