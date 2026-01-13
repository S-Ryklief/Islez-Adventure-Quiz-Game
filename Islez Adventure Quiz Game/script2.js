$(document).ready(function() {
    $('#startLevel2').on('click', startLevel2); 

function startLevel2() {
    
    $('#startcontainer2').hide(); // Hide the start container
    $('#restartLevel1').hide();
    $('#level2').show(); // Show Level 2

    // Load game state
    let { score, lives } = loadGameState();

    let level2Questions = [{
        question: "What is the largest island in the Mediterranean sea?",
        options: ["Crete", "Ibiza", "Sicily"],
        answer: "Crete"
    }, {
        question:"Why do species often grow larger on islands compared to their mainland relatives?",
        options: [" Increased food supply"," Lack of predators","Limited competition","All of the above "],
        answer: "All of the above "
    },{
        question: "Which of these islands is not of the coast of Africa?",
        options: ["Madagascar", "Easter island", "Mauritius"],
        answer: "Easter island"
    }, {
        question:  "What are shore scavengers?",
        options: ["beach" , "snails", "small crustaceans", "lugworms"],
        answer: "small crustaceans"
    },{
        question: "What is the largest island in the world?",
        options: ["Greenland", "Indonesia", "New Zealand"],
        answer: "Greenland"
    },{
        question: "Which of the following is a commonly cited example of island gigantism?",
        options: ["The Dodo bird", "The Komodo dragon","The Galápagos tortoise", "The woolly mammoth"],
        answer: "The Galápagos tortoise"
    },{
        question: "Which of these is not of the Coast of the United Kingdom?",
        options: ["Canary island", "Guernsey", "Idle of Man"],
        answer: "Canary island"
    },{
        question:"Which of the following is the largest species of squid found in the ocean, known for its enormous size and elusive nature?",
        options:["Humboldt squid","Colossal squid","Giant squid"],
        answer:"Colossal squid"
    },{
        question:  "Which of the following marine mammals is known as the “sea cow” due to its herbivorous diet and slow-moving nature?",
        options: ["Walrus","Sea lion", "Manatee"],
        answer: "Manatee"
        
    },{
        question: "Which of the islands does not belong to Indonesia?",
        options: ["Java", "Maldives","Borneo"],
        answer: "Maldives"
    }];

    $('#lives').text("Lives: " + lives);
    $('#points').text("Points: " + score);

    let currentQuestion = 0;
    let timer;

    function displayQuestion() {
        if (currentQuestion < level2Questions.length) {
            $('#questiontext').text(level2Questions[currentQuestion].question);
            $('#result').text('');
            loadQuestion(); // Load the question options

            let count = 10; // Timer countdown
            $('#timer').text("Time: " + count);
            clearInterval(timer); // Clear any existing timer

            timer = setInterval(function() {
                count--; // Decrement count
                $('#timer').text("Time: " + count);

                if (count <= 0) {
                    clearInterval(timer); // Stop the timer
                    $('audio#loselife')[0].play();
                    lives--; // Decrease life
                    saveGameState(score, lives); // Save updated lives
                    $('#lives').text('Lives: ' + lives);

                    // Check if lives are zero
                    if (lives <= 0) {
                        gameOver();
                    } else {
                        currentQuestion++;
                        displayQuestion(); // Move to the next question
                    }
                }
            }, 1000); // Timer update every second
        } else {
            clearInterval(timer);
            $('audio#success')[0].play();
            $('#questiontext').text("Level completed");
            $('#optionsButtons').hide();
            $('#result').hide();
            $('#timer').hide();
            $('#gotoLevel3').show(); // Show button to proceed to Level 3

            $('#gotoLevel3').off('click').on('click', function() {
                saveGameState(score, lives); // Save score and lives for Level 2
                startLevel3(); // Start Level 3
            });
        }
    }

    function loadQuestion() {
        $('#optionsButtons').empty(); // Clear previous options
        level2Questions[currentQuestion].options.forEach(option => {
            $('#optionsButtons').append("<button class='option-button'>" + option + "</button>");
        });
    }

    function gameOver() {
        clearInterval(timer);
        $('#gotoLevel3').hide();
        $('audio#lose')[0].play();
        $('#questiontext').hide();
        $('#optionsButtons').hide();
        $('#timer').hide();
        $('#result').hide();
        $('#restartLevel1').show();

        $('#restartLevel1').off('click').on('click', function() {
            localStorage.clear(); // Clear local storage on restart
            location.reload();
        });
    }

    $(document).on('click', '.option-button', function() {
        let selectedOption = $(this).text();
        let correctAnswer = level2Questions[currentQuestion].answer;

        if (selectedOption === correctAnswer) {
            score++;
            $('#result').prepend('<img src="./images/right.png"/>');
            $('audio#right')[0].play();
        } else {
            $('#result').prepend('<img src="./images/wrong.png"/>' +
                '<p id="correctAnswer">The correct answer is: ' + correctAnswer + '</p>');
            $('audio#wrong')[0].play();
            lives--;
            saveGameState(score, lives); // Update lives in local storage
            $('#lives').text('Lives: ' + lives);

            // Check if lives are zero immediately after decrement
            if (lives <= 0) {
                gameOver(); // Call the game over function
                return; // Exit to prevent further processing
            }
        }

        $('#points').text('Points: ' + score); // Update displayed points
        currentQuestion++;
        setTimeout(displayQuestion, 1500); // Wait before showing the next question
    });

    displayQuestion(); // Start displaying questions
}});
