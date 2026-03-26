const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());

// ✅ IMPORTANT (S3 URL replace maadi)
app.use(cors({
  origin: "*"
}));

// Dummy user
const USER = {
  username: "admin",
  password: "1234"
};

// Login API
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

app.listen(3000, '0.0.0.0', () => {
  console.log("Server running on http://0.0.0.0:3000");
});