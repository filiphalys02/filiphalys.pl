const CONTENT = {
  // Karta przeglądarki i opis w wyszukiwarce
  meta: {
    title: "Filip Hałys",
    description: "I build AI to discover what’s beyond the horizon."
  },

  name: "Filip Hałys",

  nav: [
    { label: "About me", href: "#o-mnie" },
    { label: "Projects", href: "#projekty" },
    { label: "Contact", href: "#kontakt" }
  ],

  // Górna, główna część strony
  hero: {
    headline: "I build AI to discover what’s beyond the horizon.",
    line: "Data Science, Data Engineering, Artificial Intelligence and more...",
    lead: "This website is for sharing everything worth publishing to better map the future and navigate more effectively towards meaningful goals.",
    actions: [
      { label: "My Projects", href: "#projekty", style: "primary" },
      { label: "Contact", href: "#kontakt", style: "link" }
    ]
  },

  // Napisy przy kursorze na mapie w górnej części strony
  map: {
    elevation: "elevation",
    unit: "m",
    node: "node",
    links: "connections"
  },

  about: {
    title: "About me",
    paragraphs: [
      "In my research work, I focus on developing artificial intelligence and machine learning models across various domains, with a particular interest in geospatial data.",
      "I also have corporate experience as a Data Engineer, designing and implementing data storage and processing systems, developing efficient data models, and building machine learning solutions for advanced mapping and navigation solutions.",
      "Outside of work, I enjoy working on personal projects related to board games, mountains, and pretty much anything that sparks my curiosity and motivation."
    ],
    facts: [
      { label: "Education", text: "Bachelor of Engineering in Geoinformatics - AGH University of Cracow\nMaster in Spatial Data Science - AGH University of Cracow" },
      { label: "Work Experience", text: "1.5 year - BI Analyst (Comarch)\n1.5 year - Spatial Data Engineer (HERE Technologies)" },
      { label: "Technical Skills", text: "Python, R - Data processing, automation and modeling\nData Engineering - Databases, SQL, ETL/ELT\nAI/ML Modeling - Machine Learning, Deep Learning\nCloud infrastructure - Azure, AWS\nVersion Control - Git\nProgramming - Basics of Java, C#, C++\nData Analysis & Visualization - Dashboards, reporting\nTechnical Documentation Creation\nProject management - Jira, scrum, agile\nWeb techniques - HTML, CSS, JavaScript" }
    ]
  },

  projects: {
    title: "Projects",
    intro: "In this section, you'll find projects I've successfully delivered, as well as those I'm actively working on - ranging from scientific research and technical experiments to more casual, passion-driven projects.",
    items: [
      {
        year: "2026",
        title: "Board Games AI",
        description: "A repository of various 1:1 board games (Take It Easy, Rummikub, Nine Men's Morris, Azul, and more to come...). Each game features artificial neural networks that I trained using the PyTorch library (Python). Their goal is to maximize the number of wins, games played or points scored (depending on the game), with the ultimate objective of defeating human players as often as possible. All available neural networks were trained without being provided with any information about the optimal moves to make at any given point in the game. Additionally, each game comes with a GUI developed with the help of AI, as the GUI itself was not the main focus of the project, but rather an additional feature.",
        tags: ["Python", "Deep Learning", "PyTorch", "Board Games", "Neural Networks"],
        slug: "Board-Games-AI",
        theme: "board",
        details: {
          overviewTitle: "About the project",
          overview: "A repository of various 1:1 board games (Take It Easy, Rummikub, Nine Men's Morris, Azul, and more to come...). Each game features artificial neural networks that I trained using the PyTorch library (Python). Their goal is to maximize the number of wins, games played or points scored (depending on the game), with the ultimate objective of defeating human players as often as possible. All available neural networks were trained without being provided with any information about the optimal moves to make at any given point in the game. Additionally, each game comes with a GUI developed with the help of AI, as the GUI itself was not the main focus of the project, but rather an additional feature.",
          scopeTitle: "Scope",
          scope: `Each game consists of: 
                  - implemented game rules and mechanics (primarily using the NumPy library), 
                  - a pre-trained neural network designed to maximize performance (trained models are publicly available in the repository, while the training code remains private), 
                  - two language versions: English and Polish, 
                  - a game rules button linking to the relevant Wikipedia article, 
                  - a simple GUI developed with the help of Claude AI.`,
          technologiesTitle: "Technologies",
          technologies: ["Python", "Deep Learning", "PyTorch", "Board Games", "Neural Network"]
        },
        repoUrl: "https://github.com/filiphalys02/Board-Games-AI",
        appUrl: "https://filiphalys02.github.io/Board-Games-AI/"
      },
      {
        year: "2025-2026",
        title: "ETA System for Ambulances",
        description: "My Master Thesis. An XGBoost model for predicting ambulance travel times along individual edges of a road network graph, trained on GPS data map-matched using an HMM (Hidden Markov Model) algorithm. The model is used to assign travel-time costs to graph edges, which are then used by Dijkstra's algorithm for route planning and ETA estimation. One training sample represents one ambulance traversing one edge of the road network graph. The final output includes statistics and visualizations comparing actual and predicted travel times and trajectories. The entire pipeline operates on the full dataset of emergency calls. Map-matching, feature engineering, model training, routing, and evaluation are all performed using the complete set of available data.",
        tags: ["Python", "XGBoost", "Grpahs", "Machine Learning"],
        slug: "interfejs-online",
        theme: "eta-ambulances",
        details: {
          overviewTitle: "About the project",
          overview: "My Master Thesis. An XGBoost model for predicting ambulance travel times along individual edges of a road network graph, trained on GPS data map-matched using an HMM (Hidden Markov Model) algorithm. The model is used to assign travel-time costs to graph edges, which are then used by Dijkstra's algorithm for route planning and ETA estimation. One training sample represents one ambulance traversing one edge of the road network graph. The final output includes statistics and visualizations comparing actual and predicted travel times and trajectories. The entire pipeline operates on the full dataset of emergency calls. Map-matching, feature engineering, model training, routing, and evaluation are all performed using the complete set of available data.",
          scopeTitle: "Scope",
          scope: `- Data processing: Cleans and processes road network, emergency call and GPS data covering 2021–2023.
                  - Map-matching: Uses an HMM (Hidden Markov Model) and the Viterbi algorithm to match GPS trajectories to a directed road network.
                  - Travel time prediction: Trains an XGBoost model to predict the time needed to traverse individual road network edges. Each training sample represents one ambulance passing through one edge.
                  - Route optimization: Uses predicted edge travel times as costs in Dijkstra's algorithm to calculate optimal routes and estimated arrival times (ETA).
                  - Evaluation: Compares actual and predicted travel times and routes, generating statistical reports, metrics and visualizations.
                  The entire pipeline processes the full dataset rather than a sample. It involves hundreds of millions of GPS points and requires substantial computational resources, several hours of processing and approximately 60 GB of database storage, plus additional space for outputs`,
          technologiesTitle: "Technologies",
          technologies: ["Python", "XGBoost", "Grpahs", "Machine Learning"]
        },
        repoUrl: "https://github.com/filiphalys02/ambulance-arrival-times-analysis",
        appUrl: ""
      },
      {
        year: "2024-2025",
        title: "Data Mining Python Package",
        description: "My Bachelor Thesis: Python package for optimizing processes of tabular data analysis, regression and classification modeling using AI.",
        tags: ["Python", "Regression", "Classification", "Data Mining"],
        slug: "DataMining-Python-Package",
        theme: "map",
        details: {
          overviewTitle: "About the project",
          overview: "My Bachelor Thesis: Python package for optimizing processes of tabular data analysis, regression and classification modeling using AI.",
          scopeTitle: "Scope",
          scope: "The package focuses on the automated creation, training, and optimization of machine learning models for both classification and regression tasks. It simplifies the modelling process by providing dedicated tools that automatically build and optimize candidate models based on the input dataset. The package allows users to compare different modelling approaches, evaluate their performance, and identify the best-performing model for a given problem. Its main objective is to automate the machine learning workflow, reducing the need for manual model implementation, configuration and selection.",
          technologiesTitle: "Technologies",
          technologies: ["Python", "Regression", "Classification", "Data Mining"]
        },
        repoUrl: "https://github.com/filiphalys02/datamining-python-package",
        appUrl: ""
      }
    ],
    cardLinkLabel: "Project details →",
    cardAriaLabel: "Open project:",
    pageLabels: {
      allProjects: "Wszystkie projekty",
      back: "<- Back to projects",
      repository: "GitHub",
      application: "Open App",
      notFoundTitle: "Project not found",
      notFoundText: "Return to the main page and select one of the available projects."
    }
  },

  contact: {
    title: "Contact",
    text: "Feel free to contact me via my social media channels or by email.",
    links: [
      { label: "filiphalys.pl@gmail.com", url: "mailto:filiphalys.pl@gmail.com" },
      { label: "GitHub", url: "https://github.com/filiphalys02" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/filip-halys/" }
    ]
  },

  footer: "© 2026 Filip Hałys"
};
