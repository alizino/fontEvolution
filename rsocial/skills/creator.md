# Creator Skill

## Description
Skill for creating and managing social media content for the RSocial platform.

## Capabilities
- Generate social media posts (text, image descriptions, hashtags)
- Create content calendars and scheduling plans
- Suggest engagement strategies
- Draft responses and interactions
- Analyze content performance patterns

## Usage
Invoke this skill when you need to:
1. Create new social media content
2. Plan content strategy
3. Generate creative copy for posts
4. Build content templates

## API Integration
Uses the Anthropic SDK (`@anthropic-ai/sdk`) for AI-powered content generation.

```typescript
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function generatePost(prompt: string) {
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });
  return message;
}
```
