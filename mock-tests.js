/* =========================================================
   TalentFlow — Mock test question bank (MCQ online assessment).

   Questions are keyed by SKILL, not by job. When a candidate opens a
   role, the app pulls questions for that role's `skills` list, so any
   role — including ones you create from the dashboard — gets a paper
   that matches what the screener looks for.

   Shape of one question:
     { q: "question text", options: ["...", "...", "...", "..."],
       answer: 2,        // index of the correct option
       why: "Short explanation shown in review." }

   Review shows `why` for right answers as well as wrong ones.
   To add a skill, add a key here using the exact skill spelling.
   ========================================================= */

window.MOCK_TEST_SIZE = 10;   // questions per paper (fewer if the pool is small)

window.MOCK_QUESTIONS = {
  /* ---------------- Web fundamentals ---------------- */
  HTML: [
    {
      q: "Which element should wrap a page's main navigation links?",
      options: ['<div class="nav">', "<nav>", "<section>", "<aside>"],
      answer: 1,
      why: "<nav> is the semantic landmark for navigation, so assistive technology can jump straight to it."
    },
    {
      q: "What is the alt attribute on an <img> used for?",
      options: [
        "A text alternative read by screen readers and shown if the image fails to load",
        "The tooltip shown on hover",
        "The caption printed under the image",
        "The file name of the image on the server"
      ],
      answer: 0,
      why: "alt carries a text equivalent of the image; leaving it out makes the image an inaccessible blank."
    },
    {
      q: "Which input type gives you built-in email validation?",
      options: ['type="text"', 'type="email"', 'type="url"', 'type="search"'],
      answer: 1,
      why: "The browser validates the format and mobile keyboards surface the @ key."
    }
  ],

  CSS: [
    {
      q: "Which property adds space inside an element's border?",
      options: ["margin", "padding", "border-spacing", "gap"],
      answer: 1,
      why: "padding sits inside the border box; margin is the space outside it."
    },
    {
      q: "What does display: flex do to an element's children?",
      options: [
        "Lays them out in one dimension with flexible sizing",
        "Turns them into a grid with rows and columns",
        "Stacks them on top of each other",
        "Removes them from the layout flow"
      ],
      answer: 0,
      why: "Flexbox is one-dimensional — a single row or column — while grid handles two dimensions."
    },
    {
      q: "Which selector wins when several rules match the same element?",
      options: [".title", "div", "#title", "*"],
      answer: 2,
      why: "Specificity ranks ID above class above element, so #title beats a class or type selector."
    }
  ],

  JavaScript: [
    {
      q: "What is the key difference between let and const?",
      options: [
        "const cannot be reassigned",
        "let is block-scoped and const is not",
        "const values are deeply immutable",
        "let cannot hold objects"
      ],
      answer: 0,
      why: "const locks the binding, not the value — you can still mutate the object it points to."
    },
    {
      q: "What does === compare?",
      options: [
        "Value only",
        "Type only",
        "Value and type, with no type coercion",
        "Reference identity only"
      ],
      answer: 2,
      why: "Strict equality skips coercion, so 1 === \"1\" is false while 1 == \"1\" is true."
    },
    {
      q: "What does Array.prototype.map return?",
      options: [
        "The same array, mutated in place",
        "A new array of the same length with each element transformed",
        "Only the elements that pass a test",
        "A single accumulated value"
      ],
      answer: 1,
      why: "map is non-mutating and always returns an array of the same length; filter and reduce do the other two jobs."
    }
  ],

  React: [
    {
      q: "Why does a rendered list need a stable key prop?",
      options: [
        "So React can tell which items changed, were added, or were removed",
        "To set the CSS class on each item",
        "To sort the list automatically",
        "To make the list scrollable"
      ],
      answer: 0,
      why: "Keys let React match items by identity instead of position, which stops the wrong local state being reused."
    },
    {
      q: "What does useState return?",
      options: [
        "Just the current value",
        "The current value and a setter function",
        "A ref object",
        "A promise resolving to the value"
      ],
      answer: 1,
      why: "It returns a pair: read the value, call the setter to schedule a re-render."
    },
    {
      q: "When does useEffect(fn, []) run?",
      options: [
        "After every render",
        "Once, after the first render",
        "Before the first render",
        "Only when the component unmounts"
      ],
      answer: 1,
      why: "An empty dependency array means there is nothing to watch, so the effect fires once on mount."
    }
  ],

  TypeScript: [
    {
      q: "What does TypeScript add to JavaScript?",
      options: [
        "A new runtime",
        "Static types checked at compile time",
        "A virtual DOM",
        "Automatic garbage collection"
      ],
      answer: 1,
      why: "Types are erased when the code is compiled to JavaScript, so there is no runtime cost."
    },
    {
      q: "What is an interface used for?",
      options: [
        "Describing the shape of an object",
        "Creating a new class at runtime",
        "Declaring a loop",
        "Importing a module"
      ],
      answer: 0,
      why: "An interface is a compile-time contract only — the emitted JavaScript contains nothing for it."
    },
    {
      q: "What does the any type do?",
      options: [
        "Infers the best type automatically",
        "Opts the value out of type checking",
        "Makes the value immutable",
        "Casts the value to a number"
      ],
      answer: 1,
      why: "any disables checking for that value, so it is best used sparingly."
    }
  ],

  /* ---------------- Backend & data ---------------- */
  "Node.js": [
    {
      q: "What is Node.js?",
      options: [
        "A JavaScript runtime built on the V8 engine for server-side code",
        "A browser extension for running scripts",
        "A CSS framework",
        "A relational database"
      ],
      answer: 0,
      why: "Node takes Chrome V8 out of the browser and adds server APIs such as fs and http."
    },
    {
      q: "How do you import a module from a CommonJS .js file?",
      options: ['import x from "./x"', 'require("./x")', '#include "x"', 'using x = "./x"'],
      answer: 1,
      why: "CommonJS uses require() and module.exports; the import syntax belongs to ES modules."
    },
    {
      q: "What is the Node.js event loop responsible for?",
      options: [
        "Compiling JavaScript to machine code",
        "Running non-blocking async work on a single main thread",
        "Managing the database schema",
        "Rendering the user interface"
      ],
      answer: 1,
      why: "It hands I/O to the operating system and runs callbacks when they finish, so one thread can serve many requests."
    }
  ],

  Express: [
    {
      q: "For the route /users/:id, where does the value of id live?",
      options: ["req.query.id", "req.body.id", "req.params.id", "res.locals.id"],
      answer: 2,
      why: "Named :params are captured into req.params; query strings live in req.query."
    },
    {
      q: "How do you register middleware that runs for every request on a path?",
      options: ["app.use(path, fn)", "app.get(path, fn)", "app.listen(path, fn)", "app.route(path, fn)"],
      answer: 0,
      why: "app.use matches all HTTP verbs, while app.get only handles GET."
    },
    {
      q: "Which call sends a JSON response?",
      options: ['res.type("json")', "res.json(obj)", "res.write(obj)", "res.render(obj)"],
      answer: 1,
      why: "res.json serialises the object and sets Content-Type to application/json."
    }
  ],

  MongoDB: [
    {
      q: "How does MongoDB store data?",
      options: [
        "Rows in relational tables",
        "Documents in a JSON-like BSON format",
        "Key-value pairs only",
        "Plain CSV files"
      ],
      answer: 1,
      why: "Collections hold flexible documents, which is why MongoDB is called a document database."
    },
    {
      q: "Which call returns every document matching a filter?",
      options: ["db.coll.findOne({...})", "db.coll.find({...})", "db.coll.count({...})", "db.coll.createIndex({...})"],
      answer: 1,
      why: "find returns a cursor over all matches, while findOne returns just the first document."
    },
    {
      q: "What does adding an index to a field do?",
      options: [
        "Speeds up queries on that field at the cost of storage and slower writes",
        "Encrypts the values in that field",
        "Makes the field required",
        "De-duplicates the collection automatically"
      ],
      answer: 0,
      why: "Indexes trade write cost and disk space for much faster reads."
    }
  ],

  SQL: [
    {
      q: "Which clause filters rows before grouping?",
      options: ["HAVING", "WHERE", "ORDER BY", "LIMIT"],
      answer: 1,
      why: "WHERE filters raw rows; HAVING filters the groups produced by GROUP BY."
    },
    {
      q: "Which join returns only rows with a match in both tables?",
      options: ["LEFT JOIN", "INNER JOIN", "FULL OUTER JOIN", "CROSS JOIN"],
      answer: 1,
      why: "Left and full joins keep unmatched rows padded with NULLs; an inner join drops them."
    },
    {
      q: "Which statement adds new rows to a table?",
      options: ["UPDATE", "INSERT INTO", "ALTER TABLE", "SELECT"],
      answer: 1,
      why: "INSERT adds rows, UPDATE changes existing ones, and ALTER changes the schema itself."
    }
  ],

  "REST APIs": [
    {
      q: "Which HTTP method typically replaces a resource at a known URL?",
      options: ["GET", "PUT", "DELETE", "HEAD"],
      answer: 1,
      why: "PUT is idempotent and replaces the resource, while POST usually creates a new one."
    },
    {
      q: "Which status code means a resource was created?",
      options: ["200", "201", "204", "304"],
      answer: 1,
      why: "201 Created confirms the request made a new resource, often alongside a Location header."
    },
    {
      q: "What does stateless mean in REST?",
      options: [
        "The server keeps no client session between requests",
        "The API has no database",
        "Responses are never cached",
        "Only GET requests are allowed"
      ],
      answer: 0,
      why: "Each request must carry everything needed to handle it, which is what makes horizontal scaling easy."
    }
  ],

  Git: [
    {
      q: "Which command creates a new branch and switches to it?",
      options: ["git branch -d <name>", "git checkout -b <name>", "git merge <name>", "git clone <name>"],
      answer: 1,
      why: "git checkout -b (or the newer git switch -c) creates the branch and moves you onto it in one step."
    },
    {
      q: "What does git pull do?",
      options: [
        "Uploads local commits to the remote",
        "Fetches from the remote and merges into the current branch",
        "Discards local changes",
        "Creates a new repository"
      ],
      answer: 1,
      why: "It is git fetch followed by a merge or rebase into your current branch."
    },
    {
      q: "What causes a merge conflict?",
      options: [
        "Two branches changed the same lines and Git cannot choose automatically",
        "A branch has no commits yet",
        "The repository is missing a remote",
        "A file is larger than 1 MB"
      ],
      answer: 0,
      why: "Git only stops when the same lines diverge; you resolve it by editing the file and committing."
    }
  ],

  Docker: [
    {
      q: "What is a Docker image?",
      options: ["A running process", "A read-only template used to create containers", "A virtual machine", "A network rule"],
      answer: 1,
      why: "The image is the blueprint; a container is a running instance of it."
    },
    {
      q: "How does a container relate to an image?",
      options: [
        "A container is a running instance of an image",
        "An image is a running instance of a container",
        "They are the same thing",
        "A container can hold many images at once"
      ],
      answer: 0,
      why: "You start containers from images, and one image can run many containers."
    },
    {
      q: "Which file defines how an image is built?",
      options: ["docker-compose.yml", "Dockerfile", "package.json", ".dockerignore"],
      answer: 1,
      why: "The Dockerfile holds the build instructions, while a compose file orchestrates several containers."
    }
  ],

  AWS: [
    {
      q: "What is Amazon S3 designed for?",
      options: ["Relational queries", "Object storage for files and blobs", "Running containers", "DNS resolution"],
      answer: 1,
      why: "S3 stores objects inside buckets; RDS is the managed relational option."
    },
    {
      q: "What is EC2?",
      options: ["A managed message queue", "Resizable virtual servers in the cloud", "A static site host", "A data warehouse"],
      answer: 1,
      why: "EC2 instances are virtual machines that you configure and scale yourself."
    },
    {
      q: "What does a VPC provide?",
      options: [
        "An isolated virtual network for your AWS resources",
        "Automatic code deployment",
        "A content delivery network",
        "A NoSQL database"
      ],
      answer: 0,
      why: "Inside a VPC you control subnets, route tables, and security groups."
    }
  ],

  "System Design": [
    {
      q: "What does horizontal scaling mean?",
      options: [
        "Adding more machines or instances to share the load",
        "Upgrading one machine with more CPU and RAM",
        "Compressing the database",
        "Caching responses at the edge"
      ],
      answer: 0,
      why: "Vertical scaling means a bigger machine; horizontal means more of them."
    },
    {
      q: "What is a load balancer for?",
      options: [
        "Encrypting traffic",
        "Distributing incoming requests across several servers",
        "Storing session data",
        "Compiling the application"
      ],
      answer: 1,
      why: "It spreads traffic so no single server is overwhelmed and failed nodes can be skipped."
    },
    {
      q: "Why put a cache in front of a database?",
      options: [
        "To serve frequently requested data faster from a quicker store",
        "To make writes durable",
        "To enforce foreign keys",
        "To reduce disk size"
      ],
      answer: 0,
      why: "Caches trade memory and possible staleness for much lower latency and less database load."
    }
  ],

  /* ---------------- Languages & CS core ---------------- */
  Python: [
    {
      q: "Which literal creates a Python list?",
      options: ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "<1, 2, 3>"],
      answer: 1,
      why: "Square brackets make a list; parentheses make a tuple and braces make a set or dict."
    },
    {
      q: 'What does len("hello") return?',
      options: ["4", "5", "6", "A TypeError"],
      answer: 1,
      why: "len counts characters, and hello has five."
    },
    {
      q: "What is a Python dict?",
      options: [
        "An ordered list of values",
        "A mapping of keys to values with fast lookup by key",
        "A collection of unique values",
        "A fixed-size numeric array"
      ],
      answer: 1,
      why: "Dicts are hash maps — you reach a value through its key, not its position."
    }
  ],

  Java: [
    {
      q: "Which keyword declares a class in Java?",
      options: ["struct", "class", "def", "object"],
      answer: 1,
      why: "Everything in Java lives inside a class, declared with the class keyword."
    },
    {
      q: "What is the JVM?",
      options: [
        "A code editor",
        "The virtual machine that runs compiled Java bytecode",
        "A build tool",
        "A package registry"
      ],
      answer: 1,
      why: "Compiled .class bytecode runs on the JVM, which is why Java is platform independent."
    },
    {
      q: "Which collection allows duplicates and keeps insertion order?",
      options: ["HashSet", "ArrayList", "HashMap", "TreeSet"],
      answer: 1,
      why: "Lists allow duplicates; sets reject them, and maps store key-value pairs."
    }
  ],

  "Data Structures": [
    {
      q: "Which structure gives O(1) average lookup by key?",
      options: ["Sorted array", "Hash map", "Linked list", "Binary search tree"],
      answer: 1,
      why: "Hashing maps a key straight to a bucket, while the others need a search."
    },
    {
      q: "LIFO — last in, first out — describes which structure?",
      options: ["Queue", "Stack", "Heap", "Graph"],
      answer: 1,
      why: "A queue is FIFO, while a stack pushes and pops from the same end."
    },
    {
      q: "What is the main advantage of a linked list over an array?",
      options: [
        "O(1) random access by index",
        "Inserting or removing at a known node without shifting elements",
        "Better CPU cache locality",
        "Less memory per element"
      ],
      answer: 1,
      why: "Arrays give O(1) indexing but shifting elements makes a middle insertion O(n)."
    }
  ],

  Algorithms: [
    {
      q: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
      answer: 1,
      why: "Each comparison halves the search space, and the input must be sorted."
    },
    {
      q: "What is the average time complexity of quicksort?",
      options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
      answer: 1,
      why: "Its worst case is O(n^2) with bad pivots, but on average it is O(n log n) and sorts in place."
    },
    {
      q: "Dynamic programming is most useful when a problem has…",
      options: [
        "Overlapping subproblems and optimal substructure",
        "No repeated work at all",
        "Exactly one valid solution",
        "A single greedy choice"
      ],
      answer: 0,
      why: "Caching the results of repeated subproblems turns exponential brute force into polynomial time."
    }
  ],

  /* ---------------- AI & data ---------------- */
  "Machine Learning": [
    {
      q: "What defines supervised learning?",
      options: [
        "Learning from labelled input-output pairs",
        "Grouping unlabelled data into clusters",
        "Learning by trial and reward",
        "Compressing the dataset"
      ],
      answer: 0,
      why: "The label is the signal the model learns to predict; without labels the task is unsupervised."
    },
    {
      q: "What is the symptom of overfitting?",
      options: [
        "High training accuracy but poor performance on new data",
        "Low accuracy on both training and test data",
        "The model takes too long to train",
        "The dataset is too large to load"
      ],
      answer: 0,
      why: "An overfit model memorises the training set, so it fails to generalise."
    },
    {
      q: "Why split data into train and test sets?",
      options: [
        "To make training faster",
        "To estimate how the model performs on data it has never seen",
        "To reduce the number of features",
        "To balance the classes"
      ],
      answer: 1,
      why: "Scoring on held-out data is the only honest estimate of generalisation."
    }
  ],

  "Deep Learning": [
    {
      q: "What does a single artificial neuron compute?",
      options: [
        "A weighted sum of its inputs passed through an activation function",
        "The average of its inputs",
        "A random sample of its inputs",
        "The maximum of its inputs"
      ],
      answer: 0,
      why: "Weights scale the inputs, the bias shifts them, and the activation adds non-linearity."
    },
    {
      q: "What does backpropagation compute?",
      options: [
        "The final predictions",
        "The gradients of the loss with respect to each weight",
        "The best learning rate",
        "The number of hidden layers"
      ],
      answer: 1,
      why: "Those gradients are what the optimiser uses to nudge the weights downhill."
    },
    {
      q: "Why do neural networks need non-linear activation functions?",
      options: [
        "To speed up matrix multiplication",
        "So the network can learn non-linear relationships",
        "To keep all weights between 0 and 1",
        "To reduce memory usage"
      ],
      answer: 1,
      why: "Without non-linearity, stacked layers collapse into a single linear transformation."
    }
  ],

  TensorFlow: [
    {
      q: "In TensorFlow, what is a tensor?",
      options: [
        "A multi-dimensional array of a single data type",
        "A trained neural network",
        "A configuration file",
        "A type of optimiser"
      ],
      answer: 0,
      why: "Tensors are the data container — scalars, vectors, matrices and higher-rank arrays."
    },
    {
      q: "What does model.fit() do?",
      options: [
        "Builds the layer graph",
        "Trains the model on data for a number of epochs",
        "Saves the model to disk",
        "Scores the model on test data"
      ],
      answer: 1,
      why: "fit runs the training loop; evaluate scores held-out data and predict produces outputs."
    },
    {
      q: "What is Keras inside TensorFlow?",
      options: ["A database driver", "A high-level API for building and training models", "A plotting library", "A deployment server"],
      answer: 1,
      why: "Keras gives concise Sequential and functional APIs on top of the low-level TensorFlow ops."
    }
  ],

  PyTorch: [
    {
      q: "What does calling .backward() on a loss tensor do?",
      options: [
        "Resets the gradients to zero",
        "Computes gradients for all parameters via autograd",
        "Updates the weights",
        "Prints the loss value"
      ],
      answer: 1,
      why: "It populates .grad; you still need optimizer.step() to actually change the weights."
    },
    {
      q: "What is a DataLoader used for?",
      options: [
        "Defining the model architecture",
        "Batching and shuffling the dataset during training",
        "Saving checkpoints",
        "Computing the loss"
      ],
      answer: 1,
      why: "It wraps a Dataset and yields mini-batches, optionally shuffled and using worker processes."
    },
    {
      q: "What does optimizer.step() do?",
      options: [
        "Computes the loss",
        "Updates the parameters using the stored gradients",
        "Clears the gradients",
        "Loads a saved model"
      ],
      answer: 1,
      why: "Gradients have to be cleared separately each iteration with optimizer.zero_grad()."
    }
  ],

  "Scikit-learn": [
    {
      q: "Which class fits an ordinary least-squares regression?",
      options: ["LogisticRegression", "LinearRegression", "KMeans", "RandomForestClassifier"],
      answer: 1,
      why: "LinearRegression predicts a continuous target; LogisticRegression is for classification."
    },
    {
      q: "What does train_test_split return?",
      options: ["Two arrays", "Four arrays: X_train, X_test, y_train, y_test", "A single DataFrame", "A fitted model"],
      answer: 1,
      why: "It splits the features and the labels together so the pairs stay aligned."
    },
    {
      q: "What is the difference between fit and predict?",
      options: [
        "fit learns from data, predict applies what was learned",
        "fit scores the model, predict trains it",
        "They are aliases for the same method",
        "fit only works on test data"
      ],
      answer: 0,
      why: "Call fit once on training data, then predict on anything you want outputs for."
    }
  ],

  Pandas: [
    {
      q: "What is a pandas DataFrame?",
      options: [
        "A one-dimensional labelled array",
        "A two-dimensional table with labelled rows and columns",
        "A dictionary of scalar values",
        "A live SQL connection"
      ],
      answer: 1,
      why: "A DataFrame is a collection of named Series sharing one row index."
    },
    {
      q: "Which method gives a quick summary of column dtypes and non-null counts?",
      options: ["df.head()", "df.info()", "df.describe()", "df.shape"],
      answer: 1,
      why: "info reports dtypes and missing values, while describe gives numeric statistics instead."
    },
    {
      q: "Which expression returns only the rows where age is greater than 30?",
      options: ['df[df["age"] > 30]', 'df.filter(age > 30)', 'df.where("age > 30")', "df.select(age > 30)"],
      answer: 0,
      why: "This is boolean masking — the condition builds a True/False Series that indexes the rows."
    }
  ],

  NumPy: [
    {
      q: "What is a NumPy ndarray?",
      options: [
        "A fixed-size array of one data type in n dimensions",
        "A list that can hold mixed types",
        "A dictionary of arrays",
        "A lazy generator"
      ],
      answer: 0,
      why: "Homogeneous, contiguous memory is exactly why NumPy arrays are compact and fast."
    },
    {
      q: "Why is NumPy usually faster than plain Python lists for maths?",
      options: [
        "It uses multiple threads by default",
        "Operations are vectorised in compiled C over contiguous memory",
        "It stores fewer elements",
        "It caches results on disk"
      ],
      answer: 1,
      why: "Vectorised loops avoid the per-element overhead of the Python interpreter."
    },
    {
      q: "What does np.mean(arr) compute?",
      options: [
        "The middle value after sorting",
        "The arithmetic average of all elements",
        "The most frequent value",
        "The spread of the values"
      ],
      answer: 1,
      why: "np.median gives the middle value and np.std gives the spread."
    }
  ],

  Matplotlib: [
    {
      q: "Which call draws a line chart?",
      options: ["plt.bar()", "plt.plot()", "plt.scatter()", "plt.pie()"],
      answer: 1,
      why: "plot connects points in order, while scatter draws individual markers."
    },
    {
      q: 'What does plt.xlabel("Age") do?',
      options: [
        "Sets the chart title",
        "Sets the label on the x-axis",
        "Renames the x data column",
        "Sets the x-axis limits"
      ],
      answer: 1,
      why: "plt.title sets the heading and plt.xlim sets the range."
    },
    {
      q: "What is a subplot?",
      options: [
        "A grid of separate axes inside one figure",
        "A zoomed-in region of a chart",
        "A saved image file",
        "A legend entry"
      ],
      answer: 0,
      why: "plt.subplots(2, 2) gives a figure with four independent axes to draw on."
    }
  ],

  Seaborn: [
    {
      q: "Seaborn is built on top of which library?",
      options: ["Pandas", "Matplotlib", "NumPy", "Plotly"],
      answer: 1,
      why: "It wraps Matplotlib and adds statistical, dataset-aware defaults."
    },
    {
      q: "Which call plots the distribution of one numeric column?",
      options: [
        'sns.histplot(df["age"])',
        'sns.heatmap(df["age"])',
        'sns.scatterplot(df["age"])',
        'sns.barplot(df["age"])'
      ],
      answer: 0,
      why: "histplot bins the values and shows how often each range occurs."
    },
    {
      q: "What does sns.heatmap() most often visualise?",
      options: [
        "A time series",
        "A colour-coded matrix such as a correlation matrix",
        "A single distribution",
        "A regression line"
      ],
      answer: 1,
      why: "A heatmap maps the value in each row-column cell to a colour."
    }
  ],

  "Data Analysis": [
    {
      q: "What is the median of a dataset?",
      options: [
        "The most frequent value",
        "The middle value once the data is sorted",
        "The arithmetic average",
        "The difference between the largest and smallest values"
      ],
      answer: 1,
      why: "The median resists outliers better than the mean, which is why it suits skewed data."
    },
    {
      q: "What does a correlation of -1 indicate?",
      options: [
        "No relationship",
        "A perfect negative linear relationship",
        "A perfect positive linear relationship",
        "A calculation error"
      ],
      answer: 1,
      why: "As one variable rises the other falls in exact proportion; 0 would mean no linear relationship."
    },
    {
      q: "Why clean data before analysing it?",
      options: [
        "To shrink the file size",
        "Because missing, duplicate or incorrect values distort the results",
        "To make charts render faster",
        "To satisfy the database constraints"
      ],
      answer: 1,
      why: "Garbage in, garbage out — cleaning is what protects the conclusions you draw."
    }
  ],

  /* ---------------- Marketing ---------------- */
  SEO: [
    {
      q: "Which on-page element is the strongest signal of a page's main topic to search engines?",
      options: [
        "The page title element",
        "The meta description",
        "The length of the URL",
        "The number of internal links"
      ],
      answer: 0,
      why: "The title element is weighted most heavily and is also shown as the result's clickable headline."
    },
    {
      q: "What does a robots.txt file do?",
      options: [
        "Blocks a page from ever appearing in search results",
        "Tells crawlers which paths they may or may not fetch",
        "Encrypts the site for HTTPS",
        "Speeds up page load times"
      ],
      answer: 1,
      why: "It controls crawling, not indexing; use a noindex tag to keep a page out of results."
    },
    {
      q: "What is a backlink?",
      options: [
        "A link from another site pointing to yours",
        "A link from your page to an external site",
        "A broken link on your own site",
        "A redirect from an old URL"
      ],
      answer: 0,
      why: "Inbound links from reputable sites act as votes of confidence that lift rankings."
    }
  ],

  "Google Analytics": [
    {
      q: "In Google Analytics 4, what is an event?",
      options: [
        "A snapshot of a page view only",
        "A user interaction such as a click, scroll, or purchase",
        "A scheduled report email",
        "A type of user account"
      ],
      answer: 1,
      why: "GA4 measures everything as events, from automatic page views to custom conversions."
    },
    {
      q: "What does a high bounce rate generally tell you?",
      options: [
        "The number of new users",
        "The share of sessions that ended without meaningful interaction",
        "The average revenue per user",
        "The page load time"
      ],
      answer: 1,
      why: "It flags traffic that arrived and left without engaging, often a sign of mismatched intent."
    },
    {
      q: "What is a conversion in analytics?",
      options: [
        "A visitor leaving the site",
        "A completed goal such as a sign-up or purchase",
        "A change in the site's design",
        "A server error"
      ],
      answer: 1,
      why: "Conversions mark the actions that matter to the business and are tracked as key events."
    }
  ],

  "Content Marketing": [
    {
      q: "What is the core goal of content marketing?",
      options: [
        "To interrupt users with paid ads",
        "To attract and retain an audience by publishing useful content",
        "To increase website server speed",
        "To replace customer support entirely"
      ],
      answer: 1,
      why: "It earns attention by providing value rather than buying it, building trust over time."
    },
    {
      q: "Which metric best shows whether an article actually resonates with readers?",
      options: [
        "Server uptime",
        "Average time on page and scroll depth",
        "The number of words in the post",
        "The colour of the call-to-action button"
      ],
      answer: 1,
      why: "Engagement signals such as time on page show that readers consumed the content."
    },
    {
      q: "What is a content pillar?",
      options: [
        "A broad topic theme that supports many related articles",
        "A paid advertisement format",
        "A website hosting plan",
        "A single viral post"
      ],
      answer: 0,
      why: "Pillars organise your content into clusters so each article reinforces a main theme."
    }
  ],

  "Social Media Marketing": [
    {
      q: "Which approach usually builds the strongest long-term social following?",
      options: [
        "Buying followers in bulk",
        "Consistently posting valuable content that fits each platform",
        "Posting the same ad every hour",
        "Ignoring comments and messages"
      ],
      answer: 1,
      why: "Authentic, platform-appropriate content earns genuine engagement that compounds over time."
    },
    {
      q: "What is a user-generated content strategy?",
      options: [
        "Creating every post in-house",
        "Encouraging customers to create and share content about the brand",
        "Buying advertising space",
        "Scheduling posts automatically"
      ],
      answer: 1,
      why: "User-generated content is trusted more than brand messaging and is cheap to amplify."
    },
    {
      q: "Why does posting time matter on social platforms?",
      options: [
        "It permanently changes the platform's algorithm",
        "Reaching the audience when it is most active increases engagement",
        "It reduces image file size",
        "It guarantees viral reach"
      ],
      answer: 1,
      why: "Timing puts your post in front of more of the audience while they are actually scrolling."
    }
  ],

  Copywriting: [
    {
      q: "What makes a headline effective?",
      options: [
        "Being as long as possible",
        "Clearly promising a specific benefit to the reader",
        "Using as much jargon as possible",
        "Hiding the main point until the end"
      ],
      answer: 1,
      why: "A headline earns the click by telling readers what concrete value they will get."
    },
    {
      q: "What is a call to action?",
      options: [
        "A background image",
        "A prompt telling the reader exactly what to do next",
        "A paragraph of legal text",
        "A customer testimonial"
      ],
      answer: 1,
      why: "Clear, single calls to action remove hesitation and point the reader to the next step."
    },
    {
      q: "Which principle makes sales copy strongest?",
      options: [
        "Starting with the company's history",
        "Leading with the reader's problem and benefit rather than the product's features",
        "Writing in the passive voice throughout",
        "Avoiding any mention of value"
      ],
      answer: 1,
      why: "Copy that speaks to the reader's needs converts better than a list of features."
    }
  ],

  "Email Marketing": [
    {
      q: "What does an email subject line mainly affect?",
      options: [
        "The sender's domain reputation",
        "The open rate",
        "The size of the email",
        "The unsubscribe rate only"
      ],
      answer: 1,
      why: "The subject line is the first thing readers judge and largely decides whether they open."
    },
    {
      q: "What does a high unsubscribe rate often signal?",
      options: [
        "The emails are too short",
        "The messages are irrelevant or too frequent for the audience",
        "The subject line is too personal",
        "The fonts are the wrong colour"
      ],
      answer: 1,
      why: "Relevance and frequency are the usual drivers of people opting out of a list."
    },
    {
      q: "What is list segmentation?",
      options: [
        "Deleting inactive subscribers",
        "Grouping subscribers by traits or behaviour to send more relevant messages",
        "Encrypting the mailing list",
        "Sending one identical email to everyone"
      ],
      answer: 1,
      why: "Segmenting lets you tailor content so each group receives something that matters to them."
    }
  ],

  "Lead Generation": [
    {
      q: "What is a marketing qualified lead?",
      options: [
        "A lead whose engagement suggests they are ready for sales follow-up",
        "Anyone who has ever visited the site",
        "A current paying customer",
        "A competitor's employee"
      ],
      answer: 0,
      why: "Qualified leads have shown enough interest through behaviour to justify passing them to sales."
    },
    {
      q: "Which tactic most directly captures contact details from website visitors?",
      options: [
        "A prominent blog banner",
        "A gated form offering a valuable asset in exchange for details",
        "A live chat pop-up that only says hello",
        "A footer copyright line"
      ],
      answer: 1,
      why: "Offering something valuable behind a form gives visitors a reason to share their details."
    },
    {
      q: "What is lead nurturing?",
      options: [
        "Sending irrelevant mass emails",
        "Building a relationship with leads over time until they are ready to buy",
        "Immediately calling every visitor",
        "Deleting cold leads"
      ],
      answer: 1,
      why: "Nurturing keeps you top of mind and educates prospects until they are ready to convert."
    }
  ],

  "Cold Calling": [
    {
      q: "What is the best way to open a cold call?",
      options: [
        "Read a long script about the company",
        "Quickly state the reason for calling and ask a relevant question",
        "Ask for a decision immediately",
        "Apologise for calling"
      ],
      answer: 1,
      why: "A concise, relevant opening earns the few seconds you need to keep the prospect engaged."
    },
    {
      q: "Why is a discovery question useful early in a call?",
      options: [
        "It fills silence",
        "It uncovers the prospect's needs so you can tailor your pitch",
        "It delays the conversation",
        "It lets you skip the pitch entirely"
      ],
      answer: 1,
      why: "Understanding the prospect's situation lets you present only what is relevant to them."
    },
    {
      q: "How should you handle a firm no?",
      options: [
        "Keep calling back every day",
        "Thank them, leave the door open, and log the outcome",
        "Argue until they agree",
        "Remove them from the list permanently"
      ],
      answer: 1,
      why: "Gracious follow-up preserves the relationship, and logging keeps your pipeline accurate."
    }
  ],

  Salesforce: [
    {
      q: "What is a Lead in Salesforce?",
      options: [
        "A confirmed paying customer",
        "An unqualified prospect who may become an opportunity",
        "A support ticket",
        "A closed-lost deal"
      ],
      answer: 1,
      why: "Leads are pre-qualification records that convert into accounts, contacts, and opportunities."
    },
    {
      q: "What is an Opportunity?",
      options: [
        "A potential sale being tracked through a pipeline",
        "A type of report",
        "A user permission set",
        "A marketing email template"
      ],
      answer: 0,
      why: "Opportunities track deals and their stages, amounts, and expected close dates."
    },
    {
      q: "What does a Salesforce report do?",
      options: [
        "Changes the data in records",
        "Presents records matching your criteria in a table or chart",
        "Sends emails automatically",
        "Backs up the database"
      ],
      answer: 1,
      why: "Reports surface and summarise existing records so you can analyse them without editing data."
    }
  ],

  CRM: [
    {
      q: "What is the main purpose of a CRM?",
      options: [
        "To manage a company's relationships and interactions with customers",
        "To edit images",
        "To host websites",
        "To compile source code"
      ],
      answer: 0,
      why: "A CRM centralises customer data so every team sees the same history and context."
    },
    {
      q: "Why log activities in a CRM?",
      options: [
        "To slow down the sales team",
        "So the whole team can see the customer's history and next steps",
        "To increase the number of fields",
        "To publish them to social media"
      ],
      answer: 1,
      why: "Shared, accurate records prevent duplicate outreach and keep handovers seamless."
    },
    {
      q: "What is a sales pipeline?",
      options: [
        "The stages a prospect moves through from first contact to close",
        "A physical sales office",
        "A type of database backup",
        "A customer support portal"
      ],
      answer: 0,
      why: "The pipeline shows where each prospect stands so you can focus effort where it matters."
    }
  ],

  Negotiation: [
    {
      q: "What is a BATNA in negotiation?",
      options: [
        "The best alternative if the current negotiation fails",
        "A type of contract",
        "The final offer on the table",
        "A negotiation meeting agenda"
      ],
      answer: 0,
      why: "Knowing your best alternative strengthens your position and tells you when to walk away."
    },
    {
      q: "Why is active listening important in a negotiation?",
      options: [
        "It lets you interrupt less often",
        "It reveals the other side's priorities so you can trade value",
        "It speeds up the meeting",
        "It avoids the need to prepare"
      ],
      answer: 1,
      why: "Understanding their interests lets you find trades that create value for both sides."
    },
    {
      q: "What does a win-win outcome mean?",
      options: [
        "One side gets everything it asked for",
        "Both parties reach an agreement that satisfies their core interests",
        "The deal is postponed",
        "No agreement is reached"
      ],
      answer: 1,
      why: "Focusing on interests rather than positions usually produces agreements both sides can honour."
    }
  ],

  Communication: [
    {
      q: "What makes workplace writing most effective?",
      options: [
        "Long paragraphs with complex vocabulary",
        "Clear, concise language focused on the reader's need",
        "Avoiding any structure",
        "Using as many acronyms as possible"
      ],
      answer: 1,
      why: "Clarity and concision let the reader grasp the message quickly and act on it."
    },
    {
      q: "Why is summarising a message back to a colleague useful?",
      options: [
        "It fills time",
        "It confirms you understood the message correctly",
        "It shows off your memory",
        "It ends the conversation"
      ],
      answer: 1,
      why: "A brief recap catches misunderstandings before they turn into costly mistakes."
    },
    {
      q: "What is the best response to critical feedback?",
      options: [
        "Defend yourself immediately",
        "Ask clarifying questions and consider the point before responding",
        "Ignore it completely",
        "Forward it to others"
      ],
      answer: 1,
      why: "Seeking to understand the feedback turns it into something you can act on."
    }
  ],

  "Google Ads": [
    {
      q: "In Google Search ads, what are you bidding on?",
      options: [
        "Keywords that trigger your ad for relevant searches",
        "The colour of your website",
        "Your competitor's revenue",
        "The number of employees you have"
      ],
      answer: 0,
      why: "Ads appear when a user's query matches your chosen keywords and bid."
    },
    {
      q: "What is Quality Score?",
      options: [
        "A rating of how relevant your ads and landing page are to users",
        "The number of impressions",
        "The total ad spend",
        "The size of your budget"
      ],
      answer: 0,
      why: "Higher relevance lowers your cost per click and improves your ad position."
    },
    {
      q: "What does a negative keyword do?",
      options: [
        "Increases your bid",
        "Prevents your ad from showing for irrelevant searches",
        "Deletes your campaign",
        "Adds a competitor's brand"
      ],
      answer: 1,
      why: "Negative keywords block wasted clicks on searches that do not match your offer."
    }
  ],

  "Meta Ads": [
    {
      q: "What does the Meta pixel do?",
      options: [
        "Tracks conversions and builds audiences from website activity",
        "Creates the ad creative automatically",
        "Pays for the campaign",
        "Hosts your landing page"
      ],
      answer: 0,
      why: "The pixel reports on-site actions back to Meta for optimisation and retargeting."
    },
    {
      q: "What is a custom audience?",
      options: [
        "Everyone on the platform",
        "A group built from your own data such as customers or site visitors",
        "A random sample of users",
        "Your personal friends list"
      ],
      answer: 1,
      why: "Custom audiences let you target people who already know your brand."
    },
    {
      q: "What is ad frequency?",
      options: [
        "The average number of times each person sees your ad",
        "The number of ads you create",
        "The daily budget",
        "The size of the image"
      ],
      answer: 0,
      why: "Very high frequency can annoy users, so it is watched alongside reach and results."
    }
  ],

  "A/B Testing": [
    {
      q: "What is the purpose of an A/B test?",
      options: [
        "To compare two variants and see which performs better",
        "To publish both versions to all users",
        "To skip data collection",
        "To redesign the whole site at once"
      ],
      answer: 0,
      why: "Testing one change at a time isolates its effect on the metric you care about."
    },
    {
      q: "Why should only one variable change between variants A and B?",
      options: [
        "To make the test cheaper",
        "So you can attribute any difference to that change",
        "To make both versions identical",
        "To speed up the page"
      ],
      answer: 1,
      why: "Changing several things at once leaves you unable to tell which one caused the result."
    },
    {
      q: "What does statistical significance tell you?",
      options: [
        "The test is complete",
        "The result is unlikely to be due to chance",
        "The variant looks nicer",
        "The sample is too small"
      ],
      answer: 1,
      why: "Significance gives confidence that the observed difference is real rather than random noise."
    }
  ],

  "Budget Management": [
    {
      q: "What is the first step in building a budget?",
      options: [
        "Spending freely",
        "Estimating expected income and fixed costs",
        "Buying new equipment",
        "Hiring more staff"
      ],
      answer: 1,
      why: "Knowing your income and committed costs tells you what is available to allocate."
    },
    {
      q: "What is a variance in budgeting?",
      options: [
        "The difference between planned and actual spending",
        "A type of tax",
        "A budget approval step",
        "A currency conversion"
      ],
      answer: 0,
      why: "Tracking variances early shows where you are over or under plan so you can adjust."
    },
    {
      q: "Why keep a contingency in a budget?",
      options: [
        "To spend it on luxuries",
        "To cover unexpected costs without breaking the plan",
        "To inflate the numbers",
        "To avoid tracking expenses"
      ],
      answer: 1,
      why: "A reserve absorbs surprises so a single unplanned cost does not derail everything."
    }
  ],

  "Content Creation": [
    {
      q: "What should guide a piece of content most?",
      options: [
        "The creator's personal mood",
        "The needs and interests of the target audience",
        "The longest possible length",
        "The most complex vocabulary"
      ],
      answer: 1,
      why: "Content that serves the audience's needs earns attention and engagement."
    },
    {
      q: "Why repurpose a piece of content?",
      options: [
        "To reuse filler",
        "To reach new audiences on other formats and channels",
        "To avoid creating anything new",
        "To delete the original"
      ],
      answer: 1,
      why: "A blog post can become a video, an infographic, or a series of posts, multiplying its reach."
    },
    {
      q: "What is a content calendar for?",
      options: [
        "Storing passwords",
        "Planning and scheduling what you publish and when",
        "Tracking the budget only",
        "Hosting images"
      ],
      answer: 1,
      why: "A calendar keeps publishing consistent and aligned with campaigns and goals."
    }
  ],

  Canva: [
    {
      q: "What is Canva primarily used for?",
      options: [
        "Writing code",
        "Creating graphics and visual designs with templates",
        "Editing large spreadsheets",
        "Hosting websites"
      ],
      answer: 1,
      why: "Canva is a drag-and-drop design tool aimed at quick, on-brand visuals."
    },
    {
      q: "What is a Brand Kit in Canva?",
      options: [
        "A saved set of brand colours, fonts, and logos",
        "A backup of your account",
        "A paid ad campaign",
        "A type of photo filter"
      ],
      answer: 0,
      why: "Storing brand assets keeps every design consistent without re-entering colours and fonts."
    },
    {
      q: "Why export a logo as PNG rather than JPG?",
      options: [
        "PNG files are smaller",
        "PNG supports transparent backgrounds",
        "JPG is always higher quality",
        "PNG cannot be shared"
      ],
      answer: 1,
      why: "PNG keeps transparency so a logo sits cleanly on any background."
    }
  ],

  "Community Management": [
    {
      q: "What is the main job of a community manager?",
      options: [
        "Selling products directly",
        "Fostering engagement and a healthy culture among members",
        "Writing the company's code",
        "Designing the website"
      ],
      answer: 1,
      why: "Community managers nurture relationships and moderation so members feel valued and safe."
    },
    {
      q: "How should a community manager handle a public complaint?",
      options: [
        "Delete it immediately",
        "Acknowledge it, stay calm, and move the details to a private channel",
        "Ignore it",
        "Blame the customer"
      ],
      answer: 1,
      why: "A calm public acknowledgement shows care, while private follow-up resolves the issue."
    },
    {
      q: "Why set community guidelines?",
      options: [
        "To reduce posting",
        "To set clear expectations and keep discussions respectful",
        "To collect personal data",
        "To charge members a fee"
      ],
      answer: 1,
      why: "Guidelines give moderators a fair basis to act and members a clear standard."
    }
  ],

  Analytics: [
    {
      q: "What does a dashboard typically show?",
      options: [
        "Raw database backups",
        "Key metrics visualised so performance can be tracked at a glance",
        "Source code",
        "Email drafts"
      ],
      answer: 1,
      why: "Dashboards surface the metrics that matter so teams can monitor and act quickly."
    },
    {
      q: "What is a KPI?",
      options: [
        "A type of chart",
        "A measurable value that shows how well a goal is being met",
        "A database table",
        "A user permission"
      ],
      answer: 1,
      why: "KPIs focus attention on the measures that actually indicate progress toward an objective."
    },
    {
      q: "Why compare a metric against a benchmark?",
      options: [
        "To make the number look bigger",
        "To judge whether performance is good or bad in context",
        "To slow down reporting",
        "To replace the metric"
      ],
      answer: 1,
      why: "A number alone says little; comparing it to a target or prior period gives it meaning."
    }
  ],

  /* ---------------- Video, editing & writing ---------------- */
  "Video Editing": [
    {
      q: "What is a cut in video editing?",
      options: [
        "A camera movement",
        "An abrupt transition from one clip to the next",
        "A colour correction",
        "A sound effect"
      ],
      answer: 1,
      why: "Cutting joins clips and controls pacing, since it changes what the viewer sees next."
    },
    {
      q: "Why use a J-cut in editing?",
      options: [
        "To make the video louder",
        "To let the next scene's audio start before its picture appears",
        "To add subtitles",
        "To slow the footage down"
      ],
      answer: 1,
      why: "An audio lead-in smooths the transition and draws the viewer into the next scene."
    },
    {
      q: "What does rendering a video do?",
      options: [
        "Deletes the project",
        "Processes the edits into a final playable file",
        "Records new footage",
        "Uploads it to the internet"
      ],
      answer: 1,
      why: "Rendering bakes all edits and effects into one output file ready for sharing."
    }
  ],

  "Adobe Premiere Pro": [
    {
      q: "What is a sequence in Premiere Pro?",
      options: [
        "A collection of clips arranged on a timeline",
        "A type of audio effect",
        "A saved export preset",
        "A colour space"
      ],
      answer: 0,
      why: "The sequence is the timeline workspace where you assemble and edit your clips."
    },
    {
      q: "What does the razor tool do?",
      options: [
        "Adds a transition",
        "Splits a clip at the point you click",
        "Zooms the timeline",
        "Renders the sequence"
      ],
      answer: 1,
      why: "Razor makes a cut so you can trim or rearrange the parts independently."
    },
    {
      q: "What is a proxy in Premiere Pro?",
      options: [
        "A lower-resolution copy used for smooth editing",
        "A final export format",
        "A type of caption",
        "A keyboard shortcut"
      ],
      answer: 0,
      why: "Editing with lightweight proxies keeps playback smooth on high-resolution footage."
    }
  ],

  "After Effects": [
    {
      q: "What is After Effects mainly used for?",
      options: [
        "Cutting long footage",
        "Motion graphics and visual effects compositing",
        "Recording audio",
        "Managing databases"
      ],
      answer: 1,
      why: "It composites layers and animates them over time, which suits effects and title work."
    },
    {
      q: "What does the timeline in After Effects control?",
      options: [
        "The file size of the project",
        "The timing and animation of layers over time",
        "The colour of the interface",
        "The audio hardware"
      ],
      answer: 1,
      why: "Keyframes placed on the timeline animate a layer's properties across time."
    },
    {
      q: "What is a pre-composition?",
      options: [
        "A nested composition used as a single layer",
        "A type of render farm",
        "An export setting",
        "A camera preset"
      ],
      answer: 0,
      why: "Pre-comps group layers so you can treat and animate them as one element."
    }
  ],

  "Motion Graphics": [
    {
      q: "What is the key principle behind smooth motion?",
      options: [
        "Keeping every movement perfectly linear",
        "Using easing so movement accelerates and decelerates naturally",
        "Moving as fast as possible",
        "Avoiding any movement"
      ],
      answer: 1,
      why: "Easing mimics real-world physics and makes animation feel less mechanical."
    },
    {
      q: "What is a keyframe?",
      options: [
        "A still image export",
        "A point that records a property's value at a specific time",
        "A type of font",
        "An audio track"
      ],
      answer: 1,
      why: "Between two keyframes the software interpolates the value to create motion."
    },
    {
      q: "Why is motion graphics useful in a brand video?",
      options: [
        "It replaces the need for content",
        "It explains ideas and reinforces branding clearly",
        "It deletes the footage",
        "It only raises the file size"
      ],
      answer: 1,
      why: "Animated text and shapes convey information and reinforce brand identity concisely."
    }
  ],

  "Color Grading": [
    {
      q: "What is the difference between colour correction and colour grading?",
      options: [
        "They are identical tasks",
        "Correction fixes exposure and white balance; grading sets a creative look",
        "Grading always happens before correction",
        "Correction only applies to audio"
      ],
      answer: 1,
      why: "Correction makes the image technically right, and grading then applies the intended mood."
    },
    {
      q: "What does a LUT do?",
      options: [
        "Records the audio",
        "Maps input colours to output colours to apply a look",
        "Cuts the clip",
        "Adds subtitles"
      ],
      answer: 1,
      why: "A LUT transforms colour values, giving a consistent look across shots quickly."
    },
    {
      q: "Why use waveform or scopes when grading?",
      options: [
        "To play the video",
        "To measure luminance and colour objectively",
        "To add music",
        "To export the file"
      ],
      answer: 1,
      why: "Scopes show accurate levels so your eye is not fooled by the monitor or room."
    }
  ],

  Storytelling: [
    {
      q: "What is the classic three-act structure?",
      options: [
        "Setup, confrontation, resolution",
        "Beginning, middle, ending credits",
        "Hook, ad, outro",
        "Title, body, footnote"
      ],
      answer: 0,
      why: "The three acts establish the situation, build tension, and then resolve it."
    },
    {
      q: "Why does a story need conflict?",
      options: [
        "To pad the length",
        "To create stakes that hold the audience's attention",
        "To confuse the viewer",
        "To justify background music"
      ],
      answer: 1,
      why: "Without tension or a problem to overcome, there is little reason to keep watching."
    },
    {
      q: "What is a hook?",
      options: [
        "The closing credits",
        "An opening that grabs the audience's attention",
        "A type of camera",
        "A background track"
      ],
      answer: 1,
      why: "A strong opening earns the audience's attention for the rest of the story."
    }
  ],

  "Content Writing": [
    {
      q: "What is the most important first step before writing an article?",
      options: [
        "Choosing a font",
        "Understanding the audience and the goal of the piece",
        "Counting the words",
        "Adding images"
      ],
      answer: 1,
      why: "Knowing who you are writing for and why shapes every choice that follows."
    },
    {
      q: "How should you structure web content?",
      options: [
        "As one long, dense paragraph",
        "With clear headings and short, scannable sections",
        "Entirely in bullet points with no context",
        "Without any structure"
      ],
      answer: 1,
      why: "Readers scan online, so headings and short sections help them find what they need."
    },
    {
      q: "Why include a call to action in an article?",
      options: [
        "To lengthen it",
        "To tell the reader the next useful step",
        "To replace the introduction",
        "To add extra keywords"
      ],
      answer: 1,
      why: "A call to action turns a passive reader into someone who takes the action you want."
    }
  ],

  Proofreading: [
    {
      q: "What is the goal of proofreading?",
      options: [
        "Rewriting the whole piece",
        "Catching surface errors such as typos and punctuation",
        "Changing the topic",
        "Adding new research"
      ],
      answer: 1,
      why: "Proofreading is the final pass for small errors, not for large structural changes."
    },
    {
      q: "Why read a document aloud when proofreading?",
      options: [
        "To finish faster",
        "To hear awkward phrasing and missed words the eye skips",
        "To change the layout",
        "To add emphasis"
      ],
      answer: 1,
      why: "Reading aloud slows you down and engages a different sense, catching more mistakes."
    },
    {
      q: "What is a common proofreading pitfall?",
      options: [
        "Reading too slowly",
        "Relying on spellcheck alone and missing wrong-word errors",
        "Using a printed copy",
        "Reading it more than once"
      ],
      answer: 1,
      why: "Spellcheck catches misspellings but not wrong words, so human reading is still needed."
    }
  ],

  Research: [
    {
      q: "What makes a source reliable?",
      options: [
        "It appears first in search results",
        "It is authoritative, current, and cited by others",
        "It has many advertisements",
        "It matches your own opinion"
      ],
      answer: 1,
      why: "Authority, recency, and corroboration are the hallmarks of trustworthy information."
    },
    {
      q: "Why triangulate information from several sources?",
      options: [
        "To lengthen the report",
        "To verify facts and reduce the chance of error",
        "To avoid citing anything",
        "To fill the word count"
      ],
      answer: 1,
      why: "Cross-checking across independent sources catches mistakes and bias."
    },
    {
      q: "What is a primary source?",
      options: [
        "A summary article that discusses other studies",
        "Original data or a first-hand account",
        "A dictionary definition",
        "A social media repost"
      ],
      answer: 1,
      why: "Primary sources are the original evidence rather than someone else's interpretation of it."
    }
  ],

  Grammarly: [
    {
      q: "What does Grammarly mainly do?",
      options: [
        "Design graphics",
        "Check spelling, grammar, and clarity as you write",
        "Host websites",
        "Manage databases"
      ],
      answer: 1,
      why: "Grammarly reviews your writing and suggests corrections and improvements."
    },
    {
      q: "Why should you still review Grammarly's suggestions?",
      options: [
        "They are always wrong",
        "Some suggestions may change your intended meaning or tone",
        "They cost money",
        "They slow down the computer"
      ],
      answer: 1,
      why: "Automated tools can misread context, so the writer should decide what to accept."
    },
    {
      q: "What does a clarity suggestion aim to fix?",
      options: [
        "A misspelled word",
        "Wordy or confusing phrasing",
        "A missing citation",
        "A broken link"
      ],
      answer: 1,
      why: "Clarity suggestions simplify sentences so the reader understands them more easily."
    }
  ],

  Grammar: [
    {
      q: "Which sentence uses correct subject-verb agreement?",
      options: [
        "The list of items are long.",
        "The list of items is long.",
        "The list of items were long.",
        "The list of items been long."
      ],
      answer: 1,
      why: "The subject is the singular list, so it takes the singular verb is."
    },
    {
      q: "What is a comma splice?",
      options: [
        "A missing comma in a list",
        "Two independent clauses joined only by a comma",
        "A comma after a conjunction",
        "An extra comma before a bracket"
      ],
      answer: 1,
      why: "Two full sentences need more than a comma, such as a conjunction or a semicolon."
    },
    {
      q: "When should you use its versus it's?",
      options: [
        "They are fully interchangeable",
        "Its shows possession, while it's means it is",
        "Its means it is, while it's shows possession",
        "Neither is ever correct"
      ],
      answer: 1,
      why: "The apostrophe in it's stands for the missing letters in it is."
    }
  ],

  "Style Guides": [
    {
      q: "What is the purpose of a style guide?",
      options: [
        "To set rules for consistent tone, terminology, and formatting",
        "To list employee salaries",
        "To host images",
        "To schedule meetings"
      ],
      answer: 0,
      why: "A shared guide keeps every writer's output consistent across a brand or publication."
    },
    {
      q: "Why define a preferred spelling or term in a style guide?",
      options: [
        "To confuse readers",
        "To keep usage consistent across a team or publication",
        "To lengthen documents",
        "To replace a dictionary"
      ],
      answer: 1,
      why: "Agreeing on one form avoids the inconsistency that distracts readers."
    },
    {
      q: "Which reference is commonly used for American English style?",
      options: [
        "The Chicago Manual of Style",
        "A cookbook",
        "A phone directory",
        "A road atlas"
      ],
      answer: 0,
      why: "Chicago is a widely used authority for American English editorial style."
    }
  ],

  "Attention to Detail": [
    {
      q: "What does attention to detail mean in practice?",
      options: [
        "Working as quickly as possible",
        "Checking your work carefully to catch small errors",
        "Ignoring minor issues",
        "Doing only the tasks you enjoy"
      ],
      answer: 1,
      why: "Careful checking catches the small mistakes that undermine otherwise good work."
    },
    {
      q: "Why keep a checklist for repetitive tasks?",
      options: [
        "To slow everything down",
        "To consistently catch every required step",
        "To avoid learning the task",
        "To reduce quality"
      ],
      answer: 1,
      why: "A checklist guards against skipped steps when you cannot rely on memory."
    },
    {
      q: "What is a good habit when reviewing your own work?",
      options: [
        "Submit it immediately",
        "Step away and re-check it with fresh eyes",
        "Assume it is perfect",
        "Ask no one for input"
      ],
      answer: 1,
      why: "A break restores focus so you spot errors you missed while close to the work."
    }
  ],

  /* ---------------- Design ---------------- */
  Figma: [
    {
      q: "What is a frame in Figma?",
      options: [
        "A container that defines a size and acts like an artboard",
        "A type of font",
        "A colour palette",
        "A keyboard shortcut"
      ],
      answer: 0,
      why: "Frames bound a design area and can also be nested to create layouts."
    },
    {
      q: "What is a component in Figma?",
      options: [
        "A reusable design element that updates everywhere it is used",
        "A single-use rectangle",
        "A type of export",
        "A comment thread"
      ],
      answer: 0,
      why: "Editing the main component updates every instance, keeping designs consistent."
    },
    {
      q: "What does auto layout do?",
      options: [
        "Locks a layer in place",
        "Arranges layers in a row or column that resizes with content",
        "Converts layers to code",
        "Applies a blur effect"
      ],
      answer: 1,
      why: "Auto layout makes designs responsive to their content and easier to adjust."
    }
  ],

  Wireframing: [
    {
      q: "What is the purpose of a wireframe?",
      options: [
        "To show final colours and images",
        "To plan layout and structure before visual design",
        "To write the front-end code",
        "To test server load"
      ],
      answer: 1,
      why: "Wireframes focus on structure and flow, keeping early feedback about layout rather than styling."
    },
    {
      q: "What is a low-fidelity wireframe?",
      options: [
        "A fully styled mockup",
        "A rough, simple sketch of structure",
        "A finished product",
        "A printed brochure"
      ],
      answer: 1,
      why: "Low-fidelity sketches are quick and cheap, so you can test ideas before polishing."
    },
    {
      q: "Why map user flow in a wireframe?",
      options: [
        "To choose fonts",
        "To see how users move through the screens to complete a task",
        "To add animation",
        "To pick a colour scheme"
      ],
      answer: 1,
      why: "Understanding the path users take helps you spot gaps and friction early."
    }
  ],

  Prototyping: [
    {
      q: "What is an interactive prototype used for?",
      options: [
        "Storing the final assets",
        "Simulating the product so users can test it before development",
        "Writing backend code",
        "Hosting the database"
      ],
      answer: 1,
      why: "Prototypes let you test and refine the experience cheaply before building it."
    },
    {
      q: "What is a hotspot in a prototype?",
      options: [
        "A clickable area that triggers a transition",
        "A warm colour",
        "A type of icon",
        "A saved file"
      ],
      answer: 0,
      why: "Hotspots define where tapping or clicking moves the user to another screen."
    },
    {
      q: "Why test a prototype with real users?",
      options: [
        "To make it look finished",
        "To find usability problems before investing in development",
        "To increase the file size",
        "To replace usability testing"
      ],
      answer: 1,
      why: "Watching real users reveals confusion you can fix while changes are still cheap."
    }
  ],

  "User Research": [
    {
      q: "What is the goal of user research?",
      options: [
        "To confirm the designer's assumptions",
        "To understand users' needs and behaviour to inform design",
        "To sell more ads",
        "To reduce development time only"
      ],
      answer: 1,
      why: "Research grounds decisions in real user needs instead of guesswork."
    },
    {
      q: "What is a qualitative research method?",
      options: [
        "A large-scale survey that produces numbers",
        "In-depth interviews that explore why users behave as they do",
        "A server log",
        "A/B test metrics"
      ],
      answer: 1,
      why: "Qualitative methods capture the reasons and context behind behaviour."
    },
    {
      q: "Why avoid leading questions in an interview?",
      options: [
        "They take too long",
        "They bias answers toward what you want to hear",
        "They are hard to record",
        "They need no consent"
      ],
      answer: 1,
      why: "Neutral questions let participants reveal genuine opinions rather than echo the interviewer."
    }
  ],

  "Design Systems": [
    {
      q: "What is a design system?",
      options: [
        "A single page mockup",
        "A shared library of components, patterns, and guidelines",
        "A type of hosting plan",
        "A research method"
      ],
      answer: 1,
      why: "A design system gives teams reusable, consistent building blocks and rules."
    },
    {
      q: "Why use design tokens?",
      options: [
        "To name sports teams",
        "To store brand values like colour and spacing as reusable variables",
        "To encrypt designs",
        "To increase page weight"
      ],
      answer: 1,
      why: "Tokens centralise style values so changes propagate consistently across products."
    },
    {
      q: "What is the main benefit of a component library?",
      options: [
        "It slows development",
        "It ensures consistency and speeds up building screens",
        "It replaces user research",
        "It removes the need for testing"
      ],
      answer: 1,
      why: "Reusing vetted components keeps the product consistent and saves repeated work."
    }
  ],

  Accessibility: [
    {
      q: "What is the minimum contrast ratio recommended for normal body text under WCAG AA?",
      options: ["3:1", "4.5:1", "2:1", "1.5:1"],
      answer: 1,
      why: "WCAG AA requires a 4.5:1 contrast ratio for normal-sized text to stay readable."
    },
    {
      q: "Why is alternative text important for images?",
      options: [
        "It speeds up loading",
        "It describes images for people who use screen readers",
        "It sets the image dimensions",
        "It adds a border"
      ],
      answer: 1,
      why: "Alternative text conveys the meaning of an image to people who cannot see it."
    },
    {
      q: "What is keyboard accessibility?",
      options: [
        "The ability to use the interface without a mouse",
        "A type of shortcut key",
        "A kind of font",
        "A colour setting"
      ],
      answer: 0,
      why: "Every interactive element should be reachable and operable using only a keyboard."
    }
  ],

  Photoshop: [
    {
      q: "What is a layer in Photoshop?",
      options: [
        "A saved file",
        "A separate level that holds part of the image and can be edited independently",
        "A colour mode",
        "A type of brush"
      ],
      answer: 1,
      why: "Layers let you edit parts of an image separately without affecting the rest."
    },
    {
      q: "What is a layer mask used for?",
      options: [
        "Deleting a layer permanently",
        "Hiding or revealing parts of a layer non-destructively",
        "Changing the canvas size",
        "Adding a filter"
      ],
      answer: 1,
      why: "Masks hide areas without erasing pixels, so the edits remain reversible."
    },
    {
      q: "Which tool selects by tracing an object's edge?",
      options: [
        "The eyedropper",
        "The pen tool",
        "The type tool",
        "The crop tool"
      ],
      answer: 1,
      why: "The pen tool draws precise vector paths for clean, editable selections."
    }
  ],

  Illustrator: [
    {
      q: "What is the main strength of Illustrator?",
      options: [
        "Editing photographs",
        "Creating scalable vector graphics",
        "Managing databases",
        "Editing audio"
      ],
      answer: 1,
      why: "Vector art scales to any size without losing quality, unlike raster images."
    },
    {
      q: "What is a path in Illustrator?",
      options: [
        "A saved preset",
        "A line made of anchor points and segments",
        "A colour swatch",
        "A font family"
      ],
      answer: 1,
      why: "Paths define shapes and can be edited by moving their anchor points."
    },
    {
      q: "Why use a vector format for a logo?",
      options: [
        "Vectors are larger files",
        "Vectors scale cleanly to any size for print or screen",
        "Vectors cannot be edited",
        "Vectors only hold photographs"
      ],
      answer: 1,
      why: "Because vectors are resolution-independent, a logo stays sharp at every size."
    }
  ],

  Typography: [
    {
      q: "What does kerning control?",
      options: [
        "The space between two specific characters",
        "The overall font size",
        "The colour of the text",
        "The spacing between lines"
      ],
      answer: 0,
      why: "Kerning fine-tunes the spacing between a pair of letters for even texture."
    },
    {
      q: "What is leading in typography?",
      options: [
        "The space between lines of text",
        "The space between words",
        "The font weight",
        "The text colour"
      ],
      answer: 0,
      why: "Leading is the vertical distance between baselines and affects readability."
    },
    {
      q: "Why limit the number of typefaces in a design?",
      options: [
        "To save disk space",
        "Too many fonts look cluttered and weaken the hierarchy",
        "To reduce printing cost",
        "To hide the brand"
      ],
      answer: 1,
      why: "A small, consistent type palette keeps a design cohesive and readable."
    }
  ],

  Branding: [
    {
      q: "What is a brand?",
      options: [
        "Just a logo",
        "The overall perception and identity of a company in people's minds",
        "A colour code",
        "A type of advertisement"
      ],
      answer: 1,
      why: "A brand spans voice, values, and experience, not just a visual mark."
    },
    {
      q: "Why is consistency important in branding?",
      options: [
        "It confuses customers",
        "It builds recognition and trust over time",
        "It lowers perceived quality",
        "It hides the company"
      ],
      answer: 1,
      why: "Repeated, consistent signals make a brand easier to recognise and trust."
    },
    {
      q: "What is a brand voice?",
      options: [
        "A spoken slogan",
        "The consistent tone and personality a brand uses in its writing",
        "A type of font",
        "A colour palette"
      ],
      answer: 1,
      why: "A defined voice keeps communications recognisable across every channel."
    }
  ],

  "Layout Design": [
    {
      q: "What is visual hierarchy?",
      options: [
        "Arranging items so the most important draws the eye first",
        "Making everything the same size",
        "Hiding content",
        "Using only one colour"
      ],
      answer: 0,
      why: "Hierarchy guides the viewer through the design in the intended order."
    },
    {
      q: "What does white space do in a layout?",
      options: [
        "Wastes space",
        "Gives content room to breathe and improves focus",
        "Increases the file size",
        "Hides content"
      ],
      answer: 1,
      why: "Generous spacing reduces clutter and helps important elements stand out."
    },
    {
      q: "What is the rule of thirds?",
      options: [
        "Using only three colours",
        "Dividing a layout into a three-by-three grid to place key elements",
        "A three-step workflow",
        "A three-column text rule"
      ],
      answer: 1,
      why: "Placing focal points near the grid intersections creates a balanced composition."
    }
  ],

  /* ---------------- HR & operations ---------------- */
  Sourcing: [
    {
      q: "What is sourcing in recruitment?",
      options: [
        "Interviewing final candidates",
        "Proactively identifying and attracting potential candidates",
        "Writing the offer letter",
        "Onboarding new hires"
      ],
      answer: 1,
      why: "Sourcing is about finding and engaging candidates before they formally apply."
    },
    {
      q: "Which is an effective sourcing channel for a niche technical role?",
      options: [
        "Randomly emailing all current employees",
        "Targeted searches on professional networks and referrals",
        "Posting to unrelated forums",
        "Printing flyers"
      ],
      answer: 1,
      why: "For scarce skills, targeted search and referrals reach people with the right experience."
    },
    {
      q: "Why personalise an outreach message to a passive candidate?",
      options: [
        "To increase the word count",
        "To show genuine interest and improve the reply rate",
        "To hide the role",
        "To avoid describing the job"
      ],
      answer: 1,
      why: "Specific, relevant messages stand out and make candidates more likely to respond."
    }
  ],

  Interviewing: [
    {
      q: "What is a structured interview?",
      options: [
        "A casual chat with no plan",
        "An interview using the same predetermined questions for every candidate",
        "A group interview only",
        "A written test"
      ],
      answer: 1,
      why: "Asking everyone the same questions makes comparisons fairer and more predictive."
    },
    {
      q: "Why use behavioural questions in an interview?",
      options: [
        "They are easier to write",
        "Past behaviour is a good predictor of future performance",
        "They shorten the interview",
        "They avoid any real assessment"
      ],
      answer: 1,
      why: "Asking how someone handled a past situation reveals real skills rather than claims."
    },
    {
      q: "What is a good way to reduce bias in interviews?",
      options: [
        "Deciding before the interview starts",
        "Using a consistent scorecard based on job-relevant criteria",
        "Relying only on first impressions",
        "Asking off-topic personal questions"
      ],
      answer: 1,
      why: "Criteria-based scoring focuses the decision on evidence tied to the role."
    }
  ],

  ATS: [
    {
      q: "What is an Applicant Tracking System?",
      options: [
        "A tool used to manage and filter job applications",
        "A type of social network",
        "A payroll calculator",
        "An email client"
      ],
      answer: 0,
      why: "An ATS stores applications and helps recruiters search, filter, and progress candidates."
    },
    {
      q: "Why should a CV use standard section headings?",
      options: [
        "To look decorative",
        "So an ATS can parse and categorise the information correctly",
        "To hide the experience",
        "To increase the page count"
      ],
      answer: 1,
      why: "Clear, conventional headings help software correctly read and organise your details."
    },
    {
      q: "What does ATS keyword matching typically do?",
      options: [
        "Ranks applications by how well they match the job requirements",
        "Hires candidates automatically",
        "Writes the job description",
        "Pays the salary"
      ],
      answer: 0,
      why: "It surfaces the applications that best align with the role's required skills and terms."
    }
  ],

  Onboarding: [
    {
      q: "What is the main purpose of onboarding?",
      options: [
        "To test new hires",
        "To help new employees become productive and integrated quickly",
        "To delay their start date",
        "To replace training entirely"
      ],
      answer: 1,
      why: "Good onboarding sets expectations, provides context, and speeds up time to productivity."
    },
    {
      q: "Why set clear goals for the first 30 days?",
      options: [
        "To pressure the employee",
        "To give the new hire direction and a way to measure progress",
        "To avoid any feedback",
        "To reduce paperwork"
      ],
      answer: 1,
      why: "Early, specific goals help new hires focus and know what success looks like."
    },
    {
      q: "What most improves a new hire's experience in week one?",
      options: [
        "Silence and no contact",
        "A clear welcome, the needed tools, and a go-to contact",
        "Waiting weeks for account access",
        "Withholding key information"
      ],
      answer: 1,
      why: "Being prepared and having someone to ask makes the first week smooth and welcoming."
    }
  ],

  Excel: [
    {
      q: "Which function adds up values that meet a condition?",
      options: ["SUM", "SUMIF", "CONCAT", "COUNT"],
      answer: 1,
      why: "SUMIF totals only the cells that match the criteria you specify."
    },
    {
      q: "What does VLOOKUP do?",
      options: [
        "Sorts a range of cells",
        "Finds a value in the first column and returns a value from another column in that row",
        "Counts the blank cells",
        "Creates a chart"
      ],
      answer: 1,
      why: "VLOOKUP looks up a key and pulls a related value from the same row."
    },
    {
      q: "What does freezing panes do?",
      options: [
        "Deletes rows",
        "Keeps selected rows or columns visible while scrolling",
        "Locks the file",
        "Hides the formula bar"
      ],
      answer: 1,
      why: "Freezing headers keeps labels visible as you scroll through large tables."
    }
  ],

  "Project Management": [
    {
      q: "What is a project milestone?",
      options: [
        "A significant checkpoint marking progress",
        "A type of task dependency",
        "A budget line",
        "A team meeting"
      ],
      answer: 0,
      why: "Milestones flag key achievements and help track whether the project is on schedule."
    },
    {
      q: "What is the critical path in a project?",
      options: [
        "The shortest list of tasks",
        "The sequence of dependent tasks that determines the project's minimum duration",
        "A type of risk",
        "The total budget"
      ],
      answer: 1,
      why: "A delay on any task on the critical path delays the whole project."
    },
    {
      q: "Why hold a regular stand-up meeting?",
      options: [
        "To write long reports",
        "To quickly share progress, plans, and blockers",
        "To assign blame",
        "To replace all planning"
      ],
      answer: 1,
      why: "Short, frequent check-ins surface blockers early and keep the team aligned."
    }
  ],

  "Process Improvement": [
    {
      q: "What is the goal of process improvement?",
      options: [
        "Adding more steps to a workflow",
        "Making a process more efficient and higher quality",
        "Increasing costs",
        "Hiring more people only"
      ],
      answer: 1,
      why: "Improvement removes waste and errors so outcomes get better with less effort."
    },
    {
      q: "What is a bottleneck in a process?",
      options: [
        "A step that limits the flow of the whole process",
        "A type of report",
        "A meeting room",
        "A budget category"
      ],
      answer: 0,
      why: "Fixing the slowest step raises the throughput of the entire process."
    },
    {
      q: "Why measure a process before changing it?",
      options: [
        "To delay action",
        "To establish a baseline so you can tell whether the change helps",
        "To make it look complex",
        "To avoid involving the team"
      ],
      answer: 1,
      why: "A baseline gives you an objective way to judge whether the change improved things."
    }
  ],

  Documentation: [
    {
      q: "What makes good technical documentation?",
      options: [
        "Long, dense prose",
        "Clear, accurate content structured for the reader's task",
        "Missing steps",
        "Screenshots only"
      ],
      answer: 1,
      why: "Documentation helps readers complete a task, so clarity and accuracy come first."
    },
    {
      q: "Why keep documentation up to date?",
      options: [
        "To increase the file size",
        "Outdated docs mislead users and cause errors",
        "To fill storage",
        "To hide the process"
      ],
      answer: 1,
      why: "Stale documentation is worse than none because it leads people to wrong actions."
    },
    {
      q: "What is a runbook?",
      options: [
        "A type of notebook",
        "A set of documented steps for handling a routine task or incident",
        "A design tool",
        "A marketing plan"
      ],
      answer: 1,
      why: "Runbooks give operators repeatable steps so tasks are handled consistently."
    }
  ],

  /* ---------------- Finance & business intelligence ---------------- */
  "Financial Modelling": [
    {
      q: "What is the purpose of a financial model?",
      options: [
        "To decorate a report",
        "To forecast and analyse a business's financial performance",
        "To host a website",
        "To manage email"
      ],
      answer: 1,
      why: "Models turn assumptions into projections used for planning and decision-making."
    },
    {
      q: "What is a discounted cash flow (DCF) used for?",
      options: [
        "Estimating a value by discounting future cash flows",
        "Calculating payroll tax",
        "Creating a chart",
        "Sorting a list"
      ],
      answer: 0,
      why: "DCF values an asset based on the present value of the cash it is expected to generate."
    },
    {
      q: "Why separate inputs from formulas in a model?",
      options: [
        "To confuse users",
        "So assumptions are easy to find, change, and audit",
        "To reduce accuracy",
        "To hide errors"
      ],
      answer: 1,
      why: "Keeping assumptions in one place makes the model transparent and easy to update."
    }
  ],

  Accounting: [
    {
      q: "What does the accounting equation state?",
      options: [
        "Assets = Liabilities + Equity",
        "Revenue = Expenses",
        "Cash = Profit",
        "Debits = Credits only"
      ],
      answer: 0,
      why: "A company's assets are financed by what it owes plus the owners' equity."
    },
    {
      q: "What is double-entry bookkeeping?",
      options: [
        "Recording each transaction twice by mistake",
        "Recording every transaction as equal debits and credits",
        "Keeping two separate sets of books",
        "Paying every invoice twice"
      ],
      answer: 1,
      why: "Every entry has matching debits and credits, which keeps the books balanced."
    },
    {
      q: "What is the purpose of the balance sheet?",
      options: [
        "To show income over a period",
        "To report assets, liabilities, and equity at a point in time",
        "To list all the employees",
        "To track cash only"
      ],
      answer: 1,
      why: "The balance sheet is a snapshot of what the business owns and owes at a date."
    }
  ],

  "Power BI": [
    {
      q: "What is Power BI used for?",
      options: [
        "Building interactive reports and dashboards from data",
        "Editing video",
        "Sending marketing emails",
        "Compiling source code"
      ],
      answer: 0,
      why: "Power BI connects to data sources and turns them into visual, interactive reports."
    },
    {
      q: "What is a measure in Power BI?",
      options: [
        "A static column of values",
        "A calculation evaluated based on the report's context",
        "A type of chart",
        "A data source"
      ],
      answer: 1,
      why: "Measures such as totals are computed dynamically according to the filters in play."
    },
    {
      q: "What does DAX do in Power BI?",
      options: [
        "Formats the page layout",
        "Provides a formula language for calculations",
        "Connects to printers",
        "Stores the database"
      ],
      answer: 1,
      why: "DAX is the expression language used to create calculated columns and measures."
    }
  ],

  "Requirements Gathering": [
    {
      q: "What is requirements gathering?",
      options: [
        "Writing the final code",
        "Collecting and documenting what a system must do",
        "Testing the software",
        "Designing the logo"
      ],
      answer: 1,
      why: "Clear requirements capture stakeholder needs so the solution can be built correctly."
    },
    {
      q: "What is a functional requirement?",
      options: [
        "A statement of what the system should do",
        "A performance target",
        "A design preference",
        "A budget rule"
      ],
      answer: 0,
      why: "Functional requirements describe behaviour, while non-functional ones cover qualities like performance."
    },
    {
      q: "Why confirm requirements with stakeholders?",
      options: [
        "To delay the project",
        "To make sure the team is building the right thing",
        "To increase the scope",
        "To avoid documentation"
      ],
      answer: 1,
      why: "Sign-off reduces costly rework from building something the stakeholders did not want."
    }
  ],

  Visualization: [
    {
      q: "Which chart type best shows a trend over time?",
      options: ["Pie chart", "Line chart", "Scatter plot", "Table"],
      answer: 1,
      why: "A line chart connects values in sequence, making trends and changes easy to read."
    },
    {
      q: "When is a pie chart a poor choice?",
      options: [
        "When showing parts of one whole with few slices",
        "When comparing many categories or values that are close",
        "When there are only two slices",
        "When illustrating percentages"
      ],
      answer: 1,
      why: "People struggle to compare many similar pie slices, so bars work better there."
    },
    {
      q: "Why label the axes and add a title to a chart?",
      options: [
        "To decorate it",
        "So viewers understand what the data shows without guessing",
        "To increase the file size",
        "To hide the values"
      ],
      answer: 1,
      why: "Labels and titles give context, which is essential for a chart to communicate clearly."
    }
  ],

  Statistics: [
    {
      q: "What does standard deviation measure?",
      options: [
        "The average value",
        "How spread out the values are around the mean",
        "The middle value",
        "The number of observations"
      ],
      answer: 1,
      why: "A large standard deviation means the values are widely spread from the mean."
    },
    {
      q: "What is a p-value?",
      options: [
        "The probability of results at least this extreme if the null hypothesis were true",
        "The average of the sample",
        "The size of the effect",
        "The number of trials"
      ],
      answer: 0,
      why: "A small p-value suggests the observed result would be unlikely under the null hypothesis."
    },
    {
      q: "What is the difference between correlation and causation?",
      options: [
        "They are the same thing",
        "Correlation is an association, while causation means one variable actually causes the other",
        "Causation is always proven by raw data",
        "Correlation always proves causation"
      ],
      answer: 1,
      why: "Two variables can move together without one causing the other, often due to a hidden factor."
    }
  ]
};
