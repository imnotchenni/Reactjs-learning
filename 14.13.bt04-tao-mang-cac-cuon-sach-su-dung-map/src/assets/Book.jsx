import React from "react";

export default function Book({ title, author }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Tác giả: {author}</p>
    </div>
  );
}
