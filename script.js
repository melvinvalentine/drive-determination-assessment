/* ========================================
   WHAT DRIVES YOU?
   Foundation I: Drive & Determination
======================================== */


/* ========================================
   INDEX PAGE
======================================== */

const welcomeScreen =
    document.getElementById("welcomeScreen");

const directionsScreen =
    document.getElementById("directionsScreen");

const beginButton =
    document.getElementById("beginButton");

const backButton =
    document.getElementById("backButton");

const startButton =
    document.getElementById("startButton");

const userNameInput =
    document.getElementById("userName");

const nameError =
    document.getElementById("nameError");


if (welcomeScreen) {

    beginButton.addEventListener(
        "click",
        function () {

            welcomeScreen.classList.add(
                "hidden"
            );

            directionsScreen.classList.remove(
                "hidden"
            );

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );


    backButton.addEventListener(
        "click",
        function () {

            directionsScreen.classList.add(
                "hidden"
            );

            welcomeScreen.classList.remove(
                "hidden"
            );

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );


    startButton.addEventListener(
        "click",
        function () {

            const userName =
                userNameInput.value.trim();

            if (userName === "") {

                nameError.classList.remove(
                    "hidden"
                );

                userNameInput.focus();

                return;
            }

            nameError.classList.add(
                "hidden"
            );

            localStorage.setItem(
                "userName",
                userName
            );

            localStorage.removeItem(
                "driveDeterminationAnswers"
            );

            window.location.href =
                "assessment.html";

        }
    );

}


/* ========================================
   ASSESSMENT QUESTIONS
======================================== */

const questions = [

    "I felt a sense of contact with people who care for me, and whom I care for.",

    "I was successful completing difficult tasks and projects.",

    "I was free to do things my own way.",

    "I was lonely.",

    "I experienced some kind of failure, or was unable to do well at something.",

    "I had a lot of pressures I could do without.",

    "I felt close and connected with other people who are important to me.",

    "I took on and mastered hard challenges.",

    "My choices expressed my “true self.”",

    "I felt unappreciated by one or more important people.",

    "I did something stupid that made me feel incompetent.",

    "There were people telling me what I had to do.",

    "I felt a strong sense of intimacy with the people I spent time with.",

    "I did well even at the hard things.",

    "I was really doing what interests me.",

    "I had disagreements or conflicts with people I usually get along with.",

    "I struggled doing something I should be good at.",

    "I had to do things against my will."

];


/* ========================================
   SCORING KEY
======================================== */

const reverseScoredQuestions = [
    4, 5, 6, 10, 11, 12, 16, 17, 18
];

const relatednessQuestions = [
    1, 4, 7, 10, 13, 16
];

const competenceQuestions = [
    2, 5, 8, 11, 14, 17
];

const autonomyQuestions = [
    3, 6, 9, 12, 15, 18
];


/* ========================================
   ASSESSMENT PAGE
======================================== */

const questionText =
    document.getElementById("questionText");


if (questionText) {

    const assessmentScreen =
        document.getElementById(
            "assessmentScreen"
        );

    const resultsScreen =
        document.getElementById(
            "resultsScreen"
        );

    const learnerName =
        document.getElementById(
            "learnerName"
        );

    const questionCounter =
        document.getElementById(
            "questionCounter"
        );

    const progressPercent =
        document.getElementById(
            "progressPercent"
        );

    const progressFill =
        document.getElementById(
            "progressFill"
        );

    const progressTrack =
        document.getElementById(
            "progressTrack"
        );

    const answerChoices =
        document.querySelectorAll(
            ".answer-choice"
        );

    const answerError =
        document.getElementById(
            "answerError"
        );

    const previousButton =
        document.getElementById(
            "previousButton"
        );

    const nextButton =
        document.getElementById(
            "nextButton"
        );

    const retakeButton =
        document.getElementById(
            "retakeButton"
        );

    const printButton =
        document.getElementById(
            "printButton"
        );


    /* ========================================
       Learner Name
    ======================================== */

    const storedName =
        localStorage.getItem(
            "userName"
        ) || "Learner";

    learnerName.textContent =
        `Hi, ${storedName}`;


    /* ========================================
       Assessment State
    ======================================== */

    let currentQuestion = 0;

    let answers =
        new Array(
            questions.length
        ).fill(null);


    const savedAnswers =
        localStorage.getItem(
            "driveDeterminationAnswers"
        );


    if (savedAnswers) {

        answers =
            JSON.parse(savedAnswers);

    }


    /* ========================================
       Display Question
    ======================================== */

    function displayQuestion() {

        questionText.textContent =
            questions[currentQuestion];


        questionCounter.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;


        const percent =
            Math.round(
                (
                    (currentQuestion + 1)
                    /
                    questions.length
                ) * 100
            );


        progressPercent.textContent =
            `${percent}%`;


        progressFill.style.width =
            `${percent}%`;


        progressTrack.setAttribute(
            "aria-valuenow",
            percent
        );


        answerChoices.forEach(
            function (choice) {

                choice.classList.remove(
                    "selected"
                );

                choice.setAttribute(
                    "aria-checked",
                    "false"
                );

            }
        );


        const currentAnswer =
            answers[currentQuestion];


        if (currentAnswer !== null) {

            const selectedChoice =
                document.querySelector(
                    `.answer-choice[data-value="${currentAnswer}"]`
                );


            if (selectedChoice) {

                selectedChoice.classList.add(
                    "selected"
                );

                selectedChoice.setAttribute(
                    "aria-checked",
                    "true"
                );

            }

        }


        answerError.classList.add(
            "hidden"
        );


        if (
            currentQuestion ===
            questions.length - 1
        ) {

            nextButton.textContent =
                "Complete Reflection";

        } else {

            nextButton.textContent =
                "Next";

        }


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* ========================================
       Select Answer
    ======================================== */

    answerChoices.forEach(
        function (choice) {

            choice.addEventListener(
                "click",
                function () {

                    answerChoices.forEach(
                        function (item) {

                            item.classList.remove(
                                "selected"
                            );

                            item.setAttribute(
                                "aria-checked",
                                "false"
                            );

                        }
                    );


                    choice.classList.add(
                        "selected"
                    );

                    choice.setAttribute(
                        "aria-checked",
                        "true"
                    );


                    const selectedValue =
                        Number(
                            choice.dataset.value
                        );


                    answers[currentQuestion] =
                        selectedValue;


                    localStorage.setItem(
                        "driveDeterminationAnswers",
                        JSON.stringify(
                            answers
                        )
                    );


                    answerError.classList.add(
                        "hidden"
                    );

                }
            );

        }
    );


    /* ========================================
       Reverse Score
    ======================================== */

    function getScoredValue(
        questionNumber,
        originalValue
    ) {

        if (
            reverseScoredQuestions.includes(
                questionNumber
            )
        ) {

            return 6 - originalValue;

        }

        return originalValue;

    }


    /* ========================================
       Calculate Scale
    ======================================== */

    function calculateScale(
        questionNumbers
    ) {

        let total = 0;


        questionNumbers.forEach(
            function (questionNumber) {

                const originalValue =
                    answers[
                        questionNumber - 1
                    ];


                const scoredValue =
                    getScoredValue(
                        questionNumber,
                        originalValue
                    );


                total += scoredValue;

            }
        );


        return total;

    }


    /* ========================================
       Meter Percentage
    ======================================== */

    function scoreToPercent(score) {

        const minimumScore = 6;
        const maximumScore = 30;


        const percent =
            (
                (score - minimumScore)
                /
                (
                    maximumScore -
                    minimumScore
                )
            ) * 100;


        return Math.max(
            0,
            Math.min(
                100,
                percent
            )
        );

    }


    /* ========================================
       Show Results
    ======================================== */

    function showResults() {

        const autonomyScore =
            calculateScale(
                autonomyQuestions
            );

        const competenceScore =
            calculateScale(
                competenceQuestions
            );

        const relatednessScore =
            calculateScale(
                relatednessQuestions
            );


        document.getElementById(
            "resultsName"
        ).textContent =
            storedName;


        document.getElementById(
            "autonomyScore"
        ).textContent =
            autonomyScore;


        document.getElementById(
            "competenceScore"
        ).textContent =
            competenceScore;


        document.getElementById(
            "relatednessScore"
        ).textContent =
            relatednessScore;


        document.getElementById(
            "autonomyBar"
        ).style.width =
            `${scoreToPercent(
                autonomyScore
            )}%`;


        document.getElementById(
            "competenceBar"
        ).style.width =
            `${scoreToPercent(
                competenceScore
            )}%`;


        document.getElementById(
            "relatednessBar"
        ).style.width =
            `${scoreToPercent(
                relatednessScore
            )}%`;


        assessmentScreen.classList.add(
            "hidden"
        );

        resultsScreen.classList.remove(
            "hidden"
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* ========================================
       Next
    ======================================== */

    nextButton.addEventListener(
        "click",
        function () {

            if (
                answers[currentQuestion] ===
                null
            ) {

                answerError.classList.remove(
                    "hidden"
                );

                return;

            }


            if (
                currentQuestion <
                questions.length - 1
            ) {

                currentQuestion++;

                displayQuestion();

            } else {

                showResults();

            }

        }
    );


    /* ========================================
       Back
    ======================================== */

    previousButton.addEventListener(
        "click",
        function () {

            if (currentQuestion > 0) {

                currentQuestion--;

                displayQuestion();

            } else {

                window.location.href =
                    "index.html";

            }

        }
    );


    /* ========================================
       Print / Save Snapshot
    ======================================== */

    printButton.addEventListener(
        "click",
        function () {

            window.print();

        }
    );


    /* ========================================
       Retake
    ======================================== */

    retakeButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "driveDeterminationAnswers"
            );


            answers =
                new Array(
                    questions.length
                ).fill(null);


            currentQuestion = 0;


            resultsScreen.classList.add(
                "hidden"
            );


            assessmentScreen.classList.remove(
                "hidden"
            );


            displayQuestion();

        }
    );


    displayQuestion();

}