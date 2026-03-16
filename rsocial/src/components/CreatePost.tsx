import React, { useState } from "react";

interface CreatePostProps {
  onSubmit: (content: string) => void;
}

export default function CreatePost({ onSubmit }: CreatePostProps) {
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content);
      setContent("");
    }
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <textarea
        className="create-post-input"
        placeholder="What's on your mind?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={280}
      />
      <div className="create-post-footer">
        <span className="char-count">{content.length}/280</span>
        <button type="submit" disabled={!content.trim()}>
          Post
        </button>
      </div>
    </form>
  );
}
