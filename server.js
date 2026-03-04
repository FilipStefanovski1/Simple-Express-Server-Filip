const express = require("express");
const cookieParser = require("cookie-parser");
const appLogger = require("./logger");
const checkMessageInput = require("./middlewares/validateMessage");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());   
app.use(cookieParser());   
app.use(appLogger);        


function getMessages(req) {
  try {
    const raw = req.cookies.messages;
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}
function saveMessages(res, messages) {
  res.cookie("messages", JSON.stringify(messages), {
    httpOnly: true,
    sameSite: "lax",
  });
}
app.get("/", (req, res) => {
  res.json({ message: "Simple Express API running" });
});



app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/messages", checkMessageInput, (req, res) => {
  const { email, fullname, message } = req.body;

  const newMsg = {
    email,
    fullname,
    message,
    createdAt: new Date().toISOString(),
  };

  const messages = getMessages(req);
  messages.push(newMsg);

  saveMessages(res, messages);

  res.status(201).json({ status: "ok" });
});


app.get("/api/messages", (req, res) => {
  res.json(getMessages(req));
});


app.get("/api/messages/count", (req, res) => {
  const messages = getMessages(req);
  res.json({ count: messages.length });
});


app.get("/api/messages/last", (req, res) => {
  const messages = getMessages(req);
  res.json({ last: messages.length ? messages[messages.length - 1] : null });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});




app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
}); 