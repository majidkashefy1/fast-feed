import React, { useEffect, useState } from "react";
import NewsList from "./components/NewsList";

export default function App() {
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/news")
      .then(r => r.json())
      .then(d => { setNews(d.articles || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      <h1>📰 FastFeed</h1>
      {loading ? <p>Loading...</p> : <NewsList articles={news} />}
    </div>
  );
}
