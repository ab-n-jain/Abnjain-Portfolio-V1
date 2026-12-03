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
          text: "I surveyed 22 people: 19 teachers, 2 parents and 1 other. The top challenge was students joining but not paying attention. 70% of teachers said the missing feature was a better way to check whether students understood. 79% already taught on Zoom and 64% on Google Meet, both built for meetings.",
        },
        {
          type: "p",
          text: "Then I narrowed it to the slice where it hurts most. India has about 14.71 lakh schools. About 1.04 lakh of them, roughly 1 in 14, run on a single teacher and serve about 33.76 lakh students. In those classes there is nobody else to notice a lost child.",
        },
        {
          type: "p",
          text: "The device is a phone. 82.1% of rural 15 to 29 year olds own a smartphone, but only 4.2% of rural households have a computer.",
        },
        {
          type: "stats",
          items: [
            { value: "7 in 10", label: "teachers lacked a way to check understanding" },
            { value: "1 in 14", label: "Indian schools run on a single teacher" },
            { value: "4.2%", label: "of rural homes have a computer; most rural youth have a phone" },
            { value: "8", label: "tools a teacher touches to run one class" },
          ],
        },
        {
          type: "figure",
          figure: {
            src: img("journey-map.png"),
            alt: "User journey map across eight phases of an online class, with rows for does, touchpoints, feels, thinks, needs and opportunities",
            caption: {
              lead: "One class, eight tools.",
              text: "Zoom, WhatsApp, email, a PDF reader, PowerPoint, a video player, the phone gallery and a paper register. Attendance alone is a chain of four manual steps.",
            },
          },
        },
        {
          type: "p",
          text: "Outside research tells the same story. In a 2020 Azim Premji University study of government-school teachers, over 90% said it is impossible to properly assess students online. In a 2021 survey of 200 Delhi teachers, 71% named lack of interaction as a challenge. One teacher I spoke with said, “The session is an hour long but it feels that I've taught for only 30 minutes.”",
        },
        { type: "hinge", text: "So why not just give Saraswati better polls? Zoom already has them." },
      ],
    },
    {
      title: "The trap",
      heading: "Zoom already had the features. That was the problem.",
      blocks: [
        {
          type: "p",
          text: "The obvious fix is a feature list: polls, a whiteboard, breakout rooms, attendance reports. Zoom has all of them. So do most of the 20 rivals I audited, from Teams and Meet to Moodle and Kahoot.",
        },
        {
          type: "p",
          text: "The features were built for adults in meetings. When I asked “why” five times for each pain point, three root causes kept surfacing.",
        },
        {
          type: "rules",
          items: [
            {
              lead: "The split brain.",
              text: "The teacher is a lecturer and an IT technician at once. Every change of activity takes several clicks.",
            },
            {
              lead: "The silent gap.",
              text: "Students interact about once every 10 to 15 minutes, when the teacher asks a question. In between, nothing asks for their attention.",
            },
            {
              lead: "The fragile pipe.",
              text: "Sharing a static slide still streams video. When the connection drops, a student freezes or gets kicked.",
            },
          ],
        },
        {
          type: "p",
          text: "It lingered because the workaround was just good enough. Eight tools held together with WhatsApp got the lesson delivered.",
        },
        {
          type: "p",
          text: "Why now? NEP 2020 pushes blended learning. NDEAR is building shared APIs for education, and DIKSHA already carries curriculum content in 36 languages. What the government platforms lack is live, two-way teaching.",
        },
        {
          type: "p",
          text: "The second obvious fix was a Zoom LMS. I weighed three options: build one, plug into third-party ones, or integrate with DIKSHA and NDEAR. I chose the government stack for content, attendance and records.",
          placeholder: "[confirm the call and the one-line reason]",
        },
        {
          type: "hinge",
          text: "Adding features was easy. Deciding what the teacher should never have to do was harder.",
        },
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
              title: "How does a shy student say “I'm lost” without unmuting?",
              answer: "A quiet signal the teacher sees for the whole class.",
            },
            {
              chip: "Q2",
              title: "How does the teacher change the whole room in one tap?",
              answer: "A classroom has states. Save them, don't rebuild them.",
            },
            { chip: "Q3", title: "What happens when the network drops?", answer: "Degrade, don't disconnect." },
            {
              chip: "Q4",
              title: "Does it give back before it takes?",
              answer: "Lesson help for the teacher first, data for the district second.",
            },
          ],
        },
        { type: "hinge", text: "These read well on a page. My first drafts broke most of them." },
      ],
    },
    {
      title: "The struggle",
      heading: "Every early version asked the teacher to do more",
      blocks: [
        {
          type: "p",
          text: "I sorted every survey answer and interview note on a board before drawing anything. The clusters were interaction, attention, connectivity and class control.",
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
                lead: "Everything around the class was designed by 14 July.",
                text: "The live classroom, where Saraswati's problem sits, had no screens yet.",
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
          type: "p",
          text: "My first IA draft showed why the classroom was still blank. It was full of conflicts I hadn't resolved. I held each early idea against the four questions.",
        },
        {
          type: "cards",
          plain: true,
          items: [
            {
              chip: "Fails Q2",
              title: "A bottom bar with 16 buttons",
              answer:
                "My board crammed mute, video, chat, reactions, share, captions, whiteboard, apps, docs, notes, a question queue, a leaderboard and more into one bar. A teacher on a phone can't scan that mid-sentence.",
            },
            {
              chip: "Fails Q3",
              title: "Video as its own button",
              answer:
                "Video sat beside every other class action and streamed at full weight. On the networks my survey described, that is the first thing to freeze.",
            },
            {
              chip: "Fails Q1",
              title: "Points, a point store, and a leaderboard twice",
              answer:
                "The draft listed a Leaderboard button and a separate gamification system. I had flagged them “same thing described twice?” They were. An individual ranking also puts the shy student on show.",
            },
            {
              chip: "Fails Q3 · to confirm",
              title: "The plant that wilted",
              answer:
                "My favourite idea was a plant on each student's screen. It bloomed while the camera saw them looking and wilted if they switched to YouTube. A traffic-light toggle sat beside it. Neither survived as drawn.",
              placeholder: "[why they were cut; my reading is that they needed cameras low-bandwidth classes switch off]",
            },
          ],
        },
        {
          type: "figures",
          items: [
            {
              kind: "list",
              title: "And the views changed meaning",
              items: [
                "Gallery became Classroom.",
                "Theater, where students see only the teacher's content, became Focused, for tests mid-class.",
                "Desk gained anonymous teacher drop-ins.",
                "Spotlight grew from 3 students on the podium to 5. [why the renames, and why 5]",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "Each failure had the same shape. The idea gave the teacher one more thing to launch, watch or manage, while the class stayed silent.",
        },
        {
          type: "quote",
          text: "A teacher shouldn't have to ask for every signal. The class should send it, and the screen should carry it to her.",
        },
        {
          type: "p",
          text: "The two days of IA work after the draft went into resolving those conflicts one by one. Studio got a name and its own slot. Reviewing student work found a home under Analytics. Co-hosts became something you add when you create a class.",
        },
        {
          type: "note",
          label: "Effort contrast needed",
          text: "One before-and-after time comparison, for example hours on the draft IA against the two days it took to resolve it. It shows the cost of the struggle in a number.",
        },
        { type: "hinge", text: "One conflict took longer than the rest, because three features looked like the same thing." },
      ],
    },
    {
      title: "The decisive scene",
      heading: "Three questions on one screen, sorted by who asks them",
      blocks: [
        {
          type: "p",
          text: "Poll, quick-time event and feedback all put a question in front of students. In the draft they sat side by side under Class Actions. On day 1 I left myself a note in Figma: is it okay to keep them separate?",
        },
        {
          type: "p",
          text: "The usual move is to merge features that look alike. One “Ask” button would have been tidy. It would also have put every question back in the teacher's hands, mid-lesson, on a phone.",
        },
        {
          type: "p",
          text: "What settled it was asking who sends each signal, and when. I redrew the in-session IA with a three-part legend: teacher-launched, passive display and automated. Sorted that way, three rules fell out.",
        },
        {
          type: "rules",
          items: [
            {
              lead: "Sort by sender, not by shape.",
              text: "If the teacher launches it, it lives in her bar. If nobody launches it, it never gets a button.",
            },
            {
              lead: "The top bar holds the room, the bottom bar holds the lesson.",
              text: "View mode, participants and end sit up top. Mic, share, whiteboard, feedback and notes sit below.",
            },
            { lead: "Students get one pop-up.", text: "Every other answer lands with the teacher." },
          ],
        },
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
          type: "table",
          head: ["Signal", "Who sends it", "When", "What the teacher does"],
          rows: [
            ["Poll", "Teacher", "Set in Studio or created live", "Launches it; answers are open"],
            ["Feedback", "Teacher", "Any time, from fixed templates", "One tap: “Is the topic clear?”"],
            ["Quick-time event", "Nobody, it fires on cue", "A moment authored in Studio", "Nothing; the lesson pauses, asks, resumes"],
            ["Reactions", "Students", "Whenever they want", "Glances at icons over tiles"],
          ],
        },
        {
          type: "p",
          text: "Think of a school bell. Nobody rings it by hand. It rings on time, so the teacher can keep teaching. Quick-time events are the bell. They fill the 10 to 15 minute silent gap without asking Saraswati to remember.",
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
              alt: "Final in-session navigation IA, split into top bar and bottom bar, with a legend for teacher-launched, passive and automated items",
              caption: {
                lead: "Every item says who sends it.",
                text: "The legend did the sorting: teacher-launched, passive display, or automated.",
              },
            },
          ],
        },
        { type: "p", text: "With the senders sorted, the rest of the screen had to answer the other questions." },
        {
          type: "feature",
          eyebrow: "ANSWERS Q1",
          title: "A live tracker: green, red or grey for each student",
          paragraphs: [
            "The pop-up answers, reactions and quick-time results land with the teacher as one tracker. Before designing it, I rebuilt dense teacher dashboards from Mobbin as colour-coded wireframes. The pattern held everywhere: one primary action per view, and a closed set of status colours.",
            "So the tracker reuses the system's green, orange and red ramps, always with an icon. Zoom blue stays for the one thing the teacher can tap.",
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
        },
        { type: "note", label: "Frame needed", text: "A frame of the tracker itself, captioned, once designed." },
        {
          type: "feature",
          eyebrow: "ANSWERS Q4",
          title: "Studio gives back first",
          paragraphs: [
            "Studio has its own slot in the nav. The teacher builds lecture decks and quizzes there, and authors the quick-time events that run her class for her. Data for the district comes second, through Analytics.",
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
        { type: "h4", text: "Answers Q2 · Four views the teacher switches in one tap" },
        {
          type: "p",
          text: "Classroom, Focused, Desk and Spotlight are saved room states under View mode. Moving from a lecture to a test is one tap, not a rebuild.",
        },
        {
          type: "note",
          label: "Before / after needed",
          text: "The in-session screens with the view switcher, before and after, each with a caption that judges it. These screens aren't designed yet.",
        },
        { type: "h4", text: "Answers Q3 · Video moves inside Share and steps down on a weak network" },
        {
          type: "p",
          text: "Video is no longer its own button. It streams from the device, the NEP portal or a link, and drops to a lighter mode when the connection gets poor.",
        },
        { type: "note", label: "Frame needed", text: "The Share sheet and the low-network state, captioned." },
        {
          type: "hinge",
          text: "On paper, the structure passes all four questions. Whether it passes them for Saraswati mid-lesson is still open.",
        },
      ],
    },
    {
      title: "The proof",
      heading: "Resolved in the IA, not yet tested with teachers",
      blocks: [
        {
          type: "p",
          text: "There are no results yet, so I won't claim any. The live classroom is designed in the IA, not yet in screens.",
        },
        {
          type: "p",
          text: "I did fix the list of 14 metrics the Analytics tab will track. The ones that close the loop on the opening are poll and quiz participation, quiz accuracy, raise-hand count and an at-risk flag for students whose pattern declines across sessions.",
        },
        { type: "p", text: "The numbers from the start of this story are the ones I would use to close it:" },
        {
          type: "measures",
          items: [
            { title: "Can the teacher tell who is lost?", before: "Before: 7 in 10 teachers had no way.", after: "[measure]" },
            { title: "Tools per class", before: "Before: 8.", after: "[measure]" },
            {
              title: "Time between student signals",
              before: "Before: about one every 10 to 15 minutes.",
              after: "[measure]",
            },
          ],
        },
        {
          type: "note",
          label: "Results needed",
          text: "A usability test with a handful of teachers. Task: “Find out which students lost you in the last 5 minutes.” Measure success rate and time on Zoom today against the Shiksha prototype, with the date and how it was run.",
        },
        { type: "hinge", text: "Working through it changed the question I started with." },
      ],
    },
    {
      title: "The reframe",
      heading: "From more screens to fewer asks",
      blocks: [
        {
          type: "reframe",
          was: "“How can a teacher see more of her class?”",
          now: "“Which signals should she never have to ask for?”",
        },
        {
          type: "p",
          text: "For Saraswati, that meant the class sends the signal and the screen carries it, while she keeps teaching.",
        },
        {
          type: "p",
          text: "The limits are real. My survey had 22 responses. The student side is out of scope apart from one pop-up. Where “Mute all” sits is undecided, the Analytics dashboard has no screens yet, and I haven't settled whether Shiksha should grade at all. The “give back before it takes” principle came from research on single-teacher schools, not from a teacher, and still needs testing with one.",
        },
        {
          type: "p",
          text: "What I keep: sort a crowded screen by who sends each signal, and most of the buttons sort themselves.",
        },
        { type: "eyebrow", text: "Thanks" },
        {
          type: "p",
          text: "To the teachers and parents who answered the survey and interviews.",
          placeholder: "[names]",
        },
        { type: "eyebrow", text: "Sources" },
        {
          type: "p",
          text: "Survey, root-cause table and competitor audit: SHIKSHA by Zoom research notes. Persona, empathy map, card sort, pain points and journey map: Zoom Shiksha FigJam board. Screens, IA draft, final in-session IA and design system: Zoom Shiksha Figma file. School and teacher counts: UDISE+ 2024–25, NITI Aayog and Ministry of Education, via ThePrint and Eduadvice. Azim Premji University 2020, via The Wire; Kamal & Illiyan 2021, AAOU Journal.",
          placeholder: "[verify school counts against the original reports]",
        },
      ],
    },
  ],
};
