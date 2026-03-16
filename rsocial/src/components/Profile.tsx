import React from "react";

interface UserProfile {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  followers: number;
  following: number;
  posts: number;
}

interface ProfileProps {
  user: UserProfile;
}

export default function Profile({ user }: ProfileProps) {
  return (
    <div className="profile">
      <div className="profile-header">
        <div className="profile-avatar">
          <img src={user.avatar} alt={user.name} />
        </div>
        <h2>{user.name}</h2>
        <p className="profile-bio">{user.bio}</p>
      </div>
      <div className="profile-stats">
        <div className="stat">
          <strong>{user.posts}</strong>
          <span>Posts</span>
        </div>
        <div className="stat">
          <strong>{user.followers}</strong>
          <span>Followers</span>
        </div>
        <div className="stat">
          <strong>{user.following}</strong>
          <span>Following</span>
        </div>
      </div>
    </div>
  );
}
