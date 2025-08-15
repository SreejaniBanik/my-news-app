import React from 'react';
import './Home.css';

const Home = () => {
  const handleGoToNews = () => {
    // Navigate to news page - update as per your routing setup
    window.location.href = '/news';
  };

  return (
    <div className="home-container">
      <h1>Welcome to the News App</h1>
      <h2>Your daily dose of trustworthy news</h2>
      <hr />
      <p>
        Stay informed with the latest headlines, carefully categorized and
        curated just for you. Discover news from around the world in one place,
        anytime you want.
      </p>
      <button className="home-button" onClick={handleGoToNews}>
        Go to News <span>➡️</span>
      </button>
    </div>
  );
};

export default Home;
