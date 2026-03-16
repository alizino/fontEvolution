import React from "react";

interface Post {
  id: string;
  author: string;
  content: string;
  hashtags: string[];
  createdAt: string;
  likes: number;
}

interface FeedProps {
  posts: Post[];
}

export default function Feed({ posts }: FeedProps) {
  return (
    <main className="feed-container">
      <div className="feed-header">
        <h1>RSocial</h1>
      </div>
      <div className="feed-content">
        {posts.map((post) => (
          <article key={post.id} className="post-card">
            <div className="post-author">{post.author}</div>
            <p className="post-content">{post.content}</p>
            <div className="post-hashtags">
              {post.hashtags.map((tag) => (
                <span key={tag} className="hashtag">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="post-footer">
              <span className="post-likes">{post.likes} likes</span>
              <span className="post-date">{post.createdAt}</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
