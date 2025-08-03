import ChatbotIcon from "./ChatbotIcon";
import type { ChatMessageType } from "./ChatForm";

export type ChatMessageProps = {
  chat: ChatMessageType;
};

const ChatMessage: React.FC<ChatMessageProps> = ({ chat }) => {
  return (
    <div
      className={`message ${chat.role === "model" ? "bot" : "user"}-message ${
        chat.isError ? "error" : ""
      }`}
    >
      {chat.role === "model" && <ChatbotIcon />}
      <p className="message-text">{chat.text}</p>
    </div>
  );
};

export default ChatMessage;
