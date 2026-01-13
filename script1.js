$(document).ready(function() {
    let score = 0;
    let lives = 3;

    let level1Questions = [
        { question: "Very tiny islands are known as eyots.", 
            response: "", 
            answer: true },
        { question: "The Andaman and Nicobar Islands are in the Pacific Ocean.", 
            response: "", 
            answer: false },
        { question: "Scurvygrass is a plant that got its name because it was used to prevent scurvy in sailors.", 
            response: "", 
            answer: true },
        { question: "In some island cultures, tattoos are used as a form of storytelling and represent important life events or achievements.", 
            response: "", 
            answer: true },
        { question: "Geothermal heat can only be found in volcanic islands and cannot be utilized for cooking on non-volcanic islands.", 
            response: "", 
            answer: false },
        { question: "In all island cultures, traditional medicine is solely based on the use of plants and herbs, with no influence from modern medical practices.", 
            response: "", 
            answer: false },
        { question: "In some island cultures, it is customary to greet someone by presenting them with a shell as a sign of friendship.", 
            response: "", 
            answer: true }
    ];

    $('#level1').hide(); // Hide Level 1 Questions until the player clicks start
    $('#restartLevel1').hide();

    $('#startLevel1').on('click', function() {
        $('#startcontainer1').hide(); // Hide the start page
        startLevel1(); // Start the game
    });

    let timer;

    function startLevel1() {
        $('#level1').show(); // Show Level 1
        $('#lives').text("Lives: " + lives); // Display lives

        let currentQuestion = 0;

        function displayQuestion() {
            if (currentQuestion < level1Questions.length) {
                $('#questiontext').text(level1Questions[currentQuestion].question);
                $('#result').text('');

                let count = 10; // Timer countdown
                clearInterval(timer);

                $('#timer').text("Time : " + count);
                $('#points').text("Points : " + score);
                $('#lives').text("Lives : " + lives);

                timer = setInterval(function() {
                    count--; // Decrement count by one every second
                    $('#timer').text("Time : " + count);

                    if (count <= 0) {
                        lives--;
                        clearInterval(timer);
                        $('audio#loselife')[0].play();
                        currentQuestion++;
                        displayQuestion();
                    }

                    if (lives <= 0) {
                        clearInterval(timer);
                        $('#gotoLevel2').hide();
                        $('audio#lose')[0].play();
                        $('#questiontext').hide();
                        $('#trueButton, #falseButton').hide();
                        $('#result').hide();
                        $('#timer').hide();
                        $('#restartLevel1').show();

                        $('#restartLevel1').off('click').on('click', function() {
                            localStorage.clear(); // Clear local storage on restart
                            location.reload();
                        });
                    }
                }, 1000);
            } 
            if (currentQuestion >= level1Questions.length) { 
                clearInterval(timer);
                $('audio#success')[0].play();
                $('#questiontext').text("Level completed");
                $('#trueButton, #falseButton').hide();
                $('#result').hide();
                $('#timer').hide();
                $('#gotoLevel2').show().css('display', 'block');

                $('#gotoLevel2').on('click', function() {
                    saveGameState(score, lives); // Save Level 1 score and lives

                    $('#startcontainer1').hide();  
                    $('#level1').hide();
                    startLevel2();
                });
            }
        }

        $('#trueButton').click(function() {
            checkAnswer(true);
        });

        $('#falseButton').click(function() {
            checkAnswer(false);
        });

        function checkAnswer(userAnswer) {
            if (userAnswer === level1Questions[currentQuestion].answer) {
                score++;
                $('#result').prepend('<img src="./images/right.png"/>');
                $('audio#right')[0].play();
            } else {
                $('#result').prepend('<img src="./images/wrong.png"/>');
                $('audio#wrong')[0].play();
                lives--;
                $('#lives').text('Lives : ' + lives);
            }

            if (lives <= 0) {
                $('#gotoLevel2').hide();
                $('audio#lose')[0].play();
                $('#questiontext').hide();
                $('#trueButton, #falseButton').hide();
                $('#result').hide();
                $('#timer').hide(); 
                $('#restartLevel1').show();

                $('#restartLevel1').off('click').on('click', function() {
                    localStorage.clear(); // Clear local storage on restart
                    location.reload();
                });
            }

            $('#points').text('Points : ' + score);
            currentQuestion++;
            setTimeout(displayQuestion, 1500); // Wait 1.5 seconds before showing the next question
        }

        displayQuestion();
    }
});
