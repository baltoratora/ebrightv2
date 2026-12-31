import { activities as earthActivities, earthTerms } from "./earth";
import { books } from "./books";
import { features } from "./sections";
import { activities as techActivities, technologyTerms } from "./technology";
import { activities as scienceActivities, scienceTerms } from "./science";
import { activities as languageActivities, languageTerms } from "./language";
import { politicsTerms } from "./politics";
import { geographyTerms } from "./geopolitics";
import { maps } from "./history";
import { historyTerms } from "./history/terms";
import { economicsTerms } from "./economics/terms";
import { psychologyTerms } from "./psychology/terms";
import topics from "./topics.json";

export type Topic = (typeof topics)[number];
export { topics };

const openStax = "https://openstax.org/books/";
const subjects = [
  {
    title: "Psychology and Human Behavior",
    intro:
      "How do you read a word before deciding to read it? Start with the difference between awareness and habit, then follow the influence of memory, emotion and the people around you.",
    note: "A behaviour can have several explanations. When you read about a psychological effect, ask what the researchers measured, what changed between groups and what else might explain the result.",
    sources: [
      [
        "OpenStax · Psychology 2e",
        openStax + "psychology-2e/pages/1-3-contemporary-psychology",
      ],
      [
        "OpenStax · What is consciousness?",
        openStax + "psychology-2e/pages/4-1-what-is-consciousness",
      ],
      ["Noba · Attention", "https://nobaproject.com/modules/attention"],
      [
        "American Psychological Association · The Stroop effect",
        "https://www.apa.org/research-practice/conduct-research/stroop-effect",
      ],
      ["Memory · Chapter summary", openStax + "psychology-2e/pages/8-summary"],
    ],
  },
  {
    title: "Economics and Economic Systems",
    intro:
      "A free event can cost you an afternoon. Start with the choices a household makes, then zoom out to the markets, public policies and international relationships that shape those choices.",
    note: "When comparing economic figures, check the unit, the time period and whether prices have been adjusted for inflation. A higher total can conceal a lower amount per person.",
    sources: [
      [
        "OpenStax · Principles of Economics 3e",
        openStax +
          "principles-economics-3e/pages/1-1-what-is-economics-and-why-is-it-important",
      ],
      [
        "Monetary policy and economic outcomes",
        openStax +
          "principles-economics-3e/pages/28-4-monetary-policy-and-economic-outcomes",
      ],
    ],
  },
  {
    title: "History and Civilizations",
    intro:
      "A clay receipt, a royal inscription and a ship’s ledger each preserve a different view of the past. Choose a date to explore a map, or compare how two societies organised power and left evidence of everyday life.",
    note: "Sources survive unevenly. Rulers and merchants often left more written records than the people whose work sustained them. Archaeology, oral history and material objects can broaden the account.",
    sources: [
      [
        "OpenStax · World History, Volume 1",
        openStax + "world-history-volume-1/pages/3-2-ancient-mesopotamia",
      ],
      [
        "OpenStax · World History, Volume 2",
        openStax + "world-history-volume-2/pages/5-4-the-atlantic-slave-trade",
      ],
    ],
  },
  {
    title: "Geopolitics and International Relations",
    intro:
      "A narrow stretch of water can affect the price of goods thousands of kilometres away. Trace a cargo route, negotiate a flood warning or compare the bargaining power of two countries. Each chapter pairs a real case with an interactive exercise.",
    note: "Theories of international relations highlight different evidence. Try analysing one agreement twice, first through the distribution of power and then through the incentives to cooperate.",
    sources: [
      [
        "OpenStax · International relations",
        openStax + "introduction-political-science/pages/14-summary",
      ],
      [
        "UNHCR · Internally displaced people",
        "https://www.unhcr.org/pages/49c3646c146.html",
      ],
    ],
  },
  {
    title: "Politics and Government",
    intro:
      "Who decides how a city spends its budget, and who can question the result? Follow a public decision from the beliefs behind it to the institutions that write, carry out and review the rules.",
    note: "The same institutional title can describe different powers across countries. Compare who appoints the officeholder, how that person can be removed and which decisions others may overturn.",
    sources: [
      [
        "OpenStax · Public policy, public interest and power",
        openStax +
          "introduction-political-science/pages/1-2-public-policy-public-interest-and-power",
      ],
      [
        "Judicial review and executive sovereignty",
        openStax +
          "introduction-political-science/pages/11-6-judicial-review-versus-executive-sovereignty",
      ],
    ],
  },
  {
    title: "Language and Literature",
    intro:
      "A sentence can be a request, a joke or a line of poetry. Explore how people learn language, build meaning together and use literary form to change what a reader notices.",
    note: "Separate what the words encode from what a listener infers. In literature, a useful interpretation also explains how rhythm, voice or structure leads a reader toward that inference.",
    sources: [
      [
        "Essentials of Linguistics, 2nd edition",
        "https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/",
      ],
      [
        "Poetry Foundation · Glossary of poetic terms",
        "https://www.poetryfoundation.org/education/glossary",
      ],
    ],
  },
  {
    title: "Science",
    intro:
      "What connects the cooling of a cup of tea to the light of a distant star? Both offer observable clues to processes we cannot see directly. Explore evidence across living systems, matter and the universe.",
    note: "A model answers questions within a particular range of scales and conditions. Ask which observations it predicts, how precisely they can be measured and what would make the model inadequate.",
    sources: [
      [
        "OpenStax · Formation of spectral lines",
        openStax + "astronomy-2e/pages/5-5-formation-of-spectral-lines",
      ],
      [
        "OpenStax · The Doppler effect",
        openStax + "astronomy-2e/pages/5-6-the-doppler-effect",
      ],
      [
        "OpenStax · Thermal equilibrium",
        openStax +
          "university-physics-volume-2/pages/1-1-temperature-and-thermal-equilibrium",
      ],
      [
        "OpenStax · Biology 2e",
        openStax + "biology-2e/pages/18-chapter-summary",
      ],
      [
        "OpenStax · University Physics, Volume 3",
        openStax + "university-physics-volume-3/pages/7-introduction",
      ],
      [
        "OpenStax · Astronomy 2e",
        openStax + "astronomy-2e/pages/1-introduction",
      ],
    ],
  },
  {
    title: "Information Technology",
    intro:
      "From a waiting list to a learning system, software relies on choices about what to represent, how to process it and what people need to see. Trace those choices from basic logic to interface design.",
    note: "Check a system at its boundaries. Consider an empty input, the last available place, a missing value and a person trying the same action twice. Each can reveal a different design assumption.",
    sources: [
      [
        "NIST · Least privilege",
        "https://csrc.nist.gov/glossary/term/least_privilege",
      ],
      [
        "NIST · Digital signature",
        "https://csrc.nist.gov/glossary/term/digital_signature",
      ],
      [
        "OpenStax · Introduction to Computer Science",
        openStax + "introduction-computer-science/pages/1-1-computer-science",
      ],
      [
        "Data structures and algorithms",
        openStax +
          "introduction-computer-science/pages/3-1-introduction-to-data-structures-and-algorithms",
      ],
    ],
  },
  {
    title: "Earth Sciences",
    intro:
      "A rock layer can preserve an ancient shoreline. A tree ring can carry evidence of a dry year. Learn to read records left by ice, water, air and living things across Earth and beyond.",
    note: "Different processes can leave similar traces. Compare several independent clues, and distinguish the age of a material from the age of the event that placed it where it is today.",
    sources: [
      [
        "BCcampus · Physical Geology, 2nd edition",
        "https://opentextbc.ca/physicalgeology2ed/",
      ],
      [
        "USGS · Landsat glossary",
        "https://www.usgs.gov/glossary/landsat-glossary",
      ],
    ],
  },
];

export const volumes = subjects.map((subject, i) => ({
  ...subject,
  id: i + 1 + ".0",
  topics: topics.filter((t) => t.id.startsWith(i + 1 + ".")),
}));
export type Volume = (typeof volumes)[number];
export const glossary = [
  ...topics,
  ...psychologyTerms,
  ...economicsTerms,
  ...historyTerms,
  ...geographyTerms,
  ...politicsTerms,
  ...languageTerms,
  ...scienceTerms,
  ...technologyTerms,
  ...earthTerms,
].sort((a, b) => a.term.localeCompare(b.term, "en"));

export const shortForms = [
  ["ITRDB", "International Tree-Ring Data Bank", "9.6.4"],
  ["SAR", "Synthetic aperture radar", "9.9.3"],
  ["SMART", "Stormwater Management and Road Tunnel", "9.12.4"],
  ["Myr", "Million years", "9.13.5"],
  ["mg/L", "Milligrams per litre", "9.16.3"],
  ["mm", "Millimetre", "9.3.5"],
  ["AEGIS", "Autonomous Exploration for Gathering Increased Science", "8.4.4"],
  ["KNN", "K-nearest neighbours", "8.5.3"],
  ["MAE", "Mean absolute error", "8.5.7"],
  ["RBAC", "Role-based access control", "8.7.3"],
  ["ReLU", "Rectified linear unit", "8.6.3"],
  ["AI", "Artificial intelligence", "8.4"],
  ["AOSIS", "Alliance of Small Island States", "4.3.4"],
  ["ASEAN", "Association of Southeast Asian Nations", "4.18.4"],
  ["BNM", "Bank Negara Malaysia", "2.6.4"],
  ["BCE", "Before Common Era", "3.7"],
  ["CE", "Common Era", "3.7"],
  ["CPI", "Consumer Price Index", "2.3.4"],
  ["DOSM", "Department of Statistics Malaysia", "2.20.4"],
  ["DNA", "Deoxyribonucleic acid", "7.1"],
  ["EEZ", "Exclusive economic zone", "4.14.2"],
  ["ESL", "English as a second language", "6.10.4"],
  ["eV", "Electronvolt", "7.7.5"],
  ["FPTP", "First past the post", "5.6.2"],
  ["G77", "Group of 77", "4.19.4"],
  ["GDP", "Gross domestic product", "2.7"],
  ["HDI", "Human Development Index", "2.18.4"],
  ["HCI", "Human–computer interaction", "8.12"],
  ["ICCPR", "International Covenant on Civil and Political Rights", "5.10.4"],
  ["ICJ", "International Court of Justice", "4.21.4"],
  ["IEA", "International Energy Agency", "4.10.4"],
  ["ILO", "International Labour Organization", "2.20.4"],
  ["IMF", "International Monetary Fund", "4.4"],
  ["IT", "Information technology", "8.0"],
  ["MRI", "Magnetic resonance imaging", "1.2.4"],
  ["kWh", "Kilowatt-hour", "1.15.5"],
  ["ML", "Machine learning", "8.5"],
  ["IPA", "International Phonetic Alphabet", "6.1.3"],
  ["MMP", "Mixed-member proportional representation", "5.11.4"],
  ["nm", "Nanometre", "7.9.5"],
  ["mL", "Millilitre", "7.4.3"],
  ["ms", "Millisecond", "7.3.5"],
  ["NATO", "North Atlantic Treaty Organization", "4.8"],
  ["NBER", "National Bureau of Economic Research", "2.8.4"],
  ["NPT", "Treaty on the Non-Proliferation of Nuclear Weapons", "4.17.7"],
  ["OSCE", "Organization for Security and Co-operation in Europe", "4.24.4"],
  ["OPR", "Overnight Policy Rate", "2.6.4"],
  ["PPP", "Purchasing power parity", "2.16.4"],
  ["OPEC", "Organization of the Petroleum Exporting Countries", "4.10"],
  ["RM", "Malaysian ringgit", "2.16"],
  ["PAC", "Public Accounts Committee", "5.22.4"],
  ["QPC", "Question prioritaire de constitutionnalité", "5.17.6"],
  ["UDHR", "Universal Declaration of Human Rights", "5.10.4"],
  ["UN", "United Nations", "4.4"],
  [
    "UNESCO",
    "United Nations Educational, Scientific and Cultural Organization",
    "4.20",
  ],
  ["UNDP", "United Nations Development Programme", "2.18.4"],
  [
    "UNHCR",
    "Office of the United Nations High Commissioner for Refugees",
    "4.22.3",
  ],
  ["UNCLOS", "United Nations Convention on the Law of the Sea", "4.14.2"],
  ["WTO", "World Trade Organization", "4.4"],
]
  .map(([term, definition, id]) => ({ term, definition, id }))
  .sort((a, b) => a.term.localeCompare(b.term, "en"));

export const trails = [
  {
    title: "Why we choose what we choose",
    ids: ["1.6", "1.16", "2.13", "8.12"],
  },
  {
    title: "A shipment crosses the ocean",
    ids: ["3.14", "4.14", "4.16", "2.10"],
  },
  {
    title: "How a shipping delay reaches a factory",
    ids: ["4.14.5", "4.16.5", "4.16.7", "4.23.5"],
  },
  {
    title: "Negotiating a flood warning",
    ids: ["4.5.4", "4.5.5", "4.21.5", "4.5.8"],
  },
  {
    title: "How votes become seats",
    ids: ["5.20.5", "5.6.5", "5.6.6", "5.11.4"],
  },
  {
    title: "Follow the school budget",
    ids: ["5.12.5", "5.3.5", "5.9.5", "5.22.5"],
  },
  {
    title: "What a listener fills in",
    ids: ["6.8.5", "6.9.5", "6.10.5", "6.2.5"],
  },
  { title: "A second reading", ids: ["6.3.5", "6.5.5", "6.7.5", "6.13.5"] },
  { title: "Who gets heard?", ids: ["6.9", "6.12", "1.7", "5.11"] },
  {
    title: "From an atom to a distant planet",
    ids: ["7.7.5", "7.7.7", "7.9.5", "7.9.4"],
  },
  {
    title: "Follow carbon and energy",
    ids: ["7.5.5", "7.8.5", "7.10.7", "7.10.5"],
  },
  {
    title: "From the last seat to a receipt",
    ids: ["8.2.5", "8.2.7", "8.10.7", "8.12.5"],
  },
  {
    title: "When a prediction goes wrong",
    ids: ["8.9.5", "8.5.5", "8.6.4", "8.6.8"],
  },
  {
    title: "From a monsoon shower to a flood map",
    ids: ["9.3.5", "9.14.5", "9.9.5", "9.11.5"],
  },
  {
    title: "How a landscape keeps time",
    ids: ["9.1.5", "9.2.5", "9.6.5", "9.13.5"],
  },
  { title: "Reading the climate record", ids: ["7.10", "9.6", "9.9", "8.9"] },
];

export const pages = volumes.flatMap((v) => [
  { id: v.id, title: v.title },
  ...v.topics.map(({ id, title }) => ({ id, title })),
]);
export const guidePages = books.flatMap((book) =>
  [book, ...book.chapters].map(({ id, title }) => ({ id, title })),
);
export const sections = topics.flatMap((t) => [
  { id: t.id + ".1", title: t.heading, detail: t.title },
  ...features
    .filter((f) => f.id.startsWith(t.id + "."))
    .map((f) => ({ id: f.id, title: f.title, detail: t.title })),
]);
const directory = new Map(
  [...pages, ...guidePages, ...sections].map((p) => [p.id, p]),
);
export function findPage(id: string) {
  return directory.get(id);
}
export function canMarkRead(id: string) {
  return !!findPage(id) && id.split(".").length === 2 && !id.endsWith(".0");
}
export function sectionsFor(id: string) {
  return sections.filter((s) => s.id.startsWith(id + "."));
}
export function searchLibrary(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const matches = (s: string) => s.toLowerCase().includes(q);
  const results = [
    ...volumes.map((v) => ({
      id: v.id,
      title: v.title,
      detail: "Volume overview",
    })),
    ...topics.map((t) => ({ id: t.id, title: t.title, detail: t.term })),
    ...sections.map((section) => {
      const lab =
        languageActivities.get(section.id) ??
        scienceActivities.get(section.id) ??
        techActivities.get(section.id) ??
        earthActivities.get(section.id);
      if (lab) return { ...section, detail: section.detail + " · " + lab.kind };
      const map = maps.get(section.id);
      return map
        ? {
            ...section,
            detail: [
              section.detail,
              ...map.events.map((event) => event.place),
            ].join(" · "),
          }
        : section;
    }),
    ...guidePages.map((p) => {
      const book = books.find(
        (b) => b.id.split(".")[0] === p.id.split(".")[0],
      )!;
      return {
        ...p,
        detail:
          p.id === book.id ? book.author + " · Reading guide" : book.title,
      };
    }),
  ];
  if (/^b?\d[.\d]*$/.test(q)) {
    const qId = q.toUpperCase();
    const prefix = qId.endsWith(".") ? qId : qId + ".";
    return results.filter((r) => r.id === qId || r.id.startsWith(prefix));
  }
  results.push(
    ...[
      ...shortForms,
      ...psychologyTerms,
      ...economicsTerms,
      ...historyTerms,
      ...geographyTerms,
      ...politicsTerms,
      ...languageTerms,
      ...scienceTerms,
      ...technologyTerms,
      ...earthTerms,
    ].map((s) => ({
      id: s.id,
      title: s.term,
      detail: s.definition,
    })),
  );
  const rank = (title: string) => {
    const value = title.toLowerCase();
    if (value === q) return 0;
    if (value.startsWith(q)) return 1;
    return matches(value) ? 2 : 3;
  };
  return results
    .filter((r) => matches(r.title) || matches(r.detail))
    .sort((a, b) => rank(a.title) - rank(b.title));
}
