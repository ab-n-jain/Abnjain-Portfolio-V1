import type { Project } from "./ProjectsShowcase";

// Zoom Shiksha case study. Content from the "Zoom Shiksha Case Study" artifact
// (https://claude.ai/artifact/FHAJ2biAp3tohsVA7SLwyt). Images live in public/work/zoom-shiksha/.

const img = (name: string) => `work/zoom-shiksha/${name}`;

export const zoomShiksha: Project = {
  id: "zoom-shiksha",
  title: "Zoom Shiksha",
  kind: "Ed-tech product design",
  image: img("poster.jpg"),
  palette: ["#2d8cff", "#0b1424", "#a9a4ff"],
  tags: ["Ed-tech", "Mobile", "Research + IA"],
  eyebrow: "Case study · Zoom · Ed-tech · 8 weeks · Product design (solo)",
  headline: "A teacher on a phone, teaching to a wall of grey tiles",
  summary:
    "Zoom Shiksha is a concept for Zoom's educator app in India. It is built for primary teachers who teach from a phone and can't see whether their class is following. I designed it to send the teacher a signal from the class without asking her for more work.",
  meta: [
    { label: "Role", value: "Product designer, solo" },
    { label: "Users", value: "Primary teachers, Classes 1 to 5" },
    { label: "Scope", value: "Educator app and the live-class IA" },
    { label: "Research", value: "Survey of 22, audit of 20 rivals" },
  ],
  imageCaption: {
    lead: "The person every screen was built for.",
    text: "Saraswati is the primary persona from my research board: a primary teacher in Raipur who reads her class by its faces.",
  },
  sections: [
    {
      title: "The moment",
      heading: "She asked if everyone understood. Nobody unmuted.",
      blocks: [
        {
          type: "p",
          text: "It is a weekday morning and Saraswati is teaching Class 3 from her phone. Half her class is on a weak network, so she asks everyone to switch their cameras off. Her screen turns into a grid of grey tiles and initials.",
        },
        { type: "p", text: "She finishes the water cycle and asks if everyone understood. Nobody unmutes." },
        { type: "voice", text: "Is that a yes? Is anyone even there?" },
        {
          type: "p",
          text: "Zoom calls this a meeting with video off. To Saraswati, it is teaching to a wall. One teacher in my survey wrote, “I was unaware whether the student is attentive or no.” Another put the trade-off in one line: “If I ask them to turn the camera on, the video will start jittering.”",
        },
        {
          type: "figures",
          items: [
            {
              src: img("empathy-map.png"),
              alt: "Empathy map with sticky notes under Says, Thinks, Does and Feels",
              caption: {
                lead: "The words teachers used were about seeing, not tools.",
                text: "“If I could look at their body language, I would know if they understood the concept.”",
              },
            },
            {
              src: img("pain-points.png"),
              alt: "Mind map of teacher pain points: content management, classroom management and student cognition",
              caption: {
                lead: "Three branches, one root.",
                text: "Content, classroom and cognition problems all end in a teacher who can't tell what her class is doing.",
              },
            },
          ],
        },
        {
          type: "hinge",
          text: "She had a weak network signal. The bigger problem was that she had no signal from her class at all.",
        },
      ],
    },
    {
      title: "The size",
      heading: "7 in 10 teachers had no way to tell who was lost",
      blocks: [
        {
          type: "p",
          text: "I surveyed 22 people: 19 teachers, 2 parents and 1 other. 70% of the teachers said the missing feature was a better way to check whether students understood. The top challenge was students joining but not paying attention.",
        },
        {
          type: "p",
          text: "The stakes are highest in single-teacher schools. India has about 1.04 lakh of them, roughly 1 in 14 schools, serving about 33.76 lakh students. Nobody else is in the room to notice a lost child. The room is usually a phone: only 4.2% of rural households have a computer.",
        },
        {
          type: "stats",
          items: [
            { value: "7 in 10", label: "teachers lacked a way to check understanding" },
            { value: "10–15 min", label: "between moments when students interact" },
            { value: "8", label: "tools a teacher touches to run one class" },
            { value: "1 in 14", label: "Indian schools run on a single teacher" },
          ],
        },
        {
          type: "figure",
          figure: {
            src: img("journey-map.png"),
            alt: "User journey map across eight phases of an online class, with rows for does, touchpoints, feels, thinks, needs and opportunities",
            caption: {
              lead: "One class, eight tools.",
              text: "Zoom, WhatsApp, email, a PDF reader, PowerPoint, a video player, the phone gallery and a paper register. Attendance alone is four manual steps.",
            },
          },
        },
        {
          type: "p",
          text: "One teacher summed up the cost: “The session is an hour long but it feels that I've taught for only 30 minutes.” Outside studies agree. Over 90% of government-school teachers in a 2020 Azim Premji University study said proper online assessment is impossible.",
        },
      ],
    },
    {
      title: "The trap",
      heading: "Zoom already had polls, and the class was still silent",
      blocks: [
        {
          type: "p",
          text: "The obvious fix was more features. Zoom already has polls, a whiteboard, breakout rooms and attendance reports. So do most of the 20 rivals I audited, from Teams and Meet to Moodle and Kahoot.",
        },
        { type: "p", text: "When I asked “why” five times for each pain point, the same three causes surfaced." },
        {
          type: "rules",
          bullets: true,
          items: [
            {
              lead: "The split brain.",
              text: "The teacher is a lecturer and an IT technician at once. Every change of activity takes several clicks.",
            },
            {
              lead: "The silent gap.",
              text: "Students interact about once every 10 to 15 minutes, when the teacher asks. In between, nothing asks for their attention.",
            },
            {
              lead: "The fragile pipe.",
              text: "Sharing a static slide still streams video. When the connection drops, a student freezes or gets kicked.",
            },
          ],
        },
        {
          type: "p",
          text: "Adding buttons feeds the split brain. It lingered because the workaround was good enough: eight tools held together with WhatsApp got the lesson delivered.",
        },
        {
          type: "p",
          text: "Why now? NEP 2020 pushes blended learning. NDEAR is building shared APIs for education, and DIKSHA already carries curriculum content in 36 languages. The government platforms have content and records but no live, two-way class. I chose to plug into that stack rather than build a Zoom LMS.",
          placeholder: "[confirm the call and the one-line reason]",
        },
      ],
    },
    {
      title: "The compass",
      heading: "Three limits I set before drawing the live class",
      blocks: [
        {
          type: "cards",
          items: [
            {
              chip: "R1 · Rule from the data",
              title: "Every tap mid-lesson is a tap away from teaching.",
              answer: "From the split brain. Anything the teacher doesn't need to start herself shouldn't wait for her.",
            },
            {
              chip: "R2 · Non-goal",
              title: "I will not design the student app.",
              answer: "Students get one pop-up. Everything else they send lands with the teacher.",
            },
            {
              chip: "R3 · Trade-off",
              title: "A student who stays in class beats a sharp video.",
              answer: "From the fragile pipe. Drop the quality before you drop the child.",
            },
            {
              chip: "Also held",
              title: "Give back before it takes.",
              answer: "Lesson help for the teacher first, data for the district second.",
            },
          ],
        },
      ],
    },
    {
      title: "The first draft",
      heading: "My first draft gave the teacher 16 buttons and a plant to watch",
      blocks: [
        {
          type: "p",
          text: "By 14 July, onboarding, Home and five Calendar states had hi-fi screens. The live classroom, where Saraswati's problem sits, had none. My first IA draft showed why: it was full of conflicts I hadn't resolved.",
        },
        {
          type: "figures",
          ratios: [55, 100],
          items: [
            {
              src: img("screens-0714.png"),
              alt: "Hi-fi screens designed by 14 July: splash, sign-in, Home, Calendar, Add Event and Add Task in a dark UI",
              maxHeight: 560,
              caption: {
                lead: "Everything around the class was designed first.",
                text: "The class itself was still blank on 14 July.",
              },
            },
            {
              src: img("card-sort.png"),
              alt: "Card sort of sticky notes grouped into interaction, student attention, connectivity, class management and miscellaneous issues",
              caption: {
                lead: "The largest piles were about seeing students.",
                text: "Interaction and attention outnumber every other cluster on the board.",
              },
            },
          ],
        },
        {
          type: "cards",
          plain: true,
          items: [
            {
              chip: "Breaks R1",
              title: "A bottom bar with 16 buttons",
              answer:
                "My board crammed mute, video, chat, reactions, share, captions, whiteboard, apps, docs, notes, a question queue, a leaderboard and more into one bar. A teacher on a phone can't scan that mid-sentence.",
            },
            {
              chip: "Breaks R3",
              title: "Video as its own button",
              answer:
                "Video sat beside every other class action and streamed at full weight. On the networks my survey described, it is the first thing to freeze.",
            },
            {
              chip: "Breaks R1",
              title: "A leaderboard, described twice",
              answer:
                "The draft had a Leaderboard button and a separate gamification system, which I had flagged “same thing described twice?” They were. Two systems for one job meant two places to manage it.",
            },
            {
              chip: "Breaks R2 · to confirm",
              title: "The plant that wilted",
              answer:
                "My favourite idea was a plant on each student's screen. It bloomed while the camera saw them looking and wilted if they switched to YouTube. A traffic-light toggle sat beside it. Neither survived.",
              placeholder:
                "[why they were cut; my reading is that they needed a student app and cameras that low-bandwidth classes switch off]",
            },
          ],
        },
        {
          type: "p",
          text: "Each idea gave the teacher one more thing to launch, watch or manage. The leaderboard became one desk-based team system: a Star from the teacher feeds it, and a Warning stays private. The other three conflicts were still open when I reached the three question features.",
        },
        {
          type: "note",
          label: "Effort contrast needed",
          text: "One before-and-after time comparison, for example hours spent on the draft IA against the two days it took to resolve it.",
        },
      ],
    },
    {
      title: "The decisive scene",
      heading: "Sorting by who sends the signal settled it",
      blocks: [
        {
          type: "p",
          text: "On day 1 of the IA work, I left myself a note in Figma: “Is it okay to keep them separate?” Poll, Feedback and Quick-time events sat side by side under Class Actions. All three put a question in front of students. A quick-time event was just a poll made earlier, in Studio.",
        },
        {
          type: "p",
          text: "I had three options. Merge the three into one Ask button. Keep all three under Class Actions. Or find a rule that told them apart.",
        },
        {
          type: "p",
          text: "Comparing features couldn't decide it. On the surface they do the same thing, so every feature-by-feature table made them look mergeable.",
        },
        {
          type: "p",
          text: "What settled it was asking who sends each signal, and when. I redrew the in-session IA with a three-part legend: teacher-launched, passive display and automated. Sorted that way, the three stopped looking alike.",
        },
        {
          type: "table",
          head: ["Signal", "Who sends it", "When", "What the teacher does"],
          rows: [
            ["Poll", "Teacher", "Set in Studio or created live", "Launches it; answers are open"],
            ["Feedback", "Teacher", "Any time, from fixed templates", "One tap: “Is the topic clear?”"],
            ["Quick-time event", "Nobody; it fires on cue", "A moment authored in Studio", "Nothing. The lesson pauses, asks, and resumes"],
            ["Reactions", "Students", "Whenever they want", "Glances at icons over tiles"],
          ],
        },
        {
          type: "p",
          text: "Think of a school bell. Nobody rings it by hand. It rings on time, so the teacher can keep teaching. Quick-time events became the bell. They fill the 10 to 15 minute silent gap without asking Saraswati to remember.",
        },
        {
          type: "rules",
          items: [
            {
              lead: "If the teacher launches it, it lives in her bar.",
              text: "Poll and Feedback stay, as separate tools with separate jobs.",
            },
            {
              lead: "If nobody launches it, it gets no button.",
              text: "Quick-time events moved to Studio, tied to moments in the lesson.",
            },
            {
              lead: "If students send it, it is a display.",
              text: "Reactions became icons over student tiles, under Participants.",
            },
          ],
        },
        {
          type: "figures",
          items: [
            {
              tag: "Before",
              tagTone: "muted",
              src: img("ia-draft.png"),
              alt: "Draft IA tree of the educator app, with red conflict nodes in Core UI, class layouts, gamification and post-class feedback",
              maxHeight: 560,
              caption: {
                lead: "The draft argued with itself.",
                text: "Red nodes mark open conflicts: how many nav items, how many layouts, and a leaderboard described twice.",
              },
            },
            {
              tag: "After",
              tagTone: "accent",
              src: img("ia-final.png"),
              alt: "Final in-session navigation IA with a legend for teacher-launched, passive and automated items",
              caption: {
                lead: "The legend did the sorting.",
                text: "Each item is marked teacher-launched, passive display or automated, and placed by that mark.",
              },
            },
          ],
        },
      ],
    },
    {
      title: "The consequences",
      heading: "Once each signal had a sender, the rest of the screen followed",
      blocks: [
        { type: "p", text: "The same sort resolved the conflicts the draft had left open." },
        {
          type: "tree",
          items: [
            { title: "Top bar · the room", children: ["View mode", "Participants", "End", "Settings / More"] },
            {
              title: "Bottom bar · the lesson",
              children: ["Mic / Camera", "Share (video inside)", "Whiteboard", "Feedback", "Notes"],
            },
            { title: "Class actions", children: ["Handout", "Poll", "Quiz", "Timer"] },
            { title: "Runs by itself", children: ["Quick-time events", "Reactions on tiles"] },
          ],
        },
        {
          type: "feature",
          eyebrow: "HOLDS R1",
          title: "16 buttons became a room bar and a lesson bar",
          paragraphs: [
            "The top bar holds the room: view mode, participants, end, settings. The bottom bar holds the lesson. The four views, Classroom, Focused, Desk and Spotlight, are saved room states under View mode, so a switch from lecture to test is one tap.",
            "Theater became Focused, Gallery became Classroom, and Spotlight grew from 3 students to 5.",
          ],
          placeholder: "[why the renames, and why 5]",
          notes: [
            {
              label: "Before / after needed",
              text: "The in-session screens with both bars, before and after, each with a caption that judges it. These screens aren't designed yet.",
            },
          ],
        },
        {
          type: "feature",
          eyebrow: "HOLDS R2",
          title: "One pop-up for students, one tracker for the teacher",
          paragraphs: [
            "The quick-time pop-up became the only student-facing screen. Every answer lands with the teacher as a live tracker: green, red or grey for each student.",
            "Before designing it, I rebuilt dense teacher dashboards from Mobbin as colour-coded wireframes. The pattern held everywhere: one primary action per view, and a closed set of status colours. The tracker reuses the system's green, orange and red ramps, always with an icon. Zoom blue stays for the one thing the teacher can tap.",
          ],
          figures: [
            {
              src: img("mobbin-colour.png"),
              alt: "Colour-coded wireframes of teacher dashboards rebuilt from Mobbin references",
              caption: {
                lead: "Colour means status, never decoration.",
                text: "Each reference dashboard reduced to its primary action and its status colours.",
              },
            },
          ],
          notes: [{ label: "Frame needed", text: "A frame of the tracker itself, captioned, once designed." }],
        },
        {
          type: "feature",
          eyebrow: "HOLDS R3",
          title: "Video moved inside Share and steps down on a weak network",
          paragraphs: [
            "Video is no longer its own button. It streams from the device, the NEP portal or a link, and drops to a lighter mode when the connection gets poor.",
          ],
          notes: [{ label: "Frame needed", text: "The Share sheet and the low-network state, captioned." }],
        },
        {
          type: "feature",
          eyebrow: "GIVES BACK FIRST",
          title: "Studio got its own slot",
          paragraphs: [
            "Once quick-time events were authored ahead of time, Studio needed a home. It got its own slot in the nav. The teacher builds decks and quizzes there and sets up the moments that run her class for her. District data comes second, through Analytics.",
          ],
          figures: [
            {
              src: img("colour-tokens.png"),
              alt: "Colour tokens from the Zoom Shiksha design system: primary blues, greys, text and accents",
              caption: {
                lead: "One token set behind every screen.",
                text: "The design system already maps Error, Warning and Success modes onto the primary tokens, which the tracker relies on.",
              },
            },
          ],
        },
      ],
    },
    {
      title: "The proof",
      heading: "Resolved in the IA, not yet tested with teachers",
      blocks: [
        {
          type: "p",
          text: "There are no results yet, so I won't claim any. The live classroom exists as an IA, not as screens.",
        },
        {
          type: "p",
          text: "I did fix the 14 metrics the Analytics tab will track. The ones that answer the opening are poll and quiz participation, quiz accuracy, raise-hand count, and an at-risk flag for students whose pattern declines across sessions.",
        },
        {
          type: "measures",
          items: [
            { title: "Can the teacher tell who is lost?", before: "Before: 7 in 10 teachers had no way.", after: "[measure]" },
            { title: "Time between student signals", before: "Before: one every 10 to 15 minutes.", after: "[measure]" },
            { title: "Tools per class", before: "Before: 8.", after: "[measure]" },
          ],
        },
        {
          type: "note",
          label: "Results needed",
          text: "A usability test with a handful of teachers. Task: “Find out which students lost you in the last 5 minutes.” Measure success rate and time on Zoom today against the Shiksha prototype, with the date and how it was run.",
        },
      ],
    },
    {
      title: "What's unsolved",
      heading: "What the sort hasn't settled yet",
      blocks: [
        {
          type: "p",
          text: "Sorting by sender placed every signal the class sends. It hasn't placed everything the teacher does.",
        },
        {
          type: "rules",
          bullets: true,
          items: [
            { lead: "Mute all.", text: "It is teacher-launched, but where it sits is still undecided." },
            {
              lead: "Grading.",
              text: "I haven't decided whether Shiksha should grade at all, or leave that to the government platforms.",
            },
            { lead: "The Analytics dashboard.", text: "The 14 metrics are set. The screens aren't." },
            {
              lead: "Giving back first.",
              text: "That principle came from research on single-teacher schools, not from a teacher. It needs testing with one.",
            },
          ],
        },
        {
          type: "p",
          text: "The next step is the test above, with the pop-up and tracker as a clickable prototype on a phone, on a throttled network. My survey had 22 responses, and the student side is out of scope apart from one pop-up, so the test has to cover what the survey couldn't.",
        },
        { type: "eyebrow", text: "Thanks" },
        {
          type: "p",
          text: "To the teachers and parents who answered the survey and interviews.",
          placeholder: "[names]",
        },
        { type: "eyebrow", text: "Sources" },
        {
          type: "rules",
          bullets: true,
          items: [
            { lead: "Survey, root-cause table and competitor audit:", text: "SHIKSHA by Zoom research notes." },
            { lead: "Persona, empathy map, card sort, journey map:", text: "Zoom Shiksha FigJam board." },
            {
              lead: "Screens, IA draft, final in-session IA, design system:",
              text: "Zoom Shiksha Figma file.",
            },
            {
              lead: "School counts:",
              text: "UDISE+ 2024–25, NITI Aayog and Ministry of Education, via ThePrint and Eduadvice.",
              placeholder: "[verify against the original reports]",
            },
            { lead: "Azim Premji University 2020,", text: "via The Wire." },
          ],
        },
      ],
    },
  ],
};
