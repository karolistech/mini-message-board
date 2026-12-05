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
