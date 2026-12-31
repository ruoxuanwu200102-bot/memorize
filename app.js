const STORAGE_KEY = "pick-and-recall-cards-v1";
const COLLECTIONS_STORAGE_KEY = "pick-and-recall-collections-v1";
const PERFORMANCE_STORAGE_KEY = "pick-and-recall-performance-v1";
const QUESTION_ATTEMPTS_STORAGE_KEY = "pick-and-recall-question-attempts-v1";
const COLLECTIONS_MIGRATION_KEY = "pick-and-recall-collections-migration";
const DECK_VERSION_KEY = "pick-and-recall-deck-version";
const FEEDBACK_DURATION_MS = 1000;

const starterCards = [
  {
    id: "starter-hedged-requests",
    question: "What are hedged requests?",
    choices: [
      "Requests that encrypt data before sending it.",
      "Duplicate requests sent to another server when the original request is taking longer than expected.",
      "Requests that retry only after the original fails.",
      "Requests that reduce database storage."
    ],
    answer: 1
  },
  {
    id: "starter-idempotent-read",
    question: "What is an idempotent read?",
    choices: [
      "A read that deletes old data.",
      "A read that updates the database every time.",
      "A read operation that leaves the system state unchanged.",
      "A read that always returns cached data."
    ],
    answer: 2
  },
  {
    id: "starter-slo",
    question: "What does SLO stand for?",
    choices: [
      "Service Level Objective.",
      "System Latency Operation.",
      "Service Load Optimization.",
      "Storage Level Output."
    ],
    answer: 0
  },
  {
    id: "starter-rpo",
    question: "What does RPO stand for?",
    choices: [
      "Recovery Performance Operation.",
      "Reliable Processing Objective.",
      "Recovery Point Objective.",
      "Response Point Optimization."
    ],
    answer: 2
  },
  {
    id: "starter-rto",
    question: "What does RTO stand for?",
    choices: [
      "Real-Time Operation.",
      "Recovery Time Objective.",
      "Recovery Transfer Output.",
      "Request Timeout Objective."
    ],
    answer: 1
  },
  {
    id: "starter-ttl",
    question: "What does TTL control?",
    choices: [
      "How long data or a network packet remains valid before expiring or being discarded.",
      "How many servers can access a database.",
      "How fast a cache responds.",
      "How much data can be encrypted."
    ],
    answer: 0
  },
  {
    id: "starter-cdn",
    question: "What is a CDN primarily used for?",
    choices: [
      "Storing transactional database records.",
      "Encrypting login credentials.",
      "Serving static content close to users geographically.",
      "Managing application-level database writes."
    ],
    answer: 2
  },
  {
    id: "starter-redis",
    question: "Where does Redis typically sit in an application architecture?",
    choices: [
      "Inside the browser.",
      "In front of the database as an application-level cache.",
      "Inside the database engine.",
      "Between the CDN and the internet."
    ],
    answer: 1
  },
  {
    id: "starter-database-query-cache",
    question: "Where do database query caches live?",
    choices: [
      "Inside the CDN.",
      "On the user's device.",
      "Inside the database itself.",
      "Inside Redis."
    ],
    answer: 2
  },
  {
    id: "starter-ttls",
    question: "What is TTLS (as described in your notes)?",
    choices: [
      "A technique for compressing database queries.",
      "A secure, encrypted tunnel between your device and an authentication server that protects login credentials.",
      "A method for expiring cached data.",
      "A protocol for distributing static content."
    ],
    answer: 1
  },
  {
    id: "starter-cache-aside-name",
    question: "What is the Cache Aside pattern also known as?",
    choices: [
      "Write Through.",
      "Eager Loading.",
      "Lazy Loading.",
      "Hedged Caching."
    ],
    answer: 2
  },
  {
    id: "starter-cache-aside-manager",
    question: "Who manages the cache in the Cache Aside pattern?",
    choices: [
      "The application itself.",
      "The CDN automatically.",
      "The database automatically.",
      "The authentication server."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-01",
    question: "What is a distributed system?",
    choices: [
      "A system that runs on only one computer.",
      "A system where multiple computers or nodes work together.",
      "A system that does not require a network.",
      "A system that stores data in memory only."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-02",
    question: "What is split-brain execution?",
    choices: [
      "When a server permanently shuts down.",
      "When two or more nodes incorrectly believe they are the primary node simultaneously.",
      "When a database deletes duplicate records.",
      "When a consumer reads multiple partitions."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-03",
    question: "What can cause split-brain execution?",
    choices: [
      "Network partition or communication failure.",
      "Increasing database storage.",
      "Adding more consumers.",
      "Creating a new API endpoint."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-04",
    question: "What happens when a Kafka consumer group has more consumers than partitions?",
    choices: [
      "All consumers process the same partition.",
      "Kafka creates additional partitions automatically.",
      "Some consumers remain idle because there are not enough partitions to assign.",
      "Kafka stops processing messages."
    ],
    answer: 2
  },
  {
    id: "starter-mcq-05",
    question: "Can one Kafka consumer handle multiple partitions?",
    choices: [
      "No, one consumer can only handle one partition.",
      "Yes, one consumer can handle multiple partitions.",
      "Only if Kafka has one broker.",
      "Only when there are no producers."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-06",
    question: "What is quorum in a distributed system?",
    choices: [
      "The total number of servers in a cluster.",
      "The minimum number of nodes required to agree or participate in an operation.",
      "The number of messages stored in a database.",
      "The number of consumers in Kafka."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-07",
    question: "What is the majority quorum formula?",
    choices: [
      "N / 2",
      "N - 1",
      "floor(N / 2) + 1",
      "N * 2"
    ],
    answer: 2
  },
  {
    id: "starter-mcq-08",
    question: "In a cluster containing 3 nodes, what is the majority quorum?",
    choices: ["1", "2", "3", "4"],
    answer: 1
  },
  {
    id: "starter-mcq-09",
    question: "In a cluster containing 5 nodes, how many nodes are required for a majority quorum?",
    choices: ["1", "2", "3", "5"],
    answer: 2
  },
  {
    id: "starter-mcq-10",
    question: "What is the main purpose of quorum?",
    choices: [
      "To increase the number of database tables.",
      "To ensure enough nodes participate before an operation is considered successful.",
      "To eliminate the need for network communication.",
      "To delete old messages."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-11",
    question: "What is Paxos?",
    choices: [
      "A database management system.",
      "A communication protocol for REST APIs.",
      "A consensus algorithm that allows distributed nodes to agree on a value.",
      "A Kafka message broker."
    ],
    answer: 2
  },
  {
    id: "starter-mcq-12",
    question: "What are the two main phases of Paxos?",
    choices: [
      "Read and Write.",
      "Prepare and Accept.",
      "Send and Receive.",
      "Publish and Subscribe."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-13",
    question: "What happens during Phase 1 (Prepare) of Paxos?",
    choices: [
      "The proposer requests promises from acceptors to ignore older proposals.",
      "The proposer immediately deletes old values.",
      "Consumers read messages from Kafka.",
      "The database shuts down."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-14",
    question: "What happens during Phase 2 (Accept) of Paxos?",
    choices: [
      "The proposer asks acceptors to accept a proposed value.",
      "The proposer deletes all previous proposals.",
      "The nodes stop communicating.",
      "The consumer acknowledges a message."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-15",
    question: "When is a value considered chosen in Paxos?",
    choices: [
      "When one node accepts it.",
      "When a majority of acceptors accept the proposal.",
      "When the proposer sends a request.",
      "When all nodes crash."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-16",
    question: "What does CAP stand for?",
    choices: [
      "Consistency, Availability, Partition Tolerance.",
      "Communication, Access, Processing.",
      "Consistency, Authentication, Performance.",
      "Capacity, Availability, Processing."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-17",
    question: "What does Consistency mean in the CAP theorem?",
    choices: [
      "Every request must be processed by every node.",
      "Every read receives the most recent write or an error.",
      "The system must always remain online.",
      "Data must be stored in multiple databases."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-18",
    question: "What does Availability mean?",
    choices: [
      "Every request to a non-failing node receives a response.",
      "Every server must have identical hardware.",
      "The system must reject all requests during network problems.",
      "Every database must use replication."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-19",
    question: "What does Partition Tolerance mean?",
    choices: [
      "The system can operate despite network communication failures between nodes.",
      "The system can only operate on one server.",
      "The database cannot store duplicate records.",
      "The system does not require a network."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-20",
    question: "According to the CAP theorem, what trade-off must a distributed system make during a network partition?",
    choices: [
      "Between scalability and performance.",
      "Between consistency and availability.",
      "Between storage and memory.",
      "Between producers and consumers."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-21",
    question: "What does a CP system prioritize during a network partition?",
    choices: [
      "Consistency and Partition Tolerance.",
      "Availability and Performance.",
      "Availability and Partition Tolerance.",
      "Scalability and Availability."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-22",
    question: "What does an AP system prioritize during a network partition?",
    choices: [
      "Consistency and Availability.",
      "Availability and Partition Tolerance.",
      "Consistency and Performance.",
      "Storage and Replication."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-23",
    question: "What happens in an AP system during a network partition?",
    choices: [
      "It may return stale data to keep responding to requests.",
      "It always rejects every request.",
      "It permanently deletes data.",
      "It stops all database operations."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-24",
    question: "Which of the following is an example of an availability-oriented use case mentioned in your notes?",
    choices: [
      "Social media feeds.",
      "Banking transactions requiring strict consistency.",
      "Distributed locks.",
      "Strict multi-step transactions."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-25",
    question: "What does N represent in the read/write quorum formula?",
    choices: [
      "Number of consumers.",
      "Number of replicas.",
      "Number of API requests.",
      "Number of partitions."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-26",
    question: "What is the read/write quorum overlap condition?",
    choices: [
      "R + W < N",
      "R + W = N",
      "R + W > N",
      "R - W = N"
    ],
    answer: 2
  },
  {
    id: "starter-mcq-27",
    question: "What do R and W represent?",
    choices: [
      "R = Replication, W = Worker.",
      "R = Read quorum, W = Write quorum.",
      "R = Request, W = Response.",
      "R = Replica, W = Workload."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-28",
    question: "Why is read/write quorum overlap important?",
    choices: [
      "It ensures that read and write replica sets have at least one replica in common.",
      "It deletes duplicate records.",
      "It prevents consumers from reading messages.",
      "It eliminates the need for replication."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-29",
    question: "What communication pattern does REST primarily use?",
    choices: [
      "Two-way continuous communication.",
      "Request-response.",
      "Server-to-client streaming only.",
      "Event replay."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-30",
    question: "What is the main characteristic of WebSocket?",
    choices: [
      "It supports persistent two-way communication.",
      "It only supports one-way communication.",
      "It requires a new connection for every message.",
      "It only works with databases."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-31",
    question: "What is Server-Sent Events (SSE)?",
    choices: [
      "A database replication technique.",
      "A mechanism that allows servers to continuously send updates to clients over HTTP.",
      "A protocol for database transactions.",
      "A Kafka partitioning algorithm."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-32",
    question: "What is the main difference between WebSocket and SSE?",
    choices: [
      "WebSocket supports two-way communication, while SSE primarily supports server-to-client communication.",
      "SSE supports two-way communication, while WebSocket only supports one-way communication.",
      "Both only support request-response communication.",
      "There is no difference."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-33",
    question: "Which communication method is most suitable for a real-time chat application requiring two-way communication?",
    choices: [
      "REST only.",
      "WebSocket.",
      "SSE only.",
      "Traditional database queries."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-34",
    question: "What is asynchronous processing?",
    choices: [
      "Processing that requires the client to wait until every task finishes.",
      "Processing that allows a caller to continue without waiting for the entire operation to finish.",
      "Processing that only works on one server.",
      "Processing that prevents background tasks."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-35",
    question: "What is the purpose of an idempotency key?",
    choices: [
      "To increase server memory.",
      "To prevent duplicate processing when a request is retried.",
      "To create new database tables.",
      "To increase the number of consumers."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-36",
    question: "A customer makes a payment, but the response gets lost. The customer retries using the same idempotency key. What should happen?",
    choices: [
      "The customer should be charged twice.",
      "The server should process the payment again.",
      "The server should recognize the key and return the original result.",
      "The server should delete the payment."
    ],
    answer: 2
  },
  {
    id: "starter-mcq-37",
    question: "What happens if an idempotency key is not properly implemented?",
    choices: [
      "Duplicate operations may occur during retries.",
      "The server automatically becomes faster.",
      "The database stops accepting requests.",
      "All API requests become asynchronous."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-38",
    question: "What is Apache Kafka?",
    choices: [
      "A relational database.",
      "A distributed event-streaming platform.",
      "An API Gateway.",
      "A programming language."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-39",
    question: "What is a Kafka Producer?",
    choices: [
      "An application that reads events.",
      "An application that writes or publishes events to Kafka.",
      "A server that manages API requests.",
      "A database replica."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-40",
    question: "What is a Kafka Consumer?",
    choices: [
      "An application that reads events from Kafka.",
      "An application that only creates topics.",
      "A server that stores database tables.",
      "A service that manages network connections."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-41",
    question: "What is a Kafka Topic?",
    choices: [
      "A physical server.",
      "A named category or stream of events.",
      "A database query.",
      "A consumer group."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-42",
    question: "What is a Kafka Broker?",
    choices: [
      "A Kafka server that stores and manages messages.",
      "A client application.",
      "A database table.",
      "A programming framework."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-43",
    question: "What is a Kafka Cluster?",
    choices: [
      "A single consumer.",
      "A group of Kafka brokers working together.",
      "A single Kafka message.",
      "A collection of API requests."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-44",
    question: "What is a Kafka Partition?",
    choices: [
      "An ordered sequence of records within a topic.",
      "A group of unrelated databases.",
      "A type of API request.",
      "A consumer application."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-45",
    question: "Does Kafka guarantee message ordering across all partitions of a topic?",
    choices: [
      "Yes, always.",
      "No, ordering is guaranteed within an individual partition, not globally across multiple partitions.",
      "Only when there is one producer.",
      "Only when there are multiple brokers."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-46",
    question: "How does Kafka typically determine which partition receives a keyed message?",
    choices: [
      "Randomly every time.",
      "Based on the message key and partitioning strategy.",
      "Based on the consumer's IP address.",
      "Based on the message size only."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-47",
    question: "Why does Kafka use message keys?",
    choices: [
      "To help route related messages to the same partition.",
      "To delete old messages.",
      "To create new brokers.",
      "To prevent producers from sending messages."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-48",
    question: "What happens to a Kafka message after a consumer processes it?",
    choices: [
      "It is automatically deleted immediately.",
      "It remains in Kafka according to the retention policy.",
      "It is permanently moved to another topic.",
      "The broker shuts down."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-49",
    question: "What is Kafka message replay?",
    choices: [
      "Deleting previously consumed messages.",
      "Reading previously stored events again.",
      "Restarting the Kafka cluster.",
      "Creating new partitions."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-50",
    question: "Why is Kafka replication important?",
    choices: [
      "It helps protect data against broker failures.",
      "It prevents producers from publishing messages.",
      "It removes the need for consumers.",
      "It guarantees global ordering across partitions."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-51",
    question: "What is replication in a distributed database?",
    choices: [
      "Deleting data from multiple servers.",
      "Maintaining copies of data across multiple nodes.",
      "Moving all data to one server.",
      "Converting data into API requests."
    ],
    answer: 1
  },
  {
    id: "starter-mcq-52",
    question: "What is the main purpose of leader-based replication?",
    choices: [
      "To allow a leader to coordinate operations for a partition or group of data.",
      "To eliminate all database replicas.",
      "To prevent nodes from communicating.",
      "To make every node an independent leader."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-53",
    question: "What is fault tolerance?",
    choices: [
      "The ability of a system to continue operating despite certain failures.",
      "The ability to delete corrupted data automatically in every situation.",
      "The ability to operate without any servers.",
      "The ability to prevent all network problems."
    ],
    answer: 0
  },
  {
    id: "starter-mcq-54",
    question: "What is sharding?",
    choices: [
      "Combining all data into one database table.",
      "Dividing data into smaller partitions distributed across multiple servers.",
      "Deleting replicated data.",
      "Creating additional API endpoints."
    ],
    answer: 1
  }
];

const additionalStarterCards = starterCards.filter((card) => card.id.startsWith("starter-mcq-"));

const studyView = document.querySelector("#studyView");
const collectionsView = document.querySelector("#collectionsView");
const cardsView = document.querySelector("#cardsView");
const editorView = document.querySelector("#editorView");
const questionText = document.querySelector("#questionText");
const questionMark = document.querySelector("#questionMark");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const explanation = document.querySelector("#explanation");
const nextButton = document.querySelector("#nextButton");
const questionCounter = document.querySelector("#questionCounter");
const scoreLabel = document.querySelector("#scoreLabel");
const progressTrack = document.querySelector(".progress-track");
const progressBar = document.querySelector("#progressBar");
const cardList = document.querySelector("#cardList");
const collectionList = document.querySelector("#collectionList");
const collectionCount = document.querySelector("#collectionCount");
const collectionForm = document.querySelector("#collectionForm");
const collectionNameInput = document.querySelector("#collectionNameInput");
const collectionError = document.querySelector("#collectionError");
const cardForm = document.querySelector("#cardForm");
const formError = document.querySelector("#formError");

let collections = loadCollections();
let performanceEntries = loadPerformance();
let questionAttempts = loadQuestionAttempts();
migrateStarterCollection();
let activeCollection = collections[0];
let cards = activeCollection.cards;
let studyCards = cards;
let questionIndex = 0;
let correctCount = 0;
let scoreMarks = 0;
let maxScoreMarks = 0;
let currentQuestionMark = 1;
let questionShownAt = 0;
let highMarkOnly = false;
let answered = false;
let advanceTimeout = null;

function loadCollections() {
  try {
    const stored = localStorage.getItem(COLLECTIONS_STORAGE_KEY);
    if (stored !== null) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(isValidCollection)) {
        const merged = includeBundledCollections(parsed);
        if (merged.length !== parsed.length || merged.some((collection, index) => collection !== parsed[index])) {
          try {
            localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(merged));
          } catch (error) {
            console.error("Could not save bundled collections.", error);
          }
        }
        return merged;
      }
      throw new Error("Saved collections have an invalid format.");
    }

    const initialCollections = includeBundledCollections([{
      id: "collection-default",
      name: "My collection",
      cards: loadCards()
    }]);
    localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(initialCollections));
    return initialCollections;
  } catch (error) {
    console.error("Could not load saved collections.", error);
    return includeBundledCollections([{
      id: "collection-default",
      name: "My collection",
      cards: loadCards()
    }]);
  }
}

function includeBundledCollections(existingCollections) {
  const existingIds = new Set(existingCollections.map((collection) => collection.id));
  const bundledById = new Map(bundledCollections.map((collection) => [collection.id, collection]));
  const existingWithExplanations = existingCollections.map((collection) => {
    const bundledCollection = bundledById.get(collection.id);
    if (!bundledCollection) return collection;

    const bundledCards = new Map(bundledCollection.cards.map((card) => [card.id, card]));
    let updated = false;
    const cards = collection.cards.map((card) => {
      const bundledCard = bundledCards.get(card.id);
      if (!bundledCard) return card;
      const isOutdatedHttpStatusQuestion =
        card.id.startsWith("http-status-") &&
        card.question === `What is HTTP status ${card.id.slice("http-status-".length)}?`;
      if (isOutdatedHttpStatusQuestion) {
        updated = true;
        return { ...card, question: bundledCard.question };
      }
      const hasMalformedQuorumChoices =
        (card.id === "distributed-7" && card.choices[0] === "N/2N/2") ||
        (card.id === "distributed-26" && card.choices.some((choice) =>
          choice.includes("&lt;") || choice.includes("&gt;")
        ));
      if (hasMalformedQuorumChoices) {
        updated = true;
        return { ...card, choices: bundledCard.choices };
      }
      if ((!card.explanation || !card.explanation.trim()) && bundledCard.explanation) {
        updated = true;
        return { ...card, explanation: bundledCard.explanation };
      }
      return card;
    });
    return updated ? { ...collection, cards } : collection;
  });
  return [
    ...existingWithExplanations,
    ...bundledCollections.filter((collection) => !existingIds.has(collection.id))
  ];
}

function isValidCollection(collection) {
  return collection &&
    typeof collection.id === "string" &&
    typeof collection.name === "string" &&
    collection.name.trim().length > 0 &&
    Array.isArray(collection.cards) &&
    collection.cards.every(isValidCard);
}

function migrateStarterCollection() {
  if (localStorage.getItem(COLLECTIONS_MIGRATION_KEY) === "1") return;

  const originalCollection = collections.find((collection) => collection.id === "collection-default");
  if (!originalCollection) {
    localStorage.setItem(COLLECTIONS_MIGRATION_KEY, "1");
    return;
  }

  const starterIds = new Set(starterCards.map((card) => card.id));
  const starterDeck = originalCollection.cards.filter((card) => starterIds.has(card.id));
  if (starterDeck.length === 0) {
    localStorage.setItem(COLLECTIONS_MIGRATION_KEY, "1");
    return;
  }

  const personalCollectionId = "collection-personal";
  const existingPersonalCollection = collections.find((collection) => collection.id === personalCollectionId);
  const personalCards = originalCollection.cards.filter((card) => !starterIds.has(card.id));
  const existingPersonalCards = existingPersonalCollection ? existingPersonalCollection.cards : [];
  const movedCardIds = new Set(personalCards.map((card) => card.id));
  const nextCollections = collections.map((collection) => {
    if (collection === originalCollection) {
      return { ...collection, name: "Starter cards", cards: starterDeck };
    }
    if (collection === existingPersonalCollection) {
      const savedIds = new Set(existingPersonalCards.map((card) => card.id));
      return {
        ...collection,
        name: "My collection",
        cards: [...existingPersonalCards, ...personalCards.filter((card) => !savedIds.has(card.id))]
      };
    }
    return collection;
  });
  if (!existingPersonalCollection) {
    nextCollections.push({
      id: personalCollectionId,
      name: "My collection",
      cards: personalCards
    });
  }

  const previousAttempts = questionAttempts;
  questionAttempts = questionAttempts.map((attempt) =>
    attempt.collectionId === originalCollection.id && movedCardIds.has(attempt.cardId)
      ? { ...attempt, collectionId: personalCollectionId }
      : attempt
  );

  try {
    localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(nextCollections));
    if (!saveQuestionAttempts()) {
      throw new Error("Could not save migrated question attempts.");
    }
    localStorage.setItem(COLLECTIONS_MIGRATION_KEY, "1");
    collections = nextCollections;
  } catch (error) {
    questionAttempts = previousAttempts;
    console.error("Could not separate the starter collection.", error);
  }
}

function loadPerformance() {
  try {
    const stored = localStorage.getItem(PERFORMANCE_STORAGE_KEY);
    if (stored === null) return [];

    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.every(isValidPerformanceEntry)) {
      return parsed;
    }
    throw new Error("Saved performance history has an invalid format.");
  } catch (error) {
    console.error("Could not load performance history.", error);
    return [];
  }
}

function isValidPerformanceEntry(entry) {
  return entry &&
    typeof entry.collectionId === "string" &&
    typeof entry.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
    (entry.completedAt === undefined ||
      (typeof entry.completedAt === "string" && !Number.isNaN(Date.parse(entry.completedAt)))) &&
    Number.isInteger(entry.correct) &&
    entry.correct >= 0 &&
    Number.isInteger(entry.total) &&
    entry.total > 0 &&
    entry.correct <= entry.total &&
    ((entry.marksEarned === undefined && entry.maxMarks === undefined) ||
      (Number.isFinite(entry.marksEarned) &&
        entry.marksEarned >= 0 &&
        Number.isFinite(entry.maxMarks) &&
        entry.maxMarks >= entry.marksEarned));
}

function loadQuestionAttempts() {
  try {
    const stored = localStorage.getItem(QUESTION_ATTEMPTS_STORAGE_KEY);
    if (stored === null) return [];

    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.every(isValidQuestionAttempt)) {
      return parsed;
    }
    throw new Error("Saved question attempts have an invalid format.");
  } catch (error) {
    console.error("Could not load question attempts.", error);
    return [];
  }
}

function isValidQuestionAttempt(attempt) {
  return attempt &&
    typeof attempt.collectionId === "string" &&
    typeof attempt.cardId === "string" &&
    typeof attempt.answeredAt === "string" &&
    !Number.isNaN(Date.parse(attempt.answeredAt)) &&
    typeof attempt.correct === "boolean" &&
    Number.isInteger(attempt.durationMs) &&
    attempt.durationMs >= 0;
}

function savePerformance() {
  try {
    localStorage.setItem(PERFORMANCE_STORAGE_KEY, JSON.stringify(performanceEntries));
    return true;
  } catch (error) {
    console.error("Could not save performance history.", error);
    return false;
  }
}

function saveQuestionAttempts() {
  try {
    localStorage.setItem(QUESTION_ATTEMPTS_STORAGE_KEY, JSON.stringify(questionAttempts));
    return true;
  } catch (error) {
    console.error("Could not save question attempts.", error);
    return false;
  }
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatMarks(marks) {
  return String(Number(marks.toFixed(1)));
}

function getQuestionAttempts(collectionId, cardId) {
  return questionAttempts
    .filter((attempt) => attempt.collectionId === collectionId && attempt.cardId === cardId)
    .sort((left, right) => Date.parse(left.answeredAt) - Date.parse(right.answeredAt))
    .slice(-5);
}

function isHighMarkQuestion(card, collectionId = activeCollection.id) {
  const recentAttempts = getQuestionAttempts(collectionId, card.id);
  return recentAttempts.length < 5 ||
    !recentAttempts.every((attempt) => attempt.correct && attempt.durationMs < 5000);
}

function getQuestionMark(card, collectionId = activeCollection.id) {
  return isHighMarkQuestion(card, collectionId) ? 1 : 0.5;
}

function recordQuestionAttempt(card, correct, durationMs) {
  const attempt = {
    collectionId: activeCollection.id,
    cardId: card.id,
    answeredAt: new Date().toISOString(),
    correct,
    durationMs
  };
  const previousAttempts = questionAttempts;
  const recentAttempts = getQuestionAttempts(activeCollection.id, card.id);
  questionAttempts = questionAttempts
    .filter((item) => item.collectionId !== activeCollection.id || item.cardId !== card.id)
    .concat([...recentAttempts, attempt].slice(-5));
  if (saveQuestionAttempts()) return true;
  questionAttempts = previousAttempts;
  return false;
}

function recordPerformance(correct, total, marksEarned, maxMarks) {
  const completedAt = new Date();
  performanceEntries.push({
    collectionId: activeCollection.id,
    date: localDateKey(completedAt),
    completedAt: completedAt.toISOString(),
    correct,
    total,
    marksEarned,
    maxMarks
  });
  if (savePerformance()) return true;
  performanceEntries.pop();
  return false;
}

function loadCards() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(starterCards));
      localStorage.setItem(DECK_VERSION_KEY, "2");
      return [...starterCards];
    }

    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.every(isValidCard)) {
      const deckVersion = localStorage.getItem(DECK_VERSION_KEY);
      if (deckVersion !== "2") {
        const existingCards = deckVersion === null
          ? parsed.filter((card) =>
              !["starter-1", "starter-2", "starter-3", "starter-4"].includes(card.id)
            )
          : parsed;
        const cardsToAdd = deckVersion === "1" ? additionalStarterCards : starterCards;
        const existingIds = new Set(existingCards.map((card) => card.id));
        const migratedCards = [
          ...existingCards,
          ...cardsToAdd.filter((card) => !existingIds.has(card.id))
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migratedCards));
        localStorage.setItem(DECK_VERSION_KEY, "2");
        return migratedCards;
      }
      return parsed;
    }
    throw new Error("Saved flashcards have an invalid format.");
  } catch (error) {
    console.error("Could not load saved flashcards.", error);
    return [...starterCards];
  }
}

function isValidCard(card) {
  return card &&
    typeof card.id === "string" &&
    typeof card.question === "string" &&
    Array.isArray(card.choices) &&
    card.choices.length === 4 &&
    card.choices.every((choice) => typeof choice === "string") &&
    Number.isInteger(card.answer) &&
    card.answer >= 0 &&
    card.answer < 4 &&
    (card.explanation === undefined || typeof card.explanation === "string");
}

function saveCards() {
  activeCollection.cards = cards;
  return saveCollections();
}

function saveCollections() {
  try {
    localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(collections));
    return true;
  } catch (error) {
    console.error("Could not save collections.", error);
    return false;
  }
}

function showView(view) {
  if (view !== studyView && advanceTimeout !== null) {
    clearTimeout(advanceTimeout);
    advanceTimeout = null;
  }
  [collectionsView, studyView, cardsView, editorView].forEach((section) => {
    const isActive = section === view;
    section.hidden = !isActive;
    section.classList.toggle("active", isActive);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCollections() {
  collectionCount.textContent = String(collections.length);
  collectionList.replaceChildren();

  collections.forEach((collection) => {
    const item = document.createElement("article");
    item.className = "collection-item";
    const details = document.createElement("div");
    const title = document.createElement("h2");
    const count = document.createElement("p");
    title.textContent = collection.name;
    count.textContent = `${collection.cards.length} ${collection.cards.length === 1 ? "card" : "cards"}`;
    details.append(title, count);
    if (collection.id === "collection-default" && collection.name === "Starter cards") {
      const note = document.createElement("p");
      note.className = "collection-note";
      note.textContent = "Example questions included with the app.";
      details.append(note);
    }
    const main = document.createElement("div");
    main.className = "collection-main";
    main.append(details, renderPerformance(collection));

    const actions = document.createElement("div");
    actions.className = "collection-actions";
    const studyButton = document.createElement("button");
    studyButton.className = "primary-button";
    studyButton.type = "button";
    studyButton.textContent = "Practice";
    studyButton.addEventListener("click", () => openCollection(collection, studyView, false));
    const highMarkCount = collection.cards.filter((card) =>
      isHighMarkQuestion(card, collection.id)
    ).length;
    const highMarkButton = document.createElement("button");
    highMarkButton.className = "secondary-button";
    highMarkButton.type = "button";
    highMarkButton.textContent = `High marks (${highMarkCount})`;
    highMarkButton.disabled = highMarkCount === 0;
    highMarkButton.setAttribute("aria-label", `Practice ${highMarkCount} high-mark questions in ${collection.name}`);
    highMarkButton.addEventListener("click", () => openCollection(collection, studyView, true));
    const manageButton = document.createElement("button");
    manageButton.className = "secondary-button";
    manageButton.type = "button";
    manageButton.textContent = "Manage";
    manageButton.addEventListener("click", () => openCollection(collection, cardsView));
    actions.append(studyButton, highMarkButton, manageButton);
    item.append(main, actions);
    collectionList.append(item);
  });
}

function renderPerformance(collection) {
  const section = document.createElement("section");
  section.className = "performance-summary";
  const entries = performanceEntries.filter((entry) => entry.collectionId === collection.id);
  const totals = entries.reduce((summary, entry) => ({
    correct: summary.correct + entry.correct,
    total: summary.total + entry.total
  }), { correct: 0, total: 0 });
  const overall = document.createElement("p");
  overall.className = "performance-overall";
  overall.textContent = totals.total
    ? `Lifetime success: ${Math.round((totals.correct / totals.total) * 100)}% (${totals.correct}/${totals.total} correct)`
    : "No completed tries yet.";
  const historyTitle = document.createElement("p");
  historyTitle.className = "history-heading";
  historyTitle.textContent = "Recent tries · last 7 days";

  const earliestDate = new Date();
  earliestDate.setHours(0, 0, 0, 0);
  earliestDate.setDate(earliestDate.getDate() - 6);
  const cutoff = localDateKey(earliestDate);
  const recentEntries = entries
    .filter((entry) => entry.date >= cutoff)
    .sort((left, right) => {
      const leftTime = left.completedAt ? Date.parse(left.completedAt) : Date.parse(`${left.date}T23:59:59`);
      const rightTime = right.completedAt ? Date.parse(right.completedAt) : Date.parse(`${right.date}T23:59:59`);
      return rightTime - leftTime;
    });

  const history = document.createElement("ol");
  history.className = "history-list";
  history.setAttribute("aria-label", `Recent practice tries for ${collection.name}`);
  recentEntries.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "history-entry";
    const date = document.createElement("span");
    date.className = "history-entry-time";
    if (entry.completedAt) {
      date.textContent = new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      }).format(new Date(entry.completedAt));
    } else {
      const day = new Date(`${entry.date}T12:00:00`);
      date.textContent = `Daily total · ${new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric"
      }).format(day)}`;
    }

    const result = document.createElement("span");
    result.className = "history-entry-result";
    const markSummary = Number.isFinite(entry.marksEarned)
      ? ` · ${formatMarks(entry.marksEarned)}/${formatMarks(entry.maxMarks)} marks`
      : "";
    result.textContent = `${Math.round((entry.correct / entry.total) * 100)}% · ${entry.correct}/${entry.total} correct${markSummary}`;
    item.append(date, result);
    history.append(item);
  });
  if (recentEntries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "history-empty";
    empty.textContent = "No completed tries in the last 7 days.";
    section.append(overall, historyTitle, empty);
  } else {
    section.append(overall, historyTitle, history);
  }
  return section;
}

function openCollection(collection, view, onlyHighMark) {
  activeCollection = collection;
  cards = activeCollection.cards;
  highMarkOnly = view === studyView && onlyHighMark;
  studyCards = highMarkOnly
    ? cards.filter((card) => isHighMarkQuestion(card, activeCollection.id))
    : cards;
  questionIndex = 0;
  correctCount = 0;
  scoreMarks = 0;
  maxScoreMarks = studyCards.reduce((sum, card) => sum + getQuestionMark(card), 0);
  if (view === cardsView) {
    renderCardList();
  } else {
    renderStudy();
  }
  showView(view);
}

function renderStudy() {
  if (advanceTimeout !== null) {
    clearTimeout(advanceTimeout);
    advanceTimeout = null;
  }
  const isEmpty = studyCards.length === 0;
  const noHighMarkCards = isEmpty && highMarkOnly && cards.length > 0;
  document.querySelector("#questionCard").classList.toggle("hidden", isEmpty);
  document.querySelector("#emptyStudy").classList.toggle("hidden", !isEmpty);
  progressTrack.classList.toggle("hidden", isEmpty);
  document.querySelector(".study-meta").classList.toggle("hidden", isEmpty);
  document.querySelector("#emptyStudyTitle").textContent = noHighMarkCards
    ? "No high-mark questions right now."
    : "Your next great question starts here.";
  document.querySelector("#emptyStudyCopy").textContent = noHighMarkCards
    ? "Questions move out of this section after five quick, correct answers."
    : "Add a card with a question and four possible answers, then come back to practice.";
  document.querySelector("#emptyAddButton").classList.toggle("hidden", noHighMarkCards);
  if (isEmpty) return;

  questionIndex %= studyCards.length;
  const card = studyCards[questionIndex];
  currentQuestionMark = getQuestionMark(card);
  questionShownAt = Date.now();
  questionText.textContent = card.question;
  questionMark.textContent = `${formatMarks(currentQuestionMark)} ${currentQuestionMark === 1 ? "mark" : "marks"}`;
  answers.replaceChildren();
  feedback.textContent = "";
  feedback.classList.remove("is-wrong");
  explanation.textContent = "";
  explanation.classList.add("hidden");
  nextButton.classList.add("hidden");
  answered = false;

  card.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.innerHTML = `<span class="answer-key">${String.fromCharCode(65 + index)}</span><span class="answer-text"></span>`;
    button.querySelector(".answer-text").textContent = choice;
    button.addEventListener("click", () => selectAnswer(button, index, card));
    answers.append(button);
  });

  questionCounter.textContent = `Question ${questionIndex + 1} of ${studyCards.length}`;
  scoreLabel.textContent = `${correctCount} correct · ${formatMarks(scoreMarks)}/${formatMarks(maxScoreMarks)} marks`;
  const progress = Math.round((questionIndex / studyCards.length) * 100);
  progressBar.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuenow", String(progress));
}

function selectAnswer(selectedButton, selectedIndex, card) {
  if (answered) return;
  answered = true;
  const buttons = [...answers.querySelectorAll(".answer-button")];
  buttons.forEach((button) => { button.disabled = true; });
  buttons[card.answer].classList.add("correct");

  const isCorrect = selectedIndex === card.answer;
  const responseTime = Math.max(0, Date.now() - questionShownAt);
  const errors = [];
  if (!recordQuestionAttempt(card, isCorrect, responseTime)) {
    errors.push("Question history could not be saved.");
  }
  if (isCorrect) {
    correctCount += 1;
    scoreMarks += currentQuestionMark;
    feedback.textContent = "That's right. Nice work!";
    advanceTimeout = window.setTimeout(() => {
      advanceTimeout = null;
      advanceQuestion();
    }, FEEDBACK_DURATION_MS);
  } else {
    selectedButton.classList.add("incorrect");
    feedback.textContent = `Not quite. The answer is ${String.fromCharCode(65 + card.answer)}: ${card.choices[card.answer]}.`;
    feedback.classList.add("is-wrong");
    explanation.textContent = card.explanation || "No explanation is available for this question.";
    explanation.classList.remove("hidden");
  }
  if (questionIndex === studyCards.length - 1 &&
      !recordPerformance(correctCount, studyCards.length, scoreMarks, maxScoreMarks)) {
    errors.push("Performance history could not be saved.");
  }
  if (errors.length > 0) feedback.textContent += ` ${errors.join(" ")}`;
  scoreLabel.textContent = `${correctCount} correct · ${formatMarks(scoreMarks)}/${formatMarks(maxScoreMarks)} marks`;
  const progress = Math.round(((questionIndex + 1) / studyCards.length) * 100);
  progressBar.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuenow", String(progress));
  if (!isCorrect) {
    nextButton.classList.remove("hidden");
    nextButton.innerHTML = questionIndex === studyCards.length - 1
      ? 'Back to collections <span aria-hidden="true">→</span>'
      : 'Next <span aria-hidden="true">→</span>';
    nextButton.focus();
  }
}

function advanceQuestion() {
  if (!answered) return;
  if (questionIndex === studyCards.length - 1) {
    renderCollections();
    showView(collectionsView);
    return;
  }
  questionIndex += 1;
  if (questionIndex >= studyCards.length) {
    if (highMarkOnly) {
      studyCards = cards.filter((question) => isHighMarkQuestion(question));
    }
    questionIndex = 0;
    correctCount = 0;
    scoreMarks = 0;
    maxScoreMarks = studyCards.reduce((sum, question) => sum + getQuestionMark(question), 0);
  }
  renderStudy();
}

function renderCardList() {
  const title = document.querySelector("#cardsTitle");
  const titleDot = document.createElement("span");
  titleDot.className = "heading-dot";
  titleDot.textContent = ".";
  title.replaceChildren(document.createTextNode(activeCollection.name), titleDot);
  cardList.replaceChildren();
  document.querySelector("#listEmpty").classList.toggle("hidden", cards.length > 0);

  cards.forEach((card, index) => {
    const item = document.createElement("article");
    item.className = "saved-card";
    const content = document.createElement("div");
    const question = document.createElement("p");
    const detail = document.createElement("small");
    const markDetail = document.createElement("small");
    question.textContent = card.question;
    detail.textContent = `Correct answer: ${card.choices[card.answer]}`;
    const mark = getQuestionMark(card);
    markDetail.textContent = `${mark === 1 ? "High" : "Lower"} mark: ${formatMarks(mark)}`;
    content.append(question, detail, markDetail);
    if (card.explanation) {
      const explanationDetail = document.createElement("small");
      explanationDetail.textContent = `Explanation: ${card.explanation}`;
      content.append(explanationDetail);
    }

    const removeButton = document.createElement("button");
    removeButton.className = "delete-button";
    removeButton.type = "button";
    removeButton.textContent = "Delete";
    removeButton.setAttribute("aria-label", `Delete card: ${card.question}`);
    removeButton.addEventListener("click", () => deleteCard(index));
    item.append(content, removeButton);
    cardList.append(item);
  });
}

function deleteCard(index) {
  const [removed] = cards.splice(index, 1);
  if (!saveCards()) {
    cards.splice(index, 0, removed);
    return;
  }
  if (questionIndex >= cards.length) questionIndex = 0;
  renderCardList();
  renderStudy();
  renderCollections();
}

function openEditor() {
  cardForm.reset();
  formError.textContent = "";
  document.querySelector("#editorTitle").innerHTML = 'New card<span class="heading-dot">.</span>';
  showView(editorView);
  document.querySelector("#questionInput").focus();
}

document.querySelector("#menuButton").addEventListener("click", () => {
  renderCollections();
  showView(collectionsView);
});
document.querySelector("#newCollectionButton").addEventListener("click", () => {
  collectionForm.classList.remove("hidden");
  collectionError.textContent = "";
  collectionNameInput.focus();
});
document.querySelector("#cancelCollectionButton").addEventListener("click", () => {
  collectionForm.reset();
  collectionForm.classList.add("hidden");
  collectionError.textContent = "";
});
collectionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = collectionNameInput.value.trim();
  if (!name) {
    collectionError.textContent = "Enter a name for this collection.";
    return;
  }
  if (collections.some((collection) => collection.name.toLowerCase() === name.toLowerCase())) {
    collectionError.textContent = "A collection with that name already exists.";
    return;
  }

  const collection = {
    id: globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    name,
    cards: []
  };
  collections.push(collection);
  if (!saveCollections()) {
    collections.pop();
    collectionError.textContent = "This device could not save the collection. Check your available storage and try again.";
    return;
  }

  collectionForm.reset();
  collectionForm.classList.add("hidden");
  renderCollections();
});
document.querySelector("#addCardButton").addEventListener("click", openEditor);
document.querySelector("#emptyAddButton").addEventListener("click", openEditor);
document.querySelector("#backButton").addEventListener("click", () => {
  renderCollections();
  showView(collectionsView);
});
document.querySelector("#cancelButton").addEventListener("click", () => {
  showView(cardsView);
});

cardForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(cardForm);
  const newCard = {
    id: globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    question: String(data.get("question")).trim(),
    choices: [0, 1, 2, 3].map((index) => String(data.get(`choice${index}`)).trim()),
    answer: Number(data.get("correctAnswer")),
    explanation: String(data.get("explanation")).trim()
  };

  if (!newCard.question || newCard.choices.some((choice) => !choice) || !Number.isInteger(newCard.answer)) {
    formError.textContent = "Please complete the question, all four choices, and select the correct answer.";
    return;
  }

  cards.push(newCard);
  if (!saveCards()) {
    cards.pop();
    formError.textContent = "This device could not save the card. Check your available storage and try again.";
    return;
  }
  questionIndex = 0;
  correctCount = 0;
  renderCardList();
  renderCollections();
  showView(cardsView);
});

nextButton.addEventListener("click", advanceQuestion);

renderCollections();

renderCardList();
renderStudy();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Could not register the offline app worker.", error);
    });
  });
}
