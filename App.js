import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";  // Make sure path is correct, case-sensitive

const categories = [
  { label: "All", value: "" },
  { label: "World", value: "world" },
  { label: "Nation", value: "nation" },
  { label: "Business", value: "business" },
  { label: "Technology", value: "technology" },
  { label: "Entertainment", value: "entertainment" },
  { label: "Sports", value: "sports" },
  { label: "Science", value: "science" },
  { label: "Health", value: "health" },
];

function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("");

  const fetchNews = () => {
    setLoading(true);
    setError(null);

    const url = category
      ? `http://localhost:5000/api/news?category=${category}`
      : `http://localhost:5000/api/news`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch news");
        return res.json();
      })
      .then((data) => {
        setNews(data.articles || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchNews();
  }, [category]);

  return (
    <div className="app-container">
      <h1 className="main-header">📰 News by Category</h1>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="category-select"
      >
        {categories.map((cat) => (
          <option key={cat.value} value={cat.value}>
            {cat.label}
          </option>
        ))}
      </select>

      {loading && <div className="status-msg">Loading news...</div>}
      {error && <div className="status-msg error">{error}</div>}
      {!loading && news.length === 0 && (
        <div className="status-msg">No news found.</div>
      )}

      <div className="news-grid">
        {news.map((article) => (
          <a
            key={article.url}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="news-card"
          >
            {article.image && (
              <img
                src={article.image}
                alt={article.title}
                className="news-image"
              />
            )}
            <div className="news-content">
              <h2 className="news-title">{article.title}</h2>
              <p className="news-description">{article.description}</p>
              <small className="news-meta">
                {article.source?.name || "Unknown"} •{" "}
                {new Date(article.publishedAt).toLocaleString()}
              </small>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
      </Routes>
    </Router>
  );
}

export default App;
