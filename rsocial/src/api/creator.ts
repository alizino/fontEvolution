import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export interface PostContent {
  text: string;
  hashtags: string[];
  tone: string;
}

export async function generatePost(topic: string, tone: string = "engaging"): Promise<PostContent> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `Generate a social media post about "${topic}" with a ${tone} tone. Return JSON with fields: text, hashtags (array), tone.`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type === "text") {
    return JSON.parse(content.text);
  }
  throw new Error("Unexpected response format");
}

export async function suggestHashtags(content: string): Promise<string[]> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 256,
    messages: [
      {
        role: "user",
        content: `Suggest 5-10 relevant hashtags for this social media post: "${content}". Return as JSON array of strings.`,
      },
    ],
  });

  const response = message.content[0];
  if (response.type === "text") {
    return JSON.parse(response.text);
  }
  return [];
}
