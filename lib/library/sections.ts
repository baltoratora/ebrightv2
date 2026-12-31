import { chapters as earth } from "./earth";
import { chapters as technology } from "./technology";
import { chapters as science } from "./science";
import { chapters as language } from "./language";
import { chapters as politics } from "./politics";
import { chapters as geopolitics } from "./geopolitics";
import { chapters as history } from "./history";
import { chapters as economics } from "./economics";
import { chapters } from "./psychology";
import study from "./study.json";
export const exercises = new Map(study.map((item) => [item.id, item]));
export const features = [
  {
    id: "1.1.2",
    title: "What reaches awareness?",
    related: "1.5",
    body: [
      "Until this sentence mentioned it, were you aware of the pressure of the chair beneath you or the place where your feet touched the floor? The pressure may have been there for several minutes. Your experience of it may have changed in a moment.",
      "Consciousness is a broad name for subjective experience. A sound, a feeling of uncertainty and an image brought to mind can all be contents of consciousness. It is useful to distinguish what is in awareness from the many operations that help put it there. You can experience the meaning of a printed sentence while having little access to how you identified the edges of each letter.",
      "Now imagine being asked what you noticed thirty seconds ago. The answer depends partly on what you experienced then, partly on what you remember now and partly on how easily you can describe it. A report is useful evidence about experience, but the route from an experience to a spoken answer has several steps. That gap matters whenever a researcher asks what someone saw.",
    ],
    prompt:
      "Pick out the quietest sound you can hear. Did the sound change, or did your attention move?",
  },
  {
    id: "1.1.3",
    title: "Attention and the limits of noticing",
    related: "1.20",
    body: [
      "Two friends leave a busy station. One remembers a violinist by the exit, the other remembers the platform number on a board above the crowd. They walked through the same scene. One had been looking for the train. The other had been following the music.",
      "Attention helps prioritise some information for further processing. A goal can guide it, as when you search a timetable for your destination. An unexpected event can also draw it away. In a demanding task, a visible event can go unreported because the observer was attending elsewhere. Psychologists call this inattentional blindness.",
      "To see why instructions matter, consider two groups watching a short film. One counts every pass of a ball. The other simply watches. Afterwards everyone is asked about a surprising event in the background. Asking about the event in advance would change the task. Once you know what to look for, you cannot give the same kind of first response again.",
      "That is one reason a striking demonstration needs careful interpretation. A failure to report the event under one set of instructions tells us about noticing in those conditions. It gives little basis for labelling a person generally unobservant.",
    ],
    prompt:
      "What would change if you told the observers exactly when to expect the surprise?",
  },
  {
    id: "1.1.4",
    title: "What makes a process automatic?",
    related: "1.21",
    body: [
      "Think about typing a familiar word. You may decide what to write, begin deliberately and then find that several keystrokes follow without a separate decision for each letter. A goal can be deliberate while some of the actions that serve it are highly practised.",
      "The word automatic can hide several questions. Did the operation start without an intention? Did it require much attention? Could it be stopped once it began? Were you aware of the operation or only its result? These features can come apart. You may start reading a sign unintentionally, notice its meaning very clearly and then deliberately look away.",
      "A good description names the feature and the situation. Saying a reader found it difficult to ignore a familiar word while naming an ink colour makes a narrower, testable claim than saying reading is always automatic. An unfamiliar alphabet can change the task even when the instruction and ink colours stay identical.",
      "When a familiar skill suddenly feels effortful, look for a change in the conditions that normally support it. A keyboard with two letters in unexpected positions can make a fluent typist slow down and inspect the keys again.",
    ],
    prompt:
      "Which parts of typing a message do you choose deliberately? Which parts seem to take care of themselves?",
  },
  {
    id: "1.1.5",
    title: "How practice changes a task",
    related: "1.2",
    body: [
      "A beginner learning a tune may pause to find each note. Later, a familiar group of notes can be played together as one phrase. What once required several separate choices may now be organised around a larger unit. More attention may become available for the rhythm or the sound of another player.",
      "Speed is only one sign of change. A pianist could play faster by accepting more mistakes. Record the number of correct notes as well as the time. If both improve, try a different question. Can the player start from the middle, use a different keyboard or recognise the same pattern in a second tune?",
      "These tests separate fluency in the exact sequence from transfer to a new situation. A well-rehearsed start can lead smoothly to the next part while a start in the middle feels surprisingly difficult. The earlier notes may have been acting as cues for what came next.",
      "There is a practical consequence for studying. Recognising a familiar page feels easy after several readings. Close it and explain the idea with a fresh example. That task reveals whether the familiar sequence of sentences was doing some of the work for you.",
    ],
    prompt:
      "Choose a skill you know well. How would you test it in a slightly different setting?",
  },
  {
    id: "1.1.6",
    title: "What the colour task measures",
    related: "8.9",
    body: [
      "Return to the colour demonstration. A matching trial might show RED in red ink. A conflicting trial might show BLUE in red ink. Your target answer stays red, but the written word now suggests another response. Comparing the two tells you how performance differs when the cues agree or compete.",
      "Suppose a group averages 650 milliseconds on matching trials and 790 on conflicting trials. The difference is 140 milliseconds. These are invented numbers for illustration. They describe a difference between conditions. They do not tell you how long a single hidden mental operation takes.",
      "Add neutral trials with coloured shapes or a string of symbols. Suppose those take 700 milliseconds. Now the matching trials are 50 milliseconds faster than neutral and the conflicting trials are 90 milliseconds slower. The original gap combined two differences that a two-condition comparison could not separate.",
      "The choice of a neutral comparison matters. A rectangle and a word differ in visual complexity as well as meaning. Consider why the original studies used several tasks, and why later researchers have tried other comparisons. The demonstration here uses taps, a short sequence and a specific screen layout. It is a way to experience the conflict, not an assessment of your ability.",
    ],
    prompt: "Why might slower taps with fewer mistakes be a sensible strategy?",
  },
  {
    id: "1.1.7",
    title: "When a familiar response goes astray",
    related: "8.12",
    body: [
      "You open an app after an update. The button that used to save a draft now shares it. Your hand moves to the old location before you finish reading the new label. You knew what you wanted to do and may even have understood the update. The familiar layout still invited a well-practised action.",
      "A useful distinction lies between choosing an unsuitable goal and making a slip while pursuing a suitable one. If a person thinks that sharing is required to save a draft, an explanation may help. If they know the difference but repeatedly tap the old location, a change in placement or a way to undo the action may help more.",
      "To distinguish the two, listen to what the user expected and watch where they touched. Ask them to show the task again without prompting them toward the answer. Check whether experienced users and first-time users encounter the same problem. Each observation narrows the possible explanations.",
      "This is one reason a familiar environment can make us efficient and vulnerable at the same time. A small piece of the environment may have become part of how we perform the task.",
    ],
    prompt:
      "Where would you put a confirmation step, and what cost would it add for a frequent user?",
  },
  {
    id: "1.1.8",
    title: "What can we conclude?",
    related: "1.3",
    body: [
      "When someone says they acted without thinking, several descriptions might fit. They may have noticed no deliberate choice, forgotten the details afterwards or struggled to put a familiar skill into words. A fluent performance can hide a complex sequence of operations from the person describing it.",
      "Researchers can put different kinds of evidence together. A verbal report captures what the participant can describe. A pattern of errors shows which responses competed. Response times suggest where an instruction made performance more difficult. No one measure answers every question about subjective experience.",
      "Try stating the strongest claim the colour task supports. If conflicting words repeatedly slow an experienced reader under similar conditions, it is reasonable to infer that the irrelevant words influenced their responses. A much broader claim that every printed word is always understood outside awareness goes beyond what that comparison shows.",
      "For a final thought experiment, imagine giving the task to someone who cannot read the script. Predict what might change, then name another thing you would need to check, such as familiarity with the colour labels. A useful prediction tells you both what you expect and what evidence would make you reconsider.",
    ],
    prompt:
      "Explain the difference between awareness, attention and a practised response using one activity from your day.",
  },
  ...[
    ...chapters,
    ...economics,
    ...history,
    ...geopolitics,
    ...politics,
    ...language,
    ...science,
    ...technology,
    ...earth,
  ].flatMap((c) => c.parts),
];
