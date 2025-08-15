const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Allow only requests from React frontend origin
app.use(cors({
  origin: 'http://localhost:3000',
}));

const PORT = process.env.PORT || 5000;

app.get('/api/news', async (req, res) => {
  const category = req.query.category || '';
  const apiUrl = `https://gnews.io/api/v4/top-headlines?lang=en${
    category ? `&topic=${category}` : ''
  }&token=${process.env.NEWS_API_KEY}`;

  console.log("Fetching news with category:", category);
  console.log("Request URL:", apiUrl); // <-- Add this line for debugging

  try {
    const response = await axios.get(apiUrl);
    res.json(response.data);
  } catch (err) {
    console.error('Error fetching news:', err.response?.data || err.message);
    res.status(500).json({
      error: 'Failed to fetch news',
      details: err.response?.data || err.message
    });
  }
});



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
