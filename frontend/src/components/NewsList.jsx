import React from "react";

export default function NewsList({ articles }){
  if(!articles) return <p>No articles</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {articles.map((a,i)=> (
        <li key={i} style={{ marginBottom: 16 }}>
          <h3>{a.title}</h3>
          <p>{a.description}</p>
          <a href={a.url} target="_blank" rel="noreferrer">Read more →</a>
        </li>
      ))}
    </ul>
  );
}
