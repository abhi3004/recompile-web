export const puzzles = {
  loops: {
    phrase: "traverse a graph.",
    intro:
      "Your agent keeps running the same search when its answer fails a check. Each search costs 2¢.",
    action: "Teach the agent when to stop",
    note: "The search keeps failing. The agent keeps trying.",
    question: "How do you keep the total cost within 10¢?",
    choices: [
      {
        label: "Retry until success",
        hint: "The search might never succeed. What would guarantee a maximum cost?",
      },
      { label: "Cap at 5 attempts" },
      {
        label: "Wait between retries",
        hint: "Waiting slows the loop, but a sixth attempt still brings the bill to 12¢.",
      },
    ],
    concept: "Agent loops",
    explanation:
      "Five attempts at 2¢ each use the full 10¢ budget. The agent stops and reports the failure.",
    lab: 2,
  },
  cache: {
    phrase: "cache a response.",
    intro:
      "One customer asks about the same order three ways. The status hasn’t changed, but the bot calls the model every time.",
    action: "Teach the agent what to remember",
    note: "Three ways to ask, three model calls.",
    question: "When can the bot safely reuse the first answer?",
    choices: [
      {
        label: "Only for identical text",
        hint: "That misses paraphrases. “Track my order” and “Where’s my order?” use different words.",
      },
      {
        label: "For every order question",
        hint: "Another order may have a different status. Check whose order it is and whether the answer is still current.",
      },
      { label: "When meaning and context match" },
    ],
    concept: "Semantic caching",
    explanation:
      "The bot checks the customer, order and freshness of the answer. Two matching requests now skip the model.",
  },
  routing: {
    phrase: "route traffic.",
    intro:
      "Your app uses a 10¢ reasoning model for every request. A 1¢ model already handles greetings and ticket labels just as well.",
    action: "Teach the agent where to send requests",
    note: "Three requests at 10¢ each cost 30¢.",
    question: "How can you cut costs and keep the stronger model for code review?",
    choices: [
      { label: "Route by complexity" },
      {
        label: "Use the large model for all",
        hint: "The large model still charges 10¢ for a greeting. Which tasks can the smaller model handle?",
      },
      {
        label: "Split traffic randomly",
        hint: "A random split could send a code review to the small model. What tells you which model to pick?",
      },
    ],
    concept: "Model routing",
    explanation:
      "The small model handles two simple requests. With code review on the large model, the total drops from 30¢ to 12¢.",
    lab: 1,
  },
  memory: {
    phrase: "manage memory.",
    intro:
      "Your chatbot has filled its 8,000-token context window. It needs room to reply and still has to remember earlier decisions.",
    action: "Teach the agent what to forget",
    note: "8,000 tokens in use. No room for a reply.",
    question: "How can you free space and keep the latest messages intact?",
    choices: [
      {
        label: "Delete the latest messages",
        hint: "That removes the question the bot needs to answer. Which part of the conversation could you shorten?",
      },
      {
        label: "Keep the entire chat",
        hint: "The context window holds both the conversation and the reply. It’s already full.",
      },
      { label: "Summarize older messages" },
    ],
    concept: "Context management",
    explanation:
      "A 1,000-token summary preserves earlier decisions. The latest 2,000 tokens stay intact, leaving 5,000 for the reply.",
    lab: 0,
  },
  retrieval: {
    phrase: "find a needle in a haystack.",
    intro:
      "Someone asks how to reset a password. Your agent has 10,000 documents to search and room for just a few passages.",
    action: "Teach the agent where to look",
    note: "The full library won’t fit in one prompt.",
    question: "What should the agent send to the model with the question?",
    choices: [
      {
        label: "All 10,000 documents",
        hint: "That exceeds the context window. Which parts of the library could support this answer?",
      },
      { label: "The most relevant passages" },
      {
        label: "Just the question",
        hint: "The model may guess how your product works. Give it evidence from the help docs.",
      },
    ],
    concept: "Retrieval-augmented generation",
    explanation:
      "The agent searches an index and sends three relevant passages with the question. The model can now use your actual reset instructions.",
    lab: 3,
  },
};

export function shufflePuzzles(previous) {
  const order = Object.keys(puzzles);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order[0] === previous) {
    const other = 1 + Math.floor(Math.random() * (order.length - 1));
    [order[0], order[other]] = [order[other], order[0]];
  }
  return order;
}
