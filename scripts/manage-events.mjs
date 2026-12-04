import fs from "node:fs";
import path from "node:path";

const filePath = path.resolve("data/events.json");
const raw = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "[]";
let events = JSON.parse(raw);

const action = process.env.EVT_ACTION || "add";
const id = process.env.EVT_ID || `evt-${Date.now()}`;

if (action === "delete") {
  events = events.filter((item) => item.id !== id);
} else {
  const newEvent = {
    id,
    title: process.env.EVT_TITLE || "未命名行程",
    date: process.env.EVT_DATE || "",
    time: process.env.EVT_TIME || "",
    note: process.env.EVT_NOTE || ""
  };
  if (!events.some((item) => item.id === newEvent.id)) {
    events.push(newEvent);
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(events, null, 2)}\n`, "utf8");
