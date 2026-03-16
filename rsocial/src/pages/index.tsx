import React from "react";
import Feed from "../components/Feed";
import CreatePost from "../components/CreatePost";
import AgentDashboard from "../components/AgentDashboard";

const samplePosts = [
  {
    id: "1",
    author: "RSocial Team",
    content: "Welcome to RSocial! The new social platform powered by AI.",
    hashtags: ["rsocial", "launch", "social"],
    createdAt: "2026-03-16",
    likes: 42,
  },
];

export default function Home() {
  const handleNewPost = (content: string) => {
    console.log("New post:", content);
  };

  return (
    <div className="app">
      <CreatePost onSubmit={handleNewPost} />
      <Feed posts={samplePosts} />
      <AgentDashboard />
    </div>
  );
}
