module.exports = function checkMessageInput(req, res, next) {
  const { email, fullname, message } = req.body;

  if (!email || !fullname || !message) {
    return res.status(400).json({
      error: "Please fill all fields",
    });
  }

  if (!email.includes("@")) {
    return res.status(400).json({ error: "Email must contain @" });
  }

  if (message.length < 10) {
    return res
      .status(400)
      .json({ error: "Message must be at leas 10 charaters long" });
  }

  next();
};