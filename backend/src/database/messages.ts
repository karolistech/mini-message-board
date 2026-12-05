import { pool } from "#/database/connection.ts";

import type { Message } from "#/types/message.ts";

const columns = "id, username, text, timestamp";

export async function getMessages(): Promise<Message[]> {
  const { rows } = await pool.query<Message>(
    `SELECT ${columns} FROM messages
     ORDER BY id ASC;`
  );

  return rows;
}

export async function createMessage(username: string, text: string): Promise<Message> {
  const { rows } = await pool.query<Message>(
    `INSERT INTO messages (username, text)
     VALUES ($1, $2)
     RETURNING ${columns};`,

    [username, text]
  );

  return rows[0];
}
