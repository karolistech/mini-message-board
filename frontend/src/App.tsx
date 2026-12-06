import { type ChangeEvent, type KeyboardEvent, useEffect, useState } from "react";

import type { Message } from "#/types/message.ts";

import { createMessage, fetchMessages } from "#/api/messages.ts";

import "#/App.css";
import icons from "#/assets/icons/icons.svg";

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState<string>("");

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

  async function sendMessage() {
    try {
      const message = await createMessage("Guest", text);

      setText("");
      setMessages(messages => [...messages, message]);
    } catch (error) {
      console.error(error);
    }
  }

  function handleInput(e: ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value;

    setText(value);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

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
        <textarea
          className="composer__textarea" placeholder="Type a message..."
          value={text} onChange={handleInput} onKeyDown={handleKeyDown} maxLength={200}
        />

        <div className="composer__actions">
          <button className="composer__button" onClick={sendMessage}>
            <svg className="composer__icon">
              <use href={`${icons}#send`} />
            </svg>
          </button>

          <span className="composer__counter">{200 - text.length}</span>
        </div>
      </div>
    </div>
  );
}
