import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

// Agent types for the RSocial multi-agent system
export type AgentRole =
  | "content-creator"
  | "moderator"
  | "engagement-analyst"
  | "trend-watcher"
  | "reply-generator";

interface AgentConfig {
  role: AgentRole;
  systemPrompt: string;
  model: string;
}

interface AgentResult {
  role: AgentRole;
  output: string;
}

const AGENT_CONFIGS: Record<AgentRole, AgentConfig> = {
  "content-creator": {
    role: "content-creator",
    systemPrompt:
      "You are a creative social media content creator. Generate engaging, original posts tailored to the audience and platform. Focus on clarity, impact, and shareability.",
    model: "claude-sonnet-4-6",
  },
  moderator: {
    role: "moderator",
    systemPrompt:
      "You are a content moderator. Review posts for policy violations, harmful content, misinformation, and spam. Provide a safety score (1-10) and flag any issues.",
    model: "claude-haiku-4-5-20251001",
  },
  "engagement-analyst": {
    role: "engagement-analyst",
    systemPrompt:
      "You are a social media engagement analyst. Analyze content for predicted engagement metrics: likes, shares, comments. Suggest improvements to boost reach.",
    model: "claude-sonnet-4-6",
  },
  "trend-watcher": {
    role: "trend-watcher",
    systemPrompt:
      "You are a trend analyst. Identify current trends, viral topics, and emerging themes relevant to the given context. Suggest how to align content with trends.",
    model: "claude-haiku-4-5-20251001",
  },
  "reply-generator": {
    role: "reply-generator",
    systemPrompt:
      "You are a social media community manager. Generate thoughtful, authentic replies to user comments and messages. Match the brand voice and tone.",
    model: "claude-haiku-4-5-20251001",
  },
};

// Run a single agent
async function runAgent(role: AgentRole, userMessage: string): Promise<AgentResult> {
  const config = AGENT_CONFIGS[role];

  const message = await client.messages.create({
    model: config.model,
    max_tokens: 1024,
    system: config.systemPrompt,
    messages: [{ role: "user", content: userMessage }],
  });

  const content = message.content[0];
  return {
    role: config.role,
    output: content.type === "text" ? content.text : "",
  };
}

// Run multiple agents in parallel
export async function runMultiAgents(
  roles: AgentRole[],
  userMessage: string
): Promise<AgentResult[]> {
  const promises = roles.map((role) => runAgent(role, userMessage));
  return Promise.all(promises);
}

// Content creation pipeline: create -> moderate -> analyze
export async function contentPipeline(topic: string): Promise<{
  post: AgentResult;
  moderation: AgentResult;
  analysis: AgentResult;
}> {
  // Step 1: Generate content
  const post = await runAgent("content-creator", `Create a social media post about: ${topic}`);

  // Step 2: Run moderation and analysis in parallel on the generated content
  const [moderation, analysis] = await Promise.all([
    runAgent("moderator", `Review this post for safety:\n\n${post.output}`),
    runAgent("engagement-analyst", `Analyze engagement potential:\n\n${post.output}`),
  ]);

  return { post, moderation, analysis };
}

// Full orchestration: all agents process a topic
export async function fullOrchestration(topic: string): Promise<AgentResult[]> {
  // First, get trends
  const trends = await runAgent("trend-watcher", `What are current trends related to: ${topic}`);

  // Then run content creation with trend context, plus parallel moderation prep
  const enrichedPrompt = `Create a social media post about "${topic}". Consider these trends:\n${trends.output}`;
  const post = await runAgent("content-creator", enrichedPrompt);

  // Finally, moderate and analyze in parallel
  const [moderation, analysis] = await Promise.all([
    runAgent("moderator", `Review this post:\n\n${post.output}`),
    runAgent("engagement-analyst", `Analyze this post:\n\n${post.output}`),
  ]);

  return [trends, post, moderation, analysis];
}
