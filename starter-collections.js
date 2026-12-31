const httpStatusEntries = [
  ["100", "Continue", "Server received request headers; client can continue"],
  ["101", "Switching Protocols", "Server agrees to switch protocols"],
  ["102", "Processing", "Request is being processed (WebDAV)"],
  ["103", "Early Hints", "Provides preliminary response headers"],
  ["200", "OK", "Request succeeded"],
  ["201", "Created", "Resource successfully created"],
  ["202", "Accepted", "Request accepted but not yet processed"],
  ["203", "Non-Authoritative Information", "Returned metadata differs from the origin server"],
  ["204", "No Content", "Request succeeded; no response body"],
  ["205", "Reset Content", "Client should reset the document view"],
  ["206", "Partial Content", "Server returned part of the resource"],
  ["207", "Multi-Status", "Multiple status results (WebDAV)"],
  ["208", "Already Reported", "Resource already reported (WebDAV)"],
  ["226", "IM Used", "Server fulfilled a GET request using instance manipulation"],
  ["300", "Multiple Choices", "Multiple possible responses"],
  ["301", "Moved Permanently", "Resource permanently moved"],
  ["302", "Found", "Resource temporarily located elsewhere"],
  ["303", "See Other", "Redirect to another resource using GET"],
  ["304", "Not Modified", "Cached resource has not changed"],
  ["305", "Use Proxy", "Resource must be accessed through a proxy (deprecated)"],
  ["306", "Unused", "No longer used; reserved"],
  ["307", "Temporary Redirect", "Temporary redirect; preserve HTTP method"],
  ["308", "Permanent Redirect", "Permanent redirect; preserve HTTP method"],
  ["400", "Bad Request", "Invalid or malformed request"],
  ["401", "Unauthorized", "Authentication required or failed"],
  ["402", "Payment Required", "Reserved for future use"],
  ["403", "Forbidden", "Server refuses to authorize the request"],
  ["404", "Not Found", "Requested resource doesn't exist"],
  ["405", "Method Not Allowed", "HTTP method not supported for this resource"],
  ["406", "Not Acceptable", "Cannot produce an acceptable response"],
  ["407", "Proxy Authentication Required", "Authentication required by proxy"],
  ["408", "Request Timeout", "Server timed out waiting for request"],
  ["409", "Conflict", "Request conflicts with current resource state"],
  ["410", "Gone", "Resource permanently removed"],
  ["411", "Length Required", "Content-Length header required"],
  ["412", "Precondition Failed", "Request preconditions were not met"],
  ["413", "Content Too Large", "Request body is too large"],
  ["414", "URI Too Long", "Request URI is too long"],
  ["415", "Unsupported Media Type", "Request format is unsupported"],
  ["416", "Range Not Satisfiable", "Requested range cannot be provided"],
  ["417", "Expectation Failed", "Expectation header cannot be fulfilled"],
  ["418", "I'm a Teapot", "April Fools' joke from RFC 2324"],
  ["421", "Misdirected Request", "Request sent to an inappropriate server"],
  ["422", "Unprocessable Content", "Request syntax is valid but instructions cannot be processed"],
  ["423", "Locked", "Resource is locked (WebDAV)"],
  ["424", "Failed Dependency", "Request failed due to another failed request (WebDAV)"],
  ["425", "Too Early", "Server unwilling to process a potentially replayable request"],
  ["426", "Upgrade Required", "Client must switch to another protocol"],
  ["428", "Precondition Required", "Request must be conditional"],
  ["429", "Too Many Requests", "Client has sent too many requests (rate limited)"],
  ["431", "Request Header Fields Too Large", "Request headers are too large"],
  ["451", "Unavailable For Legal Reasons", "Resource unavailable due to legal restrictions"],
  ["500", "Internal Server Error", "Unexpected server-side error"],
  ["501", "Not Implemented", "Server does not support the requested functionality"],
  ["502", "Bad Gateway", "Invalid response received from an upstream server"],
  ["503", "Service Unavailable", "Server temporarily unavailable"],
  ["504", "Gateway Timeout", "Upstream server did not respond in time"],
  ["505", "HTTP Version Not Supported", "HTTP version is unsupported"],
  ["506", "Variant Also Negotiates", "Internal configuration error involving content negotiation"],
  ["507", "Insufficient Storage", "Server cannot store the required representation (WebDAV)"],
  ["508", "Loop Detected", "Infinite loop detected (WebDAV)"],
  ["510", "Not Extended", "Further extensions required"],
  ["511", "Network Authentication Required", "Network authentication is required"]
];

const createHttpStatusCards = (entries, idPrefix) => entries.map(([code, status, description]) => {
  const sourceIndex = httpStatusEntries.findIndex(([entryCode]) => entryCode === code);
  const category = code.startsWith("1")
    ? "Informational"
    : code.startsWith("2")
      ? "Success"
      : code.startsWith("3")
        ? "Redirection"
        : code.startsWith("4")
          ? "Client Error"
          : "Server Error";
  const others = httpStatusEntries.filter(([entryCode]) => entryCode !== code);
  const distractors = [];
  const offset = (sourceIndex * 5) % others.length;
  for (let position = 0; position < 3; position += 1) {
    const [otherCode, otherStatus] = others[(offset + position * 17) % others.length];
    distractors.push(`${otherCode} ${otherStatus}`);
  }
  const answer = sourceIndex % 4;
  const choices = [...distractors];
  choices.splice(answer, 0, `${code} ${status}`);

  return {
    "id": `${idPrefix}${code}`,
    "question": `Which HTTP status matches this meaning: ${description}?`,
    "choices": choices,
    "answer": answer,
    "explanation": `${status}: ${description}. Category: ${category} (${code[0]}xx).`
  };
});

const systemDesignHttpStatusCodes = new Set([
  "200", "201", "202", "204", "206",
  "301", "302", "304", "307", "308",
  "400", "401", "403", "404", "405", "408", "409", "412", "413", "415", "422", "429",
  "500", "501", "502", "503", "504"
]);

const bundledCollections = [
  {
    "id": "collection-chess-platform",
    "name": "Chess Platform Architecture",
    "cards": [
      {
        "id": "chess-1",
        "question": "Which service is responsible for finding opponents and pairing players?",
        "choices": [
          "Game Service",
          "Matchmaking Service",
          "WebSocket Gateway",
          "PostgreSQL Service"
        ],
        "answer": 1,
        "explanation": "Matchmaking Service manages waiting queues, finds compatible opponents, and creates matches."
      },
      {
        "id": "chess-2",
        "question": "Which service is responsible for validating chess moves?",
        "choices": [
          "Matchmaking Service",
          "WebSocket Gateway",
          "Game Service",
          "Redis"
        ],
        "answer": 2,
        "explanation": "Game Service uses a chess rules library to validate moves and maintain authoritative game logic."
      },
      {
        "id": "chess-3",
        "question": "What is the primary responsibility of the WebSocket Gateway?",
        "choices": [
          "Calculate player ratings",
          "Validate chess rules",
          "Maintain client connections and deliver real-time events",
          "Persist all historical moves"
        ],
        "answer": 2,
        "explanation": "The gateway maintains persistent connections and distributes game updates."
      },
      {
        "id": "chess-4",
        "question": "Which component should own each matchmaking queue partition?",
        "choices": [
          "Every API server independently",
          "One dedicated matcher",
          "Every connected player",
          "PostgreSQL"
        ],
        "answer": 1,
        "explanation": "One matcher per queue partition avoids competing matchers and simplifies ownership."
      },
      {
        "id": "chess-5",
        "question": "Why separate the matchmaking handler from the matcher?",
        "choices": [
          "To make the handler responsible for clocks",
          "To eliminate Redis",
          "The handler scales statelessly while the matcher owns queue processing",
          "To make both services process the same players"
        ],
        "answer": 2,
        "explanation": "Request handling is stateless and horizontally scalable. Matching requires controlled queue ownership."
      },
      {
        "id": "chess-6",
        "question": "Which service should schedule game timeout events?",
        "choices": [
          "WebSocket Gateway",
          "Matchmaking Service",
          "Game Service",
          "Authentication Service"
        ],
        "answer": 2,
        "explanation": "Game Service owns game state and clock calculations, so it is responsible for timeout scheduling."
      },
      {
        "id": "chess-7",
        "question": "What is the responsibility of Redis in the hybrid architecture?",
        "choices": [
          "Permanent storage of every completed game",
          "Fast storage of active game state",
          "Serving static frontend files",
          "Managing user authentication exclusively"
        ],
        "answer": 1,
        "explanation": "Redis holds hot game state for fast reads and updates."
      },
      {
        "id": "chess-8",
        "question": "What is PostgreSQL primarily responsible for?",
        "choices": [
          "Maintaining WebSocket connections",
          "Running timeout timer wheels",
          "Persistent relational data and game history",
          "Performing client-side clock interpolation"
        ],
        "answer": 2,
        "explanation": "PostgreSQL stores durable records, including players, games, moves, and rating changes."
      },
      {
        "id": "chess-9",
        "question": "What is the primary responsibility of Kafka in the detailed architecture?",
        "choices": [
          "Rendering the chessboard",
          "Providing a durable, replayable event log",
          "Maintaining browser sessions",
          "Validating chess moves"
        ],
        "answer": 1,
        "explanation": "Kafka provides a replicated, partitioned event stream that supports recovery and replay."
      },
      {
        "id": "chess-10",
        "question": "Which component should be the single source of truth for chess game decisions?",
        "choices": [
          "Browser",
          "Mobile application",
          "WebSocket Gateway",
          "Server-side Game Service"
        ],
        "answer": 3,
        "explanation": "The server determines legal moves, official clock values, and game results.Section 2 — Matchmaking and Redis"
      },
      {
        "id": "chess-11",
        "question": "Which Redis data structure is used for matchmaking queues?",
        "choices": [
          "Redis List",
          "Redis Hash",
          "Redis Sorted Set (ZSET)",
          "Redis Pub/Sub"
        ],
        "answer": 2,
        "explanation": "ZSET supports ordered entries and efficient score-based selection."
      },
      {
        "id": "chess-12",
        "question": "How should matchmaking queues be partitioned?",
        "choices": [
          "Username and password",
          "Region, game mode, and time control",
          "Browser type and device",
          "Game ID and move number"
        ],
        "answer": 1,
        "explanation": "Players should be grouped by compatible game settings and geographic region."
      },
      {
        "id": "chess-13",
        "question": "How can a ZSET represent player ratings?",
        "choices": [
          "Store ratings only in usernames",
          "Use rating as the sorted-set score",
          "Store all ratings in a Redis List",
          "Use timestamps as the only score"
        ],
        "answer": 1,
        "explanation": "The rating score allows the matcher to find players within a rating range."
      },
      {
        "id": "chess-14",
        "question": "What operation is used to atomically claim a player from a matchmaking queue?",
        "choices": [
          "GET",
          "SET",
          "ZREM",
          "PUBLISH"
        ],
        "answer": 2,
        "explanation": "Successful removal claims the queue entry. Competing cancellation or matching operations can be arbitrated using the removal result."
      },
      {
        "id": "chess-15",
        "question": "How is the rating window expanded as waiting time increases?",
        "choices": [
          "±200 → ±100 → ±50",
          "Always ±50",
          "±50 → ±100 → ±200",
          "Ignore rating completely"
        ],
        "answer": 2,
        "explanation": "Matching begins with a close rating range and gradually relaxes restrictions."
      },
      {
        "id": "chess-16",
        "question": "Why use a dedicated matcher per queue partition?",
        "choices": [
          "To make every matcher process every queue",
          "To establish clear queue ownership and avoid unnecessary locking",
          "To eliminate rating calculations",
          "To move all queues into PostgreSQL"
        ],
        "answer": 1,
        "explanation": "Ownership simplifies concurrency and matchmaking fairness."
      },
      {
        "id": "chess-17",
        "question": "How is the cancellation-versus-match race resolved?",
        "choices": [
          "The higher-rated player wins",
          "The oldest player always wins",
          "Whichever operation successfully removes the entry using ZREM wins",
          "Both operations create games"
        ],
        "answer": 2,
        "explanation": "Atomic removal provides a clear arbitration point."
      },
      {
        "id": "chess-18",
        "question": "What happens when a matchmaking queue becomes too hot?",
        "choices": [
          "Combine all regions into one queue",
          "Split by region or rating buckets",
          "Stop matching players",
          "Move all players into one PostgreSQL transaction"
        ],
        "answer": 1,
        "explanation": "Partitioning distributes load and reduces contention on hot queues."
      },
      {
        "id": "chess-19",
        "question": "Why keep QueueEntry in Redis rather than PostgreSQL in the tightened design?",
        "choices": [
          "Redis provides permanent relational history",
          "Queue operations require fast insertion, removal, and matching",
          "PostgreSQL cannot store UUIDs",
          "Redis supports SQL joins"
        ],
        "answer": 1,
        "explanation": "Queue entries are temporary operational state and benefit from fast in-memory operations."
      },
      {
        "id": "chess-20",
        "question": "What should happen after a player is successfully matched?",
        "choices": [
          "Keep both players in the waiting queue",
          "Remove both players and create a Game",
          "Delete their player accounts",
          "Wait for another matcher to confirm independently"
        ],
        "answer": 1,
        "explanation": "The matcher claims both queue entries and creates the game assignment.Section 3 — Move processing and correctness"
      },
      {
        "id": "chess-21",
        "question": "Which protocol is used for submitting normal matchmaking requests?",
        "choices": [
          "UDP",
          "REST",
          "Kafka",
          "gRPC streaming"
        ],
        "answer": 1,
        "explanation": "Joining and leaving a queue are straightforward request-response operations."
      },
      {
        "id": "chess-22",
        "question": "Which protocol is used for real-time game communication?",
        "choices": [
          "REST polling",
          "FTP",
          "WebSocket over WSS",
          "SMTP"
        ],
        "answer": 2,
        "explanation": "WebSockets provide persistent, bidirectional communication."
      },
      {
        "id": "chess-23",
        "question": "Which protocol is recommended for internal service-to-service communication?",
        "choices": [
          "HTML",
          "gRPC",
          "SMTP",
          "FTP"
        ],
        "answer": 1,
        "explanation": "gRPC provides efficient, strongly typed service communication."
      },
      {
        "id": "chess-24",
        "question": "Why does every move include a move_number?",
        "choices": [
          "To calculate player ratings",
          "To identify the browser",
          "To establish move ordering and detect duplicate or out-of-order moves",
          "To determine the player's region"
        ],
        "answer": 2,
        "explanation": "Move numbers establish the sequence within a game."
      },
      {
        "id": "chess-25",
        "question": "What is the purpose of an idempotency_key?",
        "choices": [
          "Encrypt the chessboard",
          "Prevent duplicate processing when requests are retried",
          "Calculate the player's rating",
          "Generate a new game ID"
        ],
        "answer": 1,
        "explanation": "The same request can be retried without applying the move twice."
      },
      {
        "id": "chess-26",
        "question": "What should the server do when it receives the same idempotency key twice?",
        "choices": [
          "Apply the move twice",
          "End the game",
          "Return the original result without applying the operation again",
          "Ignore the request without responding"
        ],
        "answer": 2,
        "explanation": "Idempotent processing allows safe retries and returns the previously recorded outcome."
      },
      {
        "id": "chess-27",
        "question": "Which mechanism protects game updates from concurrent modifications?",
        "choices": [
          "DNS",
          "Compare-and-swap (CAS) using a version number",
          "Browser cookies",
          "HTTP compression"
        ],
        "answer": 1,
        "explanation": "An update succeeds only if the stored version matches the expected version."
      },
      {
        "id": "chess-28",
        "question": "What happens when two moves arrive simultaneously for the same game?",
        "choices": [
          "Both moves are always accepted",
          "The client chooses the winner",
          "Only the valid update against the expected version can commit",
          "The database randomly chooses one"
        ],
        "answer": 2,
        "explanation": "CAS ensures conflicting updates cannot both commit against the same version."
      },
      {
        "id": "chess-29",
        "question": "Why should illegal moves never be stored in MoveEvent?",
        "choices": [
          "To make Redis faster",
          "To keep the persisted move history authoritative and replayable",
          "To reduce WebSocket connections",
          "To improve matchmaking"
        ],
        "answer": 1,
        "explanation": "The Game Service validates moves before persistence. The tightened schema therefore removes the is_legal field."
      },
      {
        "id": "chess-30",
        "question": "What is the primary key of the tightened MoveEvent table?",
        "choices": [
          "player_id",
          "game_id",
          "(game_id, move_number)",
          "server_received_at"
        ],
        "answer": 2,
        "explanation": "The composite primary key guarantees one stored move per move number per game.Section 4 — Chess clock implementation"
      },
      {
        "id": "chess-31",
        "question": "Where does the official chess clock time come from?",
        "choices": [
          "The browser",
          "The mobile device",
          "The server's NTP-synchronized clock",
          "The player's operating system"
        ],
        "answer": 2,
        "explanation": "The server owns official time. NTP synchronization helps maintain consistent server clocks."
      },
      {
        "id": "chess-32",
        "question": "What is the formula for elapsed time?",
        "choices": [
          "Turn start − current time",
          "Current server time − turn start time",
          "Remaining time + increment",
          "Client time − server time"
        ],
        "answer": 1,
        "explanation": "elapsed = now - turn_started_server_ms."
      },
      {
        "id": "chess-33",
        "question": "What is the formula for calculating remaining time after a move?",
        "choices": [
          "Remaining + elapsed",
          "Old remaining − elapsed",
          "Elapsed − increment",
          "Remaining × elapsed"
        ],
        "answer": 1,
        "explanation": "Subtract the time spent thinking from the previous remaining clock."
      },
      {
        "id": "chess-34",
        "question": "When is increment time added?",
        "choices": [
          "Before calculating elapsed time",
          "Before checking timeout",
          "After elapsed time is deducted and the player has not timed out",
          "Every second"
        ],
        "answer": 2,
        "explanation": "The player must still have time remaining before receiving the increment."
      },
      {
        "id": "chess-35",
        "question": "What happens if remaining time is less than or equal to zero?",
        "choices": [
          "Add another increment",
          "Pause the game",
          "The player loses on time",
          "Restart the game"
        ],
        "answer": 2,
        "explanation": "A non-positive remaining clock means flag fall."
      },
      {
        "id": "chess-36",
        "question": "What happens after a valid move and successful clock update?",
        "choices": [
          "Keep the same active side",
          "Switch active side and reset turn_started_server_ms",
          "Delete the clock state",
          "Pause both clocks"
        ],
        "answer": 1,
        "explanation": "The opponent's clock starts from the new server timestamp."
      },
      {
        "id": "chess-37",
        "question": "Why use event-based clock calculation?",
        "choices": [
          "To write to PostgreSQL every second",
          "To let the client calculate official time",
          "To calculate elapsed time only when an event requires it",
          "To eliminate timeout handling"
        ],
        "answer": 2,
        "explanation": "Time is derived using timestamps instead of continuously persisted ticks."
      },
      {
        "id": "chess-38",
        "question": "What does ClockState.version help protect?",
        "choices": [
          "Username uniqueness",
          "Concurrent clock updates",
          "WebSocket encryption",
          "Rating calculations"
        ],
        "answer": 1,
        "explanation": "Versioning prevents conflicting clock updates from being committed simultaneously."
      },
      {
        "id": "chess-39",
        "question": "What is the purpose of a deadline ZSET?",
        "choices": [
          "Store player ratings",
          "Store usernames",
          "Schedule and recover game timeout deadlines",
          "Store completed PGN files"
        ],
        "answer": 2,
        "explanation": "Timeout deadlines are stored as sorted scores so workers can efficiently query expired timers."
      },
      {
        "id": "chess-40",
        "question": "What is the purpose of the in-memory timer wheel?",
        "choices": [
          "Match players",
          "Persist game history",
          "Provide a fast local timeout scheduling mechanism",
          "Calculate player ratings"
        ],
        "answer": 2,
        "explanation": "The owner uses a local timer wheel for fast detection, backed by Redis deadline data.Section 5 — WebSocket and client synchronization"
      },
      {
        "id": "chess-41",
        "question": "Which WebSocket message notifies a player that a match has been created?",
        "choices": [
          "game.clock_sync",
          "game.matched",
          "game.ended",
          "game.snapshot"
        ],
        "answer": 1,
        "explanation": "game.matched communicates the game ID, assigned color, and opponent information."
      },
      {
        "id": "chess-42",
        "question": "Which WebSocket message communicates a new chess move?",
        "choices": [
          "game.ended",
          "game.matched",
          "game.move",
          "game.timeout"
        ],
        "answer": 2,
        "explanation": "game.move contains the move number, UCI move, resulting FEN, and next turn."
      },
      {
        "id": "chess-43",
        "question": "Which message synchronizes the displayed clock?",
        "choices": [
          "game.move",
          "game.clock_sync",
          "game.matched",
          "game.resign"
        ],
        "answer": 1,
        "explanation": "game.clock_sync includes remaining times and server_now_ms."
      },
      {
        "id": "chess-44",
        "question": "Which message communicates the final game result?",
        "choices": [
          "game.snapshot",
          "game.move",
          "game.ended",
          "game.clock_sync"
        ],
        "answer": 2,
        "explanation": "game.ended reports the result and reason, such as timeout or resignation."
      },
      {
        "id": "chess-45",
        "question": "Why does the client not need a clock update every second?",
        "choices": [
          "The clock never changes",
          "It interpolates the countdown locally using server synchronization",
          "PostgreSQL sends the clock directly to the browser",
          "The client pauses the clock between messages"
        ],
        "answer": 1,
        "explanation": "The client uses server time offset and local interpolation for smooth display."
      },
      {
        "id": "chess-46",
        "question": "What does the client send when reconnecting to a game?",
        "choices": [
          "Its entire browser database",
          "Its last_seen_move_number",
          "The opponent's password",
          "A new rating"
        ],
        "answer": 1,
        "explanation": "The server uses this number to determine which moves the client missed."
      },
      {
        "id": "chess-47",
        "question": "What does the server return in a game.snapshot?",
        "choices": [
          "Only the player's username",
          "Only the game ID",
          "FEN, move count, both clocks, and server_now_ms",
          "Only the opponent's rating"
        ],
        "answer": 2,
        "explanation": "The snapshot contains the current authoritative game state."
      },
      {
        "id": "chess-48",
        "question": "What is the purpose of sticky sessions or consistent hashing?",
        "choices": [
          "Encrypt WebSocket messages",
          "Route a game's requests consistently to its owner server",
          "Store permanent game history",
          "Calculate chess ratings"
        ],
        "answer": 1,
        "explanation": "Consistent routing helps keep requests for the same game on its designated owner."
      },
      {
        "id": "chess-49",
        "question": "What happens if a WebSocket Gateway crashes?",
        "choices": [
          "All games are permanently deleted",
          "Both players lose",
          "Clients reconnect to another gateway and request a snapshot",
          "The database restarts"
        ],
        "answer": 2,
        "explanation": "Gateways are stateless and can be replaced without losing game state."
      },
      {
        "id": "chess-50",
        "question": "Why use WebSocket rather than repeatedly polling REST for moves?",
        "choices": [
          "WebSocket supports SQL transactions",
          "Persistent bidirectional communication enables immediate event delivery",
          "REST cannot return JSON",
          "WebSocket automatically validates chess moves"
        ],
        "answer": 1,
        "explanation": "WebSockets avoid repeated request overhead and allow the server to push updates.Section 6 — Disconnect, failover, and recovery"
      },
      {
        "id": "chess-51",
        "question": "What happens to the chess clock when a player disconnects?",
        "choices": [
          "It automatically pauses",
          "It resets",
          "It continues running",
          "It adds increment time"
        ],
        "answer": 2,
        "explanation": "Disconnection does not stop the authoritative server clock."
      },
      {
        "id": "chess-52",
        "question": "What happens after approximately five seconds of disconnection?",
        "choices": [
          "The game is automatically deleted",
          "The opponent is notified that the player disconnected",
          "The opponent receives a rating bonus",
          "The clock resets"
        ],
        "answer": 1,
        "explanation": "The proposed design shows an opponent-disconnected notification after approximately five seconds."
      },
      {
        "id": "chess-53",
        "question": "What eventually happens when a player abandons the game?",
        "choices": [
          "The game restarts",
          "A policy-driven grace period can end in disconnect_forfeit",
          "The other player loses automatically",
          "Both clocks stop permanently"
        ],
        "answer": 1,
        "explanation": "Disconnection policy determines the abandonment grace period and resulting forfeit."
      },
      {
        "id": "chess-54",
        "question": "Approximately how long is the proposed game-owner lease expiry?",
        "choices": [
          "100ms",
          "2 seconds",
          "30 seconds",
          "5 minutes"
        ],
        "answer": 1,
        "explanation": "The new owner can take over after the old owner's lease expires, approximately two seconds in the proposed design."
      },
      {
        "id": "chess-55",
        "question": "What happens after the owner lease expires?",
        "choices": [
          "The game is discarded",
          "A new owner loads game state and re-arms timers",
          "The client becomes the owner",
          "The game restarts from move one"
        ],
        "answer": 1,
        "explanation": "The replacement owner restores the active state and reconstructs timeout scheduling."
      },
      {
        "id": "chess-56",
        "question": "How does the new owner recover timeout scheduling?",
        "choices": [
          "Ask the client for remaining time",
          "Recalculate from the browser clock",
          "Re-arm timers from the deadline ZSET",
          "Wait for another move"
        ],
        "answer": 2,
        "explanation": "The deadline ZSET acts as the recovery source for timeout scheduling."
      },
      {
        "id": "chess-57",
        "question": "What prevents an old owner from writing after failover?",
        "choices": [
          "A new WebSocket connection",
          "Fencing through versions or epochs",
          "A new username",
          "Browser local storage"
        ],
        "answer": 1,
        "explanation": "Stale owner writes are rejected using ownership/version checks."
      },
      {
        "id": "chess-58",
        "question": "What should clients do with in-flight moves after a failure?",
        "choices": [
          "Discard them",
          "Generate new move numbers randomly",
          "Retry with the same idempotency_key and move_number",
          "Ask the opponent to submit the move"
        ],
        "answer": 2,
        "explanation": "Reusing the same identifiers enables deduplication during retries."
      },
      {
        "id": "chess-59",
        "question": "How is Redis protected against data loss in the proposed design?",
        "choices": [
          "Disable persistence",
          "Use replication and AOF",
          "Store data only in browser memory",
          "Delete old game states continuously"
        ],
        "answer": 1,
        "explanation": "A Redis replica and Append-Only File persistence improve recovery. The durable event log provides another reconstruction path."
      },
      {
        "id": "chess-60",
        "question": "What is the purpose of replaying the Kafka log?",
        "choices": [
          "Create new matchmaking queues",
          "Calculate RTT",
          "Rebuild lost projections and recover committed game events",
          "Replace the WebSocket Gateway"
        ],
        "answer": 2,
        "explanation": "Event replay reconstructs state from the durable history.Section 7 — Database schema and data modeling"
      },
      {
        "id": "chess-61",
        "question": "What is the relationship between Player and Game?",
        "choices": [
          "One-to-one",
          "One-to-many",
          "Many-to-zero",
          "No relationship"
        ],
        "answer": 1,
        "explanation": "A player can participate in multiple games, either as White or Black."
      },
      {
        "id": "chess-62",
        "question": "What is the relationship between Game and MoveEvent?",
        "choices": [
          "One-to-one",
          "One-to-many",
          "Many-to-one only",
          "No relationship"
        ],
        "answer": 1,
        "explanation": "Each game contains multiple move events."
      },
      {
        "id": "chess-63",
        "question": "What is the relationship between Game and ClockState in the initial relational schema?",
        "choices": [
          "One-to-many",
          "Many-to-many",
          "One-to-one",
          "No relationship"
        ],
        "answer": 2,
        "explanation": "Each active game has one corresponding clock state."
      },
      {
        "id": "chess-64",
        "question": "Where does the tightened design store ClockState?",
        "choices": [
          "Only in browser memory",
          "In a PostgreSQL table updated every second",
          "In a Redis game hash",
          "In the matchmaking ZSET"
        ],
        "answer": 2,
        "explanation": "ClockState is part of the active game state in Redis, not a separate PostgreSQL table."
      },
      {
        "id": "chess-65",
        "question": "Where is QueueEntry stored in the tightened design?",
        "choices": [
          "PostgreSQL only",
          "Redis only",
          "Kafka only",
          "Browser local storage"
        ],
        "answer": 1,
        "explanation": "QueueEntry is transient matchmaking state and is kept in Redis."
      },
      {
        "id": "chess-66",
        "question": "Which fields are useful for replayable MoveEvent checkpoints?",
        "choices": [
          "Username and password",
          "fen_after and both remaining clock values",
          "Browser version and IP address",
          "Queue status and region"
        ],
        "answer": 1,
        "explanation": "The FEN and clock values allow recovery from the latest committed move."
      },
      {
        "id": "chess-67",
        "question": "Why add a version field to Game?",
        "choices": [
          "To identify a player's country",
          "To support optimistic concurrency control",
          "To generate a username",
          "To replace the move number"
        ],
        "answer": 1,
        "explanation": "The version supports CAS and protects against conflicting updates."
      },
      {
        "id": "chess-68",
        "question": "What is the purpose of RatingChange?",
        "choices": [
          "Store WebSocket messages",
          "Make rating changes auditable and replayable",
          "Store chess clock ticks",
          "Store queue entries"
        ],
        "answer": 1,
        "explanation": "It records old and new ratings for each player and game."
      },
      {
        "id": "chess-69",
        "question": "When is the Game.pgn field written in the tightened schema?",
        "choices": [
          "Every second",
          "Every time a WebSocket connects",
          "At game end",
          "Before matchmaking"
        ],
        "answer": 2,
        "explanation": "PGN is the completed game's notation and can be generated when the game finishes."
      },
      {
        "id": "chess-70",
        "question": "Why remove the is_legal field from the tightened MoveEvent schema?",
        "choices": [
          "PostgreSQL cannot store booleans",
          "Illegal moves are rejected before they are stored",
          "The client validates all moves",
          "It is replaced by the player's rating"
        ],
        "answer": 1,
        "explanation": "Only validated moves enter the durable move history.Section 8 — Kafka, durability, and event processing"
      },
      {
        "id": "chess-71",
        "question": "What should be the source of truth for committed events?",
        "choices": [
          "Redis cache",
          "Browser state",
          "Durable write-ahead event log",
          "WebSocket connection"
        ],
        "answer": 2,
        "explanation": "The event log is durable and replayable. Other stores can be reconstructed from it."
      },
      {
        "id": "chess-72",
        "question": "When should the system acknowledge a move under the proposed durability strategy?",
        "choices": [
          "Immediately after receiving it",
          "After updating an in-memory object",
          "After the required replication quorum confirms the write",
          "Before validation"
        ],
        "answer": 2,
        "explanation": "Acknowledgment should happen only after the durability requirement is satisfied."
      },
      {
        "id": "chess-73",
        "question": "What does Kafka acks=all mean?",
        "choices": [
          "No broker acknowledgment is required",
          "The producer waits for acknowledgments from the required in-sync replicas",
          "Only the leader stores the event",
          "Every consumer must process the event before the producer receives acknowledgment"
        ],
        "answer": 1,
        "explanation": "It provides stronger write durability through replica acknowledgments."
      },
      {
        "id": "chess-74",
        "question": "What is the purpose of min.insync.replicas=2?",
        "choices": [
          "Require two clients to play a move",
          "Require at least two in-sync replicas for the configured durability policy",
          "Create two WebSocket connections",
          "Duplicate all game IDs"
        ],
        "answer": 1,
        "explanation": "It enforces a minimum replica requirement when used with the appropriate producer acknowledgment configuration."
      },
      {
        "id": "chess-75",
        "question": "What does Kafka partitioning provide?",
        "choices": [
          "Global ordering across all topics",
          "Ordering within a partition",
          "Automatic chess move validation",
          "Automatic clock synchronization"
        ],
        "answer": 1,
        "explanation": "Events sharing a partition key can be processed in order within that partition."
      },
      {
        "id": "chess-76",
        "question": "What partition key is appropriate for chess move ordering?",
        "choices": [
          "Username",
          "Region",
          "game_id",
          "Browser language"
        ],
        "answer": 2,
        "explanation": "All events for a game should be routed to the same partition to preserve per-game ordering."
      },
      {
        "id": "chess-77",
        "question": "When should a Kafka consumer commit its offset?",
        "choices": [
          "Before processing",
          "After processing successfully",
          "Before receiving the message",
          "Only when the game ends"
        ],
        "answer": 1,
        "explanation": "Committing after processing prevents messages from being marked complete before their effects are applied."
      },
      {
        "id": "chess-78",
        "question": "Why must Kafka consumers be idempotent?",
        "choices": [
          "Kafka guarantees that events never repeat",
          "At-least-once delivery can produce duplicate processing attempts",
          "Kafka does not support partitions",
          "Consumers cannot store offsets"
        ],
        "answer": 1,
        "explanation": "A retry may deliver the same event again, so processing must safely handle duplicates."
      },
      {
        "id": "chess-79",
        "question": "What is the main purpose of the transactional outbox relay?",
        "choices": [
          "Validate chess rules",
          "Publish events that were atomically stored with their state changes",
          "Manage browser clocks",
          "Create matchmaking queues"
        ],
        "answer": 1,
        "explanation": "The relay reads persisted outbox records and publishes them without risking a lost event from a failed dual write."
      },
      {
        "id": "chess-80",
        "question": "What should the system do if an event publication fails after the database transaction succeeds?",
        "choices": [
          "Delete the committed state",
          "Ignore the event permanently",
          "Retry publication from the outbox",
          "Ask the client to recreate the database transaction"
        ],
        "answer": 2,
        "explanation": "The outbox record remains available for the relay to retry.Section 9 — Reliability, performance, and scaling techniques"
      },
      {
        "id": "chess-81",
        "question": "What is the purpose of a lease-based leader election?",
        "choices": [
          "Calculate ratings",
          "Establish temporary ownership of a game or partition",
          "Encrypt chess moves",
          "Store PGN files"
        ],
        "answer": 1,
        "explanation": "Leases establish which server currently owns processing responsibilities."
      },
      {
        "id": "chess-82",
        "question": "What is the purpose of a fencing token?",
        "choices": [
          "Increase the player's rating",
          "Prevent stale leaders from writing",
          "Synchronize client animations",
          "Compress Kafka messages"
        ],
        "answer": 1,
        "explanation": "Fencing ensures an old owner cannot modify state after ownership has transferred."
      },
      {
        "id": "chess-83",
        "question": "What is the purpose of circuit breakers?",
        "choices": [
          "Increase the queue size indefinitely",
          "Prevent repeated calls to failing dependencies",
          "Store chess clocks",
          "Replace database transactions"
        ],
        "answer": 1,
        "explanation": "Circuit breakers temporarily stop calls to unhealthy services and prevent cascading failures."
      },
      {
        "id": "chess-84",
        "question": "What is the purpose of load shedding?",
        "choices": [
          "Accept unlimited incoming requests",
          "Reject or reduce lower-priority work when overloaded",
          "Delete all Kafka partitions",
          "Pause every chess game"
        ],
        "answer": 1,
        "explanation": "Load shedding protects critical services when demand exceeds capacity."
      },
      {
        "id": "chess-85",
        "question": "Why use bounded queues?",
        "choices": [
          "To allow infinite memory consumption",
          "To prevent unbounded memory growth and cascading delays",
          "To eliminate retries",
          "To guarantee every request is immediately accepted"
        ],
        "answer": 1,
        "explanation": "Bounded queues create backpressure rather than allowing overload to accumulate indefinitely."
      },
      {
        "id": "chess-86",
        "question": "What is the purpose of retry jitter?",
        "choices": [
          "Make every retry happen at exactly the same time",
          "Spread retries to avoid synchronized traffic spikes",
          "Increase clock increment",
          "Improve rating accuracy"
        ],
        "answer": 1,
        "explanation": "Randomized retry timing prevents large numbers of clients from retrying simultaneously."
      },
      {
        "id": "chess-87",
        "question": "What is the purpose of a retry budget?",
        "choices": [
          "Allow unlimited retries",
          "Limit retry amplification during failures",
          "Increase database replication",
          "Store player ratings"
        ],
        "answer": 1,
        "explanation": "Retry budgets prevent retries from overwhelming an already struggling system."
      },
      {
        "id": "chess-88",
        "question": "What is the purpose of canary deployments?",
        "choices": [
          "Deploy a change to every server immediately",
          "Test changes on a small portion of traffic before wider rollout",
          "Replace the database",
          "Stop monitoring"
        ],
        "answer": 1,
        "explanation": "Canary releases reduce the risk of introducing failures across the entire system."
      },
      {
        "id": "chess-89",
        "question": "What is the purpose of backward-compatible schema changes?",
        "choices": [
          "Require all services to upgrade simultaneously",
          "Allow old and new application versions to operate during gradual rollout",
          "Eliminate database migrations",
          "Remove historical records"
        ],
        "answer": 1,
        "explanation": "Compatible changes support rolling deployments without breaking older service versions."
      },
      {
        "id": "chess-90",
        "question": "What is the likely bottleneck when scaling the system to 10 times its current size?",
        "choices": [
          "Username validation",
          "Kafka partitions and WebSocket fan-out",
          "Chessboard rendering alone",
          "Static CSS files"
        ],
        "answer": 1,
        "explanation": "Kafka partition capacity and real-time message fan-out are likely scaling pressure points. Both should scale horizontally by game ID.Section 10 — Advanced tradeoffs and interview scenarios"
      },
      {
        "id": "chess-91",
        "question": "Why choose Redis over a database-only approach for active game state?",
        "choices": [
          "Redis provides stronger relational joins",
          "Redis provides very low-latency access to frequently updated state",
          "Redis automatically creates PGN files",
          "Redis eliminates the need for persistence"
        ],
        "answer": 1,
        "explanation": "Redis is suitable for the hot path, while durable storage protects game history."
      },
      {
        "id": "chess-92",
        "question": "Why choose a hybrid Redis and PostgreSQL architecture over memory-only storage?",
        "choices": [
          "Memory-only storage is always more durable",
          "Redis provides speed while PostgreSQL provides durable history",
          "PostgreSQL provides WebSocket connections",
          "Redis replaces all event logs"
        ],
        "answer": 1,
        "explanation": "The hybrid approach balances low latency with persistent records."
      },
      {
        "id": "chess-93",
        "question": "Why is database-only clock ticking undesirable?",
        "choices": [
          "PostgreSQL cannot store timestamps",
          "Per-second writes generate unnecessary database load",
          "Redis cannot store numbers",
          "WebSockets cannot transmit clocks"
        ],
        "answer": 1,
        "explanation": "Event-based subtraction avoids continuously updating the database."
      },
      {
        "id": "chess-94",
        "question": "What is the fundamental tradeoff between strict and loose matchmaking?",
        "choices": [
          "Strict matching is faster in every situation",
          "Loose matching always produces fairer games",
          "Strict matching improves rating fairness but can increase waiting time",
          "Both approaches are identical"
        ],
        "answer": 2,
        "explanation": "Dynamic rating windows balance the two objectives."
      },
      {
        "id": "chess-95",
        "question": "Why is exactly-once processing often described as at-least-once delivery plus idempotency?",
        "choices": [
          "Because messages cannot be retried",
          "Because retries and duplicates are handled safely by idempotent operations",
          "Because Kafka only sends one message",
          "Because the client never disconnects"
        ],
        "answer": 1,
        "explanation": "Distributed systems commonly use retries, so operations must safely handle duplicate delivery."
      },
      {
        "id": "chess-96",
        "question": "Why should idempotency keys be stored atomically with the state change?",
        "choices": [
          "To improve WebSocket compression",
          "To prevent a crash between applying an operation and recording its deduplication result",
          "To calculate RTT",
          "To generate game IDs"
        ],
        "answer": 1,
        "explanation": "A unique constraint and atomic persistence ensure the operation and its deduplication record cannot become inconsistent."
      },
      {
        "id": "chess-97",
        "question": "What is the purpose of a deduplication TTL?",
        "choices": [
          "Delete every game after a fixed time",
          "Keep idempotency records longer than the maximum retry horizon",
          "Pause a chess clock",
          "Extend the player's matchmaking window"
        ],
        "answer": 1,
        "explanation": "The record must remain available for as long as a request might legitimately be retried."
      },
      {
        "id": "chess-98",
        "question": "What is the rule for choosing a partition key?",
        "choices": [
          "Always use username",
          "Always use region",
          "Choose the key based on the ordering requirement",
          "Choose a random key for every event"
        ],
        "answer": 2,
        "explanation": "Ordering is guaranteed within a partition, so related events requiring order should share a key."
      },
      {
        "id": "chess-99",
        "question": "What is the purpose of group commit and Kafka batching?",
        "choices": [
          "Increase the number of WebSocket connections",
          "Improve write throughput by combining multiple writes",
          "Eliminate replication",
          "Prevent all network failures"
        ],
        "answer": 1,
        "explanation": "Batching amortizes write overhead, but introduces latency. Batch by size or time, whichever comes first."
      },
      {
        "id": "chess-100",
        "question": "Which statement best summarizes the complete architecture's durability and correctness strategy?",
        "choices": [
          "Trust the client, store everything in memory, and acknowledge immediately.",
          "Use PostgreSQL for every clock tick and poll clients for moves.",
          "Use one writer per game sequence, idempotent move processing, durable event logging, replicated acknowledgments, and derived clocks.",
          "Allow multiple game owners to update the same game without coordination."
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "collection-distributed-systems-kafka",
    "name": "Distributed Systems and Kafka",
    "cards": [
      {
        "id": "distributed-1",
        "question": "What is a distributed system?",
        "choices": [
          "A system that runs on only one computer.",
          "A system where multiple computers or nodes work together.",
          "A system that does not require a network.",
          "A system that stores data in memory only."
        ],
        "answer": 1
      },
      {
        "id": "distributed-2",
        "question": "What is split-brain execution?",
        "choices": [
          "When a server permanently shuts down.",
          "When two or more nodes incorrectly believe they are the primary node simultaneously.",
          "When a database deletes duplicate records.",
          "When a consumer reads multiple partitions."
        ],
        "answer": 1
      },
      {
        "id": "distributed-3",
        "question": "What can cause split-brain execution?",
        "choices": [
          "Network partition or communication failure.",
          "Increasing database storage.",
          "Adding more consumers.",
          "Creating a new API endpoint."
        ],
        "answer": 0
      },
      {
        "id": "distributed-4",
        "question": "What happens when a Kafka consumer group has more consumers than partitions?",
        "choices": [
          "All consumers process the same partition.",
          "Kafka creates additional partitions automatically.",
          "Some consumers remain idle because there are not enough partitions to assign.",
          "Kafka stops processing messages."
        ],
        "answer": 2
      },
      {
        "id": "distributed-5",
        "question": "Can one Kafka consumer handle multiple partitions?",
        "choices": [
          "No, one consumer can only handle one partition.",
          "Yes, one consumer can handle multiple partitions.",
          "Only if Kafka has one broker.",
          "Only when there are no producers."
        ],
        "answer": 1
      },
      {
        "id": "distributed-6",
        "question": "What is quorum in a distributed system?",
        "choices": [
          "The total number of servers in a cluster.",
          "The minimum number of nodes required to agree or participate in an operation.",
          "The number of messages stored in a database.",
          "The number of consumers in Kafka."
        ],
        "answer": 1
      },
      {
        "id": "distributed-7",
        "question": "What is the majority quorum formula?",
        "choices": [
          "N / 2",
          "N - 1",
          "floor(N / 2) + 1",
          "N * 2"
        ],
        "answer": 2
      },
      {
        "id": "distributed-8",
        "question": "In a cluster containing 3 nodes, what is the majority quorum?",
        "choices": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 1
      },
      {
        "id": "distributed-9",
        "question": "In a cluster containing 5 nodes, how many nodes are required for a majority quorum?",
        "choices": [
          "1",
          "2",
          "3",
          "5"
        ],
        "answer": 2
      },
      {
        "id": "distributed-10",
        "question": "What is the main purpose of quorum?",
        "choices": [
          "To increase the number of database tables.",
          "To ensure enough nodes participate before an operation is considered successful.",
          "To eliminate the need for network communication.",
          "To delete old messages."
        ],
        "answer": 1
      },
      {
        "id": "distributed-11",
        "question": "What is Paxos?",
        "choices": [
          "A database management system.",
          "A communication protocol for REST APIs.",
          "A consensus algorithm that allows distributed nodes to agree on a value.",
          "A Kafka message broker."
        ],
        "answer": 2
      },
      {
        "id": "distributed-12",
        "question": "What are the two main phases of Paxos?",
        "choices": [
          "Read and Write.",
          "Prepare and Accept.",
          "Send and Receive.",
          "Publish and Subscribe."
        ],
        "answer": 1
      },
      {
        "id": "distributed-13",
        "question": "What happens during Phase 1 (Prepare) of Paxos?",
        "choices": [
          "The proposer requests promises from acceptors to ignore older proposals.",
          "The proposer immediately deletes old values.",
          "Consumers read messages from Kafka.",
          "The database shuts down."
        ],
        "answer": 0
      },
      {
        "id": "distributed-14",
        "question": "What happens during Phase 2 (Accept) of Paxos?",
        "choices": [
          "The proposer asks acceptors to accept a proposed value.",
          "The proposer deletes all previous proposals.",
          "The nodes stop communicating.",
          "The consumer acknowledges a message."
        ],
        "answer": 0
      },
      {
        "id": "distributed-15",
        "question": "When is a value considered chosen in Paxos?",
        "choices": [
          "When one node accepts it.",
          "When a majority of acceptors accept the proposal.",
          "When the proposer sends a request.",
          "When all nodes crash."
        ],
        "answer": 1
      },
      {
        "id": "distributed-16",
        "question": "What does CAP stand for?",
        "choices": [
          "Consistency, Availability, Partition Tolerance.",
          "Communication, Access, Processing.",
          "Consistency, Authentication, Performance.",
          "Capacity, Availability, Processing."
        ],
        "answer": 0
      },
      {
        "id": "distributed-17",
        "question": "What does Consistency mean in the CAP theorem?",
        "choices": [
          "Every request must be processed by every node.",
          "Every read receives the most recent write or an error.",
          "The system must always remain online.",
          "Data must be stored in multiple databases."
        ],
        "answer": 1
      },
      {
        "id": "distributed-18",
        "question": "What does Availability mean?",
        "choices": [
          "Every request to a non-failing node receives a response.",
          "Every server must have identical hardware.",
          "The system must reject all requests during network problems.",
          "Every database must use replication."
        ],
        "answer": 0
      },
      {
        "id": "distributed-19",
        "question": "What does Partition Tolerance mean?",
        "choices": [
          "The system can operate despite network communication failures between nodes.",
          "The system can only operate on one server.",
          "The database cannot store duplicate records.",
          "The system does not require a network."
        ],
        "answer": 0
      },
      {
        "id": "distributed-20",
        "question": "According to the CAP theorem, what trade-off must a distributed system make during a network partition?",
        "choices": [
          "Between scalability and performance.",
          "Between consistency and availability.",
          "Between storage and memory.",
          "Between producers and consumers."
        ],
        "answer": 1
      },
      {
        "id": "distributed-21",
        "question": "What does a CP system prioritize during a network partition?",
        "choices": [
          "Consistency and Partition Tolerance.",
          "Availability and Performance.",
          "Availability and Partition Tolerance.",
          "Scalability and Availability."
        ],
        "answer": 0
      },
      {
        "id": "distributed-22",
        "question": "What does an AP system prioritize during a network partition?",
        "choices": [
          "Consistency and Availability.",
          "Availability and Partition Tolerance.",
          "Consistency and Performance.",
          "Storage and Replication."
        ],
        "answer": 1
      },
      {
        "id": "distributed-23",
        "question": "What happens in an AP system during a network partition?",
        "choices": [
          "It may return stale data to keep responding to requests.",
          "It always rejects every request.",
          "It permanently deletes data.",
          "It stops all database operations."
        ],
        "answer": 0
      },
      {
        "id": "distributed-24",
        "question": "Which of the following is an example of an availability-oriented use case mentioned in your notes?",
        "choices": [
          "Social media feeds.",
          "Banking transactions requiring strict consistency.",
          "Distributed locks.",
          "Strict multi-step transactions."
        ],
        "answer": 0
      },
      {
        "id": "distributed-25",
        "question": "What does N represent in the read/write quorum formula?",
        "choices": [
          "Number of consumers.",
          "Number of replicas.",
          "Number of API requests.",
          "Number of partitions."
        ],
        "answer": 1
      },
      {
        "id": "distributed-26",
        "question": "What is the read/write quorum overlap condition?",
        "choices": [
          "R + W < N",
          "R + W = N",
          "R + W > N",
          "R - W = N"
        ],
        "answer": 2
      },
      {
        "id": "distributed-27",
        "question": "What do R and W represent?",
        "choices": [
          "R = Replication, W = Worker.",
          "R = Read quorum, W = Write quorum.",
          "R = Request, W = Response.",
          "R = Replica, W = Workload."
        ],
        "answer": 1
      },
      {
        "id": "distributed-28",
        "question": "Why is read/write quorum overlap important?",
        "choices": [
          "It ensures that read and write replica sets have at least one replica in common.",
          "It deletes duplicate records.",
          "It prevents consumers from reading messages.",
          "It eliminates the need for replication."
        ],
        "answer": 0
      },
      {
        "id": "distributed-29",
        "question": "What communication pattern does REST primarily use?",
        "choices": [
          "Two-way continuous communication.",
          "Request-response.",
          "Server-to-client streaming only.",
          "Event replay."
        ],
        "answer": 1
      },
      {
        "id": "distributed-30",
        "question": "What is the main characteristic of WebSocket?",
        "choices": [
          "It supports persistent two-way communication.",
          "It only supports one-way communication.",
          "It requires a new connection for every message.",
          "It only works with databases."
        ],
        "answer": 0
      },
      {
        "id": "distributed-31",
        "question": "What is Server-Sent Events (SSE)?",
        "choices": [
          "A database replication technique.",
          "A mechanism that allows servers to continuously send updates to clients over HTTP.",
          "A protocol for database transactions.",
          "A Kafka partitioning algorithm."
        ],
        "answer": 1
      },
      {
        "id": "distributed-32",
        "question": "What is the main difference between WebSocket and SSE?",
        "choices": [
          "WebSocket supports two-way communication, while SSE primarily supports server-to-client communication.",
          "SSE supports two-way communication, while WebSocket only supports one-way communication.",
          "Both only support request-response communication.",
          "There is no difference."
        ],
        "answer": 0
      },
      {
        "id": "distributed-33",
        "question": "Which communication method is most suitable for a real-time chat application requiring two-way communication?",
        "choices": [
          "REST only.",
          "WebSocket.",
          "SSE only.",
          "Traditional database queries."
        ],
        "answer": 1
      },
      {
        "id": "distributed-34",
        "question": "What is asynchronous processing?",
        "choices": [
          "Processing that requires the client to wait until every task finishes.",
          "Processing that allows a caller to continue without waiting for the entire operation to finish.",
          "Processing that only works on one server.",
          "Processing that prevents background tasks."
        ],
        "answer": 1
      },
      {
        "id": "distributed-35",
        "question": "What is the purpose of an idempotency key?",
        "choices": [
          "To increase server memory.",
          "To prevent duplicate processing when a request is retried.",
          "To create new database tables.",
          "To increase the number of consumers."
        ],
        "answer": 1
      },
      {
        "id": "distributed-36",
        "question": "A customer makes a payment, but the response gets lost. The customer retries using the same idempotency key. What should happen?",
        "choices": [
          "The customer should be charged twice.",
          "The server should process the payment again.",
          "The server should recognize the key and return the original result.",
          "The server should delete the payment."
        ],
        "answer": 2
      },
      {
        "id": "distributed-37",
        "question": "What happens if an idempotency key is not properly implemented?",
        "choices": [
          "Duplicate operations may occur during retries.",
          "The server automatically becomes faster.",
          "The database stops accepting requests.",
          "All API requests become asynchronous."
        ],
        "answer": 0
      },
      {
        "id": "distributed-38",
        "question": "What is Apache Kafka?",
        "choices": [
          "A relational database.",
          "A distributed event-streaming platform.",
          "An API Gateway.",
          "A programming language."
        ],
        "answer": 1
      },
      {
        "id": "distributed-39",
        "question": "What is a Kafka Producer?",
        "choices": [
          "An application that reads events.",
          "An application that writes or publishes events to Kafka.",
          "A server that manages API requests.",
          "A database replica."
        ],
        "answer": 1
      },
      {
        "id": "distributed-40",
        "question": "What is a Kafka Consumer?",
        "choices": [
          "An application that reads events from Kafka.",
          "An application that only creates topics.",
          "A server that stores database tables.",
          "A service that manages network connections."
        ],
        "answer": 0
      },
      {
        "id": "distributed-41",
        "question": "What is a Kafka Topic?",
        "choices": [
          "A physical server.",
          "A named category or stream of events.",
          "A database query.",
          "A consumer group."
        ],
        "answer": 1
      },
      {
        "id": "distributed-42",
        "question": "What is a Kafka Broker?",
        "choices": [
          "A Kafka server that stores and manages messages.",
          "A client application.",
          "A database table.",
          "A programming framework."
        ],
        "answer": 0
      },
      {
        "id": "distributed-43",
        "question": "What is a Kafka Cluster?",
        "choices": [
          "A single consumer.",
          "A group of Kafka brokers working together.",
          "A single Kafka message.",
          "A collection of API requests."
        ],
        "answer": 1
      },
      {
        "id": "distributed-44",
        "question": "What is a Kafka Partition?",
        "choices": [
          "An ordered sequence of records within a topic.",
          "A group of unrelated databases.",
          "A type of API request.",
          "A consumer application."
        ],
        "answer": 0
      },
      {
        "id": "distributed-45",
        "question": "Does Kafka guarantee message ordering across all partitions of a topic?",
        "choices": [
          "Yes, always.",
          "No, ordering is guaranteed within an individual partition, not globally across multiple partitions.",
          "Only when there is one producer.",
          "Only when there are multiple brokers."
        ],
        "answer": 1
      },
      {
        "id": "distributed-46",
        "question": "How does Kafka typically determine which partition receives a keyed message?",
        "choices": [
          "Randomly every time.",
          "Based on the message key and partitioning strategy.",
          "Based on the consumer's IP address.",
          "Based on the message size only."
        ],
        "answer": 1
      },
      {
        "id": "distributed-47",
        "question": "Why does Kafka use message keys?",
        "choices": [
          "To help route related messages to the same partition.",
          "To delete old messages.",
          "To create new brokers.",
          "To prevent producers from sending messages."
        ],
        "answer": 0
      },
      {
        "id": "distributed-48",
        "question": "What happens to a Kafka message after a consumer processes it?",
        "choices": [
          "It is automatically deleted immediately.",
          "It remains in Kafka according to the retention policy.",
          "It is permanently moved to another topic.",
          "The broker shuts down."
        ],
        "answer": 1
      },
      {
        "id": "distributed-49",
        "question": "What is Kafka message replay?",
        "choices": [
          "Deleting previously consumed messages.",
          "Reading previously stored events again.",
          "Restarting the Kafka cluster.",
          "Creating new partitions."
        ],
        "answer": 1
      },
      {
        "id": "distributed-50",
        "question": "Why is Kafka replication important?",
        "choices": [
          "It helps protect data against broker failures.",
          "It prevents producers from publishing messages.",
          "It removes the need for consumers.",
          "It guarantees global ordering across partitions."
        ],
        "answer": 0
      },
      {
        "id": "distributed-51",
        "question": "What is replication in a distributed database?",
        "choices": [
          "Deleting data from multiple servers.",
          "Maintaining copies of data across multiple nodes.",
          "Moving all data to one server.",
          "Converting data into API requests."
        ],
        "answer": 1
      },
      {
        "id": "distributed-52",
        "question": "What is the main purpose of leader-based replication?",
        "choices": [
          "To allow a leader to coordinate operations for a partition or group of data.",
          "To eliminate all database replicas.",
          "To prevent nodes from communicating.",
          "To make every node an independent leader."
        ],
        "answer": 0
      },
      {
        "id": "distributed-53",
        "question": "What is fault tolerance?",
        "choices": [
          "The ability of a system to continue operating despite certain failures.",
          "The ability to delete corrupted data automatically in every situation.",
          "The ability to operate without any servers.",
          "The ability to prevent all network problems."
        ],
        "answer": 0
      },
      {
        "id": "distributed-54",
        "question": "What is sharding?",
        "choices": [
          "Combining all data into one database table.",
          "Dividing data into smaller partitions distributed across multiple servers.",
          "Deleting replicated data.",
          "Creating additional API endpoints."
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "collection-video-generation-api",
    "name": "Asynchronous Video Generation Architecture",
    "cards": [
      {
        "id": "video-1",
        "question": "Why must the video-generation API be asynchronous?",
        "choices": [
          "Video generation requires very little CPU.",
          "Video generation takes minutes, so the client should not wait for completion.",
          "REST does not support synchronous requests.",
          "GPU workers cannot communicate with APIs."
        ],
        "answer": 1,
        "explanation": "Video generation takes approximately three minutes. The API should immediately acknowledge the request and return a durable job_id."
      },
      {
        "id": "video-2",
        "question": "What should the create-generation API return?",
        "choices": [
          "The completed video.",
          "A GPU worker ID.",
          "HTTP 202 Accepted and a job ID.",
          "HTTP 500 and a retry instruction."
        ],
        "answer": 2,
        "explanation": "HTTP 202 means the request has been accepted for asynchronous processing, not that generation is complete."
      },
      {
        "id": "video-3",
        "question": "Which component is responsible for assigning jobs to GPU workers?",
        "choices": [
          "API Service.",
          "Scheduler.",
          "Artifact Storage.",
          "Client Application."
        ],
        "answer": 1,
        "explanation": "The Scheduler selects eligible queued jobs and matches them with available workers."
      },
      {
        "id": "video-4",
        "question": "What is the maximum number of active video-generation tasks per worker?",
        "choices": [
          "Unlimited.",
          "Two.",
          "Five.",
          "One."
        ],
        "answer": 3,
        "explanation": "One worker handles one active video at a time. This simplifies GPU memory management, isolation, and scheduling."
      },
      {
        "id": "video-5",
        "question": "Which requirement describes accepted-job durability?",
        "choices": [
          "Jobs must finish within five seconds.",
          "Accepted jobs must not be lost after service failures.",
          "Workers must never restart.",
          "Every job must use a different GPU."
        ],
        "answer": 1,
        "explanation": "Once the system acknowledges a job, it must persist the job durably so it can recover after crashes."
      },
      {
        "id": "video-6",
        "question": "What is the target P95 request acknowledgement latency?",
        "choices": [
          "5 seconds.",
          "30 seconds.",
          "500 milliseconds.",
          "3 minutes."
        ],
        "answer": 2,
        "explanation": "The API should acknowledge job creation within 500 ms at P95."
      },
      {
        "id": "video-7",
        "question": "What is the target P95 scheduling latency?",
        "choices": [
          "Less than 30 seconds.",
          "Less than 500 milliseconds.",
          "Less than 5 minutes.",
          "Less than 10 minutes."
        ],
        "answer": 0,
        "explanation": "Scheduling should happen quickly when capacity exists. GPU shortages can increase queue waiting time."
      },
      {
        "id": "video-8",
        "question": "What is the target progress freshness?",
        "choices": [
          "60 seconds.",
          "30 seconds.",
          "10 seconds.",
          "5 seconds."
        ],
        "answer": 3,
        "explanation": "Users should see progress updates within approximately five seconds."
      },
      {
        "id": "video-9",
        "question": "Which requirement describes the work-loss target under preemption?",
        "choices": [
          "No more than 5 minutes.",
          "No more than 30 seconds.",
          "No more than 10 minutes.",
          "No work can ever be lost."
        ],
        "answer": 1,
        "explanation": "Checkpointing every 20–30 seconds helps bound wasted GPU work."
      },
      {
        "id": "video-10",
        "question": "What should the system do when GPU capacity is exhausted?",
        "choices": [
          "Accept unlimited running tasks.",
          "Pretend all jobs will start immediately.",
          "Queue jobs, expose estimated waiting time, and enforce admission control.",
          "Delete low-priority jobs automatically."
        ],
        "answer": 2,
        "explanation": "The system must acknowledge finite GPU capacity honestly. Queue wait can exceed the scheduling target during shortages.Section 2 — Capacity estimationQuestions 11–20"
      },
      {
        "id": "video-11",
        "question": "What is the expected daily generation volume?",
        "choices": [
          "10,000.",
          "50,000.",
          "100,000.",
          "1 million."
        ],
        "answer": 2,
        "explanation": "The system handles 100K video generations per day."
      },
      {
        "id": "video-12",
        "question": "What is the peak job submission rate?",
        "choices": [
          "5 jobs/sec.",
          "10 jobs/sec.",
          "20 jobs/sec.",
          "100 jobs/sec."
        ],
        "answer": 2,
        "explanation": "Peak submission rate is 20 jobs per second."
      },
      {
        "id": "video-13",
        "question": "How long does one video generation take on average?",
        "choices": [
          "30 seconds.",
          "1 minute.",
          "3 minutes.",
          "10 minutes."
        ],
        "answer": 2,
        "explanation": "Average generation time is 180 seconds."
      },
      {
        "id": "video-14",
        "question": "How many concurrent running jobs are required at peak?",
        "choices": [
          "180.",
          "1,000.",
          "3,600.",
          "20,000."
        ],
        "answer": 2,
        "explanation": "20×180=3,60020×180=3,600Using Little's Law:Concurrency=ArrivalRate×ProcessingTimeConcurrency=ArrivalRate×ProcessingTime"
      },
      {
        "id": "video-15",
        "question": "Approximately how many ready/busy workers should the system provision with a 10% warm buffer?",
        "choices": [
          "3,600.",
          "3,800.",
          "3,960, approximately 4,000.",
          "5,000."
        ],
        "answer": 2,
        "explanation": "3600×1.10=39603600×1.10=3960The warm buffer helps accommodate demand and worker availability fluctuations."
      },
      {
        "id": "video-16",
        "question": "How many heartbeat requests occur per second?",
        "choices": [
          "20.",
          "180.",
          "360.",
          "720."
        ],
        "answer": 2,
        "explanation": "With 3,600 running workers and a heartbeat every 10 seconds:3600/10=3603600/10=360"
      },
      {
        "id": "video-17",
        "question": "How many progress events occur per second?",
        "choices": [
          "180.",
          "360.",
          "720.",
          "3,600."
        ],
        "answer": 2,
        "explanation": "Workers send progress updates every five seconds:3600/5=7203600/5=720"
      },
      {
        "id": "video-18",
        "question": "What is the daily final video storage requirement?",
        "choices": [
          "250 GB.",
          "1 TB.",
          "2.5 TB.",
          "25 TB."
        ],
        "answer": 2,
        "explanation": "100,000×25MB=2.5TB100,000×25MB=2.5TBThis is the approximate daily final-artifact volume using decimal units."
      },
      {
        "id": "video-19",
        "question": "Which area dominates the system's complexity?",
        "choices": [
          "API request parsing.",
          "Metadata database writes.",
          "GPU capacity, cold starts, and preemption recovery.",
          "User authentication."
        ],
        "answer": 2,
        "explanation": "The control plane is relatively lightweight. GPU resource management and lost computation are the major challenges."
      },
      {
        "id": "video-20",
        "question": "What should happen to old checkpoints?",
        "choices": [
          "Keep every checkpoint forever.",
          "Keep the latest one or two and apply aggressive TTL cleanup.",
          "Store checkpoints in the API server's memory.",
          "Delete checkpoints before uploading them."
        ],
        "answer": 1,
        "explanation": "Checkpoints can create substantial storage overhead. Retaining only recent checkpoints reduces cost.Section 3 — Data model and relationshipsQuestions 21–30"
      },
      {
        "id": "video-21",
        "question": "Why separate GenerationJob from JobAttempt?",
        "choices": [
          "To eliminate database relationships.",
          "To distinguish the logical request from individual execution attempts.",
          "To avoid using UUIDs.",
          "To store video files directly in PostgreSQL."
        ],
        "answer": 1,
        "explanation": "One logical video request can have multiple execution attempts due to preemption, retries, or worker failures."
      },
      {
        "id": "video-22",
        "question": "A worker is terminated and another worker resumes the same video. What happens to job_id?",
        "choices": [
          "A new job_id is always created.",
          "The original job_id remains unchanged.",
          "The job is deleted.",
          "The user must submit the request again."
        ],
        "answer": 1,
        "explanation": "The logical job stays the same. A new JobAttempt is created."
      },
      {
        "id": "video-23",
        "question": "Which entity stores execution attempt information?",
        "choices": [
          "Artifact.",
          "GenerationJob.",
          "JobAttempt.",
          "JobEvent."
        ],
        "answer": 2,
        "explanation": "JobAttempt stores attempt number, worker ID, fencing token, lease, checkpoint, and attempt status."
      },
      {
        "id": "video-24",
        "question": "Which field makes duplicate job submissions recognizable?",
        "choices": [
          "resolution.",
          "idempotency_key.",
          "progress_pct.",
          "gpu_type."
        ],
        "answer": 1,
        "explanation": "Repeated requests using the same idempotency key should return the existing job rather than creating another job."
      },
      {
        "id": "video-25",
        "question": "Which field prevents stale workers from writing results?",
        "choices": [
          "attempt_no.",
          "priority_tier.",
          "fencing_token.",
          "duration_sec."
        ],
        "answer": 2,
        "explanation": "Every attempt gets a unique fencing token. Writes with outdated tokens are rejected."
      },
      {
        "id": "video-26",
        "question": "Which entity stores worker lifecycle information?",
        "choices": [
          "Worker.",
          "Artifact.",
          "JobEvent.",
          "GenerationJob."
        ],
        "answer": 0,
        "explanation": "Worker stores provider, GPU type, region, lifecycle status, current job, and heartbeat information."
      },
      {
        "id": "video-27",
        "question": "Which entity represents the generated video and checkpoint objects?",
        "choices": [
          "JobAttempt.",
          "Artifact.",
          "Worker.",
          "User."
        ],
        "answer": 1,
        "explanation": "Artifact stores object keys, sizes, checksums, types, and expiration times."
      },
      {
        "id": "video-28",
        "question": "What is the relationship between GenerationJob and JobAttempt?",
        "choices": [
          "One-to-one.",
          "One-to-many.",
          "Many-to-many.",
          "No relationship."
        ],
        "answer": 1,
        "explanation": "One job can have multiple attempts throughout its lifecycle."
      },
      {
        "id": "video-29",
        "question": "What is the relationship between GenerationJob and Artifact?",
        "choices": [
          "One-to-one.",
          "One-to-many.",
          "Many-to-many.",
          "No relationship."
        ],
        "answer": 1,
        "explanation": "A job can have input artifacts, multiple checkpoints, and a final video artifact."
      },
      {
        "id": "video-30",
        "question": "What is the main purpose of JobEvent?",
        "choices": [
          "Store GPU memory.",
          "Maintain an event history of job lifecycle changes.",
          "Replace the job database.",
          "Store authentication credentials."
        ],
        "answer": 1,
        "explanation": "Events such as queued, leased, progress, checkpointed, completed, and failed provide an audit trail and support event history APIs.Section 4 — API designQuestions 31–40"
      },
      {
        "id": "video-31",
        "question": "Which HTTP method creates a video-generation job?",
        "choices": [
          "GET.",
          "POST.",
          "DELETE.",
          "PATCH."
        ],
        "answer": 1,
        "explanation": "POST /api/video-generations creates a new asynchronous generation request."
      },
      {
        "id": "video-32",
        "question": "Which endpoint retrieves job status?",
        "choices": [
          "/api/workers",
          "/api/video-generations/{job_id}",
          "/api/artifacts",
          "/api/models"
        ],
        "answer": 1,
        "explanation": "The client uses GET to retrieve status, progress, attempt number, result URL, and failure reason."
      },
      {
        "id": "video-33",
        "question": "Which HTTP method cancels a generation job?",
        "choices": [
          "GET.",
          "POST.",
          "DELETE.",
          "OPTIONS."
        ],
        "answer": 2,
        "explanation": "DELETE /api/video-generations/{job_id} requests cancellation."
      },
      {
        "id": "video-34",
        "question": "Which protocol is recommended for public job lifecycle APIs?",
        "choices": [
          "REST.",
          "gRPC only.",
          "UDP.",
          "FTP."
        ],
        "answer": 0,
        "explanation": "REST is simple and suitable for client-facing asynchronous job creation and status retrieval."
      },
      {
        "id": "video-35",
        "question": "Which protocol is appropriate for worker control-plane communication?",
        "choices": [
          "SMTP.",
          "gRPC/RPC.",
          "FTP.",
          "HTML."
        ],
        "answer": 1,
        "explanation": "gRPC provides efficient, typed communication for worker registration, leasing, heartbeats, progress, and completion."
      },
      {
        "id": "video-36",
        "question": "Which mechanisms support asynchronous progress delivery to clients?",
        "choices": [
          "Webhook or SSE.",
          "FTP or SMTP.",
          "SQL polling only.",
          "DNS."
        ],
        "answer": 0,
        "explanation": "Server-Sent Events and webhooks allow the system to notify clients without requiring constant polling."
      },
      {
        "id": "video-37",
        "question": "What should a job status response include?",
        "choices": [
          "Only job_id.",
          "Status, progress_pct, attempt_no, result_url, and failure_reason.",
          "GPU password.",
          "Worker operating-system credentials."
        ],
        "answer": 1,
        "explanation": "The client needs enough information to understand the current execution state and retrieve the final video."
      },
      {
        "id": "video-38",
        "question": "Why should worker heartbeat requests include fencing_token?",
        "choices": [
          "To compress network traffic.",
          "To authenticate the video prompt.",
          "To reject writes from stale attempts.",
          "To calculate video resolution."
        ],
        "answer": 2,
        "explanation": "The latest fencing token identifies the valid attempt. Old workers cannot renew expired or superseded attempts."
      },
      {
        "id": "video-39",
        "question": "Which internal API allows a worker to register after boot?",
        "choices": [
          "/internal/workers/register",
          "/api/video-generations",
          "/internal/artifacts/delete",
          "/api/users/register"
        ],
        "answer": 0,
        "explanation": "A worker registers itself and advertises its capabilities and availability."
      },
      {
        "id": "video-40",
        "question": "What should happen when a client resubmits the same idempotency key?",
        "choices": [
          "Create another independent job.",
          "Return the existing job.",
          "Terminate the existing job.",
          "Assign a second GPU."
        ],
        "answer": 1,
        "explanation": "Idempotency protects against network retries and duplicate submissions.Section 5 — High-level architectureQuestions 41–50"
      },
      {
        "id": "video-41",
        "question": "Which component validates requests and persists new jobs?",
        "choices": [
          "Scheduler.",
          "API Service.",
          "GPU Worker.",
          "Lease Monitor."
        ],
        "answer": 1,
        "explanation": "API Service validates the request, checks idempotency, persists the job, and acknowledges the client."
      },
      {
        "id": "video-42",
        "question": "Which component manages GPU provider scaling?",
        "choices": [
          "Capacity Manager.",
          "Artifact Service.",
          "API Gateway.",
          "JobEvent Service."
        ],
        "answer": 0,
        "explanation": "Capacity Manager monitors queue depth, waiting time, and idle worker buffers, then scales GPU pools."
      },
      {
        "id": "video-43",
        "question": "Which component detects missed heartbeats and expired leases?",
        "choices": [
          "API Service.",
          "Scheduler.",
          "Lease Monitor.",
          "Client."
        ],
        "answer": 2,
        "explanation": "Lease Monitor detects worker failures and triggers attempt recovery."
      },
      {
        "id": "video-44",
        "question": "What is the role of Redis in this architecture?",
        "choices": [
          "Authoritative job database.",
          "Readiness index and fast queue lookup.",
          "Permanent video storage.",
          "GPU execution engine."
        ],
        "answer": 1,
        "explanation": "Redis accelerates candidate lookup, but PostgreSQL remains the source of truth."
      },
      {
        "id": "video-45",
        "question": "Which database is the authoritative source of job state?",
        "choices": [
          "Redis.",
          "PostgreSQL.",
          "Local worker memory.",
          "Object storage."
        ],
        "answer": 1,
        "explanation": "PostgreSQL protects job state and authoritative transitions."
      },
      {
        "id": "video-46",
        "question": "Why use the transactional outbox pattern?",
        "choices": [
          "To reduce GPU memory consumption.",
          "To atomically persist the job and its ready event.",
          "To eliminate all retries.",
          "To make workers execute multiple jobs."
        ],
        "answer": 1,
        "explanation": "The job row and outbox event are written in the same PostgreSQL transaction. A dispatcher later publishes the event to Redis."
      },
      {
        "id": "video-47",
        "question": "What happens if Redis loses all its ready queue entries?",
        "choices": [
          "All accepted jobs are permanently lost.",
          "PostgreSQL can rebuild the readiness index.",
          "All workers terminate.",
          "All completed videos disappear."
        ],
        "answer": 1,
        "explanation": "Redis is an optimization. Durable job state and ready events allow queue reconstruction."
      },
      {
        "id": "video-48",
        "question": "Why is worker pull scheduling preferred?",
        "choices": [
          "Workers never fail.",
          "Workers can request work when they are actually available.",
          "It eliminates PostgreSQL.",
          "It guarantees zero network latency."
        ],
        "answer": 1,
        "explanation": "Ephemeral workers can disappear unexpectedly. Pull scheduling reduces wasted assignments and naturally supports one job per worker."
      },
      {
        "id": "video-49",
        "question": "What should happen when a provider announces worker shutdown?",
        "choices": [
          "Assign more jobs to it.",
          "Mark it as draining and stop assigning new jobs.",
          "Delete the entire job database.",
          "Ignore the warning."
        ],
        "answer": 1,
        "explanation": "A draining worker should finish or checkpoint existing work but accept no new assignments."
      },
      {
        "id": "video-50",
        "question": "Why partition queues by priority, model version, and GPU type?",
        "choices": [
          "To make all jobs run in FIFO order.",
          "To prevent incompatible jobs from blocking compatible workers.",
          "To remove the need for scheduling.",
          "To store final video artifacts."
        ],
        "answer": 1,
        "explanation": "Different models and GPU requirements may not be compatible. Queue partitioning reduces head-of-line blocking.Section 6 — Scheduling, leases, and fencing tokensQuestions 51–60"
      },
      {
        "id": "video-51",
        "question": "What is the main invariant of lease-based scheduling?",
        "choices": [
          "Every job must have multiple active attempts.",
          "One logical job can have only one valid active attempt.",
          "Every worker must process five jobs.",
          "Redis must always be available."
        ],
        "answer": 1,
        "explanation": "This prevents conflicting execution and finalization."
      },
      {
        "id": "video-52",
        "question": "What is the first step when a worker requests a job?",
        "choices": [
          "Immediately execute any job found in Redis.",
          "Look up candidate ready jobs.",
          "Delete PostgreSQL records.",
          "Create a final video."
        ],
        "answer": 1,
        "explanation": "Redis provides candidate job IDs, but those IDs must be validated against PostgreSQL."
      },
      {
        "id": "video-53",
        "question": "How does the scheduler prevent two workers from claiming the same job?",
        "choices": [
          "By trusting Redis.",
          "By atomically claiming the job in PostgreSQL using locking or compare-and-swap.",
          "By assigning random job IDs.",
          "By checking client IP addresses."
        ],
        "answer": 1,
        "explanation": "The authoritative state transition occurs transactionally in the database."
      },
      {
        "id": "video-54",
        "question": "What is the initial lease duration in the proposed design?",
        "choices": [
          "5 seconds.",
          "10 seconds.",
          "30 seconds.",
          "5 minutes."
        ],
        "answer": 2,
        "explanation": "The initial lease expires after 30 seconds unless renewed."
      },
      {
        "id": "video-55",
        "question": "How frequently do workers send heartbeats?",
        "choices": [
          "Every 1 second.",
          "Every 5 seconds.",
          "Every 10 seconds.",
          "Every 60 seconds."
        ],
        "answer": 2,
        "explanation": "Heartbeats renew the lease and report worker liveness."
      },
      {
        "id": "video-56",
        "question": "What happens when a lease expires?",
        "choices": [
          "The old worker automatically becomes valid again.",
          "The attempt is treated as dead and the job can be recovered.",
          "The entire job database is deleted.",
          "The client must resubmit the job."
        ],
        "answer": 1,
        "explanation": "Lease expiration is the reliable mechanism for detecting lost workers."
      },
      {
        "id": "video-57",
        "question": "What is a fencing token?",
        "choices": [
          "A GPU identifier.",
          "A unique token identifying the current valid attempt.",
          "A video compression format.",
          "A Redis queue name."
        ],
        "answer": 1,
        "explanation": "Each attempt gets a unique fencing token. A stale worker cannot modify the job after a newer attempt takes over."
      },
      {
        "id": "video-58",
        "question": "A worker loses connectivity, its lease expires, and another worker starts the job. The old worker reconnects. What should happen?",
        "choices": [
          "Accept both workers' results.",
          "Allow the old worker to overwrite the new result.",
          "Reject the old worker's writes because its fencing token is stale.",
          "Delete both attempts."
        ],
        "answer": 2,
        "explanation": "This protects against split-brain execution."
      },
      {
        "id": "video-59",
        "question": "What should happen if Redis and PostgreSQL disagree about whether a job is ready?",
        "choices": [
          "Redis wins.",
          "PostgreSQL wins.",
          "Both are equally authoritative.",
          "The worker chooses randomly."
        ],
        "answer": 1,
        "explanation": "PostgreSQL is the source of truth. Stale Redis hints are acceptable because the final claim is protected by database state."
      },
      {
        "id": "video-60",
        "question": "Why is worker pull especially useful after cold starts?",
        "choices": [
          "Workers can immediately request work after booting and registering.",
          "It removes the need to load models.",
          "It makes video generation instantaneous.",
          "It prevents all provider failures."
        ],
        "answer": 0,
        "explanation": "A freshly booted worker can immediately pull a compatible queued job rather than waiting for an external push assignment.Section 7 — Checkpointing and failure recoveryQuestions 61–70"
      },
      {
        "id": "video-61",
        "question": "What is the primary purpose of checkpointing?",
        "choices": [
          "Increase video resolution.",
          "Reduce wasted GPU computation after worker failure.",
          "Reduce API request size.",
          "Replace job scheduling."
        ],
        "answer": 1,
        "explanation": "Checkpoints preserve intermediate generation state so another worker can resume."
      },
      {
        "id": "video-62",
        "question": "What is the recommended initial checkpoint interval?",
        "choices": [
          "Every 1 second.",
          "Every 10 seconds.",
          "Every 30 seconds.",
          "Every 10 minutes."
        ],
        "answer": 2,
        "explanation": "Thirty seconds is a practical initial balance between checkpoint overhead and lost GPU work."
      },
      {
        "id": "video-63",
        "question": "What is the recommended checkpoint retention strategy?",
        "choices": [
          "Keep all checkpoints forever.",
          "Keep the latest one or two checkpoints per active job.",
          "Keep only the first checkpoint.",
          "Never save checkpoints."
        ],
        "answer": 1,
        "explanation": "This limits storage consumption while retaining a useful recovery point."
      },
      {
        "id": "video-64",
        "question": "Where should checkpoints be stored?",
        "choices": [
          "In the client's browser memory.",
          "In durable object storage.",
          "Only in GPU memory.",
          "In Redis cache only."
        ],
        "answer": 1,
        "explanation": "Object storage survives worker termination and allows replacement workers to retrieve checkpoint data."
      },
      {
        "id": "video-65",
        "question": "What should happen if a worker fails but a durable checkpoint exists?",
        "choices": [
          "Restart the entire job from zero.",
          "Resume from the latest checkpoint.",
          "Mark the job completed.",
          "Delete the job."
        ],
        "answer": 1,
        "explanation": "The replacement worker should restore the latest checkpoint to minimize recomputation."
      },
      {
        "id": "video-66",
        "question": "What should happen if no checkpoint exists?",
        "choices": [
          "Retry from the beginning.",
          "Mark the job successful.",
          "Ignore the failed attempt forever.",
          "Return an empty video."
        ],
        "answer": 0,
        "explanation": "Without a recovery point, the job must restart from the beginning."
      },
      {
        "id": "video-67",
        "question": "What is the trade-off of frequent checkpointing?",
        "choices": [
          "More lost work and less storage.",
          "Less lost work but more I/O and storage overhead.",
          "No overhead at all.",
          "More worker failures."
        ],
        "answer": 1,
        "explanation": "Frequent checkpointing reduces recomputation but introduces storage and performance overhead."
      },
      {
        "id": "video-68",
        "question": "What is the trade-off of sparse checkpointing?",
        "choices": [
          "More storage overhead but less lost work.",
          "Less overhead but potentially more lost GPU work.",
          "No recovery capability.",
          "More API traffic only."
        ],
        "answer": 1,
        "explanation": "Sparse checkpoints are cheaper but increase the amount of work lost during preemption."
      },
      {
        "id": "video-69",
        "question": "What is the reliable failure signal when a provider does not send a preemption warning?",
        "choices": [
          "Client timeout.",
          "Heartbeat loss and lease expiration.",
          "Video resolution.",
          "Queue partition name."
        ],
        "answer": 1,
        "explanation": "The system cannot depend on provider warnings. Lease monitoring provides its own failure-detection mechanism."
      },
      {
        "id": "video-70",
        "question": "Why should the system maintain its own job database instead of relying on the GPU provider's queue?",
        "choices": [
          "Providers never support queues.",
          "Provider failures or instance termination must not destroy accepted job state.",
          "PostgreSQL generates videos.",
          "GPU providers cannot process tasks."
        ],
        "answer": 1,
        "explanation": "Your service owns the durable job lifecycle, retry history, and recovery process.Section 8 — Cancellation and failure handlingQuestions 71–80"
      },
      {
        "id": "video-71",
        "question": "What should happen when a queued job is cancelled?",
        "choices": [
          "Keep it queued.",
          "Remove it from the ready queue and mark it cancelled.",
          "Start it immediately.",
          "Assign it to another worker."
        ],
        "answer": 1,
        "explanation": "A queued job has no active execution, so it can be cancelled immediately."
      },
      {
        "id": "video-72",
        "question": "What should happen when a running job receives a cancellation request?",
        "choices": [
          "Delete the database immediately.",
          "Record durable cancel intent and notify the worker.",
          "Mark it completed.",
          "Ignore the request until generation finishes."
        ],
        "answer": 1,
        "explanation": "The system must persist the cancellation request before attempting to stop execution."
      },
      {
        "id": "video-73",
        "question": "What is the advantage of heartbeat-delivered cancellation?",
        "choices": [
          "It requires no worker communication.",
          "It is simple and uses existing communication.",
          "It always stops work immediately.",
          "It never requires retries."
        ],
        "answer": 1,
        "explanation": "The worker receives cancellation intent through its next heartbeat. The disadvantage is notification delay."
      },
      {
        "id": "video-74",
        "question": "What is the advantage of direct RPC cancellation?",
        "choices": [
          "It can notify a reachable worker sooner.",
          "It eliminates all failure scenarios.",
          "It guarantees GPU release immediately.",
          "It removes the need for durable cancellation state."
        ],
        "answer": 0,
        "explanation": "Direct RPC can reduce cancellation delay but introduces routing, retry, and unreachable-worker handling."
      },
      {
        "id": "video-75",
        "question": "What is the recommended cancellation architecture?",
        "choices": [
          "Only direct RPC with no database record.",
          "Only client-side cancellation.",
          "Hybrid: durable cancel intent, direct idempotent stop, heartbeat fallback.",
          "Never allow running jobs to be cancelled."
        ],
        "answer": 2,
        "explanation": "Persist the cancellation intent first, try direct notification, and use heartbeat delivery as a fallback."
      },
      {
        "id": "video-76",
        "question": "When is a GPU safely reusable after cancellation?",
        "choices": [
          "As soon as the client clicks Cancel.",
          "As soon as the API returns 200.",
          "After the worker confirms stopping or the lease expires and the attempt is declared lost.",
          "Before the worker receives the cancellation."
        ],
        "answer": 2,
        "explanation": "A cancellation request is not proof that GPU computation has stopped."
      },
      {
        "id": "video-77",
        "question": "What should happen if a cancellation request receives no reply?",
        "choices": [
          "Assume the worker stopped.",
          "Retry the idempotent stop request and use heartbeat/lease fallback.",
          "Mark the job completed.",
          "Assign another worker immediately without checking the attempt."
        ],
        "answer": 1,
        "explanation": "Lost replies do not prove that the stop request failed or succeeded."
      },
      {
        "id": "video-78",
        "question": "What should happen when a stale attempt receives a cancellation command?",
        "choices": [
          "Stop every worker.",
          "Reject the command using attempt identity and fencing token.",
          "Stop the newest attempt.",
          "Delete the user account."
        ],
        "answer": 1,
        "explanation": "Cancellation must target the exact active attempt. Otherwise, an old command could stop a replacement worker."
      },
      {
        "id": "video-79",
        "question": "How should the system resolve a completion-versus-cancellation race?",
        "choices": [
          "Always prefer cancellation.",
          "Always prefer completion.",
          "Use a conditional database state transition so only one valid outcome wins.",
          "Allow both states."
        ],
        "answer": 2,
        "explanation": "An atomic conditional transition prevents contradictory terminal outcomes. Once completed, a job stays completed; if cancellation wins, late success cannot publish."
      },
      {
        "id": "video-80",
        "question": "What should happen to a worker that disappears without warning?",
        "choices": [
          "Wait forever.",
          "Detect heartbeat loss, expire its lease, mark the attempt lost, and recover the job.",
          "Mark the job completed.",
          "Delete all checkpoints."
        ],
        "answer": 1,
        "explanation": "Lease monitoring allows the system to recover even when the provider gives no shutdown warning.Section 9 — Fair scheduling and trade-offsQuestions 81–90"
      },
      {
        "id": "video-81",
        "question": "What is the simplest scheduling policy?",
        "choices": [
          "Weighted GPU-time accounting.",
          "FIFO.",
          "Deficit round-robin.",
          "Utilization-aware preemption."
        ],
        "answer": 1,
        "explanation": "FIFO processes jobs in arrival order. It is simple but can allow one tenant's burst to starve others."
      },
      {
        "id": "video-82",
        "question": "What does per-tenant round-robin fairness measure?",
        "choices": [
          "GPU memory usage.",
          "Number of job starts.",
          "Total video file size.",
          "Model accuracy."
        ],
        "answer": 1,
        "explanation": "Each tenant receives an equal turn in dispatching, but this does not guarantee equal GPU consumption."
      },
      {
        "id": "video-83",
        "question": "What is the biggest weakness of simple round-robin scheduling?",
        "choices": [
          "It cannot support multiple tenants.",
          "Unequal job durations result in unequal GPU-time consumption.",
          "It requires no scheduler.",
          "It always causes deadlocks."
        ],
        "answer": 1,
        "explanation": "Equal numbers of job starts do not mean equal resource consumption."
      },
      {
        "id": "video-84",
        "question": "Which scheduling policy provides fairness based on consumed GPU time?",
        "choices": [
          "FIFO.",
          "Per-tenant round-robin.",
          "Deficit round-robin or weighted fair queueing using GPU-seconds.",
          "Random selection."
        ],
        "answer": 2,
        "explanation": "These policies account for actual GPU time and can support explicit tenant weights."
      },
      {
        "id": "video-85",
        "question": "What does a 2:1 tenant weight represent?",
        "choices": [
          "Tenant A receives two jobs and tenant B receives one job regardless of duration.",
          "Tenant A receives approximately 67% and tenant B 33% of eligible GPU-time share.",
          "Both tenants receive 50%.",
          "Tenant B receives twice as much GPU time."
        ],
        "answer": 1,
        "explanation": "2/(2+1)=66.7%2/(2+1)=66.7%Weights represent resource shares, not necessarily job counts."
      },
      {
        "id": "video-86",
        "question": "What is the recommended scheduling policy for this system?",
        "choices": [
          "One global FIFO.",
          "Priority tiers with weighted GPU-time accounting inside each tier, plus aging.",
          "Random tenant selection.",
          "Round-robin without accounting."
        ],
        "answer": 1,
        "explanation": "This balances business priority, actual resource consumption, and starvation prevention."
      },
      {
        "id": "video-87",
        "question": "Why introduce aging into priority scheduling?",
        "choices": [
          "To increase GPU temperature.",
          "To prevent low-priority jobs from starving indefinitely.",
          "To eliminate checkpoints.",
          "To reduce video duration."
        ],
        "answer": 1,
        "explanation": "Aging gradually improves the effective priority of waiting jobs."
      },
      {
        "id": "video-88",
        "question": "What is a limitation of all non-preemptive fairness policies?",
        "choices": [
          "They cannot schedule jobs.",
          "They cannot immediately reclaim a GPU from an already-running long job.",
          "They require Redis.",
          "They cannot support priorities."
        ],
        "answer": 1,
        "explanation": "Fairness is enforced at dispatch boundaries. Checkpoint-based preemption is needed for stronger responsiveness."
      },
      {
        "id": "video-89",
        "question": "Why use one video per worker instead of running many videos concurrently on one GPU worker?",
        "choices": [
          "To maximize concurrency at all costs.",
          "To improve isolation, reduce GPU memory contention, and make failure recovery predictable.",
          "To eliminate scheduling.",
          "To avoid object storage."
        ],
        "answer": 1,
        "explanation": "Model runtime and GPU memory requirements make per-job isolation valuable."
      },
      {
        "id": "video-90",
        "question": "What is utilization-aware preemption?",
        "choices": [
          "Terminating random workers every minute.",
          "Tracking GPU utilization over time and preferentially preempting low-utilization holders for higher-priority demand.",
          "Assigning all jobs to one GPU.",
          "Disabling worker heartbeats."
        ],
        "answer": 1,
        "explanation": "The scheduler can use rolling utilization windows and cooldowns to reduce unnecessary preemption and thrashing.Section 10 — Advanced interview scenariosQuestions 91–100"
      },
      {
        "id": "video-91",
        "question": "The GPU pool has a fixed capacity of N, but incoming traffic increases by 10×. What should the system do?",
        "choices": [
          "Start unlimited GPU jobs.",
          "Use a durable admission queue, expose ETA, enforce per-tenant limits, prioritize jobs, and scale where possible.",
          "Drop every request.",
          "Ignore the queue."
        ],
        "answer": 1,
        "explanation": "The running set remains capped by available GPUs. The admission queue absorbs bursts, while admission control protects the system."
      },
      {
        "id": "video-92",
        "question": "What response should the system return when admission limits are exceeded?",
        "choices": [
          "HTTP 200 with a fake ETA.",
          "HTTP 429 with Retry-After where appropriate.",
          "HTTP 202 for every request regardless of capacity.",
          "HTTP 404."
        ],
        "answer": 1,
        "explanation": "Admission control should reject excess submissions explicitly rather than accepting unlimited work."
      },
      {
        "id": "video-93",
        "question": "What is the purpose of a 10% warm worker buffer?",
        "choices": [
          "Store additional video artifacts.",
          "Reduce the impact of GPU worker cold starts.",
          "Reduce database consistency.",
          "Eliminate all GPU failures."
        ],
        "answer": 1,
        "explanation": "Maintaining warm capacity allows the system to respond more quickly when demand rises."
      },
      {
        "id": "video-94",
        "question": "Why might AWS SQS be considered for the queue?",
        "choices": [
          "It generates videos.",
          "It provides a managed durable messaging mechanism.",
          "It replaces the GPU workers.",
          "It stores GPU checkpoints automatically."
        ],
        "answer": 1,
        "explanation": "SQS can provide durable asynchronous delivery, but the design must still handle duplicate delivery, visibility timeouts, retries, and authoritative database claims. It should not replace the job system of record."
      },
      {
        "id": "video-95",
        "question": "Why must complete and fail APIs be idempotent?",
        "choices": [
          "To make videos shorter.",
          "Because messages and requests may be delivered more than once.",
          "To avoid worker registration.",
          "To eliminate job attempts."
        ],
        "answer": 1,
        "explanation": "Duplicate finalization requests must not create conflicting outcomes or duplicate artifacts."
      },
      {
        "id": "video-96",
        "question": "What is the most important protection against split-brain execution?",
        "choices": [
          "Random worker selection.",
          "Fencing tokens and a single authoritative current attempt in the database.",
          "Multiple Redis queues.",
          "Longer video duration."
        ],
        "answer": 1,
        "explanation": "Fencing tokens prevent an old worker from committing results after a replacement attempt has started."
      },
      {
        "id": "video-97",
        "question": "A worker completes a video, but the network fails before the completion response reaches the server. What should happen?",
        "choices": [
          "Generate a completely new job.",
          "Retry finalization idempotently using the same valid attempt and fencing token.",
          "Delete the artifact.",
          "Mark the job cancelled automatically."
        ],
        "answer": 1,
        "explanation": "The worker can safely retry completion. The server should recognize duplicate finalization and preserve one consistent result."
      },
      {
        "id": "video-98",
        "question": "What is the best way to explain the purpose of attempt_no advancing from 1 to 2 while job_id stays unchanged?",
        "choices": [
          "A new user submitted another job.",
          "The original job was retried or resumed on another worker after failure or preemption.",
          "The video duration doubled.",
          "The job was permanently deleted."
        ],
        "answer": 1,
        "explanation": "This is the visible signature of logical-job continuity across multiple execution attempts."
      },
      {
        "id": "video-99",
        "question": "Which two topics are the most important deep dives in this system design interview?",
        "choices": [
          "User authentication and frontend animations.",
          "GPU exhaustion and preemption/recovery.",
          "CSS styling and image compression.",
          "User profile management and search."
        ],
        "answer": 1,
        "explanation": "Interviewers want to know what happens when GPU capacity is unavailable and how the system resumes work after a worker disappears."
      },
      {
        "id": "video-100",
        "question": "Which statement best summarizes the complete architecture?",
        "choices": [
          "The API directly generates videos and returns them synchronously.",
          "Redis owns all job state, and workers execute jobs without leases.",
          "A durable asynchronous job system uses PostgreSQL as the source of truth, Redis as a readiness index, pull-based GPU workers, lease-based attempts, fencing tokens, checkpoint recovery, and fair scheduling.",
          "The GPU provider owns all job data and recovery."
        ],
        "answer": 2,
        "explanation": "This combines the fundamental design decisions into one coherent architecture."
      }
    ]
  },
  {
      "id": "collection-payment-system",
      "name": "Payment System",
      "cards": [
          {
              "id": "payment-1",
              "question": "What should you do FIRST when given a payment system design interview question?",
              "choices": [
                  "Draw the architecture.",
                  "Choose PostgreSQL or DynamoDB.",
                  "Clarify the exact scope and requirements.",
                  "Design the Kafka pipeline."
              ],
              "answer": 2
          },
          {
              "id": "payment-2",
              "question": "Why shouldn't you immediately apply a generic payment-system template?",
              "choices": [
                  "Every payment system uses different programming languages.",
                  "The prompt may focus on a specific vertical, such as coffee-shop ordering.",
                  "Payment systems don't need databases.",
                  "All payment systems are synchronous."
              ],
              "answer": 1
          },
          {
              "id": "payment-3",
              "question": "Which are the three main stages of the coffee-shop payment lifecycle?",
              "choices": [
                  "Login → Checkout → Logout.",
                  "Order → Inventory → Delivery.",
                  "Hold → Charge → Settlement.",
                  "Request → Kafka → Redis."
              ],
              "answer": 2
          },
          {
              "id": "payment-4",
              "question": "Which question should you ask during requirement clarification?",
              "choices": [
                  "Can we approve partial payments?",
                  "Can we remove the database?",
                  "Can we avoid idempotency?",
                  "Can we skip reconciliation?"
              ],
              "answer": 0
          },
          {
              "id": "payment-5",
              "question": "Why should you ask how long a hold lasts?",
              "choices": [
                  "To determine the database size.",
                  "To determine when an unused authorization expires.",
                  "To determine the Kafka retention period.",
                  "To determine the number of merchants."
              ],
              "answer": 1
          },
          {
              "id": "payment-6",
              "question": "What is the target scale in the Stripe-style payment framing?",
              "choices": [
                  "100 TPS.",
                  "1,000 TPS.",
                  "10,000 TPS.",
                  "1 million TPS."
              ],
              "answer": 2
          },
          {
              "id": "payment-7",
              "question": "What is the required consistency model for financial records?",
              "choices": [
                  "Eventual consistency.",
                  "Strong consistency.",
                  "No consistency.",
                  "Read-only consistency."
              ],
              "answer": 1
          },
          {
              "id": "payment-8",
              "question": "What does zero data loss mean in this system?",
              "choices": [
                  "Every request is cached.",
                  "Every accepted financial request is durably recorded.",
                  "Every request is sent to Kafka.",
                  "Every transaction is stored in Redis."
              ],
              "answer": 1
          },
          {
              "id": "payment-9",
              "question": "Which is an important non-functional requirement?",
              "choices": [
                  "Sub-second payment status reads.",
                  "Unlimited database writes without constraints.",
                  "No transaction history.",
                  "No external payment processor."
              ],
              "answer": 0
          },
          {
              "id": "payment-10",
              "question": "What four invariants should guide the design?",
              "choices": [
                  "Fast UI, caching, analytics, notifications.",
                  "No double authorization, no lost money, legal state transitions, reconcilable books.",
                  "High availability, no database, no queues, no APIs.",
                  "Authentication, logging, monitoring, caching.Part 2: Architecture (11–20)"
              ],
              "answer": 1
          },
          {
              "id": "payment-11",
              "question": "What is the main responsibility of the Payment Service?",
              "choices": [
                  "Manage inventory.",
                  "Orchestrate payment requests and lifecycle transitions.",
                  "Send marketing emails.",
                  "Manage product images."
              ],
              "answer": 1
          },
          {
              "id": "payment-12",
              "question": "What does the Network Adapter do?",
              "choices": [
                  "Communicates with external payment networks and PSPs.",
                  "Stores merchant passwords.",
                  "Manages coffee inventory.",
                  "Generates customer receipts only."
              ],
              "answer": 0
          },
          {
              "id": "payment-13",
              "question": "Which are examples of PSPs?",
              "choices": [
                  "Redis, Kafka, PostgreSQL.",
                  "Stripe, Braintree, Adyen.",
                  "React, Angular, Vue.",
                  "Docker, Kubernetes, Terraform."
              ],
              "answer": 1
          },
          {
              "id": "payment-14",
              "question": "What is the responsibility of the Ledger Service?",
              "choices": [
                  "Store customer preferences.",
                  "Maintain immutable financial records.",
                  "Manage product availability.",
                  "Generate user sessions."
              ],
              "answer": 1
          },
          {
              "id": "payment-15",
              "question": "What is the purpose of the Wallet Service?",
              "choices": [
                  "Hold and manage merchant balances.",
                  "Store payment network API credentials only.",
                  "Generate settlement files.",
                  "Manage Kafka partitions."
              ],
              "answer": 0
          },
          {
              "id": "payment-16",
              "question": "What is the purpose of the Batch Builder?",
              "choices": [
                  "Generate settlement batches from captured transactions.",
                  "Authorize customer cards.",
                  "Manage customer login.",
                  "Calculate coffee prices."
              ],
              "answer": 0
          },
          {
              "id": "payment-17",
              "question": "What does the Reconciliation Service do?",
              "choices": [
                  "Compares internal financial records with external settlement reports.",
                  "Sends customer notifications.",
                  "Creates merchant accounts.",
                  "Processes product inventory."
              ],
              "answer": 0
          },
          {
              "id": "payment-18",
              "question": "Why do we use Kafka in this architecture?",
              "choices": [
                  "To perform synchronous card authorization.",
                  "To distribute asynchronous events and derived processing.",
                  "To replace the financial database.",
                  "To store idempotency keys as the source of truth."
              ],
              "answer": 1
          },
          {
              "id": "payment-19",
              "question": "What is the purpose of an API Gateway?",
              "choices": [
                  "Provide an entry point for merchant requests.",
                  "Store immutable ledger records.",
                  "Reconcile bank statements.",
                  "Execute settlement files."
              ],
              "answer": 0
          },
          {
              "id": "payment-20",
              "question": "Which architecture best represents the system?",
              "choices": [
                  "Merchant → API Gateway → Payment Service → Network Adapter → Payment Network.",
                  "Merchant → Redis → Browser → Database.",
                  "Merchant → Kafka → Email → Payment Network.",
                  "Merchant → Analytics → Dashboard → PSP.Part 3: Hold, charge and settlement (21–30)"
              ],
              "answer": 0
          },
          {
              "id": "payment-21",
              "question": "What happens during the hold operation?",
              "choices": [
                  "The system permanently transfers money.",
                  "The PSP authorizes and reserves funds.",
                  "The transaction is automatically settled.",
                  "The merchant receives a settlement file."
              ],
              "answer": 1
          },
          {
              "id": "payment-22",
              "question": "What does a successful hold return?",
              "choices": [
                  "An invoice only.",
                  "Approve/decline and a hold_id.",
                  "A Kafka partition.",
                  "A database backup."
              ],
              "answer": 1
          },
          {
              "id": "payment-23",
              "question": "What happens during the charge operation?",
              "choices": [
                  "The system finalizes the payment using the hold_id.",
                  "The system creates another authorization without reference to the hold.",
                  "The system deletes the transaction.",
                  "The system creates a customer account."
              ],
              "answer": 0
          },
          {
              "id": "payment-24",
              "question": "Why might the final charge amount differ from the hold amount?",
              "choices": [
                  "To support tips and partial fills.",
                  "To avoid using a database.",
                  "To change the payment network.",
                  "To eliminate reconciliation."
              ],
              "answer": 0
          },
          {
              "id": "payment-25",
              "question": "What happens when a hold expires without a charge?",
              "choices": [
                  "It becomes settled.",
                  "Its authorization is automatically released.",
                  "It remains authorized forever.",
                  "It becomes a duplicate transaction."
              ],
              "answer": 1
          },
          {
              "id": "payment-26",
              "question": "Which state machine is appropriate?",
              "choices": [
                  "Created → Deleted → Archived.",
                  "Pending → Authorized → Captured → Settled.",
                  "Login → Logout → Expired.",
                  "Open → Closed → Removed."
              ],
              "answer": 1
          },
          {
              "id": "payment-27",
              "question": "Which two additional terminal states are important?",
              "choices": [
                  "Cached and Queued.",
                  "Expired and Failed.",
                  "Open and Closed.",
                  "Pending and Processing."
              ],
              "answer": 1
          },
          {
              "id": "payment-28",
              "question": "What is the difference between captured and settled?",
              "choices": [
                  "Captured means payment is finalized; settled means the settlement process is acknowledged and completed.",
                  "They are exactly the same.",
                  "Captured means the customer logged in.",
                  "Settled means the hold expired."
              ],
              "answer": 0
          },
          {
              "id": "payment-29",
              "question": "Why is charge a local state transition in the proposed design?",
              "choices": [
                  "It changes authorized to captured without another network authorization call.",
                  "It requires a second card authorization.",
                  "It generates a new hold.",
                  "It deletes the ledger."
              ],
              "answer": 0
          },
          {
              "id": "payment-30",
              "question": "Which operation is asynchronous in the three-step contract?",
              "choices": [
                  "Hold.",
                  "Charge.",
                  "Batch settlement.",
                  "All three must be asynchronous.Part 4: Idempotency (31–40)"
              ],
              "answer": 2
          },
          {
              "id": "payment-31",
              "question": "What is idempotency?",
              "choices": [
                  "Every request creates a new transaction.",
                  "Repeating the same request produces the same logical result without duplicating the operation.",
                  "Every request must use Kafka.",
                  "Every request must generate a different payment ID."
              ],
              "answer": 1
          },
          {
              "id": "payment-32",
              "question": "Why is idempotency important in payment processing?",
              "choices": [
                  "It prevents duplicate charges during retries.",
                  "It improves UI animations.",
                  "It eliminates databases.",
                  "It reduces product inventory."
              ],
              "answer": 0
          },
          {
              "id": "payment-33",
              "question": "Where should idempotency keys be stored?",
              "choices": [
                  "Only in browser memory.",
                  "In a durable database with unique constraints.",
                  "Only in Kafka.",
                  "Only in application logs."
              ],
              "answer": 1
          },
          {
              "id": "payment-34",
              "question": "What should happen when the same key and same request are submitted again?",
              "choices": [
                  "Create another payment.",
                  "Return the previously stored response.",
                  "Delete the original payment.",
                  "Generate another idempotency key."
              ],
              "answer": 1
          },
          {
              "id": "payment-35",
              "question": "What should happen when the same key is reused with a different request body?",
              "choices": [
                  "Accept the request.",
                  "Return HTTP 422.",
                  "Automatically settle it.",
                  "Ignore the request body."
              ],
              "answer": 1
          },
          {
              "id": "payment-36",
              "question": "What does INSERT ... ON CONFLICT DO NOTHING help achieve?",
              "choices": [
                  "Prevent duplicate idempotency records.",
                  "Delete duplicate ledger records.",
                  "Create multiple holds.",
                  "Disable database transactions."
              ],
              "answer": 0
          },
          {
              "id": "payment-37",
              "question": "At which boundaries should idempotency be implemented?",
              "choices": [
                  "Hold only.",
                  "Charge only.",
                  "Batch only.",
                  "Hold, charge, and batch."
              ],
              "answer": 3
          },
          {
              "id": "payment-38",
              "question": "Why must webhook handlers be idempotent?",
              "choices": [
                  "PSPs may retry webhook deliveries.",
                  "Webhooks never fail.",
                  "Webhooks only happen once.",
                  "Webhooks don't contain transaction IDs."
              ],
              "answer": 0
          },
          {
              "id": "payment-39",
              "question": "Why is the database the source of truth for deduplication?",
              "choices": [
                  "It supports durable unique constraints and atomic operations.",
                  "Kafka cannot store events.",
                  "Redis cannot cache data.",
                  "The database is always faster than memory."
              ],
              "answer": 0
          },
          {
              "id": "payment-40",
              "question": "What is the practical approach to exactly-once processing?",
              "choices": [
                  "Assume messages are delivered once.",
                  "Use at-least-once delivery with idempotent consumers.",
                  "Disable retries.",
                  "Avoid transaction IDs.Part 5: Database and ledger (41–50)"
              ],
              "answer": 1
          },
          {
              "id": "payment-41",
              "question": "Why choose PostgreSQL for the payment system?",
              "choices": [
                  "It provides ACID transactions and flexible relational queries.",
                  "It doesn't support transactions.",
                  "It doesn't need indexes.",
                  "It automatically prevents every external payment failure."
              ],
              "answer": 0
          },
          {
              "id": "payment-42",
              "question": "What is one disadvantage of PostgreSQL sharding?",
              "choices": [
                  "It makes operations and cross-shard queries more complicated.",
                  "It prevents SQL queries.",
                  "It removes strong consistency.",
                  "It prevents indexes."
              ],
              "answer": 0
          },
          {
              "id": "payment-43",
              "question": "What is the primary key of the transactions table in the proposed schema?",
              "choices": [
                  "merchant_id.",
                  "transaction_id.",
                  "network.",
                  "state."
              ],
              "answer": 1
          },
          {
              "id": "payment-44",
              "question": "Which fields should be stored in the transactions table?",
              "choices": [
                  "transaction_id, merchant_id, network, state, amounts, currency and timestamps.",
                  "Customer favorite color only.",
                  "Product images only.",
                  "Kafka logs only."
              ],
              "answer": 0
          },
          {
              "id": "payment-45",
              "question": "Why do we need an index on (state, network, captured_at)?",
              "choices": [
                  "To efficiently find captured transactions grouped by network for batch processing.",
                  "To store customer passwords.",
                  "To improve image loading.",
                  "To remove duplicate merchants."
              ],
              "answer": 0
          },
          {
              "id": "payment-46",
              "question": "Why do we need a partial index on hold_expires_at?",
              "choices": [
                  "To efficiently find expired authorized holds.",
                  "To find settled transactions only.",
                  "To store webhook payloads.",
                  "To cache merchant profiles."
              ],
              "answer": 0
          },
          {
              "id": "payment-47",
              "question": "What is stored in the idempotency_keys table?",
              "choices": [
                  "Key, request hash, transaction ID and stored response.",
                  "Product descriptions.",
                  "Customer passwords.",
                  "Network settlement files only."
              ],
              "answer": 0
          },
          {
              "id": "payment-48",
              "question": "What is double-entry bookkeeping?",
              "choices": [
                  "Every financial event creates balanced debit and credit entries.",
                  "Every transaction is stored twice without accounting rules.",
                  "Every payment is authorized twice.",
                  "Every payment uses two PSPs."
              ],
              "answer": 0
          },
          {
              "id": "payment-49",
              "question": "A customer pays $5. Which ledger example is correct?",
              "choices": [
                  "Debit user_funds $5; credit merchant_payable $5.",
                  "Debit merchant_payable $5; credit merchant_payable $5.",
                  "Debit user_funds $10; credit merchant_payable $5.",
                  "Credit both accounts $5."
              ],
              "answer": 0
          },
          {
              "id": "payment-50",
              "question": "Why are ledger entries immutable?",
              "choices": [
                  "To preserve an auditable financial history.",
                  "To make transactions impossible to reconcile.",
                  "To prevent all database reads.",
                  "To eliminate accounting records.Part 6: Failure handling and resilience (51–60)"
              ],
              "answer": 0
          },
          {
              "id": "payment-51",
              "question": "What is a circuit breaker?",
              "choices": [
                  "A mechanism that stops requests to a known-failing processor.",
                  "A database backup.",
                  "A payment authorization.",
                  "A settlement report."
              ],
              "answer": 0
          },
          {
              "id": "payment-52",
              "question": "What is exponential backoff?",
              "choices": [
                  "Increasing retry delays after transient failures.",
                  "Sending unlimited requests immediately.",
                  "Deleting failed transactions.",
                  "Repeating requests every millisecond."
              ],
              "answer": 0
          },
          {
              "id": "payment-53",
              "question": "Why add jitter to exponential backoff?",
              "choices": [
                  "To prevent many clients retrying simultaneously.",
                  "To increase duplicate payments.",
                  "To reduce database consistency.",
                  "To eliminate idempotency."
              ],
              "answer": 0
          },
          {
              "id": "payment-54",
              "question": "What is a fallback processor?",
              "choices": [
                  "An alternative PSP used when the primary processor is degraded.",
                  "A replacement for the ledger.",
                  "A database cache.",
                  "A notification service."
              ],
              "answer": 0
          },
          {
              "id": "payment-55",
              "question": "What happens if a PSP times out after successfully authorizing a hold?",
              "choices": [
                  "Immediately assume the authorization failed.",
                  "Immediately create another authorization with a new reference.",
                  "Treat the outcome as unknown and resolve it safely.",
                  "Delete the payment record."
              ],
              "answer": 2
          },
          {
              "id": "payment-56",
              "question": "Why introduce an UNKNOWN state?",
              "choices": [
                  "Because a timeout doesn't prove the network operation failed.",
                  "Because every payment is unknown.",
                  "Because Kafka cannot process messages.",
                  "Because the ledger doesn't support balances."
              ],
              "answer": 0
          },
          {
              "id": "payment-57",
              "question": "How should we resolve an unknown payment outcome?",
              "choices": [
                  "Retry using the same deterministic network reference and resolve or reverse the operation if necessary.",
                  "Create a new payment with a different reference.",
                  "Delete the original record.",
                  "Ignore the transaction permanently."
              ],
              "answer": 0
          },
          {
              "id": "payment-58",
              "question": "What is a bulkhead?",
              "choices": [
                  "Isolation that prevents one failing network from exhausting shared resources.",
                  "A database index.",
                  "A ledger account.",
                  "A batch file."
              ],
              "answer": 0
          },
          {
              "id": "payment-59",
              "question": "What is a token-bucket rate limiter used for?",
              "choices": [
                  "Controlling request rates to downstream networks.",
                  "Storing payment balances.",
                  "Creating ledger entries.",
                  "Generating transaction IDs."
              ],
              "answer": 0
          },
          {
              "id": "payment-60",
              "question": "When should retries generally be performed?",
              "choices": [
                  "For all errors without checking.",
                  "For transient failures when the operation is safely idempotent.",
                  "Only for successful requests.",
                  "Never.Part 7: Batch and reconciliation (61–70)"
              ],
              "answer": 1
          },
          {
              "id": "payment-61",
              "question": "What is the purpose of nightly batch settlement?",
              "choices": [
                  "Aggregate captured transactions and submit settlement files.",
                  "Create new customer accounts.",
                  "Authorize all customer cards again.",
                  "Delete expired records."
              ],
              "answer": 0
          },
          {
              "id": "payment-62",
              "question": "How should transactions be grouped?",
              "choices": [
                  "By customer favorite color.",
                  "By downstream payment network.",
                  "By browser type.",
                  "By product image."
              ],
              "answer": 1
          },
          {
              "id": "payment-63",
              "question": "What happens at the 10 PM cutoff?",
              "choices": [
                  "The system seals and sends prepared settlement batches.",
                  "All transactions are deleted.",
                  "Every hold is recreated.",
                  "Every transaction is automatically failed."
              ],
              "answer": 0
          },
          {
              "id": "payment-64",
              "question": "Which transactions are eligible for settlement?",
              "choices": [
                  "state = 'pending'.",
                  "state = 'authorized'.",
                  "state = 'captured'.",
                  "state = 'failed'."
              ],
              "answer": 2
          },
          {
              "id": "payment-65",
              "question": "Why should batch preparation happen incrementally?",
              "choices": [
                  "To avoid a massive processing spike at the cutoff.",
                  "To create duplicate settlement files.",
                  "To delay every transaction.",
                  "To avoid database indexes."
              ],
              "answer": 0
          },
          {
              "id": "payment-66",
              "question": "What does FOR UPDATE SKIP LOCKED accomplish?",
              "choices": [
                  "Allows workers to claim different available rows without waiting on already locked rows.",
                  "Deletes locked transactions.",
                  "Disables database locking.",
                  "Automatically settles every payment."
              ],
              "answer": 0
          },
          {
              "id": "payment-67",
              "question": "Why generate separate files per payment network?",
              "choices": [
                  "Each network is an independent settlement destination and failure domain.",
                  "All networks require identical files.",
                  "It eliminates the need for reconciliation.",
                  "It prevents parallel processing."
              ],
              "answer": 0
          },
          {
              "id": "payment-68",
              "question": "What should a settlement batch record contain?",
              "choices": [
                  "Batch ID, state, checksum, row count, total and acknowledgment time.",
                  "Customer passwords.",
                  "Product inventory.",
                  "Browser history."
              ],
              "answer": 0
          },
          {
              "id": "payment-69",
              "question": "Why use a deterministic batch ID and checksum?",
              "choices": [
                  "To identify the same batch across retries and verify file integrity.",
                  "To create a different batch every retry.",
                  "To eliminate transaction IDs.",
                  "To avoid acknowledgment checks."
              ],
              "answer": 0
          },
          {
              "id": "payment-70",
              "question": "What happens if the batch acknowledgment is lost?",
              "choices": [
                  "Immediately send a completely new batch.",
                  "Query the network using the batch ID before deciding whether to resend.",
                  "Mark every transaction as failed.",
                  "Delete the batch.Part 8: Consistency, concurrency and scaling (71–80)"
              ],
              "answer": 1
          },
          {
              "id": "payment-71",
              "question": "Why is eventual consistency inappropriate for core financial state?",
              "choices": [
                  "It can expose conflicting financial states and balances.",
                  "It makes the system too fast.",
                  "It prevents API calls.",
                  "It eliminates database transactions."
              ],
              "answer": 0
          },
          {
              "id": "payment-72",
              "question": "What does ACID stand for?",
              "choices": [
                  "Atomicity, Consistency, Isolation, Durability.",
                  "Availability, Caching, Indexing, Distribution.",
                  "Authorization, Capture, Integration, Delivery.",
                  "Authentication, Consistency, Internet, Database."
              ],
              "answer": 0
          },
          {
              "id": "payment-73",
              "question": "How do we prevent concurrent requests from causing illegal transitions?",
              "choices": [
                  "Compare-and-set updates with expected current states.",
                  "Disable all database indexes.",
                  "Use random transaction IDs.",
                  "Store everything in browser memory."
              ],
              "answer": 0
          },
          {
              "id": "payment-74",
              "question": "What does compare-and-set mean?",
              "choices": [
                  "Update a row only if its current value matches an expected value.",
                  "Update every row unconditionally.",
                  "Compare two payment networks.",
                  "Delete records after comparing them."
              ],
              "answer": 0
          },
          {
              "id": "payment-75",
              "question": "Why should state changes and ledger entries happen in one database transaction?",
              "choices": [
                  "To ensure they commit or roll back together.",
                  "To increase the chance of partial writes.",
                  "To avoid ACI",
                  "To eliminate ledger records."
              ],
              "answer": 0
          },
          {
              "id": "payment-76",
              "question": "What is a good sharding key when merchant statements and reconciliation locality are important?",
              "choices": [
                  "merchant_id.",
                  "Browser ID.",
                  "Customer color.",
                  "Random timestamp."
              ],
              "answer": 0
          },
          {
              "id": "payment-77",
              "question": "What is the main advantage of sharding by transaction_id?",
              "choices": [
                  "Even write distribution.",
                  "All merchant statements are automatically local.",
                  "No indexes are needed.",
                  "It eliminates cross-shard queries."
              ],
              "answer": 0
          },
          {
              "id": "payment-78",
              "question": "What is the main advantage of sharding by merchant_id?",
              "choices": [
                  "Merchant statements and related transactions can remain local.",
                  "It always creates perfectly even distribution.",
                  "It eliminates hot merchants.",
                  "It removes the need for a database."
              ],
              "answer": 0
          },
          {
              "id": "payment-79",
              "question": "How should a hot merchant be handled?",
              "choices": [
                  "Split it into sub-shards.",
                  "Stop processing its payments.",
                  "Delete its transactions.",
                  "Move all its payments to Redis."
              ],
              "answer": 0
          },
          {
              "id": "payment-80",
              "question": "What is important in a global payment-system launch?",
              "choices": [
                  "Data residency, regional deployment and region-local settlement.",
                  "One global database with no restrictions.",
                  "No regional payment processors.",
                  "No security requirements.Part 9: Advanced interview scenarios (81–90)"
              ],
              "answer": 0
          },
          {
              "id": "payment-81",
              "question": "If a hold request is placed in Kafka and immediately acknowledged, what does the merchant receive?",
              "choices": [
                  "Guaranteed approval.",
                  "A received/queued acknowledgment, not necessarily approval or decline.",
                  "A settled payment.",
                  "A captured transaction."
              ],
              "answer": 1
          },
          {
              "id": "payment-82",
              "question": "Why shouldn't Kafka be on the synchronous hold path?",
              "choices": [
                  "Queueing latency could undermine the authorization latency requirement.",
                  "Kafka cannot store messages.",
                  "Kafka cannot support consumers.",
                  "Kafka replaces the PSP."
              ],
              "answer": 0
          },
          {
              "id": "payment-83",
              "question": "What is the transactional Outbox pattern?",
              "choices": [
                  "Store the database change and event in the same transaction, then publish the event asynchronously.",
                  "Publish an event before saving the database record.",
                  "Store events only in Redis.",
                  "Delete events after every retry."
              ],
              "answer": 0
          },
          {
              "id": "payment-84",
              "question": "What happens if a batch partially fails?",
              "choices": [
                  "Retry the entire batch using a new identity without checking.",
                  "Track batch state and retry safely using deterministic IDs and deduplication.",
                  "Delete all captured transactions.",
                  "Mark every transaction settled."
              ],
              "answer": 1
          },
          {
              "id": "payment-85",
              "question": "What happens if the network receives a settlement file but the acknowledgment is lost?",
              "choices": [
                  "Resend a different batch immediately.",
                  "Query the network by batch ID before resending.",
                  "Delete the settlement batch.",
                  "Change every transaction ID."
              ],
              "answer": 1
          },
          {
              "id": "payment-86",
              "question": "What key can help match internal transactions with external settlement records?",
              "choices": [
                  "network_ref.",
                  "Customer name only.",
                  "Browser session.",
                  "Product description."
              ],
              "answer": 0
          },
          {
              "id": "payment-87",
              "question": "What should reconciliation detect?",
              "choices": [
                  "Missing, duplicate and amount-mismatched transactions.",
                  "Customer browsing preferences.",
                  "Inventory shortages only.",
                  "UI rendering errors."
              ],
              "answer": 0
          },
          {
              "id": "payment-88",
              "question": "Who may produce settlement reports?",
              "choices": [
                  "PSPs, acquirers or downstream banking partners, depending on the integration.",
                  "Only the customer browser.",
                  "Only Kafka.",
                  "Only the API Gateway."
              ],
              "answer": 0
          },
          {
              "id": "payment-89",
              "question": "What should happen to reconciliation discrepancies?",
              "choices": [
                  "Silently modify the ledger.",
                  "Send them to a human-reviewed exceptions queue.",
                  "Delete them.",
                  "Ignore them permanently."
              ],
              "answer": 1
          },
          {
              "id": "payment-90",
              "question": "Why should reconciliation never silently auto-correct financial discrepancies?",
              "choices": [
                  "It could hide real accounting errors and create inaccurate financial records.",
                  "It increases UI latency.",
                  "It prevents API authentication.",
                  "It creates more Kafka partitions.Part 10: Senior-level trade-offs and AI billing (91–100)"
              ],
              "answer": 0
          },
          {
              "id": "payment-91",
              "question": "Why should tap-to-pay authorization remain synchronous?",
              "choices": [
                  "The merchant needs a fast approve/decline response.",
                  "Settlement must happen immediately.",
                  "Kafka must approve every card.",
                  "The database must be eventually consistent."
              ],
              "answer": 0
          },
          {
              "id": "payment-92",
              "question": "Which work can safely be asynchronous?",
              "choices": [
                  "The latency-critical authorization response.",
                  "Derived notifications, analytics and settlement processing.",
                  "The merchant's required approve/decline response.",
                  "Every financial state transition."
              ],
              "answer": 1
          },
          {
              "id": "payment-93",
              "question": "What is one key difference between a generic payment system and the coffee-shop variant?",
              "choices": [
                  "The coffee-shop variant explicitly models a hold followed by a separate charge.",
                  "The generic system never needs idempotency.",
                  "The coffee-shop system doesn't need a ledger.",
                  "The generic system cannot use PSPs."
              ],
              "answer": 0
          },
          {
              "id": "payment-94",
              "question": "Which metrics should you monitor?",
              "choices": [
                  "Authorization p99 latency, UNKNOWN-state count, reconciliation mismatch rate and batch acknowledgment lag.",
                  "Website color, logo size and font.",
                  "Customer profile pictures.",
                  "Browser themes only."
              ],
              "answer": 0
          },
          {
              "id": "payment-95",
              "question": "Why monitor authorization p99 latency?",
              "choices": [
                  "It measures high-percentile response delays affecting the merchant experience.",
                  "It measures database storage capacity.",
                  "It measures the number of ledger accounts.",
                  "It measures settlement file size only."
              ],
              "answer": 0
          },
          {
              "id": "payment-96",
              "question": "Why monitor UNKNOWN-state count?",
              "choices": [
                  "A growing count may indicate unresolved payment outcomes or processor issues.",
                  "It measures customer satisfaction.",
                  "It measures inventory.",
                  "It measures the number of API endpoints."
              ],
              "answer": 0
          },
          {
              "id": "payment-97",
              "question": "What is the main reason to choose PostgreSQL over DynamoDB in this design?",
              "choices": [
                  "Multi-row ACID transactions and flexible reconciliation queries.",
                  "PostgreSQL has no operational overhead.",
                  "DynamoDB cannot scale.",
                  "PostgreSQL eliminates network failures."
              ],
              "answer": 0
          },
          {
              "id": "payment-98",
              "question": "How does hold → charge apply to metered AI inference billing?",
              "choices": [
                  "Reserve estimated credits, then charge for actual usage.",
                  "Charge unlimited credits before inference.",
                  "Never measure token usage.",
                  "Settle every token individually through a separate card authorization."
              ],
              "answer": 0
          },
          {
              "id": "payment-99",
              "question": "What happens if estimated AI inference usage is 1,000 credits but actual usage is 700 credits?",
              "choices": [
                  "Charge 1,000 and ignore the difference.",
                  "Capture 700 and release the unused 300-credit reservation.",
                  "Charge 1,300.",
                  "Keep the entire reservation permanently."
              ],
              "answer": 1
          },
          {
              "id": "payment-100",
              "question": "What is the most important way to deliver a strong payment-system design interview answer?",
              "choices": [
                  "List as many technologies as possible.",
                  "Memorize component names without explaining them.",
                  "State correctness invariants, explain failure modes and defend architectural trade-offs.",
                  "Avoid discussing database schemas."
              ],
              "answer": 2
          }
      ]
  },
  {
    "id": "collection-system-design-mcq",
    "name": "System Design MCQ",
    "cards": [
      {
        "id": "system-design-1",
        "question": "What are the two types of connections used by traditional FTP?",
        "choices": [
          "One connection for commands and data",
          "One connection for authentication and encryption",
          "One connection for upload and another for download",
          "One connection for each file only"
        ],
        "answer": 0,
        "explanation": "FTP uses a control connection for commands and a separate data connection for file transfers."
      },
      {
        "id": "system-design-2",
        "question": "What is the primary difference between active and passive FTP?",
        "choices": [
          "Active uses encryption; passive does not",
          "The side that initiates the data connection differs",
          "Passive FTP supports uploads only",
          "Active FTP uses UDP"
        ],
        "answer": 1,
        "explanation": "In active mode, the server initiates the data connection to the client. In passive mode, the client initiates both connections, making it more firewall-friendly."
      },
      {
        "id": "system-design-3",
        "question": "Why is traditional FTP considered insecure?",
        "choices": [
          "It uses UDP",
          "It cannot transfer large files",
          "Credentials and data are transmitted without encryption by default",
          "It does not support authentication"
        ],
        "answer": 2,
        "explanation": "Traditional FTP sends credentials and file contents in plaintext. Use secure alternatives when confidentiality is required."
      },
      {
        "id": "system-design-4",
        "question": "Which protocol transfers files securely over SSH?",
        "choices": [
          "FTPS",
          "SFTP",
          "TFTP",
          "SMTP"
        ],
        "answer": 1,
        "explanation": "SFTP stands for SSH File Transfer Protocol. It is different from FTPS, which secures FTP using TLS."
      },
      {
        "id": "system-design-5",
        "question": "A company needs to transfer large files reliably to a partner. Which design is most appropriate?",
        "choices": [
          "Assume every FTP upload succeeded if the connection opened",
          "Use temporary filenames, verify file integrity, and publish only completed files",
          "Delete the source file before starting transfer",
          "Retry uploads without checking whether the previous upload completed"
        ],
        "answer": 1,
        "explanation": "A robust transfer workflow uses temporary filenames, completion checks, checksums, and atomic publication where supported. Retries should avoid exposing partial files."
      },
      {
        "id": "system-design-6",
        "question": "What is the primary responsibility of SMTP?",
        "choices": [
          "Retrieving emails from a mailbox",
          "Sending and relaying emails",
          "Storing email attachments permanently",
          "Encrypting email databases"
        ],
        "answer": 1,
        "explanation": "SMTP is primarily used for sending email between clients and mail servers and between mail servers."
      },
      {
        "id": "system-design-7",
        "question": "A mail server cannot deliver an email because the recipient's server is temporarily unavailable. What should happen?",
        "choices": [
          "Immediately delete the email",
          "Retry delivery using a retry policy",
          "Mark the email as permanently delivered",
          "Send the email to every available mail server"
        ],
        "answer": 1,
        "explanation": "SMTP supports temporary delivery failures. The sending server can queue the email and retry later."
      },
      {
        "id": "system-design-8",
        "question": "Which protocol is commonly used by email clients to retrieve emails from a mail server?",
        "choices": [
          "SMTP",
          "FTP",
          "IMAP",
          "DNS"
        ],
        "answer": 2,
        "explanation": "IMAP allows clients to access and synchronize messages stored on a mail server. POP3 is another email retrieval protocol."
      },
      {
        "id": "system-design-9",
        "question": "What is the purpose of an SMTP relay?",
        "choices": [
          "To compress email attachments",
          "To forward emails toward their destination mail server",
          "To store passwords",
          "To generate email templates"
        ],
        "answer": 1,
        "explanation": "An SMTP relay forwards outgoing email to another mail server, helping route messages across domains and systems."
      },
      {
        "id": "system-design-10",
        "question": "An application sends an email request but times out before receiving the SMTP response. What is the main concern when retrying?",
        "choices": [
          "The email will always be corrupted",
          "The email may have already been accepted, resulting in a duplicate",
          "SMTP cannot retry",
          "The recipient's mailbox will be deleted"
        ],
        "answer": 1,
        "explanation": "A timeout does not prove that delivery or acceptance failed. The server may have accepted the message before the response was lost. Application-level deduplication and tracking can help reduce duplicate emails."
      },
      {
        "id": "system-design-11",
        "question": "What is polling in a REST-based architecture?",
        "choices": [
          "The server continuously pushes data to clients",
          "The client periodically requests the server for updates",
          "The database sends updates directly to the browser",
          "The server creates a permanent TCP connection"
        ],
        "answer": 1,
        "explanation": "Polling means the client periodically sends HTTP requests to check whether new information is available."
      },
      {
        "id": "system-design-12",
        "question": "What is the main disadvantage of frequent polling?",
        "choices": [
          "It prevents database writes",
          "It increases unnecessary network requests and server load",
          "It disables HTTP caching",
          "It guarantees stale data"
        ],
        "answer": 1,
        "explanation": "Frequent polling can generate many requests even when no new data exists."
      },
      {
        "id": "system-design-13",
        "question": "What is long polling?",
        "choices": [
          "The client sends requests every millisecond",
          "The server holds a request open until data becomes available or a timeout occurs",
          "The client permanently disconnects",
          "The server stores every HTTP request forever"
        ],
        "answer": 1,
        "explanation": "With long polling, the server delays its response until an update is available or a timeout occurs. The client then issues another request."
      },
      {
        "id": "system-design-14",
        "question": "A client polls an API every second, but updates occur only once every five minutes. What is the best improvement?",
        "choices": [
          "Poll every 100 milliseconds",
          "Increase the polling interval or use long polling",
          "Send duplicate requests",
          "Disable server-side caching"
        ],
        "answer": 1,
        "explanation": "Adaptive polling or long polling can reduce unnecessary traffic while keeping update latency reasonable."
      },
      {
        "id": "system-design-15",
        "question": "What is exponential backoff?",
        "choices": [
          "Increasing the retry delay after repeated failures",
          "Decreasing the retry delay after repeated failures",
          "Sending all retries simultaneously",
          "Permanently stopping requests after one failure"
        ],
        "answer": 0,
        "explanation": "Exponential backoff increases the waiting time between retries, reducing pressure on an overloaded service. Jitter helps avoid synchronized retries."
      },
      {
        "id": "system-design-16",
        "question": "Why should polling APIs support pagination or cursors?",
        "choices": [
          "To encrypt the response",
          "To avoid repeatedly downloading the entire dataset",
          "To prevent HTTP requests",
          "To eliminate database transactions"
        ],
        "answer": 1,
        "explanation": "Cursor-based polling lets clients request changes after their last successfully processed position."
      },
      {
        "id": "system-design-17",
        "question": "A client polls an endpoint and receives the same records repeatedly. What can help?",
        "choices": [
          "Remove all identifiers",
          "Use a cursor or last-seen timestamp",
          "Increase the response size",
          "Disable authentication"
        ],
        "answer": 1,
        "explanation": "A cursor or last-seen position allows the client to retrieve only records newer than its previous checkpoint."
      },
      {
        "id": "system-design-18",
        "question": "What is a major risk of using timestamps alone as polling cursors?",
        "choices": [
          "Timestamps cannot be stored in databases",
          "Multiple records may share the same timestamp",
          "Timestamps always move backward",
          "HTTP does not support timestamps"
        ],
        "answer": 1,
        "explanation": "Records may have identical timestamps, and clock precision or clock skew can cause missed updates. A composite cursor, such as (timestamp, ID), is safer."
      },
      {
        "id": "system-design-19",
        "question": "A polling service has 10,000 clients polling every second. What is a good architectural improvement?",
        "choices": [
          "Increase polling frequency",
          "Introduce jitter, adaptive intervals, caching, or push-based updates",
          "Make every client poll the database directly",
          "Disable rate limiting"
        ],
        "answer": 1,
        "explanation": "Jitter spreads requests over time, while adaptive polling and push-based approaches can reduce unnecessary load."
      },
      {
        "id": "system-design-20",
        "question": "What HTTP response is commonly used when a conditional request detects that a resource has not changed?",
        "choices": [
          "200",
          "201",
          "304",
          "500"
        ],
        "answer": 2,
        "explanation": "HTTP 304 Not Modified can be returned when a conditional GET using validators such as ETag or Last-Modified determines that the resource has not changed."
      },
      {
        "id": "system-design-21",
        "question": "What is the primary advantage of gRPC over traditional REST in many service-to-service use cases?",
        "choices": [
          "It eliminates network failures",
          "It provides strongly typed contracts and efficient binary serialization",
          "It does not require networking",
          "It guarantees exactly-once delivery"
        ],
        "answer": 1,
        "explanation": "gRPC commonly uses Protocol Buffers and HTTP/2, providing compact messages and generated client/server interfaces."
      },
      {
        "id": "system-design-22",
        "question": "What serialization format is commonly used by gRPC?",
        "choices": [
          "XML",
          "Protocol Buffers",
          "CSV",
          "HTML"
        ],
        "answer": 1,
        "explanation": "Protocol Buffers provide a compact binary serialization format and a schema-based contract."
      },
      {
        "id": "system-design-23",
        "question": "Which transport protocol does standard gRPC commonly use?",
        "choices": [
          "HTTP/1.0",
          "HTTP/2",
          "FTP",
          "SMTP"
        ],
        "answer": 1,
        "explanation": "Standard gRPC uses HTTP/2, which supports multiplexed streams and efficient communication."
      },
      {
        "id": "system-design-24",
        "question": "A gRPC client sends a request, but the server takes too long to respond. Which mechanism helps prevent the client from waiting indefinitely?",
        "choices": [
          "Deadline",
          "DNS",
          "FTP passive mode",
          "Database indexing"
        ],
        "answer": 0,
        "explanation": "Deadlines specify how long a client is willing to wait for an RPC. They help prevent requests from consuming resources indefinitely."
      },
      {
        "id": "system-design-25",
        "question": "A service performs a payment operation through gRPC. The client times out and retries. What is the most important design consideration?",
        "choices": [
          "Always execute the payment again",
          "Use an idempotency key to prevent duplicate payment effects",
          "Disable all retries permanently",
          "Increase the RPC message size"
        ],
        "answer": 1,
        "explanation": "A timeout does not prove the operation failed. Idempotency keys allow the server to recognize repeated requests and avoid duplicate business operations."
      },
      {
        "id": "system-design-26",
        "question": "What does preemption mean in scheduling?",
        "choices": [
          "A task can never be interrupted",
          "A running task can be interrupted so another task can use resources",
          "All tasks execute simultaneously",
          "A task is permanently deleted"
        ],
        "answer": 1,
        "explanation": "Preemption allows a scheduler to interrupt a running task and allocate resources to another task, often one with higher priority."
      },
      {
        "id": "system-design-27",
        "question": "A high-priority task arrives while a low-priority task is running. What may a preemptive scheduler do?",
        "choices": [
          "Ignore the high-priority task",
          "Interrupt the low-priority task and schedule the high-priority task",
          "Delete both tasks",
          "Restart the entire cluster"
        ],
        "answer": 1,
        "explanation": "Preemptive scheduling allows higher-priority work to take resources from lower-priority work."
      },
      {
        "id": "system-design-28",
        "question": "What is a major risk of aggressive preemption?",
        "choices": [
          "Increased starvation of low-priority tasks",
          "Elimination of scheduling overhead",
          "Guaranteed FIFO ordering",
          "Elimination of resource contention"
        ],
        "answer": 0,
        "explanation": "Low-priority jobs may repeatedly lose resources and never make progress. Aging or minimum resource guarantees can help."
      },
      {
        "id": "system-design-29",
        "question": "What is graceful preemption in a distributed job-processing system?",
        "choices": [
          "Immediately killing a worker without notification",
          "Giving a worker time to finish safely or checkpoint before releasing resources",
          "Deleting the job database",
          "Ignoring cancellation requests"
        ],
        "answer": 1,
        "explanation": "Graceful preemption gives running work an opportunity to save progress, release resources, and avoid inconsistent state."
      },
      {
        "id": "system-design-30",
        "question": "A long-running batch job is frequently preempted. What is the best design?",
        "choices": [
          "Keep all progress only in worker memory",
          "Implement checkpointing and resumable execution",
          "Disable all job retries",
          "Restart from the beginning every time"
        ],
        "answer": 1,
        "explanation": "Checkpointing allows interrupted jobs to resume from previously saved progress instead of restarting entirely."
      },
      {
        "id": "system-design-31",
        "question": "What does TTL represent in a distributed system?",
        "choices": [
          "Time To Lock",
          "Time To Live",
          "Transaction Transfer Limit",
          "Total Task Load"
        ],
        "answer": 1,
        "explanation": "TTL defines how long a resource, record, cache entry, or lease remains valid."
      },
      {
        "id": "system-design-32",
        "question": "A cached value has a TTL of 60 seconds. What should happen after expiration?",
        "choices": [
          "It must remain valid forever",
          "It should be treated as expired and refreshed or removed according to the cache policy",
          "The entire database must restart",
          "All other cache entries must be deleted"
        ],
        "answer": 1,
        "explanation": "Expired cache entries should no longer be treated as valid. Physical deletion may happen later depending on the cache implementation."
      },
      {
        "id": "system-design-33",
        "question": "What is a common problem when many cache entries expire simultaneously?",
        "choices": [
          "Cache stampede",
          "Deadlock elimination",
          "Network partition prevention",
          "Automatic database replication"
        ],
        "answer": 0,
        "explanation": "A large number of simultaneous expirations can trigger many requests to the underlying database. TTL jitter and request coalescing can help."
      },
      {
        "id": "system-design-34",
        "question": "Why is TTL commonly used for distributed locks or leases?",
        "choices": [
          "To ensure ownership lasts forever",
          "To allow abandoned ownership to expire after a worker crashes",
          "To disable concurrency",
          "To guarantee exactly-once processing"
        ],
        "answer": 1,
        "explanation": "TTL-based expiration allows a resource to become available again when its owner stops renewing the lease. Fencing tokens may also be needed to prevent stale owners from acting."
      },
      {
        "id": "system-design-35",
        "question": "A worker acquires a lease with a 30-second TTL but pauses for 45 seconds. Another worker acquires the lease. What is the primary concern?",
        "choices": [
          "The first worker may resume and still act as if it owns the resource",
          "The database automatically deletes both workers",
          "The lease becomes permanent",
          "The network switches to UDP"
        ],
        "answer": 0,
        "explanation": "The original worker may be stale after its lease expires. Fencing tokens can help downstream systems reject operations from an older lease holder."
      },
      {
        "id": "system-design-36",
        "question": "What problem does the Transactional Outbox pattern solve?",
        "choices": [
          "Database normalization",
          "Ensuring database changes and event records are committed atomically",
          "Eliminating all network latency",
          "Replacing the database with a message broker"
        ],
        "answer": 1,
        "explanation": "The application writes its business data and an outbox event in the same database transaction. This prevents the business update from committing without its corresponding event record."
      },
      {
        "id": "system-design-37",
        "question": "Why is directly publishing a message to Kafka inside a database transaction problematic?",
        "choices": [
          "Kafka cannot store messages",
          "The database and Kafka do not normally share one atomic transaction",
          "Kafka does not support networking",
          "Database transactions cannot contain INSERT statements"
        ],
        "answer": 1,
        "explanation": "A database transaction can commit while message publication fails, or publication can succeed while the database transaction rolls back. The outbox pattern avoids this dual-write problem."
      },
      {
        "id": "system-design-38",
        "question": "Where should the outbox record be written?",
        "choices": [
          "Only in the message broker",
          "In the same database transaction as the business update",
          "In an unrelated cache",
          "Only in application memory"
        ],
        "answer": 1,
        "explanation": "The business update and outbox event must be committed atomically in the same transactional database."
      },
      {
        "id": "system-design-39",
        "question": "What happens if an outbox publisher crashes after publishing an event but before marking it as processed?",
        "choices": [
          "The event is guaranteed never to be published again",
          "The event may be published again after recovery",
          "The database transaction automatically rolls back",
          "The message broker deletes all events"
        ],
        "answer": 1,
        "explanation": "The publisher may retry the event because it does not know whether the previous publication succeeded. Consumers should therefore be idempotent."
      },
      {
        "id": "system-design-40",
        "question": "What delivery guarantee is commonly associated with a Transactional Outbox implementation?",
        "choices": [
          "Exactly-once delivery across all systems",
          "At-least-once publication, with duplicate handling",
          "At-most-once delivery in all failure cases",
          "No delivery guarantee"
        ],
        "answer": 1,
        "explanation": "Outbox publishers commonly retry until publication succeeds. Duplicate events are possible, so consumer-side idempotency is important."
      },
      {
        "id": "system-design-41",
        "question": "What is the purpose of an outbox event ID?",
        "choices": [
          "To increase database size",
          "To uniquely identify an event and support deduplication",
          "To encrypt the database",
          "To replace the transaction ID"
        ],
        "answer": 1,
        "explanation": "A stable event ID lets consumers identify repeated deliveries and avoid processing the same logical event multiple times."
      },
      {
        "id": "system-design-42",
        "question": "What is Change Data Capture (CDC) in an Outbox architecture?",
        "choices": [
          "Manually polling every application server",
          "Reading database change logs to detect newly committed outbox records",
          "Deleting old database rows",
          "Encrypting database records"
        ],
        "answer": 1,
        "explanation": "CDC reads database transaction logs, such as a write-ahead log, to identify committed changes and forward outbox events."
      },
      {
        "id": "system-design-43",
        "question": "What is a major advantage of CDC over application-level outbox polling?",
        "choices": [
          "CDC never needs operational monitoring",
          "CDC can capture committed changes without repeatedly querying the outbox table",
          "CDC eliminates the need for consumers",
          "CDC guarantees exactly-once business processing"
        ],
        "answer": 1,
        "explanation": "CDC can efficiently stream committed database changes. It still requires careful offset management, recovery, and duplicate handling."
      },
      {
        "id": "system-design-44",
        "question": "An outbox table is growing continuously. What should the system do?",
        "choices": [
          "Never delete records",
          "Implement retention and cleanup after successful publication and required recovery windows",
          "Delete the entire database",
          "Stop publishing new events"
        ],
        "answer": 1,
        "explanation": "Published records can be archived or removed according to retention requirements. Cleanup must not remove records needed for recovery or auditing."
      },
      {
        "id": "system-design-45",
        "question": "Two publisher workers attempt to process the same outbox event. What is a common solution?",
        "choices": [
          "Allow both to publish without coordination",
          "Use row-level locking, such as SELECT FOR UPDATE SKIP LOCKED, or an equivalent claiming mechanism",
          "Disable transactions",
          "Delete the outbox table"
        ],
        "answer": 1,
        "explanation": "Database-level claiming or locking prevents multiple workers from simultaneously claiming the same row in common polling implementations."
      },
      {
        "id": "system-design-46",
        "question": "What is the main purpose of an outbox event's aggregate ID?",
        "choices": [
          "Identify the business entity or aggregate associated with the event",
          "Identify the database password",
          "Identify the network port",
          "Store the message broker address"
        ],
        "answer": 0,
        "explanation": "Aggregate IDs associate events with a business entity, such as an order or customer, and can help implement per-aggregate ordering."
      },
      {
        "id": "system-design-47",
        "question": "Why might event ordering matter in a Transactional Outbox system?",
        "choices": [
          "All events must be alphabetically sorted",
          "Consumers may need to process business changes in the correct sequence",
          "Events cannot contain timestamps",
          "Ordering prevents network failures"
        ],
        "answer": 1,
        "explanation": "For example, OrderCreated should generally be processed before OrderShipped. Per-aggregate sequence numbers and partitioning can help preserve ordering."
      },
      {
        "id": "system-design-48",
        "question": "A consumer processes an event successfully but crashes before acknowledging it. What may happen?",
        "choices": [
          "The event may be delivered again",
          "The event is permanently deleted",
          "The producer database rolls back",
          "All consumers stop permanently"
        ],
        "answer": 0,
        "explanation": "The broker may redeliver an unacknowledged message. Consumers should use idempotency or an inbox/deduplication table."
      },
      {
        "id": "system-design-49",
        "question": "What is the Inbox pattern?",
        "choices": [
          "A place to store email messages",
          "A consumer-side mechanism for recording processed message IDs and preventing duplicate effects",
          "A replacement for database transactions",
          "A Kafka partitioning strategy"
        ],
        "answer": 1,
        "explanation": "An inbox table can record message IDs in the same transaction as consumer-side business changes, preventing duplicate effects when messages are redelivered."
      },
      {
        "id": "system-design-50",
        "question": "A system needs to guarantee that an order update and an event are not separated by a crash. Which design is most appropriate?",
        "choices": [
          "Update the order and publish directly to Kafka without coordination",
          "Write the order update and outbox record in one database transaction, then publish asynchronously",
          "Write the order to a cache and publish after a random delay",
          "Publish the event before validating the order"
        ],
        "answer": 1,
        "explanation": "The transactional outbox ensures that the business change and event record are committed together. Asynchronous publication handles the separate messaging system afterward."
      },
      {
        "id": "system-design-51",
        "question": "What is a lease in a distributed system?",
        "choices": [
          "Permanent ownership of a resource",
          "Time-limited ownership of a resource",
          "A database backup",
          "A message serialization format"
        ],
        "answer": 1,
        "explanation": "A lease grants temporary ownership of a resource. The owner must renew it before expiration to maintain ownership."
      },
      {
        "id": "system-design-52",
        "question": "Why are leases useful in distributed job scheduling?",
        "choices": [
          "They eliminate all worker failures",
          "They allow abandoned jobs to become available after a worker crashes",
          "They eliminate the need for databases",
          "They guarantee exactly-once execution"
        ],
        "answer": 1,
        "explanation": "A lease expires if a worker crashes and cannot renew it, allowing another worker to take over the job."
      },
      {
        "id": "system-design-53",
        "question": "Worker A acquires a 30-second lease. It crashes. What should happen?",
        "choices": [
          "The lease should remain valid forever",
          "The lease should expire, allowing another worker to acquire the job",
          "The job must be deleted",
          "All workers must shut down"
        ],
        "answer": 1,
        "explanation": "Lease expiration enables recovery from worker failures without requiring manual intervention."
      },
      {
        "id": "system-design-54",
        "question": "What is lease renewal?",
        "choices": [
          "Permanently extending all leases",
          "Updating the lease expiration while the worker still owns it",
          "Deleting the job",
          "Publishing the job to Kafka"
        ],
        "answer": 1,
        "explanation": "A worker periodically renews its lease to indicate that it is still alive and actively processing the job."
      },
      {
        "id": "system-design-55",
        "question": "What is the split-brain risk in lease-based scheduling?",
        "choices": [
          "Multiple workers believe they own the same resource",
          "A worker cannot access DNS",
          "A database has too many indexes",
          "A message has an invalid format"
        ],
        "answer": 0,
        "explanation": "Network delays, pauses, and lease expiration can cause an old worker and a new worker to both believe they have ownership."
      },
      {
        "id": "system-design-56",
        "question": "What is a fencing token?",
        "choices": [
          "A random password",
          "A monotonically increasing number associated with each new lease acquisition",
          "A database connection string",
          "A worker hostname"
        ],
        "answer": 1,
        "explanation": "A fencing token helps downstream systems reject operations from stale lease holders. Each new lease holder receives a higher token."
      },
      {
        "id": "system-design-57",
        "question": "Worker A acquires fencing token 10. Its lease expires. Worker B acquires token 11. Worker A resumes. What should the storage system do?",
        "choices": [
          "Accept all operations from A",
          "Reject operations carrying token 10 after token 11 has been accepted",
          "Delete B",
          "Reset the token to zero"
        ],
        "answer": 1,
        "explanation": "Fencing tokens protect against stale owners. The resource must validate the token rather than trusting the worker's local lease state."
      },
      {
        "id": "system-design-58",
        "question": "Why should a lease duration not be too short?",
        "choices": [
          "It increases the risk of unnecessary expiration during temporary delays",
          "It prevents all worker failures",
          "It eliminates database writes",
          "It guarantees FIFO scheduling"
        ],
        "answer": 0,
        "explanation": "Very short leases can expire because of transient network delays, pauses, or scheduling delays, causing unnecessary job reassignment."
      },
      {
        "id": "system-design-59",
        "question": "Why should a lease duration not be too long?",
        "choices": [
          "It can delay recovery after a worker crashes",
          "It makes all tasks execute faster",
          "It prevents duplicate messages",
          "It eliminates the need for renewal"
        ],
        "answer": 0,
        "explanation": "A long lease may leave a failed worker's job unavailable for an unnecessarily long period."
      },
      {
        "id": "system-design-60",
        "question": "What is a common way to atomically claim a job in a relational database?",
        "choices": [
          "Read the job and update it later without a transaction",
          "Use an atomic conditional update or row-level locking",
          "Store ownership only in local memory",
          "Use an HTTP GET request"
        ],
        "answer": 1,
        "explanation": "Atomic claiming prevents concurrent workers from successfully acquiring the same job under normal transactional conditions."
      },
      {
        "id": "system-design-61",
        "question": "What should happen if a worker finishes a job after its lease has expired?",
        "choices": [
          "It should always overwrite the result",
          "The system should verify ownership or fencing token before accepting completion",
          "It should delete all other jobs",
          "It should extend the lease automatically"
        ],
        "answer": 1,
        "explanation": "A stale worker must not overwrite results produced by the current lease holder. Ownership validation and fencing help prevent this."
      },
      {
        "id": "system-design-62",
        "question": "Why is a heartbeat used in lease-based scheduling?",
        "choices": [
          "To increase job payload size",
          "To indicate that the worker is alive and renew its lease",
          "To delete completed tasks",
          "To encrypt all messages"
        ],
        "answer": 1,
        "explanation": "Heartbeats allow the scheduler to track worker health and renew ownership while work is active."
      },
      {
        "id": "system-design-63",
        "question": "A worker repeatedly crashes after claiming jobs. What scheduling mechanism helps prevent endless immediate reassignment?",
        "choices": [
          "Retry backoff",
          "Disabling all leases",
          "Increasing message size",
          "Removing job identifiers"
        ],
        "answer": 0,
        "explanation": "Backoff delays retries and prevents repeated failures from creating excessive scheduling and infrastructure load."
      },
      {
        "id": "system-design-64",
        "question": "What is the difference between a lease and a distributed lock?",
        "choices": [
          "A lease is time-bounded, while a traditional lock may remain held until explicitly released",
          "They are always identical",
          "A lease can only be used for email",
          "A lock always expires automatically"
        ],
        "answer": 0,
        "explanation": "A lease has a defined expiration and typically requires renewal. Distributed locks may also use leases, but not all lock mechanisms have automatic expiration."
      },
      {
        "id": "system-design-65",
        "question": "A job scheduler must ensure that a stale worker cannot overwrite newer results. Which combination is most appropriate?",
        "choices": [
          "Random delays only",
          "Lease expiration plus monotonically increasing fencing tokens validated by the resource",
          "Local worker memory",
          "Longer HTTP timeouts"
        ],
        "answer": 1,
        "explanation": "Leases help recover ownership after failures, while fencing tokens protect the resource against stale workers that continue running after losing their lease."
      },
      {
        "id": "system-design-66",
        "question": "What is checkpointing in a durable object or stateful workflow?",
        "choices": [
          "Permanently deleting application state",
          "Saving the current state so execution can recover later",
          "Disabling all database writes",
          "Replacing state with random values"
        ],
        "answer": 1,
        "explanation": "Checkpointing persists execution state so a process or object can recover after a crash or restart."
      },
      {
        "id": "system-design-67",
        "question": "Why is checkpointing useful for long-running workflows?",
        "choices": [
          "It eliminates all processing",
          "It avoids restarting work from the beginning after failures",
          "It guarantees zero latency",
          "It removes the need for durable storage"
        ],
        "answer": 1,
        "explanation": "A checkpoint stores progress, allowing a workflow to resume from a known state."
      },
      {
        "id": "system-design-68",
        "question": "What is a potential disadvantage of checkpointing too frequently?",
        "choices": [
          "Increased storage and I/O overhead",
          "Guaranteed data loss",
          "Elimination of recovery",
          "Reduced state durability"
        ],
        "answer": 0,
        "explanation": "Frequent checkpoints increase persistence overhead. The checkpoint interval should balance recovery cost against storage and performance costs."
      },
      {
        "id": "system-design-69",
        "question": "A durable object crashes after processing several operations but before its latest checkpoint. What may happen?",
        "choices": [
          "It resumes exactly at the last uncommitted instruction automatically",
          "It may need to replay operations since the last checkpoint",
          "All previous checkpoints are deleted",
          "The object becomes permanently unavailable"
        ],
        "answer": 1,
        "explanation": "Recovery commonly loads the latest checkpoint and replays subsequent durable operations from a log or event history."
      },
      {
        "id": "system-design-70",
        "question": "What is the primary purpose of combining snapshots with an operation log?",
        "choices": [
          "To avoid storing state",
          "To recover from a snapshot and replay subsequent operations",
          "To eliminate transaction ordering",
          "To make all operations stateless"
        ],
        "answer": 1,
        "explanation": "Snapshots reduce the amount of history that must be replayed. The operation log preserves changes made after the snapshot."
      },
      {
        "id": "system-design-71",
        "question": "What does CAP theorem state?",
        "choices": [
          "A distributed system can always guarantee consistency, availability, and partition tolerance simultaneously",
          "During a network partition, a distributed system must trade off between consistency and availability",
          "Availability is never important",
          "Consistency is always impossible"
        ],
        "answer": 1,
        "explanation": "CAP describes the trade-off during a network partition. A distributed system cannot guarantee both strong consistency and full availability for every request during the partition."
      },
      {
        "id": "system-design-72",
        "question": "A banking system must not show an incorrect account balance when two regions become disconnected. Which choice is generally appropriate?",
        "choices": [
          "Prefer consistency over availability for affected operations",
          "Always accept writes independently in both regions",
          "Ignore network partitions",
          "Return random balances"
        ],
        "answer": 0,
        "explanation": "For operations requiring strongly consistent balances, rejecting or delaying some requests during a partition can prevent conflicting updates."
      },
      {
        "id": "system-design-73",
        "question": "A social media application allows users to see slightly outdated like counts during a network partition. Which design preference does this represent?",
        "choices": [
          "CP",
          "AP",
          "Neither",
          "A system without replication"
        ],
        "answer": 1,
        "explanation": "An application may favor availability and serve potentially stale data while replicas are disconnected."
      },
      {
        "id": "system-design-74",
        "question": "A distributed inventory system must prevent selling the same last item to two customers. Which approach is generally safer during a network partition?",
        "choices": [
          "Accept all purchases in every region",
          "Prefer consistency and reject or delay uncertain purchases",
          "Ignore inventory state",
          "Use random inventory numbers"
        ],
        "answer": 1,
        "explanation": "Preventing overselling requires coordinated decisions. During a partition, some purchase requests may need to be rejected or delayed."
      },
      {
        "id": "system-design-75",
        "question": "A DNS-like service needs to remain available and can tolerate temporarily stale records. Which approach is more appropriate?",
        "choices": [
          "AP-oriented behavior",
          "Strict CP behavior for every read",
          "Disable replication",
          "Stop answering all requests"
        ],
        "answer": 0,
        "explanation": "DNS commonly favors availability and distributed caching. Clients may temporarily receive stale records due to propagation and caching delays."
      },
      {
        "id": "system-design-76",
        "question": "A distributed lock service is used to coordinate a critical financial operation. Which property should be prioritized?",
        "choices": [
          "Availability at any cost",
          "Strong consistency of ownership decisions",
          "Random ownership",
          "Eventual consistency of lock acquisition"
        ],
        "answer": 1,
        "explanation": "Incorrectly granting the same lock to multiple clients can cause serious financial errors. Consistent ownership decisions are essential."
      },
      {
        "id": "system-design-77",
        "question": "During a network partition, a shopping cart service accepts updates in both regions and reconciles them later. What is this an example of?",
        "choices": [
          "An AP-oriented design",
          "A strictly CP design",
          "A single-node architecture",
          "A system without eventual convergence"
        ],
        "answer": 0,
        "explanation": "The service prioritizes availability and uses reconciliation to merge concurrent updates after connectivity returns."
      },
      {
        "id": "system-design-78",
        "question": "A service rejects writes during a network partition but continues serving only requests that can be answered consistently. What is this behavior?",
        "choices": [
          "AP",
          "CP",
          "Neither",
          "Stateless processing"
        ],
        "answer": 1,
        "explanation": "The service sacrifices some availability to maintain consistency during the partition."
      },
      {
        "id": "system-design-79",
        "question": "A globally distributed product catalog allows users to see slightly stale product descriptions but must remain highly available. What is a reasonable design?",
        "choices": [
          "AP-oriented replication with eventual consistency",
          "Strict global synchronization for every read",
          "Disable caching",
          "Stop serving requests during every replication delay"
        ],
        "answer": 0,
        "explanation": "Product descriptions can often tolerate temporary staleness, making availability and eventual consistency reasonable choices."
      },
      {
        "id": "system-design-80",
        "question": "Which statement about CAP theorem is most accurate?",
        "choices": [
          "Every distributed system is permanently either CP or AP under all conditions",
          "CAP trade-offs become relevant when a network partition occurs",
          "CAP means a system cannot scale horizontally",
          "A system can never be consistent and available when no partition exists"
        ],
        "answer": 1,
        "explanation": "CAP is specifically about behavior during network partitions. Outside a partition, a system may provide both consistency and availability, depending on its architecture and operating conditions."
      }
    ]
  },
  {
    "id": "collection-http-status-codes",
    "name": "HTTP Status Codes",
    "cards": createHttpStatusCards(httpStatusEntries, "http-status-")
  },
  {
    "id": "collection-http-status-system-design",
    "name": "HTTP Status Codes for System Design Interviews",
    "cards": createHttpStatusCards(
      httpStatusEntries.filter(([code]) => systemDesignHttpStatusCodes.has(code)),
      "http-interview-"
    )
  }
];
