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
    </div>
  );
}
