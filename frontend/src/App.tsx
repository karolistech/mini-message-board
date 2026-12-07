import { type ChangeEvent, type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";

import type { Message, MessageGroup } from "#/types/message.ts";

import { createMessage, fetchMessages } from "#/api/messages.ts";

import { formatTime } from "#/utils/format-time.ts";

import "#/App.css";
import icons from "#/assets/icons/icons.svg";

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState<string>("");

  const groups = useMemo(() => groupMessages(messages), [messages]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const messagesEnd = messagesEndRef.current;

    if (messagesEnd === null) return;

    messagesEnd.scrollIntoView({ behavior: "instant" });
  }, [messages]);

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
        {groups.map(group => (
          <div key={group.id} className="message">
            <div className="message__header">
              <span className="message__username">{group.username}</span>
              <span className="message__time">{formatTime(group.timestamp)}</span>
            </div>

            {group.messages.map(message => (
              <p key={message.id} className="message__text">{message.text}</p>
            ))}
          </div>
        ))}

        <div ref={messagesEndRef} />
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

function groupMessages(messages: Message[]): MessageGroup[] {
  const groups: MessageGroup[] = [];
  const gap = 10 * 60 * 1000;

  for (const { id, username, text, timestamp } of messages) {
    const group = groups.at(-1);

    const sameUsername = group !== undefined && group.username === username;
    const withinGap = sameUsername && Date.parse(timestamp) - Date.parse(group.timestamp) <= gap;

    if (withinGap) {
      group.messages.push({ id, text });
    } else {
      groups.push({ id, username, timestamp, messages: [{ id, text }] });
    }
  }

  return groups;
}
