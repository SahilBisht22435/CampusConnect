const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();//instance of express app

// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('CampusConnect backend is running');
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Connected to CampusConnect Backend!"
  });
});
const PORT = process.env.PORT || 5000;//server port



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});