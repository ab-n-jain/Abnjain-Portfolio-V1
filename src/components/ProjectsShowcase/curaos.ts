import type { Project } from "./ProjectsShowcase";

// CuraOS case study. Content from the Figma file "CuraOS" (node 40002013:732).
// Images live in public/work/curaos/.

const img = (name: string) => `work/curaos/${name}`;

export const curaos: Project = {
  id: "curaos",
  title: "CuraOS",
  kind: "AI product design",
  image: img("poster.jpg"),
  palette: ["#0d7d6c", "#0b1f1b", "#a9a4ff"],
  tags: ["AI agents", "B2B", "Research + product design"],
  eyebrow: "Case study · Paige · B2B · 3 months · Research + product design",
  headline: "Sixteen AI agents, and the person asking had to pick one",
  summary:
    "CuraOS began as a set of engineering services that resolve licensing, billing and lab setup tickets for Paige's customers. I turned it into a product by taking the system's structure off the user's shoulders.",
  meta: [
    { label: "Role", value: "Experience design consultant" },
    { label: "Users", value: "Support specialists, account managers, developers, finance ops" },
    { label: "Scope", value: "16 agents, 4 assistants" },
    { label: "Built with", value: "The engineers who built CuraOS" },
  ],
  imageCaption: {
    lead: "The finished flow, in 52 seconds.",
    text: "One question goes in, the right agent picks it up, and the steps show while it works.",
  },
  sections: [
    {
      title: "The moment",
      heading: "The question is simple. Knowing who should answer it is not.",
      blocks: [
        {
          type: "p",
          text: "Picture a Paige support specialist with a lab director on the line. The director says, “We renewed, but HER2Complete isn't showing in FullFocus.” The specialist opens CuraOS. Before any text box, there is a list: License Sleuth, Finance Facilitator, Contract Concierge, Site Creator.",
        },
        { type: "voice", text: "Is this a licence problem or a billing problem? Which name owns it?" },
        {
          type: "p",
          text: "They pick one and type. The screen says “Working…” and “It might take up to 5 minutes.” Nothing tells them what is happening, or whether they picked right.",
        },
        {
          type: "p",
          text: "In the system, this step is agent selection. To the support specialist, it is a guess made while a lab waits.",
        },
        {
          type: "figures",
          ratios: [220, 400],
          items: [
            {
              src: img("agent-list-old.png"),
              alt: "The old CuraOS sidebar listing agents by name",
              caption: {
                lead: "The first decision the old screen asked for.",
                text: "Five names, and no hint of which one fits the customer's words.",
              },
            },
            {
              src: img("audit-5-minutes.png"),
              alt: "The old waiting state with a spinner and a five-minute warning",
              caption: {
                lead: "Then a wait with no shape.",
                text: "A spinner and a five-minute warning, with no sign of what the agent is doing.",
              },
            },
          ],
        },
        { type: "hinge", text: "The guess was the visible part. The real cost sat further down the line." },
      ],
    },
    {
      title: "The size",
      heading: "Engineers cut 6–7 days to 2 hours. Users were still doing the routing.",
      blocks: [
        {
          type: "p",
          text: "Paige sells AI apps for cancer pathology, a slide viewer and image platform for labs, and AI models for pharma teams. Hospitals, reference labs and pharma partners take their problems to support specialists and account managers. While a lab's issue stays open, its pathologists work around it.",
        },
        {
          type: "p",
          text: "Every query used to start a manual chain. Someone made several API calls, moved between tools, and pulled in developers when stuck. One query took 6 to 7 days.",
        },
        {
          type: "p",
          text: "The engineers built a network of AI agents that resolves a query in about 2 hours. It serves four kinds of user and, today, 16 agents. But the path to that answer still ran through seven hand-offs.",
        },
        {
          type: "stats",
          items: [
            { value: "6–7 days", label: "to resolve one query by hand" },
            { value: "~2 hrs", label: "with the agent network" },
            { value: "7", label: "hand-offs in the current flow, 2 of them through Slack" },
            { value: "16", label: "agents a user could land on" },
          ],
        },
        {
          type: "figure",
          figure: {
            src: img("current-flow.png"),
            alt: "Diagram of the current flow with seven hand-offs",
            caption: {
              lead: "The current flow.",
              text: "Seven hand-offs, and twice the conversation leaves for Slack and has to find its way back.",
            },
          },
        },
        {
          type: "figure",
          figure: {
            src: img("juggling.png"),
            alt: "One person juggling six tools, API calls and five teams for a single ticket",
            caption: {
              lead: "Before the agents existed, this was one person's job.",
              text: "Six tools, a stack of API calls and five teams for a single ticket. The agent network cut this from 6–7 days to about 2 hours. But the screen still made users choose the right agent before they could ask anything.",
            },
          },
        },
        {
          type: "p",
          text: "About 400 queries a week run through CuraOS, and roughly 1 in 3 conversations starts with the wrong agent. That is around 130 conversations a week where the first step is a wrong guess, before any work on the lab's problem begins.",
        },
        { type: "hinge", text: "So why not put a cleaner screen on top and move on?" },
      ],
    },
    {
      title: "The trap",
      heading: "A tidier agent list would have kept the problem intact",
      blocks: [
        {
          type: "p",
          text: "The obvious fix was cosmetic. The agents already worked, so give the list clearer icons and a nicer chat window.",
        },
        {
          type: "p",
          text: "That fails because the list was the problem. Each name described how the backend was split up, not what the user came to do. A prettier list still asks the user to think like the system.",
        },
        {
          type: "p",
          text: "It had lingered because the people who built CuraOS were also its first users. Engineers know which agent owns which API. To them, the list read as obvious.",
        },
        {
          type: "p",
          text: "The moment to fix it was now. The 2-hour system was ready to leave its builders. Support specialists, account managers and finance teams needed to use it without learning its architecture first.",
        },
        {
          type: "p",
          text: "One more constraint shaped everything that followed. This was an industry-sponsored project, and I had no direct access to the enterprise users.",
        },
        { type: "hinge", text: "Without users to ask, I needed a test I could hold every screen against." },
      ],
    },
    {
      title: "The compass",
      heading: "Four questions every screen had to pass",
      blocks: [
        {
          type: "cards",
          items: [
            {
              chip: "Q1",
              title: "Does someone need to know the architecture to ask a question?",
              answer: "No. Their role sets what they see, and their intent picks the agent.",
            },
            {
              chip: "Q2",
              title: "Can they tell what is happening while they wait?",
              answer: "Yes, as plain-language steps, never the internal calls.",
            },
            {
              chip: "Q3",
              title: "Can the conversation travel to the people who need it?",
              answer: "One query, one title, one ID, one link to Slack or Jira.",
            },
            {
              chip: "Q4",
              title: "Can the system learn when it gets something wrong?",
              answer: "Every answer can be rated, with a reason.",
            },
          ],
        },
        { type: "hinge", text: "The first screens I held against them were the ones the engineers had built." },
      ],
    },
    {
      title: "The struggle",
      heading: "The audit found eight problems. They were one problem.",
      blocks: [
        {
          type: "p",
          text: "CuraOS had been built entirely by engineers, with no design layer. I audited every flow and looked for the pattern behind the issues rather than a list of them.",
        },
        {
          type: "figures",
          items: [
            {
              title: "“Pick an agent first”",
              src: img("audit-think-like-system.png"),
              alt: "Old screen with every agent listed in the sidebar",
              caption: {
                lead: "Fails Q1.",
                text: "Each conversation was tied to one agent, yet every agent stayed on screen the whole time. The sidebar asked for a decision the user couldn't make.",
              },
            },
            {
              title: "The same agent name, line after line",
              src: img("audit-thinking-noise.png"),
              alt: "Old thinking panel repeating the agent name and raw tool calls",
              caption: {
                lead: "Fails Q2.",
                text: "The thinking panel repeated “License Sleuth Agent” at every step and showed raw tool calls. It was hard to tell if work was still running or done.",
              },
            },
            {
              title: "History you can't read",
              src: img("audit-random-ids.png"),
              alt: "Old conversation history listed as random IDs",
              caption: {
                lead: "Fails Q3.",
                text: "Every past conversation was a string like 70d4f49d-38fd-4e24…. Finding yesterday's ticket meant opening them one by one.",
              },
            },
            {
              kind: "list",
              title: "And no way out of the chat",
              items: [
                "No way to rate an answer, so nobody could track response quality (fails Q4).",
                "No built-in way to share a thread to Slack (fails Q3).",
                "No way to attach an image or a document to a prompt.",
                "No suggested follow-up, so users had to guess the next question.",
                "No sign of time remaining (fails Q2).",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "Nearly every friction point traced back to one cause. Users were left to deal with the system's internal architecture.",
        },
        {
          type: "quote",
          text: "They were being forced to think like the system. That line became the thesis I measured every later decision against.",
        },
        { type: "h4", text: "I couldn't reach the users, so I learned the system from the inside" },
        {
          type: "p",
          text: "I worked the problem from two directions. From the top down, I used earlier jobs-to-be-done research, desk research on how account managers and support specialists resolve lab queries, quick interviews with developers, a flow audit, competitor analysis and common AI patterns that engineers could build. From the bottom up, I broke the problem into parts, found openings and sketched early.",
        },
        {
          type: "p",
          text: "The most useful hours were walkthroughs with the developers who built CuraOS. I watched its real behaviour: the log searches, the thinking steps, the back-and-forth between tools. That is where the case for a central routing layer, feedback and easier sharing went from hunch to design direction.",
        },
        {
          type: "p",
          text: "Before every larger share-out, I held a review with the engineers. They were domain experts and proxy users at once. Each review checked two things in one conversation: can we build it, and does it remove the friction?",
        },
        {
          type: "note",
          label: "Rejected iterations needed",
          text: "Two or three early sketches or flows that lost, each shown beside the version that replaced it, with one line on why it lost.",
        },
        { type: "hinge", text: "Of all eight problems, one decision sat under the rest: who picks the agent?" },
      ],
    },
    {
      title: "The decisive scene",
      heading: "The system picks the agent, the way a teammate would",
      blocks: [
        {
          type: "p",
          text: "The existing design gave the choice to the user. Sixteen agents, one sidebar, and a conversation locked to whichever name they clicked.",
        },
        {
          type: "p",
          text: "The walkthroughs gave me the answer. The system should act like a person on the team: you describe the job, and it knows who to involve. That became the orchestration concept, built on three rules.",
        },
        {
          type: "rules",
          items: [
            { lead: "Group agents by the job they serve.", text: "Each assistant maps to one core operations workflow." },
            { lead: "Name every group the same way: [Domain] Assistant.", text: "Labels stay simple and predictable." },
            { lead: "Call them assistants.", text: "The word says the tool helps the person and doesn't replace them." },
          ],
        },
        {
          type: "tree",
          items: [
            { title: "Licensing & Billing Assistant", children: ["License Sleuth", "Billing Agent", "Slide Tracer"] },
            { title: "Enterprise Lab Assistant", children: ["Contract Concierge", "Site Hierarchy Agent"] },
            { title: "Book Close Assistant", children: ["Finance Facilitator"] },
            { title: "Lab Setup Assistant", children: ["Site Creator"] },
          ],
        },
        {
          type: "p",
          text: "Then each role sees only the assistant built for its work. A developer, who supports every user, can still choose any app.",
        },
        {
          type: "table",
          head: ["Role", "Serves", "Agents behind it", "A query they bring"],
          quoteLastColumn: true,
          rows: [
            [
              "Support specialist",
              "Hospital and lab pathology teams",
              "License Sleuth, Slide Tracer, Billing Agent",
              "“We renewed, but HER2Complete isn't showing in FullFocus”",
            ],
            [
              "Account manager",
              "Health systems and reference labs",
              "Contract Concierge, Site Hierarchy Agent",
              "“We need to drop the GI Suite at one site”",
            ],
            ["Developer", "All users", "All agents", "“Convert pilot site to full licence”"],
            ["Finance ops", "Leadership", "Finance Facilitator", "“Validate and reconcile financial records every month”"],
          ],
        },
        {
          type: "figures",
          items: [
            {
              tag: "Before",
              tagTone: "muted",
              src: img("landing-before.png"),
              alt: "Old landing screen with an agent list and conversation IDs",
              caption: {
                lead: "The user starts by translating.",
                text: "Pick an agent on the left, hunt through random IDs on the right.",
              },
            },
            {
              tag: "After",
              tagTone: "accent",
              src: img("landing-after.png"),
              alt: "New landing screen with one assistant and a single question box",
              caption: {
                lead: "The user starts with their question.",
                text: "One assistant for the role, one box, and a query list searchable by what was asked.",
              },
            },
          ],
        },
        {
          type: "p",
          text: "Once the agent choice was gone, the conversation itself had to answer the other three questions.",
        },
        {
          type: "feature",
          eyebrow: "ANSWERS Q3",
          title: "The query becomes the thing you share",
          paragraphs: [
            "The whole conversation hangs on one query. It gets an AI-written title the user can rename, and a unique QID. One click sends the thread to Slack or Jira. Another summarises it, so a support specialist can ask informed follow-ups.",
          ],
          figures: [
            {
              src: img("query-header.png"),
              alt: "Query header with an editable title, a short QID and share actions",
              caption: { lead: "A ticket you can name out loud.", text: "“12HGTYO” replaces a 36-character string." },
            },
          ],
        },
        {
          type: "feature",
          eyebrow: "ANSWERS Q2",
          title: "Steps in plain words, with the details tucked away",
          paragraphs: [
            "Right after a question goes in, a progress line shows CuraOS is working. A Show thinking toggle opens the high-level steps: routed to License Sleuth, fetching the lab's account, checking which apps its licence covers. Each action stays muted until its step finishes.",
            "The aim is confidence while waiting, a sense of the work being done, and enough transparency to trust the answer.",
          ],
          figures: [
            {
              src: img("progress.png"),
              alt: "Progress line shown right after a question is sent",
              caption: { lead: "Proof of life within a second of asking." },
            },
            {
              src: img("ai-thinking.png"),
              alt: "New thinking panel listing plain-language steps",
              maxWidth: 306,
              caption: {
                lead: "Compare with the old panel above.",
                text: "The agent is named once, and each step says what it is doing.",
              },
            },
          ],
        },
        {
          type: "feature",
          eyebrow: "ANSWERS Q4",
          title: "A thumbs-down that says why",
          paragraphs: [
            "Every answer can be rated. A thumbs-down opens a short list of reasons, such as incorrect, incomplete or unclear, with an optional note. This gives the team a way to see response quality and improve it.",
          ],
          figures: [
            {
              src: img("feedback.png"),
              alt: "Feedback flow: thumbs-down, reason list, optional note",
              caption: { lead: "Three steps, one of them optional." },
            },
          ],
        },
        {
          type: "figure",
          figure: {
            src: img("conversation-after.png"),
            alt: "The redesigned conversation screen",
            caption: {
              lead: "All four answers on one screen.",
              text: "The query on top, steps on the right, rating under the answer, and suggested next prompts so nobody has to guess the follow-up.",
            },
          },
        },
        {
          type: "hinge",
          text: "On paper, the screen passed all four questions. Whether it passes them for a support specialist on a live call is still open.",
        },
      ],
    },
    {
      title: "The proof",
      heading: "Signed off as buildable, not yet measured with users",
      blocks: [
        {
          type: "p",
          text: "The engineers confirmed the redesign was technically feasible and a real reduction in friction. That is the evidence I have today, and it comes from proxy users.",
        },
        {
          type: "p",
          text: "The pattern also scales. CuraOS runs 16 agents now, and a new one slots into an assistant without re-solving naming or interaction. The product moved from a set of engineer-built services to one experience across four roles.",
        },
        { type: "p", text: "The numbers from the start of this story are the ones I would use to close it:" },
        {
          type: "measures",
          items: [
            { title: "Tool switches per task", before: "Before: 7 hand-offs, 2 via Slack.", after: "[measure]" },
            { title: "Time to resolution", before: "Before redesign: ~2 hrs.", after: "[measure]" },
            { title: "Conversations started with the wrong agent", before: "Before: about 1 in 3.", after: "[Y%]" },
          ],
        },
        {
          type: "note",
          label: "Results needed",
          text: "Before-and-after values for the three measures above, with the time frame and how they were collected. If the redesign hasn't shipped, a lightweight unmoderated test with a handful of support specialists would give a first proxy.",
        },
        {
          type: "hinge",
          text: "Getting it signed off taught me less about CuraOS than about the question I'd started with.",
        },
      ],
    },
    {
      title: "The reframe",
      heading: "I stopped asking how to show sixteen agents",
      blocks: [
        {
          type: "reframe",
          was: "“How do I present sixteen agents clearly?”",
          now: "“What must this person know about the system before they can ask for help?”",
        },
        {
          type: "p",
          text: "For CuraOS, the right answer was nothing. The support specialist with a lab on the line shouldn't have to think like the system.",
        },
        {
          type: "p",
          text: "The limit is plain. Engineers were strong proxy users, but they are not the support specialists and account managers CuraOS serves. Next time, I would run a lightweight unmoderated test early, to check the flow matches how real users describe their problems.",
        },
        {
          type: "p",
          text: "What I keep: I can hold domain complexity and design critique in the same hand, with the people closest to the work, and still land a clear point of view.",
        },
        { type: "eyebrow", text: "Thanks" },
        {
          type: "p",
          text: "To the CuraOS engineers who walked me through the system and reviewed every share-out.",
          placeholder: "[names]",
        },
      ],
    },
  ],
};
