export type Message = {
  id: number;
  username: string;
  text: string;
  timestamp: string;
};

export type MessageGroup = {
  id: number;
  username: string;
  timestamp: string;
  messages: {
    id: number;
    text: string;
  }[];
};
