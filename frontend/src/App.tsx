import { useEffect, useState } from "react";

import type { Message } from "#/types/message.ts";

import { fetchMessages } from "#/api/messages.ts";

import "#/App.css";

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const messages = await fetchMessages();

        setMessages(messages);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  return (
    <div className="app">
      <header className="header">
        HEADER
      </header>

      <div className="messages">
        {messages.map(message => (
          <div key={message.id} className="message">
            <div className="message__header">
              <span className="message__username">{message.username}</span>
              <span className="message__timestamp">{message.timestamp}</span>
            </div>

            <p className="message__text">{message.text}</p>
          </div>
        ))}
      </div>

      <div className="composer">
        COMPOSER
      </div>
    </div>
  );
}
