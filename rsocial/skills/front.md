# Front Skill

## Description
Skill for building and managing the RSocial frontend interface using React/Next.js.

## Capabilities
- Generate React components for the social platform UI
- Create responsive layouts and page structures
- Build interactive feed, profile, and messaging interfaces
- Implement theme and styling systems
- Set up routing and navigation

## Usage
Invoke this skill when you need to:
1. Create new UI components
2. Build or modify pages
3. Set up frontend routing
4. Implement responsive designs
5. Add interactive features

## Component Patterns

### Feed Component
```tsx
export default function Feed() {
  return (
    <main className="feed-container">
      <div className="feed-header">
        <h1>RSocial Feed</h1>
      </div>
      <div className="feed-content">
        {/* Posts render here */}
      </div>
    </main>
  );
}
```

### Profile Component
```tsx
export default function Profile({ user }: { user: UserProfile }) {
  return (
    <div className="profile">
      <div className="profile-header">
        <h2>{user.name}</h2>
      </div>
      <div className="profile-content">
        {/* User content */}
      </div>
    </div>
  );
}
```
