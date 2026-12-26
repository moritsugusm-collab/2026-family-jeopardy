
/* =================================
   JEOPARDY QUESTIONS
================================= */

// ROUND 1 CATEGORIES

const round1Categories = [
  "What Day",
  "What is That",
  "Movie Months",
  "World Events",
  "Sports 2nd Place"
];


// ROUND 2 CATEGORIES

const round2Categories = [
  "Hockey",
  "What Year?",
  "Game Challenge",
  "Billboard Odd 100",
  "Dragon Type Pokemon"
];


// Current categories

let categories = round1Categories;

/*
Each question uses this format:

[
  "Question",
  "Answer",
  "Question image (optional)",
  "Answer image (optional)"
]

Image paths are relative to.
*/

// ROUND 1

const round1Questions = [

  [
    ["What day was Thanksgiving at Bachan’s?", "October 11"],
    ["What day was Moritsugu Baseball in 2026?", "August 9"],
    ["What day was my grad party?", "June 19"],
    ["What day was the Japanese Canadian Monument Opening Ceremony?", "October 3"],
    ["What day did Sue and Nicole visit the Big Nickel?", "Sepember 2"]
  ],

  [
    ["What is this?", "Santa Photo"],
    ["Who is this?", "Steve (smiling)"],
    ["What is this?", "Blind Hockey"],
    ["What is this?", "Telestrations"],
    ["What is this?", "Kagami Mochi (mochi snowman also acceptable)"]
  ],

  [
    ["What month did Avengers: Doomsday release?", "December (18th)"],
    ["What month did The Odyssey release?", "July (17th)"],
    ["What month did Toy Story 5 release?", "June (19th)"],
    ["What month did Project Hail Mary release?", "March (20th)"],
    ["What month did Coyote vs Acme release?", "August (28th)"]
  ],

   
  [
    ["Which football player married Taylor Swift this July?", "Travis Kelce"],
    ["Which Canadian astronaut circled the moon in April?", "Jeremy Hansen"],
    ["Who is the current pope?", "Pope Leo XIV"],
    ["Two of these natural disasters struck Venuzuela in June", "Earthquakes"],
    ["What country adopted the Euro in 2026?", "Bulgaria"]
  ],

  [
    ["Which team lost the Super Bowl?", "New England Patriots"],
    ["Which country placed second at the 2026 Winter Olympics?", "United States"],
    ["Who did the Milwaukee Brewers defeat in October to win the 2026 World Series?", "Tampa Bay Rays"],
    ["Which team did the New York Knicks defeat in the 2026 NBA playoffs?", "San Antonio Spurs"],
    ["Which team lost to the Golden State Valkyries in the 2026 WNBA playoff finals?", "Atlanta Dream"]
  ]

];


// ROUND 2 - DOUBLE JEOPARDY

const round2Questions = [

  [
    ["Who won the 2026 PWHL playoffs?", "Montreal Victorie"],
    ["Who went first overall in the 2026 NHL draft?", "Gavin McKenna"],
    ["What team is currently last in the NHL Metropolitan Division?", "Pittsburgh Penguins"],
    ["What team won the 2025-2026 President's Trophy?", "Colorado Avalanche"],
    ["Who scored the overtime goal in the 2026 Olympic Women's Gold Medal Game?", "Megan Keller"]
  ],

  [
    ["What year was the first Santa Pic taken?", "1966","","images/steveeee.jpg"],
   ["What year was Willa born?", "2017"],
   ["What year was YouTube created?", "2005"],
    ["What year did we do an escape room at Casa Loma?", "2022","","images/PXL_20220711_011528571.jpg"],
    ["What year was the first Muppets Show episode released?", "1976"]
  ],

  [
    ["Solve a Wordle", "-"],
    ["Solve a Mini Crossword", "-"],
    ["Solve a Connections", "-"],
    ["Solve a Mini Crossword in under 35 seconds", "-"],
    ["Where's Waldo?", "-"]
  ],

  [
    ["Stateside (Pinkpantheress and Zara Larsson) \n expectations (Olivia Rodrigo ft Chappel Roan) \n When Did You Get Hot (Sabrina Carpenter) \n The Fate of Ophelia (Taylor Swift)", "expectations (Olivia Rodrigo and Chappel Roan)"],
    ["Last Christmas (Wham!) \n Snowman (Sia) \n The Christmas Song (Merry Christmas to You) (Nat King Cole) \n Santa Tell Me (Ariana Grande)", "Snowman (Sia)"],
    ["Animal (KATSEYE) \n Lush Life (Zara Larsson) \n Swim (BTS) \n Change My Mind (Riley Green)", "Animal (Katseye)"],
    ["Hit the Wall (Gracie Abrams) \n So Easy (To Fall in Love) (Olivia Dean) \n Click Clack Symphony (RAYE) \n Tit For Tat (Tate McRae)", "Click Clack Symphony (RAYE)"],
    ["I Had Some Help (Post Malone & Morgan Wallen) \n Boston (Stella Lefty) \n Days Like These (Luke Combs) \n Brunette (Tucker Wetmore)", "I Had Some Help (Post Malone & Morgan Wallen)"]
  ],

  [
    ["Stoutland", "No", "images/stoutland.jpg"],
    ["Hydreigon", "Yes", "images/hydreigon.jpg"],
    ["Goodra", "Yes", "images/godra.png"],
    ["Charizard", "No", "images/charizard.png"],
    ["Applin", "Yes", "images/applin.png"]
  ]

];

const finalJeopardy = {
  category: "Famous Landmarks",

  question: "Which famous landmark was gifted to the United States by France?",

  answer: "The Statue of Liberty",

  questionImage: "",

  answerImage: ""
};


/* =================================
   GAME VARIABLES
================================= */

let currentRound = 1;

let currentQuestions = round1Questions;

let currentValue = 0;

let currentQuestion = null;

let scores = [0, 0, 0];

let selectedTeam = null;


/* =================================
   BOARD CREATION
================================= */

const board = document.getElementById("board");

function buildBoard() {

  board.innerHTML = "";

  // Category headings

  categories.forEach(category => {

    const heading = document.createElement("div");

    heading.className = "category";

    heading.textContent = category;

    board.appendChild(heading);

  });


  // Question tiles

  for (let row = 0; row < 5; row++) {

    for (let col = 0; col < 5; col++) {

      const tile = document.createElement("div");

      tile.className = "tile";

      tile.textContent =
        "$" + ((row + 1) * 100 * currentRound);

      tile.onclick = () => {

        openQuestion(col, row, tile);

      };

      board.appendChild(tile);

    }

  }

}


/* =================================
   OPEN QUESTION
================================= */

function openQuestion(category, row, tile) {

  if (tile.classList.contains("used")) return;

  currentValue = (row + 1) * 100 * currentRound;

  currentQuestion = tile;

  const data = currentQuestions[category][row];

  document.getElementById("category").textContent =
    categories[category] + " - $" + currentValue;

  document.getElementById("question").textContent = data[0];

  // Question image

  const questionImage =
    document.getElementById("questionImage");

  if (data[2]) {

    questionImage.src = data[2];

    questionImage.style.display = "block";

  } else {

    questionImage.style.display = "none";

    questionImage.removeAttribute("src");

  }

  // Answer text

  document.getElementById("answer").textContent = data[1];

  document.getElementById("answer").style.display = "none";

  // Answer image

  const answerImage =
    document.getElementById("answerImage");

  if (data[3]) {

    answerImage.src = data[3];

    answerImage.style.display = "none";

  } else {

    answerImage.style.display = "none";

    answerImage.removeAttribute("src");

  }

   // Update team names on scoring buttons
   
   for (let i = 1; i <= 3; i++) {
   
     document.getElementById("questionTeam" + i).textContent =
       document.getElementById("team" + i + "Name").value ||
       "Team " + i;
   
   }
   
  // Show question screen

  board.style.display = "none";

  document.getElementById("questionBox").classList.remove("hidden");

}


/* =================================
   REVEAL ANSWER
================================= */

function showAnswer() {

  document.getElementById("answer").style.display = "block";

  const answerImage =
    document.getElementById("answerImage");

  if (answerImage.getAttribute("src")) {

    answerImage.style.display = "block";

  }

}


/* =================================
   SCOREKEEPING
================================= */

function score(team, result) {

  scores[team - 1] += currentValue * result;

  updateScores();

}

function adjustScore(team, amount) {

  scores[team - 1] += amount;

  updateScores();

}

function updateScores() {

  for (let i = 1; i <= 3; i++) {

    document.getElementById("score" + i).textContent =
      "$" + scores[i - 1];

    const finalScore = document.getElementById("finalScore" + i);

    if (finalScore) {
      finalScore.textContent = "$" + scores[i - 1];
    }

  }

}


/* =================================
   CLOSE QUESTION
================================= */


function closeQuestion() {

  currentQuestion.classList.add("used");

  document.getElementById("questionBox").classList.add("hidden");

  const remaining =
    document.querySelectorAll("#board .tile:not(.used)");

  if (remaining.length === 0) {

    if (currentRound === 1) {

      showRoundTransition();

    } else {

      startFinalJeopardy();

    }

  } else {

    board.style.display = "grid";

  }

}



/* =================================
   ROUND 2 TRANSITION
================================= */

function showRoundTransition() {

  board.style.display = "none";

  document.getElementById("roundTransition")
    .classList.remove("hidden");

}

function startRound2() {

  currentRound = 2;

  currentQuestions = round2Questions;

   categories = round2Categories;

  document.getElementById("roundTransition")
    .classList.add("hidden");

  document.getElementById("roundTitle").textContent =
    "DOUBLE JEOPARDY - ROUND 2";

  buildBoard();

  board.style.display = "grid";

}


/* =================================
   FINAL JEOPARDY
================================= */

let finalStep = 1;


// Start Final Jeopardy after Round 2

function startFinalJeopardy() {

  board.style.display = "none";

  document.getElementById("roundTitle").textContent =
    "FINAL JEOPARDY";

  // Show team names and scores on answer screen

  document.getElementById("finalJeopardy")
    .classList.remove("hidden");

  finalStep = 1;

  showFinalStep();

}


// Display the current Final Jeopardy screen

function showFinalStep() {

  // Hide all Final Jeopardy steps
  for (let i = 1; i <= 4; i++) {

    document.getElementById("finalStep" + i)
      .classList.add("hidden");

  }

  // Show the current step
  document.getElementById("finalStep" + finalStep)
    .classList.remove("hidden");

  // Update team names
  for (let i = 1; i <= 3; i++) {

    document.getElementById("finalTeam" + i + "Name").textContent =
      document.getElementById("team" + i + "Name").value ||
      "Team " + i;

  }


  // Fill in the category

  document.getElementById("finalCategory").textContent =
    finalJeopardy.category;


  // Fill in the question

  document.getElementById("finalQuestionText").textContent =
    finalJeopardy.question;


  // Fill in the answer

  document.getElementById("finalAnswer").textContent =
    finalJeopardy.answer;


  // Optional images

  const qImage =
    document.getElementById("finalQuestionImage");

  const aImage =
    document.getElementById("finalAnswerImage");

  qImage.style.display = "none";
  aImage.style.display = "none";

  if (finalJeopardy.questionImage) {

    qImage.src = finalJeopardy.questionImage;
    qImage.style.display = "block";

  }

  if (finalJeopardy.answerImage) {

    aImage.src = finalJeopardy.answerImage;
    aImage.style.display = "block";

  }

}


// Move to the next screen

function nextFinalStep() {

  if (finalStep < 4) {

    finalStep++;

    showFinalStep();

  }

}



/* =================================
   FINISH GAME
================================= */

function finishGame() {

  document.getElementById("finalJeopardy")
    .classList.add("hidden");

  document.getElementById("gameComplete")
    .classList.remove("hidden");

  const names = [];

  for (let i = 1; i <= 3; i++) {

    names.push(
      document.getElementById("team" + i + "Name").value ||
      "Team " + i
    );

  }

  document.getElementById("finalScores").textContent =
    names.map((name, i) =>
      name + ": $" + scores[i]
    ).join(" | ");

  const highestScore = Math.max(...scores);

  const winners = names.filter((name, i) =>
    scores[i] === highestScore
  );

  document.getElementById("winner").textContent =
    winners.length === 1
      ? winners[0] + " WINS!"
      : "IT'S A TIE: " + winners.join(", ") + "!";

}


/* =================================
   START GAME
================================= */

buildBoard();

updateScores();
