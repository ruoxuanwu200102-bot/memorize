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
          "N/2N/2",
          "N−1N−1",
          "⌊N/2⌋+1⌊N/2⌋+1",
          "N×2N×2"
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
          "R+W&lt;NR+W&lt;N",
          "R+W=NR+W=N",
          "R+W&gt;NR+W&gt;N",
          "R−W=NR−W=N"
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
  }
];
