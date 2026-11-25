/** Lecture notes used by scripts/seed-courses.ts. Each entry becomes one Lecture document. */
export type SeedLecture = { title: string; category: "Undergraduate course" | "Research topic"; text: string };

export const LECTURES: SeedLecture[] = [
  // ---------------------------------------------------------------- Undergraduate courses
  {
    category: "Undergraduate course",
    title: "CS101 Introduction to Programming: Variables, Control Flow and Functions",
    text: `Introduction to Programming

A program is a sequence of instructions that a computer executes to solve a problem. High-level languages such as Python let programmers express instructions in a readable form, and an interpreter or compiler translates them into machine code.

Variables and Types
A variable is a named location in memory that holds a value. Every value has a type, such as integer, floating-point number, string or boolean. In a dynamically typed language like Python, the type belongs to the value rather than to the variable, so the same name can be rebound to values of different types.

Control Flow
Conditional statements (if, elif, else) choose which block of code runs based on a boolean expression. Loops repeat a block of code. A while loop repeats as long as its condition is true, and a for loop iterates over the items of a sequence. Forgetting to update the loop condition produces an infinite loop.

Functions
A function is a named, reusable block of code that takes parameters and may return a value. Functions reduce duplication and make programs easier to test. Variables created inside a function have local scope and are not visible outside it.

Recursion
A recursive function calls itself on a smaller version of the problem. Every recursive function needs a base case that stops the recursion; without one, the program exhausts the call stack and raises a stack overflow error. The factorial of n is defined as n times the factorial of n minus 1, with the factorial of 0 equal to 1.

Debugging
Syntax errors are caught before the program runs. Runtime errors, such as dividing by zero, stop the program while it is running. Logic errors produce wrong results without any error message and are usually found by testing and by tracing values with print statements or a debugger.`,
  },
  {
    category: "Undergraduate course",
    title: "CS201 Data Structures: Arrays, Linked Lists, Stacks, Queues and Hash Tables",
    text: `Data Structures

A data structure is a way of organizing data so that particular operations can be performed efficiently. The choice of data structure determines the running time of an algorithm.

Arrays and Linked Lists
An array stores elements in contiguous memory, so reading an element by index takes constant time, written O(1). Inserting in the middle of an array takes O(n) time because later elements must be shifted. A singly linked list stores each element in a node with a pointer to the next node. Inserting after a known node takes O(1) time, but finding the k-th element takes O(k) time because the list must be traversed from the head.

Stacks and Queues
A stack is a last-in, first-out (LIFO) structure with push and pop operations. Stacks are used to implement function calls and to evaluate expressions. A queue is a first-in, first-out (FIFO) structure with enqueue and dequeue operations, and it is used in scheduling and in breadth-first search.

Hash Tables
A hash table maps keys to values by applying a hash function to the key to compute an index into an array. Two keys that hash to the same index cause a collision. Separate chaining resolves collisions by storing a linked list at each index, while open addressing probes for another empty slot. With a good hash function and a low load factor, lookup, insertion and deletion take O(1) time on average.

Trees
A binary search tree keeps, for every node, smaller keys in the left subtree and larger keys in the right subtree. Search takes O(h) time, where h is the height of the tree. An unbalanced tree can degrade to a height of n, so self-balancing trees such as AVL trees rotate nodes to keep the height at O(log n).

Heaps
A binary min-heap is a complete binary tree in which every parent is no larger than its children. The smallest element is always at the root, and insertion and removal of the minimum each take O(log n) time. Heaps implement priority queues.`,
  },
  {
    category: "Undergraduate course",
    title: "CS301 Algorithms: Sorting, Graph Search and Dynamic Programming",
    text: `Algorithms

An algorithm is a finite sequence of well-defined steps that solves a problem. We analyze algorithms by how their running time grows with the input size n, using Big-O notation to describe an upper bound.

Sorting
Insertion sort builds a sorted prefix one element at a time and runs in O(n^2) time in the worst case. Merge sort divides the array in half, sorts each half recursively and merges the results, giving O(n log n) time in every case but requiring O(n) extra space. Quicksort partitions the array around a pivot and recurses on both sides. Its expected time is O(n log n), but a consistently bad pivot choice gives O(n^2) in the worst case. Any comparison-based sorting algorithm needs at least on the order of n log n comparisons in the worst case.

Graph Search
Breadth-first search (BFS) explores a graph level by level using a queue and finds the shortest path in an unweighted graph. Depth-first search (DFS) follows one path as far as possible before backtracking, using a stack or recursion, and is used for topological sorting and detecting cycles. Both run in O(V + E) time on a graph with V vertices and E edges.

Shortest Paths
Dijkstra's algorithm finds the shortest paths from one source in a graph with non-negative edge weights. It repeatedly selects the unvisited vertex with the smallest known distance. With a binary heap it runs in O((V + E) log V) time. It can give wrong answers when edge weights are negative; the Bellman-Ford algorithm handles negative weights.

Greedy Algorithms
A greedy algorithm makes the locally best choice at each step. It is correct only for problems with the greedy-choice property, such as selecting the maximum number of non-overlapping intervals by earliest finish time.

Dynamic Programming
Dynamic programming solves problems with overlapping subproblems and optimal substructure by storing the answers to subproblems so each is computed once. The naive recursive Fibonacci function takes exponential time, while a memoized version takes O(n) time. The 0/1 knapsack problem can be solved in O(nW) time, where W is the capacity.`,
  },
  {
    category: "Undergraduate course",
    title: "CS320 Operating Systems: Processes, Scheduling, Synchronization and Memory",
    text: `Operating Systems

An operating system manages hardware resources and provides abstractions, such as processes, files and virtual memory, to application programs.

Processes and Threads
A process is a running program with its own address space. A thread is a unit of execution within a process; threads in the same process share the address space and open files but each has its own stack and registers. A context switch saves the state of the running process and loads the state of another, and it is pure overhead because no useful work is done during it.

Scheduling
The scheduler decides which ready process runs next. First-come, first-served scheduling is simple but can cause the convoy effect, where short jobs wait behind a long one. Shortest-job-first minimizes average waiting time but requires knowing job lengths and can starve long jobs. Round-robin gives each process a fixed time quantum in turn; a very small quantum increases context-switch overhead, and a very large quantum makes round-robin behave like first-come, first-served.

Synchronization
A race condition occurs when the result of a computation depends on the timing of concurrent threads. A critical section is a region of code that accesses shared data and must not be executed by more than one thread at a time. A mutex provides mutual exclusion, and a semaphore is an integer counter with atomic wait and signal operations.

Deadlock
Deadlock requires four conditions at once: mutual exclusion, hold and wait, no preemption, and circular wait. Preventing any one of the four prevents deadlock. Imposing a global ordering on lock acquisition eliminates circular wait.

Virtual Memory
Virtual memory gives each process its own address space, divided into fixed-size pages that the page table maps to physical frames. A page fault occurs when a process accesses a page that is not in memory, and the operating system loads it from disk. When memory is full, a page replacement policy such as least recently used (LRU) chooses a victim page. Thrashing occurs when a system spends more time paging than executing.`,
  },
  {
    category: "Undergraduate course",
    title: "CS330 Computer Networks: Layers, TCP, IP and the Web",
    text: `Computer Networks

A network moves data between hosts. Protocols are organized into layers so that each layer provides a service to the layer above and hides its implementation details.

The Internet Protocol Stack
The Internet stack has five layers: application, transport, network, link and physical. HTTP, DNS and SMTP are application-layer protocols. TCP and UDP are transport-layer protocols. IP is the network-layer protocol that routes packets between hosts, and Ethernet and Wi-Fi operate at the link layer.

IP and Routing
Each interface has an IP address, and routers forward packets based on the destination address using forwarding tables. IP offers a best-effort service: packets can be lost, duplicated or reordered. IPv4 addresses are 32 bits long, and IPv6 uses 128-bit addresses to avoid address exhaustion.

TCP and UDP
TCP provides reliable, in-order delivery of a byte stream. It establishes a connection with a three-way handshake (SYN, SYN-ACK, ACK) and uses sequence numbers, acknowledgements and retransmission to recover from loss. TCP flow control prevents the sender from overwhelming the receiver using the receive window, and congestion control prevents the sender from overwhelming the network. In slow start, the congestion window roughly doubles every round-trip time until a threshold is reached. UDP is connectionless and unreliable but has low overhead, which suits applications such as live video and DNS queries.

DNS
The Domain Name System translates host names such as www.example.com into IP addresses. It is a distributed, hierarchical database, with root servers, top-level domain servers and authoritative servers. Resolvers cache answers for a time given by the time to live (TTL).

HTTP
HTTP is a request-response protocol. A client sends a method such as GET or POST and the server replies with a status code. A 404 status code means the resource was not found, and 200 means success. HTTPS runs HTTP over TLS, which provides encryption and server authentication.`,
  },
  {
    category: "Undergraduate course",
    title: "CS340 Database Systems: Relational Model, SQL and Transactions",
    text: `Database Systems

A database management system (DBMS) stores, queries and protects large amounts of data. The relational model, proposed by Edgar F. Codd, represents data as relations, which are tables of rows (tuples) and columns (attributes).

Keys
A primary key uniquely identifies each row in a table. A foreign key is a column that refers to the primary key of another table and enforces referential integrity, so a row cannot reference a row that does not exist.

SQL
SQL is a declarative language: the user states what result is wanted and the DBMS decides how to compute it. SELECT retrieves rows, WHERE filters rows before grouping, GROUP BY groups rows for aggregate functions such as COUNT and AVG, and HAVING filters groups after aggregation. A JOIN combines rows from two tables. An inner join returns only matching rows, whereas a left outer join also returns unmatched rows from the left table, filling the right-hand columns with NULL.

Normalization
Normalization organizes tables to reduce redundancy and avoid update, insertion and deletion anomalies. A table in third normal form has no non-key attribute that is transitively dependent on the key.

Indexes
An index is an auxiliary data structure, usually a B+ tree, that speeds up lookups on a column at the cost of extra storage and slower writes. A query that filters on an indexed column can avoid scanning the whole table.

Transactions and ACID
A transaction is a group of operations that is executed as a single unit. ACID stands for atomicity (all or nothing), consistency (the database moves from one valid state to another), isolation (concurrent transactions do not interfere) and durability (committed changes survive crashes). A classic example is a bank transfer: the debit and the credit must both happen or neither must happen. Two-phase locking is a concurrency control method that guarantees serializable schedules.`,
  },
  {
    category: "Undergraduate course",
    title: "CS350 Software Engineering: Process, Requirements, Testing and Version Control",
    text: `Software Engineering

Software engineering is the disciplined application of engineering methods to the development, operation and maintenance of software. Most of the cost of software comes from maintenance rather than initial development.

Process Models
The waterfall model completes requirements, design, implementation, testing and deployment in strict sequence, which works poorly when requirements change. Agile methods such as Scrum develop software in short iterations called sprints, deliver working software frequently and welcome changing requirements. A product backlog is the prioritized list of work, and a daily stand-up is a short meeting in which team members share progress and obstacles.

Requirements
Functional requirements describe what the system should do. Non-functional requirements describe qualities such as performance, security and usability. A user story expresses a requirement from the user's point of view in the form "As a user, I want a feature so that I get a benefit".

Design Principles
Coupling measures how strongly modules depend on each other, and cohesion measures how closely the responsibilities within a module belong together. Good designs have low coupling and high cohesion. The single responsibility principle states that a class should have only one reason to change.

Testing
A unit test checks one small piece of code in isolation, an integration test checks that components work together, and a system test checks the whole application. Regression testing re-runs tests after a change to ensure that old behavior still works. Test coverage measures how much of the code is executed by tests, but high coverage does not prove that the tests are good. In test-driven development, the developer writes a failing test first, then writes code to make it pass, then refactors.

Version Control
A version control system such as Git records the history of changes. A branch allows work to proceed in isolation, and a merge combines branches. A merge conflict occurs when two branches change the same lines and a person must decide the final content. Code review improves quality by having another developer inspect changes before they are merged.`,
  },
  {
    category: "Undergraduate course",
    title: "CS360 Computer Architecture: Number Representation, Pipelining and Caches",
    text: `Computer Architecture

Computer architecture describes the structure of a computer as seen by the programmer, together with the organization that implements it.

Number Representation
Computers store integers in binary. In two's complement representation with n bits, the most significant bit has weight minus 2 to the power n minus 1, and values range from minus 2^(n-1) to 2^(n-1) minus 1. To negate a number in two's complement, invert all the bits and add one. Overflow occurs when the result of an operation does not fit in the available bits. Floating-point numbers follow the IEEE 754 standard, with a sign bit, an exponent and a fraction, and many decimal fractions such as 0.1 cannot be represented exactly.

The Processor
The instruction cycle consists of fetching an instruction, decoding it, executing it and writing back the result. A processor consists of a datapath, which performs operations, and a control unit, which directs the datapath. Reduced instruction set computers (RISC) use a small set of simple, fixed-length instructions, which makes them easier to pipeline.

Pipelining
Pipelining overlaps the execution of several instructions by dividing execution into stages. A five-stage pipeline can ideally complete one instruction per clock cycle, improving throughput without reducing the latency of a single instruction. Hazards prevent ideal behavior. A data hazard occurs when an instruction depends on the result of an earlier one that is not yet available, and forwarding or stalling resolves it. A control hazard occurs at branches, and branch prediction reduces its cost.

Memory Hierarchy
Memory is organized into levels that trade size for speed: registers, caches, main memory and disk. Caches work because of locality. Temporal locality means recently used data is likely to be used again soon, and spatial locality means data near recently used data is likely to be used soon. A cache hit is a successful lookup, and a miss requires fetching the block from a lower level. The average memory access time equals the hit time plus the miss rate multiplied by the miss penalty.`,
  },
  {
    category: "Undergraduate course",
    title: "CS370 Artificial Intelligence and Machine Learning Fundamentals",
    text: `Artificial Intelligence and Machine Learning Fundamentals

Machine learning builds models that improve their performance on a task from data instead of from explicitly programmed rules.

Types of Learning
In supervised learning, the training data contains inputs paired with correct outputs (labels), and the goal is to predict labels for new inputs. Classification predicts a category and regression predicts a numeric value. Unsupervised learning finds structure in unlabeled data, for example clustering with k-means. Reinforcement learning trains an agent to take actions in an environment to maximize cumulative reward.

Training and Evaluation
The data is split into a training set, used to fit the model, and a test set, used to estimate performance on unseen data. A validation set is used to choose hyperparameters. Overfitting occurs when a model fits noise in the training data and performs much worse on new data. Underfitting occurs when a model is too simple to capture the pattern. Regularization, more training data and early stopping reduce overfitting.

Evaluation Metrics
Accuracy is the fraction of predictions that are correct, but it is misleading when classes are imbalanced: a model that always predicts the majority class can have high accuracy and be useless. Precision is the fraction of predicted positives that are truly positive, and recall is the fraction of true positives that are found. The F1 score is the harmonic mean of precision and recall.

Gradient Descent
Many models are trained by gradient descent, which repeatedly updates parameters in the direction opposite to the gradient of the loss function. The learning rate controls the step size: if it is too large the training can diverge, and if it is too small the training is slow.

Neural Networks
A neural network consists of layers of units that compute a weighted sum of their inputs followed by a nonlinear activation function such as ReLU. Without nonlinear activations, a stack of layers would collapse into a single linear transformation. Backpropagation computes the gradient of the loss with respect to every weight using the chain rule.`,
  },
  {
    category: "Undergraduate course",
    title: "CS380 Computer Security: Cryptography, Authentication and Common Vulnerabilities",
    text: `Computer Security

Security aims to protect confidentiality (only authorized parties can read data), integrity (data is not altered undetected) and availability (systems remain usable). Together these are called the CIA triad.

Symmetric and Asymmetric Cryptography
Symmetric encryption, such as AES, uses the same secret key to encrypt and decrypt and is fast, but the parties must share the key securely. Asymmetric encryption uses a key pair: a public key that can be shared and a private key that is kept secret. With RSA, anyone can encrypt a message with the recipient's public key, but only the holder of the private key can decrypt it. Asymmetric operations are much slower, so protocols such as TLS use asymmetric cryptography to agree on a symmetric session key.

Hashing and Signatures
A cryptographic hash function maps input of any length to a fixed-size digest and is designed so that it is infeasible to find two inputs with the same digest (collision resistance) or to recover the input from the digest. A digital signature, created with the signer's private key and verified with the public key, provides integrity and authentication.

Password Storage
Passwords should never be stored in plain text. They should be stored as salted hashes produced by a deliberately slow function such as bcrypt or Argon2. A salt is a random value stored with each hash that prevents precomputed rainbow-table attacks and makes identical passwords hash to different values.

Common Vulnerabilities
SQL injection occurs when untrusted input is concatenated into a SQL query, and it is prevented by parameterized queries. Cross-site scripting (XSS) occurs when an attacker's script is run in another user's browser, and it is prevented by escaping output. A buffer overflow writes past the end of a buffer and can overwrite the return address, allowing an attacker to hijack control flow. Cross-site request forgery tricks a logged-in user's browser into sending an unwanted request.

Authentication
Multi-factor authentication combines something you know, something you have and something you are. The principle of least privilege states that every user and program should have only the access it needs.`,
  },

  // ---------------------------------------------------------------- Research topics
  {
    category: "Research topic",
    title: "Research Topic: Large Language Models and Retrieval-Augmented Generation",
    text: `Large Language Models and Retrieval-Augmented Generation

Large language models (LLMs) are neural networks trained on very large text corpora to predict the next token. They are based on the transformer architecture, which uses self-attention to let each token weigh the relevance of every other token in the context window.

Pretraining and Alignment
Pretraining on raw text gives a model broad knowledge and language ability. Instruction tuning on examples of prompts and desired responses makes it follow instructions, and reinforcement learning from human feedback (RLHF) further adjusts its behavior to match human preferences.

Hallucination
A hallucination is output that is fluent but not supported by the input or by facts. It arises because the model is trained to produce plausible text and has no built-in mechanism for checking truth. Hallucinations are a central concern when LLMs generate educational content, since a student may learn an incorrect fact from a confident-sounding explanation.

Retrieval-Augmented Generation
Retrieval-augmented generation (RAG) reduces hallucination by retrieving relevant documents from an external knowledge source and including them in the prompt, so the model's answer is grounded in the retrieved text. A typical pipeline splits documents into chunks, converts each chunk into an embedding vector, and stores the vectors in an index. At query time, the question is embedded and the nearest chunks by cosine similarity are retrieved. The quality of the answer depends on retrieval quality: if the relevant chunk is not retrieved, the model may still answer from memory and hallucinate.

Evaluation
Evaluating generated text is difficult because many different answers can be acceptable. Approaches include comparing against references with metrics such as BLEU or ROUGE, asking human experts to rate factual accuracy, and using another LLM as a judge. LLM judges are cheap and scalable but can be biased toward longer answers and toward outputs written in their own style, so their ratings should be validated against human judgments.`,
  },
  {
    category: "Research topic",
    title: "Research Topic: Fairness, Bias and Accountability in Machine Learning",
    text: `Fairness, Bias and Accountability in Machine Learning

Machine learning systems are used to make or support decisions about hiring, lending, policing and education. If the training data reflects historical discrimination, a model can reproduce or amplify it, even when protected attributes such as race or gender are removed, because other features can act as proxies for them.

Sources of Bias
Historical bias arises when the world that produced the data was itself unfair. Representation bias arises when some groups are underrepresented in the training data, so the model performs worse for them. Measurement bias arises when the recorded label is a poor proxy for the quantity of interest, for example using arrests as a proxy for crime.

Fairness Definitions
Demographic parity requires that the rate of positive predictions is the same across groups. Equal opportunity requires that the true positive rate is the same across groups. Calibration requires that among people given a risk score of p, a fraction p are positive in every group. Researchers have shown that, except in special cases, these criteria cannot all be satisfied at once when base rates differ between groups, so choosing a fairness definition is an ethical and policy decision, not only a technical one.

Mitigation
Pre-processing methods modify the training data, for example by reweighting examples. In-processing methods add a fairness constraint or penalty to the training objective. Post-processing methods adjust the model's outputs, for example by using different decision thresholds for different groups. Each approach can reduce accuracy.

Accountability and Transparency
Model cards document a model's intended use, training data and performance across groups. Explainability methods such as feature attribution help people understand individual predictions, but explanations can be misleading if they are treated as a faithful description of the model. Audits by independent parties and the ability for affected people to contest decisions are important components of accountability.`,
  },
  {
    category: "Research topic",
    title: "Research Topic: Distributed Consensus, Replication and the CAP Theorem",
    text: `Distributed Consensus, Replication and the CAP Theorem

A distributed system is a collection of computers that cooperate over a network and appear to the user as one system. Machines can crash and messages can be delayed, lost or reordered, which makes coordination hard.

Replication
Replication stores copies of data on several machines to tolerate failures and to serve more reads. In single-leader replication, all writes go to one leader, which sends them to followers. Asynchronous replication is fast but a leader failure can lose recent writes, whereas synchronous replication is safer but slower and blocks if a follower is unavailable. Multi-leader and leaderless designs allow writes at several nodes but then must resolve conflicting updates.

The CAP Theorem
The CAP theorem states that when a network partition occurs, a distributed data store must choose between consistency (every read sees the most recent write) and availability (every request receives a response). Partitions cannot be ruled out in a real network, so the practical trade-off is between consistency and availability during a partition. The related PACELC formulation adds that even without a partition, there is a trade-off between latency and consistency.

Consistency Models
Linearizability makes a system behave as if there were a single copy of the data and every operation took effect at one instant. Eventual consistency guarantees only that, if no new updates are made, all replicas will eventually converge to the same value. Weaker models are faster and more available but harder for programmers to reason about.

Consensus
Consensus lets a group of nodes agree on a single value even if some nodes fail. The FLP impossibility result shows that no deterministic algorithm can guarantee consensus in an asynchronous system if even one node may crash. Practical algorithms such as Paxos and Raft sidestep this using timeouts. Raft elects a leader for each term, and the leader replicates log entries to followers; an entry is committed once a majority of nodes have stored it. Because decisions need a majority, a cluster of 2f + 1 nodes tolerates f crash failures.`,
  },
  {
    category: "Research topic",
    title: "Research Topic: Human-Computer Interaction and Evaluation of Interactive Systems",
    text: `Human-Computer Interaction and Evaluation of Interactive Systems

Human-computer interaction (HCI) studies how people use computers and designs systems that fit human abilities and needs. Usability is commonly defined by effectiveness, efficiency and satisfaction.

Design Process
User-centered design involves users throughout the process. Designers study users with interviews, observation and surveys, build low-fidelity prototypes such as paper sketches, test them with users, and iterate. Finding a problem early with a paper prototype is far cheaper than fixing it after implementation.

Heuristic Evaluation
In a heuristic evaluation, a small group of evaluators inspects an interface against a list of principles, such as Nielsen's ten usability heuristics, which include visibility of system status, error prevention and consistency. Single evaluators miss many problems, so several evaluators are used and their findings are combined.

User Studies
A user study measures how real participants perform tasks. Common measures are task completion time, error rate and satisfaction questionnaires such as the System Usability Scale (SUS). A within-subjects design has every participant use every condition, which reduces the effect of individual differences but can cause learning and fatigue effects, so the order of conditions is counterbalanced. A between-subjects design assigns each participant to one condition, which avoids carry-over effects but needs more participants.

Statistics and Ethics
Researchers use statistical tests to judge whether a difference between conditions is larger than chance. A p-value below the chosen significance level, commonly 0.05, is taken as evidence against the null hypothesis, but it does not give the probability that the hypothesis is true and it says nothing about the size of the effect, which is reported with an effect size. Studies with human participants require informed consent, in which participants are told what the study involves, that taking part is voluntary and that they can withdraw. Data should be anonymized and stored securely.

Self-reported measures such as ratings of usefulness can differ from observed behavior, so strong studies combine subjective ratings with objective measures.`,
  },
];
