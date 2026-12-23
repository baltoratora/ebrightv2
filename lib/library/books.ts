type Chapter = [title: string, body: string, prompt: string, related: string];

function guide(
  code: string,
  title: string,
  author: string,
  intro: string,
  source: string,
  sourceTitle: string,
  chapters: Chapter[],
) {
  return {
    id: code + ".0",
    title,
    author,
    intro,
    source,
    sourceTitle,
    chapters: chapters.map(([title, body, prompt, related], i) => ({
      id: code + "." + (i + 1),
      title,
      body,
      prompt,
      related,
    })),
  };
}

export const books = [
  guide(
    "B1",
    "The 7 Habits of Highly Effective People",
    "Stephen R. Covey",
    "Think of a week that felt busy but left something important unfinished. Carry that week through these seven reflections. The first three consider your own choices, the next three examine work with others, and the last asks what makes the effort sustainable.",
    "https://www.franklincovey.com/books/the-7-habits-of-highly-effective-people/",
    "Book information at FranklinCovey",
    [
      [
        "Choosing a response",
        "A meeting moves to a time you cannot attend. You cannot change somebody else’s calendar, but you can explain the conflict, send a question ahead or propose a second way to contribute. Covey’s first habit invites a distinction between influence and control. There is also a limit to this idea. A person can make a thoughtful choice and still face an unfair constraint.",
        "What could you do today, and what would require someone else to change a rule?",
        "1.17",
      ],
      [
        "Working backwards",
        "Imagine a new colleague finishing their first day. You want them to be able to handle one ordinary request without help. That picture changes the training you design. Instead of listing every menu in the system, you might provide a realistic request, a worked example and a chance to try. An outcome makes it easier to decide what to leave out.",
        "What would someone be able to do if your next project succeeded?",
        "8.4",
      ],
      [
        "Protecting time",
        "An urgent message arrives during the only hour available to prepare a lesson. Replying can feel productive because it produces a visible result immediately. Putting priorities into practice means recognising what the interruption would displace. A real emergency can justify changing plans. A notification alone gives you little information about urgency.",
        "Which important task lost time last week, and what took its place?",
        "2.4",
      ],
      [
        "Designing a fair exchange",
        "Two clubs need the hall on Friday. One needs a quiet recording space and the other needs room for forty people. Splitting the hall in half serves neither. A smaller soundproof room could meet the first club’s real need and free the hall for the second. Before calling a deal fair, check whether each group can genuinely decline it.",
        "What is each person trying to achieve behind the request they made?",
        "2.14",
      ],
      [
        "Listening before answering",
        "Someone says a report is too long. You start cutting pages, then learn that the real problem was finding one number during meetings. Try offering a tentative paraphrase and waiting for a correction. The aim is to learn enough to change your response. The other person should be free to tell you that you misunderstood.",
        "Which part of a recent conversation did you infer without checking?",
        "6.9",
      ],
      [
        "Making differences useful",
        "A designer wants fewer fields on a form. An administrator needs reliable records. Together they notice that returning applicants already supplied most of the information. A prefilled form with an edit step can improve both experiences. The interesting part is the new design that emerged once the two concerns were visible together.",
        "Which disagreement could you turn into two requirements for the same solution?",
        "1.7",
      ],
      [
        "Making room for renewal",
        "Imagine practising a difficult skill every evening until the practice itself becomes exhausting. Covey’s final habit asks what replenishes your capacity to keep going. Learning, rest, relationships and a sense of purpose can compete for the same evening. A useful experiment is small enough to repeat and flexible enough to change.",
        "What restores your energy even when you have no result to show for it?",
        "1.19",
      ],
    ],
  ),
  guide(
    "B2",
    "The Art of War",
    "Sun Tzu",
    "This ancient text asks what a conflict costs, what can be known in advance and how circumstances change a decision. These thirteen reflections follow the chapter order in Lionel Giles’s translation. The everyday examples are analogies. Test where each one helps and where a military comparison stops making sense.",
    "https://www.gutenberg.org/files/132/132-h/132-h.htm",
    "Read Lionel Giles’s translation at Project Gutenberg",
    [
      [
        "Before committing",
        "Chapter one invites comparison before action. Imagine choosing between two venues. One holds twice as many guests but has a single evening bus home. A capacity figure looks conclusive until you ask who can actually attend. Write down the conditions each option needs and circle the ones you have only assumed.",
        "Which assumption, if wrong, would reverse your preference?",
        "1.16",
      ],
      [
        "The cost of delay",
        "The second chapter follows the burden of keeping an effort going. A volunteer project may have a small cash budget and still consume a large share of everyone’s evenings. List the costs that recur each week and distinguish them from the money already spent.",
        "What does an extra week cost, and who carries that cost?",
        "2.4",
      ],
      [
        "What is worth preserving?",
        "The third chapter invites a comparison between the result and what is destroyed in reaching it. Winning an argument about a shared timetable can leave colleagues unwilling to trade shifts later. If cooperation is part of the desired outcome, how the decision is reached belongs in the evaluation.",
        "What would make a formal victory feel like a loss?",
        "4.5",
      ],
      [
        "Readiness",
        "Chapter four distinguishes what can be prepared from what depends on circumstances. A museum can train guides and provide clear signs before a school visit. It cannot guarantee that every group will arrive on time. A plan is easier to assess when those two categories are explicit.",
        "What evidence would convince you that you are ready?",
        "8.4",
      ],
      [
        "How effort adds up",
        "Chapter five considers how organisation changes the effect of individual effort. In a choir, louder singing cannot repair an unclear entrance. A shared cue can improve the performance without requiring more effort from every singer. Coordination has a different function from intensity.",
        "When did a better arrangement save more effort than extra work?",
        "1.18",
      ],
      [
        "Where attention goes",
        "The sixth chapter examines the uneven distribution of effort. A library may have empty desks upstairs and a queue at the entrance because only one person can issue cards. Total staffing hides the local constraint. Trace the path of one reader before proposing a change.",
        "Where does waiting actually occur?",
        "8.10",
      ],
      [
        "The cost of a route",
        "Chapter seven examines the burden of movement and coordination. The quickest journey for one traveller may be difficult for a group carrying equipment. A longer direct train ride can beat a shorter journey with several uncertain transfers.",
        "Which cost disappears if you count distance alone?",
        "4.14",
      ],
      [
        "When to change the rule",
        "Chapter eight challenges automatic reliance on a familiar course of action. A weekly meeting may be useful when decisions depend on discussion. During a quiet week a written update might serve everyone better. Name the conditions that made the original rule useful before changing it.",
        "What observation would make you revise a routine?",
        "1.21",
      ],
      [
        "Interpreting signs",
        "Chapter nine asks readers to draw inferences from incomplete observations. An empty classroom can mean a cancelled session, a venue change or an early arrival. A good next observation distinguishes among explanations. Checking the booking record may help more than looking into the room again.",
        "Which alternative explanation have you overlooked?",
        "1.6",
      ],
      [
        "The shape of a place",
        "Chapter ten treats surroundings as part of the decision. A beautifully arranged exhibition can still exclude visitors if its only entrance is up a flight of stairs. Evaluate a layout by following different visitors through it. A floor plan can hide barriers that become obvious on the journey.",
        "Whose experience would change your assessment of this space?",
        "4.1",
      ],
      [
        "Different circumstances",
        "Chapter eleven classifies situations by the pressures and options people face. A first rehearsal, a dress rehearsal and a performance all involve the same musicians. They differ in how freely the players can pause and revise. A useful classification changes what you would do next.",
        "What freedom do you have early in a project that disappears later?",
        "2.23",
      ],
      [
        "The limits of anger",
        "The closing reflections of chapter twelve turn to restraint and consequences that may outlast a passing emotion. An angry public reply can continue circulating after its writer has reconsidered. Compare the short life of the impulse with the possible duration of the outcome.",
        "Which decision would benefit from a pause before it becomes public?",
        "1.4",
      ],
      [
        "The quality of information",
        "The last chapter considers how decision-makers obtain knowledge. For everyday research, ask who observed an event, what they could see and why they reported it. Three articles based on one interview still share a single underlying account. Independent evidence adds something repetition cannot.",
        "Can you trace two claims back to genuinely independent sources?",
        "6.12",
      ],
    ],
  ),
];
export type Book = (typeof books)[number];
export type BookChapter = Book["chapters"][number];
