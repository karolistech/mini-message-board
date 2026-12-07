export function formatTime(timestamp: string): string {
  const date = new Date(timestamp);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric", minute: "2-digit"
  });

  return `${year}-${month}-${day} ${time}`;
}
