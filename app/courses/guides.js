export const guides = [
  {
    slug: "fde",
    title: "FDE Engineer Guide",
    summary: "Turn a customer’s support workflow into a working AI pilot.",
    overview:
      "Work as a forward-deployed engineer with a support team. Follow a ticket from the first customer interview to an order assistant the team can operate on its own.",
    related: ["tools", "retrieval", "evaluation"],
    modules: [
      {
        title: "Find the bottleneck on a real ticket",
        text: "Ask a support rep to replay the last delayed order. Write down each system they open, the field they copy and the decision they make. If most of the time goes into finding the latest shipping event, start with that lookup. Leave refunds with the rep.",
        task: "Sketch the current workflow, mark one step to automate and record how long that step takes today.",
      },
      {
        title: "Define the integration with the customer",
        text: "Agree on a read-only order lookup that returns the shipment state, the last event time and a source link. Customer identity comes from the signed-in session. A missing order, an unavailable service and a delayed package need three different responses.",
        task: "Write sample requests and responses for those three cases. Identify which ones require a handoff.",
      },
      {
        title: "Run a pilot alongside the team",
        text: "Replay a set of resolved tickets and hide the original replies. Ask reps to grade the assistant’s drafts for factual errors and record how much editing each one needs. A fast draft that invents a delivery date is a failed case.",
        task: "Choose one time-saving metric and one error that would stop the pilot. Decide who reviews exceptions.",
      },
      {
        title: "Hand over the operating plan",
        text: "Start with a small queue and keep a person in control of sending replies. Record the ticket, lookup outcome and review decision. If the order service fails, the rep should still be able to work through the existing queue.",
        task: "Write a one-page runbook covering ownership, a fallback path and how to turn off the assistant.",
      },
    ],
    project: {
      title: "An order assistant for the support desk",
      brief:
        "Build a read-only pilot using sample orders. Demonstrate a successful lookup, an unavailable service and a request that needs a human. Share the pilot results and your handoff plan with a teammate.",
    },
  },
  {
    slug: "gtm",
    title: "GTM Engineer Guide",
    summary: "Route inbound leads to the right sales rep in your CRM.",
    overview:
      "Take a go-to-market workflow from a demo request to an assigned CRM record. Combine rules, AI classification and a review queue without creating duplicate accounts.",
    related: ["tools", "routing", "evaluation"],
    modules: [
      {
        title: "Map the path from form to CRM",
        text: "Follow one demo request through intake, account matching, qualification and assignment. Keep the original event ID and submission time. A retry should update the same request, while a second person from the same account should remain a distinct contact.",
        task: "Model two contacts at one company plus a repeated form event. Mark which records should merge.",
      },
      {
        title: "Turn messy notes into usable signals",
        text: "Use explicit fields for known facts such as region. Ask the model to classify free text into a small set of intents such as demo, support or unclear, and return the phrase that supports its choice. Keep an unknown value when the evidence is missing.",
        task: "Label five sample requests by hand, including a support question submitted through the sales form.",
      },
      {
        title: "Route decisions to the right owner",
        text: "Look up the account owner before applying territory rules. An existing account with a demo request goes to its owner. A new account follows the territory table. A conflicting account match goes to review before anything is written.",
        task: "Create a decision table with the input signals, chosen owner and a reason for every route.",
      },
      {
        title: "Measure the quality of the handoff",
        text: "Send the assigned rep the customer’s stated problem, the supporting quote and a suggested next action. Track how often reps accept the route alongside time to assignment. Review rejected handoffs to separate poor data from a bad routing rule.",
        task: "Audit ten mock handoffs. Count wrong owners, duplicates and requests that needed clarification separately.",
      },
    ],
    project: {
      title: "A demo request that routes itself",
      brief:
        "Connect a sample intake form to a mock CRM. Show the account match, intent and assignment reason for each request. Replay a duplicate event and demonstrate how a rep can correct a bad route.",
    },
  },
  {
    slug: "system-design",
    title: "System Design + AI",
    summary: "Design an AI service around latency, reliability and cost.",
    overview:
      "Design a documentation assistant for a busy product. Set measurable service targets, trace a request and decide how the system should behave when a dependency slows down.",
    related: ["retrieval", "cache", "routing"],
    modules: [
      {
        title: "Start with a workload and a budget",
        text: "Estimate the peak question rate, typical prompt size and time to a useful answer. At 20 requests per second with a mean response time of three seconds, about 60 requests are in flight on average during that steady load. Bursts and slow responses need extra headroom.",
        task: "Set a target for the first visible token and a separate target for a complete answer. Estimate the cost of one day of traffic.",
      },
      {
        title: "Separate indexing from the request path",
        text: "Parse documents, split them and build a versioned index in the background. At request time, check access, retrieve matching passages and assemble the prompt. Attach source IDs so an answer can point back to the exact document version.",
        task: "Draw both paths and label the point where a changed document becomes searchable.",
      },
      {
        title: "Choose what can be reused",
        text: "A cached answer is useful only when the question, permissions and document version still match. For a changed source, invalidate affected answers. If the answer cannot be reused, a cheaper model might still handle a simple lookup.",
        task: "Design a cache key and a test that prevents two workspaces from sharing private results.",
      },
      {
        title: "Design for a slow dependency",
        text: "Give retrieval and generation separate time budgets within the request deadline. If generation fails after a successful search, the user can still get the source links. If retrieval fails, report the missing evidence and avoid inventing a policy.",
        task: "Walk through an index outage and a model timeout. Specify the user response and the metric that would reveal each fault.",
      },
    ],
    project: {
      title: "A design review for a documentation assistant",
      brief:
        "Prepare an architecture diagram, a capacity estimate and a failure table. Trace one cache hit and one miss, then explain which part of the design you would change if traffic doubled.",
    },
  },
  {
    slug: "development",
    title: "Development with AI",
    summary: "Take a feature from issue to tested pull request with a coding agent.",
    overview:
      "Pair with a coding agent to add a filter to an existing product. Practice giving the agent the right context, reviewing a small change and checking the result independently.",
    related: ["tokens", "context", "loops"],
    modules: [
      {
        title: "Turn the issue into an acceptance test",
        text: "A request to “add filtering” leaves room for incompatible implementations. Specify what happens when someone selects a category, reloads a shared URL or clears the selection. Record what must stay unchanged, such as the ordering of results.",
        task: "Write three examples with an initial URL, a user action and the expected rows.",
      },
      {
        title: "Give the agent the smallest useful context",
        text: "Point to the route, the data source and a similar control already used in the product. Ask the agent to trace how the current list renders before proposing edits. Check whether the proposed state belongs in the URL, on the server or just in the component.",
        task: "Draft a prompt with the relevant files, acceptance examples and a limit on unrelated changes.",
      },
      {
        title: "Work in reviewable changes",
        text: "Start with a failing test for the selected category. Add the filtering behavior and run that test again. Handle the empty state and keyboard navigation in a second pass. If the agent repeats a failed fix, stop and examine the failing assumption together.",
        task: "Split the feature into two small changes and name the command or browser action that verifies each one.",
      },
      {
        title: "Review the result as the owner",
        text: "Read the diff for accidental changes to unrelated pages. Open a filtered URL in a fresh tab, use Back and navigate by keyboard. Check an unknown category as well. The generated tests may encode the same mistaken assumption as the implementation.",
        task: "Write a pull request summary with a reproducible test case, a screenshot and one limitation a reviewer should know about.",
      },
    ],
    project: {
      title: "Ship a shareable course filter",
      brief:
        "Add a category filter to a small catalog using a coding agent. Deliver the patch, a regression test and a review note explaining one suggestion you changed or rejected.",
    },
  },
  {
    slug: "evals",
    title: "AI Evals",
    summary: "Build a test suite that catches bad answers before release.",
    overview:
      "Evaluate a returns assistant against a written policy. Turn failures into repeatable cases, compare two model versions and make a release decision you can explain.",
    related: ["evaluation", "retrieval", "tools"],
    modules: [
      {
        title: "Define what a good answer must do",
        text: "Suppose a store accepts unopened returns through day 30. A useful answer gets the eligibility decision right, cites the relevant rule and asks for missing facts. Define each criterion independently so fluent wording cannot hide an incorrect decision.",
        task: "Write one passing answer and one convincing but incorrect answer for an unopened order on day 31.",
      },
      {
        title: "Design cases around the boundary",
        text: "Vary one fact at a time. Compare otherwise identical orders on days 29, 30 and 31, then change the condition of the item. Add a case with no delivery date. Keep a separate set of unseen cases for the final comparison.",
        task: "Build a small table of inputs, expected decisions and supporting rules. Mark which failures should block release.",
      },
      {
        title: "Choose a scorer for each failure",
        text: "Use exact checks for structured decisions and required source IDs. Grade explanations against a short rubric with examples. If you use a model to score the prose, compare its judgments with a human reviewer on both good and bad answers.",
        task: "Score the same five responses two ways and investigate one disagreement before trusting the automated score.",
      },
      {
        title: "Compare versions on the same inputs",
        text: "Run the baseline and candidate on the same cases under comparable conditions. Inspect cases that changed from pass to fail, even when the average improved. Repeat unstable cases and distinguish a retrieval failure from an incorrect interpretation of the rule.",
        task: "Set a minimum pass rate and a separate rule for critical failures. Use both to make a ship or hold decision.",
      },
    ],
    project: {
      title: "A release report for a returns assistant",
      brief:
        "Deliver a labeled evaluation set, a scoring rubric and a comparison of two prompts. Include a newly failing example, diagnose where it broke and justify the release decision.",
    },
  },
];
