import type { Project } from "./ProjectsShowcase";

// Atlantic Avenue case study. Content from the "Atlantic Avenue Case Study" artifact
// (https://claude.ai/artifact/EL9wS8HxHP4mzXutiWqPBS). The source has no screenshots yet, so the
// only images are the pipeline diagram (re-drawn from the source's SVG) in public/work/atlantic-avenue/.

const img = (name: string) => `work/atlantic-avenue/${name}`;

export const atlanticAvenue: Project = {
  id: "atlantic-avenue",
  title: "Atlantic Avenue",
  kind: "Internal tool design",
  image: img("poster.jpg"),
  palette: ["#4cc9b0", "#11151c", "#a9a4ff"],
  tags: ["Internal tool", "Fintech", "Research + product design"],
  eyebrow: "Case study · Atlantic Avenue · Internal tool · Aug [year] to now · Research + product design",
  headline: "The software couldn't do the work, so it had to keep the record",
  summary:
    "Atlantic Avenue originates reverse mortgages with a team of three or four people and a pipeline that runs up to 70 days. I started out designing a system that automated their checks. Most of that automation is gone. What replaced it is a design for keeping the record.",
  meta: [
    { label: "Role", value: "Product designer, sole designer" },
    { label: "Users", value: "Agents, a Supervisor, a Manager" },
    { label: "Scope", value: "16 screens, 8 stages, 3 roles" },
    { label: "Status", value: "Design only, low fidelity in progress" },
  ],
  imageCaption: {
    lead: "Eight stages, two hard gates.",
    text: "Showreel needed: a short walkthrough of the lo-fi Dashboard and Financial Assessment screens. Nothing is built yet, so a clickable lo-fi prototype recording would do.",
  },
  sections: [
    {
      title: "The moment",
      heading: "The decision was made. Nothing proved it.",
      blocks: [
        {
          type: "p",
          text: "Picture the Supervisor with a borrower's file open and HUD guidance in another window. The Agent has worked out the financial assessment by hand and uploaded it as a document. Now the Supervisor works out three numbers alone: the LESA determination, the Principal Limit Factor and the Maximum Claim Amount. No system proposes them. They type them in, choose approve, and move on.",
        },
        { type: "voice", text: "If someone asks in six months how this loan was approved, what will I show them?" },
        {
          type: "p",
          text: "In the requirements, this step is “Stage 4: Underwriting Decision”. To the Supervisor, it is a judgment call with their name on it, and the only thing behind it is a note anyone can edit.",
        },
        {
          type: "note",
          label: "Scene check",
          text: "This scene is built from the screen brief, not from an observed moment. If you have a real, anonymised moment from a stakeholder session, swap it in. Keep it to one person in one scene.",
        },
        { type: "hinge", text: "One decision, one Supervisor. The pipeline around it is much longer." },
      ],
    },
    {
      title: "The size",
      heading: "Eight stages, two hard gates, up to 70 days, all done by hand",
      blocks: [
        {
          type: "p",
          text: "A reverse mortgage at Atlantic Avenue moves through eight stages, from a lead the sales team assigns to a handoff to servicing. Borrowers are at least 62 for a government HECM, or 55 for a private jumbo loan.",
        },
        {
          type: "p",
          text: "I checked the stage timelines against HECM industry data. Application to funding runs 41 to 70 days. That is longer than the industry's usual 30 to 60 days, and inside its 45 to 75 day range for complex files. It is slow because people do nearly every step themselves.",
        },
        {
          type: "stats",
          items: [
            { value: "41–70", label: "days from application to funding" },
            { value: "8", label: "stages from lead to servicing handoff" },
            { value: "2", label: "hard gates with no override" },
            { value: "3–4", label: "people run it: a Manager, a Supervisor, 1–2 Agents" },
          ],
        },
        {
          type: "figure",
          figure: {
            src: img("pipeline.png"),
            alt: "The eight-stage pipeline with per-stage day ranges. Counseling and Underwriting are hard gates. Counseling through Funding adds up to 41 to 70 days.",
            caption: {
              lead: "Both hard gates sit in the first half.",
              text: "A file that stalls at counseling or underwriting holds up every stage after it, and the timeline was checked against industry data, not this team's files.",
            },
          },
        },
        {
          type: "note",
          label: "Data needed",
          text: "How many files the team runs per month, and how often a file stalls at one of the two gates. The proof section needs the same numbers to close the loop. [files / month] [stalls at a gate]",
        },
        { type: "hinge", text: "So why not automate the slow parts?" },
      ],
    },
    {
      title: "The trap",
      heading: "Automating the checks would have designed a product that couldn't exist",
      blocks: [
        {
          type: "p",
          text: "I started in August at a desk, not with the team. I used Claude to research how a HECM moves from screening to closing and what a processor does all day. Then I had it draft a jobs-to-be-done document and a 14-page PRD. The draft warned me itself: it described how pipelines usually work, not how this company works.",
        },
        {
          type: "p",
          text: "Those first requirements made the obvious fix sound finished. The system would generate each file's document checklist, validate the counseling certificate, propose the LESA determination, calculate PLF and Max Claim, and route conditions to the Agent.",
        },
        {
          type: "p",
          text: "Almost none of it survived contact with the team. Required documents change from state to state, so one checklist can't hold. Uploads can't be sorted automatically. Nothing can check a counselor's status or a certificate's expiry. The financial figures come from the client and are worked out by hand.",
        },
        {
          type: "p",
          text: "It lingered on paper. Over review rounds 3 to 6, each automated step turned back into a person's job, but the PRDs were never updated after round 2. For four rounds they described a product that no longer existed. I moved every live decision into one decision log and made it the source of truth.",
        },
        { type: "p", text: "Why now:", placeholder: "[why the client commissioned this platform at this point]" },
        {
          type: "p",
          text: "One constraint shaped the rest. This is a design-only engagement: no build, no integrations, no rollout. Whatever the screens promised, a person would still be doing the work.",
        },
        { type: "hinge", text: "If the system wasn't going to do the work, what was it for?" },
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
              title: "When a person does the work, what must the system remember?",
              answer: "A locked entry for every decision, and a Case ID for every lead, even one that doesn't qualify.",
            },
            {
              chip: "Q2",
              title: "Can each person see their next action without searching?",
              answer: "Yes. Priority comes from the stage and the deadline, and nobody sets it by hand.",
            },
            {
              chip: "Q3",
              title: "Where does a rule stop someone, and how does it say so?",
              answer: "At two hard gates, with no override, and a Notes field for anything that needs saying.",
            },
            {
              chip: "Q4",
              title: "Is this a different screen, a different action or different rows?",
              answer: "Everyone gets the same navigation. Roles only add, they never take away.",
            },
          ],
        },
        { type: "hinge", text: "The first thing I held against them was my own early work." },
      ],
    },
    {
      title: "The struggle",
      heading: "My first drafts failed in four ways. They were one failure.",
      blocks: [
        {
          type: "p",
          text: "Between August and the end of Phase 0, I had a JTBD, a PRD, a flow diagram and a set of concept sketches in Figma. Read against the four questions, each one failed somewhere.",
        },
        {
          type: "cards",
          plain: true,
          items: [
            {
              chip: "Fails Q4",
              title: "Eleven roles for a team of four",
              answer:
                "The JTBD began with 12 roles. I cut it to 11 once I removed every borrower-facing feature. The PRD then gave eight of them full personas, from Counseling Coordinator to Servicing Specialist. Phase 0 showed the real team is one Manager, one Supervisor and one or two Agents. I collapsed the 11 into three system roles. The jobs were real. The separate logins weren't.",
            },
            {
              chip: "Fails Q1",
              title: "A checklist that couldn't know the rules",
              answer:
                "My first file view had a generated document checklist. Required documents vary by state, so it could never be right. The Agent now names each required document and uploads under it. Every tagged document flows into a Case Binder that builds itself across Application, Closing and Funding. I designed it once and reused it on three screens.",
            },
            {
              chip: "Fails Q2",
              title: "A deadline with no sense of urgency",
              answer:
                "My first sketch of the task table, “Pending Loans”, had loan, client, agent, status and a deadline column. It had no priority at all. The next idea, a fixed High, Medium, Low label, couldn't tell a hard gate from a due date.",
            },
            {
              chip: "Fails Q4",
              title: "One dashboard that showed everyone everything",
              answer:
                "The early model gave every role the same view of every file. I had also mixed up what a role can do with which files it can see. Separating the two fixed it. Agents see their assigned files, a Supervisor sees their team in their region, and the Manager sees the whole region.",
            },
          ],
        },
        {
          type: "p",
          text: "Each failure came from the same place. My drafts assumed the system would do the work, so they designed for its output. The team does the work, so the system's job is what comes after.",
        },
        {
          type: "quote",
          text: "The system can't do the work, so it has to keep the record. That line became the test for every decision after it.",
        },
        { type: "h4", text: "I started at a desk, so the review rounds became my research" },
        {
          type: "p",
          text: "Phase 0 put seven open questions to the team. Their answers changed the project's shape: the engagement is design-only, the 11 job functions are three roles, CAIVRS checks are manual, and the counseling gate has no override. After that, each review round settled a few more decisions, and I logged every one with its reason and round.",
        },
        {
          type: "p",
          text: "Two smaller iterations lost along the way. I had an Eligibility Screener beside the RML Calculator, which began as a line in my own August sketch notes. The client was plain: “There will only be a calculator.” I merged them and moved the Calculator to Tier 1, because it now creates the Case ID. A lead that didn't qualify used to vanish. Now it is registered with a reason and a follow-up date.",
        },
        { type: "p", text: "I also had separate closing and funding checklists. The self-building Case Binder replaced both." },
        {
          type: "note",
          label: "Before and after needed",
          text: "One pair from Figma: the August “Pending Loans” sketch from the Concept Sketches frame, beside the lo-fi Pending Actions table. Give each a one-line caption that judges it.",
        },
        { type: "hinge", text: "Of everything the record had to hold, one moment mattered most: the underwriting decision." },
      ],
    },
    {
      title: "The decisive scene",
      heading: "The decision writes its own record",
      blocks: [
        {
          type: "p",
          text: "My own first sketches had half the answer. I had annotated the Notes panel as the single point of contact for the whole file, holding notes from everyone who touched it. Separately, I had sketched a status-change log: a reason, then “Status changed from X to Y”. I hadn't yet seen that the two had different jobs.",
        },
        { type: "p", text: "Back to the Supervisor's afternoon. I had three places the decision could live:" },
        {
          type: "rules",
          items: [
            {
              lead: "The shared Notes field.",
              text: "Already there and already used. But anyone can edit it, so it proves nothing.",
            },
            {
              lead: "A formal note the Supervisor writes.",
              text: "Better, but it adds writing to a screen that is already all manual entry. It is still the Supervisor describing their own decision.",
            },
            {
              lead: "A locked entry the system writes from the submitted form,",
              text: "beside an optional Notes field for context.",
            },
          ],
        },
        {
          type: "p",
          text: "What settled it: Stage 4 is almost entirely manual entry, so something has to prove a real review happened. An editable note can't. I chose the third option and set four rules for it.",
        },
        {
          type: "rules",
          items: [
            { lead: "Two elements, never one.", text: "Notes is for context and can change. The locked entry is the record and can't." },
            {
              lead: "The system writes it the instant the Supervisor submits.",
              text: "It captures the LESA figure, PLF, Max Claim and the outcome. The Supervisor doesn't author it.",
            },
            {
              lead: "No one can edit or delete it, the Supervisor included.",
              text: "A correction creates a new entry.",
            },
            {
              lead: "The two must never look alike.",
              text: "The Agent's prepared data sits up top, read-only, and the Supervisor's entry zone sits clearly apart below it.",
            },
          ],
        },
        {
          type: "note",
          label: "Scene detail needed",
          text: "How the choice was actually made: a review call, a sketch, or a question to the client. One or two sentences.",
        },
        {
          type: "p",
          text: "Once the underwriting record existed, I could see the same pattern across the file. Every point where a person makes a call now leaves something behind.",
        },
        {
          type: "tree",
          items: [
            { title: "Lead becomes a case", children: ["Case ID, even if not eligible", "Rejection reason", "Follow-up, default yes"] },
            { title: "Counseling gate", children: ["Certificate, uploaded by hand", "Supervisor approval", "Who approved, and when"] },
            { title: "Underwriting decision", children: ["LESA figure", "PLF and Max Claim", "Outcome, locked on submit"] },
            { title: "Activity log", children: ["Every status change", "Reason + “from X to Y”", "Never edited or deleted"] },
          ],
        },
        {
          type: "p",
          text: "Each role sees the same screens with different rows. Only the gated panels differ, and for an Agent they are absent, not greyed out.",
        },
        {
          type: "table",
          head: ["Role", "Sees", "At the gates", "Looks for first"],
          rows: [
            ["Agent", "Only the files assigned to them", "Uploads the certificate, prepares the assessment", "“What needs me”"],
            ["Supervisor", "Their team, within their region", "Approves the certificate, submits the underwriting decision", "The Pending Decisions panel"],
            ["Manager", "The whole region, as superuser", "Can view the worksheet, can't act on it", "Pipeline analytics"],
          ],
        },
        {
          type: "note",
          label: "Before / after media needed",
          text: "Before: the August Notes panel sketch, annotated as the single point of contact for the file (“Everything in one editable box”). After: the lo-fi Financial Assessment Worksheet, showing Notes beside the locked entry after submit (“Context and record, side by side and unmistakable”).",
        },
        { type: "p", text: "With the record in place, the rest of the screens had to answer the other three questions." },
        { type: "h4", text: "Answers Q2 · Priority the system works out, never a person" },
        {
          type: "p",
          text: "Pending Actions uses five levels. A counseling or underwriting task is always a Blocker, because those are the only two hard gates. A task turns Critical inside the last 30% of its stage's time. Blocker wins over Critical, so a gate task near its deadline still reads as Blocker.",
        },
        { type: "p", text: "Each level is an icon plus a text label, never colour alone, to meet WCAG 2.2 AA." },
        {
          type: "table",
          head: ["Level", "Rule"],
          rows: [
            ["■ Blocker", "Task belongs to the Counseling Gate or the Underwriting Decision"],
            ["! Critical", "Within 30% of its stage's remaining time"],
            ["▲ High", "[rule for High]"],
            ["● Medium", "[rule for Medium]"],
            ["▼ Low", "[rule for Low]"],
          ],
        },
        { type: "h4", text: "Answers Q3 · A gate that says no without scolding" },
        {
          type: "p",
          text: "The Counseling Gate Tracker leads with its approval state: waiting for the Supervisor, or approved, with who and when. The platform doesn't check the counselor or the expiry date. The Supervisor's approval is the check, and there is no override. Anything that needs escalating goes in Notes.",
        },
        {
          type: "p",
          text: "The open design question is how to show “you can't push this through” without making it feel like a punishment.",
        },
        {
          type: "note",
          label: "Media needed",
          text: "The lo-fi Counseling Gate Tracker, with the approval state as the most visible thing on screen.",
        },
        { type: "h4", text: "Answers Q4 · One dashboard, three sets of rows" },
        {
          type: "p",
          text: "The Dashboard is the first screen I'm designing, because every other screen depends on its scoping. Active Cases and Pending Actions are always there. A Supervisor's tasks split into “Your Tasks” and “Agent's Tasks”. Pending Decisions appears for the Supervisor and Manager, and Pipeline Analytics for the Manager.",
        },
        {
          type: "note",
          label: "Media needed",
          text: "The lo-fi Dashboard for an Agent beside the same Dashboard for a Supervisor.",
        },
        {
          type: "hinge",
          text: "On paper, every Tier 1 screen now has a brief that passes the four questions. None of it has met the team on screen yet.",
        },
      ],
    },
    {
      title: "The proof",
      heading: "Specified in full, not yet tested with the team",
      blocks: [
        {
          type: "p",
          text: "There are no results yet, and I won't claim any. What exists today: all seven Phase 0 questions are answered, every decision sits in a log with its reason and round, and every active screen has a brief. Phase 1 takes all 16 screens to low fidelity, Dashboard first.",
        },
        { type: "p", text: "The numbers from the start of this story are the ones I'd use to close it:" },
        {
          type: "measures",
          items: [
            {
              title: "Days from application to funding",
              before: "Before: 41–70, an industry-checked estimate.",
              after: "[measure]",
            },
            { title: "Files that stall at a hard gate", before: "Before: [X].", after: "[Y]" },
            {
              title: "Supervisor finds the record of a decision",
              before: "Before: only an editable note existed.",
              after: "[lo-fi test result]",
            },
          ],
        },
        {
          type: "note",
          label: "Results needed",
          text: "The first proxy is a lo-fi review with the team: walk each role through the Dashboard, and ask the Supervisor to find “the record of this decision” on the worksheet. Add the dates, what you measured and what happened. The pipeline numbers can only come if the client builds it.",
        },
        {
          type: "hinge",
          text: "Writing the decision log taught me less about mortgages than about the question I'd started with.",
        },
      ],
    },
    {
      title: "The reframe",
      heading: "I stopped asking what the system could do for them",
      blocks: [
        {
          type: "reframe",
          was: "“What can the system do for these people?”",
          now: "“What does it have to remember when they do the work themselves?”",
        },
        {
          type: "p",
          text: "For Atlantic Avenue, the answer each time was to keep the record: a Case ID for every lead, a locked entry for every decision, and a binder that builds as documents arrive.",
        },
        {
          type: "p",
          text: "The limits are plain. The first JTBD and PRD came from desk research with an AI assistant, not from interviews with the team, and the review rounds corrected most of it.",
          placeholder: "[interviews or shadowing you ran]",
        },
        {
          type: "p",
          text: "The timeline is checked against industry data, not this team's files. Still open: whether Notes and the Activity Log are one element, what non-borrowing spouse tracking looks like after closing, and what the Manager configures in settings.",
        },
        {
          type: "p",
          text: "What I keep: a decision log that outranks the spec. When the documents drift, the log is what tells me which version of the product is real.",
        },
        { type: "eyebrow", text: "Thanks" },
        {
          type: "p",
          text: "To the Atlantic Avenue team, who answered every Phase 0 question and confirmed each round of decisions.",
          placeholder: "[names]",
        },
      ],
    },
  ],
};
