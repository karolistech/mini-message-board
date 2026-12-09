import { type ChangeEvent, type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";

import type { Theme } from "#/types/theme.ts";
import type { Message, MessageGroup } from "#/types/message.ts";

import { createMessage, fetchMessages } from "#/api/messages.ts";
import { storage } from "#/api/local-storage.ts";

import { formatTime } from "#/utils/format-time.ts";

import "#/App.css";
import icons from "#/assets/icons/icons.svg";

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => storage.getTheme() ?? "dark");
  const [username, setUsername] = useState<string>(() => storage.getUsername() ?? "Guest");
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [slow, setSlow] = useState<boolean>(false);
  const [sending, setSending] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [attempt, setAttempt] = useState<number>(0);

  const groups = useMemo(() => groupMessages(messages), [messages]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const disabled = !username.trim() || !text.trim() || loading || sending || error;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 5000);

    setLoading(true);

    (async () => {
      try {
        const messages = await fetchMessages();

        setMessages(messages);
      } catch (error) {
        console.error(error);
        setError(true);
      } finally {
        clearTimeout(timer);
        setLoading(false);
      }
    })();
  }, [attempt]);

  useEffect(() => {
    const messagesEnd = messagesEndRef.current;

    if (messagesEnd === null) return;

    messagesEnd.scrollIntoView({ behavior: "instant" });
  }, [messages]);

  async function sendMessage() {
    if (disabled) return;

    setSending(true);

    try {
      const message = await createMessage(username, text);

      setText("");
      setMessages(messages => [...messages, message]);
    } catch (error) {
      console.error(error);
    } finally {
      setSending(false);
    }
  }

  function retry() {
    setSlow(false);
    setError(false);
    setAttempt(attempt => attempt + 1);
  }

  function toggleTheme() {
    const value = theme === "light" ? "dark" : "light";

    setTheme(value);
    storage.setTheme(value);
  }

  function updateUsername(e: ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    setUsername(value);
    storage.setUsername(value);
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
        <div className="header__user">
          <span className="header__avatar">
            {username.charAt(0).toUpperCase() || "?"}
          </span>

          <input
            type="text" className="header__input" placeholder="Enter a username..."
            value={username} onChange={updateUsername} maxLength={20}
          />
        </div>

        <button className="header__button" onClick={toggleTheme}>
          <svg className="header__icon">
            <use href={`${icons}#${theme === "light" ? "light-theme" : "dark-theme"}`} />
          </svg>
        </button>
      </header>

      <div className="messages">
        {loading && (
          <div className="loading">
            <svg className="loading__icon">
              <use href={`${icons}#spinner`} />
            </svg>

            <p className="loading__text">
              {slow ? "Waking up the server, this can take up to a minute..." : "Loading messages..."}
            </p>
          </div>
        )}

        {error && (
          <div className="error">
            <p className="error__text">Messages failed to load.</p>

            <button className="error__button" onClick={retry}>
              <svg className="error__icon">
                <use href={`${icons}#retry`} />
              </svg>
            </button>
          </div>
        )}

        {groups.map(group => (
          <div key={group.id} className="message">
            <div className="message__header">
              <span className="message__username">{group.username}</span>
              <span className="message__timestamp">{formatTime(group.timestamp)}</span>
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
          <button className="composer__button" onClick={sendMessage} disabled={disabled}>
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
