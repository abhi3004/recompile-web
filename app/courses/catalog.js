export const categories = [
  {
    id: "foundations",
    name: "Foundations",
    courses: [
      {
        id: "tokens",
        title: "How language models read your code",
        summary: "Trace a prompt from text to tokens and estimate the cost of a code review.",
        level: "Beginner",
        minutes: 3,
        lessons: [
          [
            "Count tokens",
            "A tokenizer splits text into pieces. A variable name can take several tokens, and different models can split the same name differently. Use the target model’s tokenizer to measure a prompt.",
          ],
          [
            "Price the input and output",
            "Suppose input costs $1 per million tokens and output costs $4. A 2,000-token diff costs $0.002 to send. A 500-token review costs another $0.002 to generate.",
          ],
          [
            "Scale the estimate",
            "Add the two amounts before multiplying by request volume. This review costs $0.004, so 1,000 similar reviews cost $4. Count retries as additional requests.",
          ],
        ],
        question: "What would 5,000 of those reviews cost without retries?",
        options: ["$10", "$20", "$40"],
        correct: 1,
        answer: "5,000 × $0.004 comes to $20, including the generated reviews.",
        hint: "Add the cost of the diff and the review, then multiply by 5,000.",
      },
      {
        id: "context",
        title: "Managing a chatbot’s memory",
        summary: "Keep a long conversation useful when it starts to fill the context window.",
        level: "Beginner",
        minutes: 4,
        lessons: [
          [
            "Reserve room for the reply",
            "An 8,000-token window must hold the input and the reply. Reserving 2,000 tokens for output leaves 6,000 for everything you send.",
          ],
          [
            "Protect important details",
            "Count instructions, tool definitions and the latest question first. Keep exact identifiers and user decisions intact so the next turn doesn’t silently change them.",
          ],
          [
            "Compress older turns",
            "Replace a long exchange with a short record of decisions, unresolved questions and constraints. Test it by asking about a decision made early in the conversation.",
          ],
        ],
        question:
          "The instructions and latest message use 1,500 tokens. How much room is left for history if you reserve 2,000 for the reply?",
        options: ["4,500 tokens", "6,000 tokens", "6,500 tokens"],
        correct: 0,
        answer:
          "Subtract both the reply and the required input from 8,000. The history gets 4,500 tokens.",
        hint: "The reply and required input share the same window. Subtract both amounts.",
      },
    ],
  },
  {
    id: "agents",
    name: "AI agents",
    courses: [
      {
        id: "loops",
        title: "Building an agent that knows when to stop",
        summary: "Turn a retry loop into a search agent with a clear budget and a way out.",
        level: "Intermediate",
        minutes: 4,
        lessons: [
          [
            "Define success",
            "For a documentation search, require a passage that answers the question and points to its source. A successful network call alone doesn’t meet that condition.",
          ],
          [
            "Set a spending limit",
            "Count each paid attempt, including the first one. Before making another call, check that the remaining budget covers it. At 2¢ per search, 10¢ buys five attempts.",
          ],
          [
            "Handle failure",
            "Stop early if repeating the same search returns the same evidence. Report what the agent could establish and ask for the missing detail instead of inventing an answer.",
          ],
        ],
        question: "After the first 2¢ search fails, how many retries can the 10¢ budget cover?",
        options: ["3 retries", "5 retries", "4 retries"],
        correct: 2,
        answer: "The first search leaves 8¢. At 2¢ each, that covers four retries.",
        hint: "The initial attempt has already used part of the budget.",
      },
      {
        id: "tools",
        title: "Connecting an agent to your APIs",
        summary:
          "Give a support agent a reliable way to look up an order and handle missing details.",
        level: "Intermediate",
        minutes: 5,
        lessons: [
          [
            "Describe one operation",
            "Give the model a narrow tool such as lookupOrder with a required order ID. Describe when the agent should use it and what the result means.",
          ],
          [
            "Check the request",
            "Your application checks the arguments and verifies access for the signed-in customer. If an ID is missing, ask for it before calling the tool.",
          ],
          [
            "Report the actual result",
            "Return the fields needed to answer the question. Distinguish an order that hasn’t shipped from a lookup that timed out. A timeout tells you nothing about shipping status.",
          ],
        ],
        question: "An order lookup times out. What should the agent tell the customer?",
        options: ["It hasn’t shipped", "I couldn’t verify the status", "The order is missing"],
        correct: 1,
        answer: "The lookup failed, so the shipping status is still unknown.",
        hint: "A timeout describes the request. What evidence do you have about the order?",
      },
    ],
  },
  {
    id: "retrieval",
    name: "Retrieval",
    courses: [
      {
        id: "retrieval",
        title: "Answering questions with your own docs",
        summary: "Build a retrieval pipeline that finds relevant passages and cites their sources.",
        level: "Intermediate",
        minutes: 5,
        lessons: [
          [
            "Split by topic",
            "Start with headings and paragraphs. Keep a reset procedure together with its prerequisites. Store the source URL, section title and access rules alongside each passage.",
          ],
          [
            "Find likely answers",
            "Search only documents the reader can access. Combine keyword matches for exact product names with semantic matches for paraphrases such as “forgot my login” and “password recovery.”",
          ],
          [
            "Check the evidence",
            "Give the model the best passages and their source links. Check that the cited text actually supports the response. If it doesn’t, ask for clarification or surface the missing documentation.",
          ],
        ],
        question:
          "A user asks about the mobile app, but every retrieved passage covers the desktop app. What should the agent do first?",
        options: [
          "Assume the steps match",
          "Cite the first result",
          "Look for mobile instructions",
        ],
        correct: 2,
        answer:
          "A related topic can still give the wrong steps. Look for evidence specific to the requested platform.",
        hint: "The platform changes which instructions are relevant.",
      },
      {
        id: "cache",
        title: "Reusing answers with a semantic cache",
        summary: "Recognize repeat questions while keeping each customer’s information separate.",
        level: "Advanced",
        minutes: 4,
        lessons: [
          [
            "Limit the search",
            "For order tracking, scope the cache to the authorized customer and order. Two people can ask exactly the same question and need completely different answers.",
          ],
          [
            "Compare intent",
            "A semantic lookup can match “Track my order” with “Where’s my delivery?” Test close alternatives such as “Cancel my delivery” to see when similar words hide a different request.",
          ],
          [
            "Check freshness",
            "Invalidate the cached answer when the shipping status changes. If the current version, permissions or intent are uncertain, look up the order again.",
          ],
        ],
        question:
          "The same customer asks again after the order ships. The cached answer says “Preparing.” What should the bot use?",
        options: ["A fresh lookup", "The cached answer", "The closest wording"],
        correct: 0,
        answer:
          "The shipping event made the previous answer stale, even though the customer and intent still match.",
        hint: "Check what changed since the last answer.",
      },
    ],
  },
  {
    id: "production",
    name: "Production",
    courses: [
      {
        id: "routing",
        title: "Routing requests between models",
        summary: "Match simple and complex tasks to different models, then measure the savings.",
        level: "Intermediate",
        minutes: 4,
        lessons: [
          [
            "Group the work",
            "Separate routine ticket labels from more complex code reviews. Collect real examples from each group and define what a good answer looks like.",
          ],
          [
            "Choose a route",
            "Compare models on each group. Suppose a 1¢ model meets your target for labels while reviews still require a 10¢ model. Route by task and send uncertain cases for further review.",
          ],
          [
            "Measure the result",
            "For 100 labels and 20 reviews, this costs $1 plus $2. Running all 120 requests on the 10¢ model would cost $12. Include any extra routing and retry costs when using real traffic.",
          ],
        ],
        question: "Using those prices, what do 50 labels and 10 reviews cost before overhead?",
        options: ["$1.00", "$1.50", "$6.00"],
        correct: 1,
        answer: "The labels cost 50¢ and the reviews cost $1. Together they cost $1.50.",
        hint: "Price each group separately before adding the amounts.",
      },
      {
        id: "evaluation",
        title: "Catching regressions before release",
        summary: "Turn past failures into repeatable tests for a new prompt or model.",
        level: "Advanced",
        minutes: 5,
        lessons: [
          [
            "Keep useful cases",
            "Save representative questions, edge cases and past failures. For a returns assistant, include orders that are just inside and just outside the return window.",
          ],
          [
            "Score what matters",
            "Check whether the assistant applies the right rule and uses the correct date. Allow multiple phrasings when they convey the same answer.",
          ],
          [
            "Set a release rule",
            "Compare the new version with the current one on the same cases. For example, require at least 95 passes out of 100 and zero failures on critical policy questions.",
          ],
        ],
        question:
          "A candidate passes 98 of 100 cases but fails one critical policy check. Does it meet that rule?",
        options: ["Yes, it passed 98%", "Yes, if it’s faster", "No, hold the release"],
        correct: 2,
        answer:
          "Both conditions must hold. Fix the critical failure and rerun the tests before shipping.",
        hint: "The overall score is only one of the two release conditions.",
      },
    ],
  },
];
