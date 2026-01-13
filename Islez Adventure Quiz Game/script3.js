document.getElementById('level3').style.display = 'none';
document.getElementById('restartLevel1').style.display = 'none';

const draggableListItems = document.querySelectorAll('.draggable-list li');
const endMessage = document.getElementById('endMessage');
let timer; 
let count; 

function startLevel3() {

    document.getElementById('startcontainer3').style.display = 'none';
    document.getElementById('level3').style.display = 'block';
    document.getElementById('questionbox').style.margin = 'auto';
    document.getElementById('level3').style.padding = '100px 0 0 0';

    let { score, lives } = loadGameState();

    // Display the loaded points and lives
    document.getElementById('points').innerHTML = "Points: " + score;
    document.getElementById('lives').innerHTML = "Lives: " + lives;

    startTimer(); // Start the timer

    // Current phrase being dragged
    let selectedId;
    let dropTargetId;
    let matchingCounter = 0;

    addEventListeners();

    function startTimer() {
        count = 15; // Set initial countdown time
        document.getElementById('timer').innerHTML = "Time : " + count;

        timer = setInterval(repeatTimer, 1000);
    }

    function repeatTimer() {
        count--; // Decrement count by one every second
        $('#timer').text("Time : " + count);

        if (count === 0) {
            let lives = loadLives();
            lives--;
            $('audio#loselife')[0].play();
            document.getElementById('lives').innerHTML = "Lives: " + lives;
            localStorage.setItem('lives', lives); // Update lives in local storage
            clearInterval(timer);

            if (lives > 0) {
                startTimer(); // Reset and start timer again
            } else {
                endMessage.remove();
                document.getElementById('timer').style.display = 'none';
                document.getElementById('restartLevel1').style.display = 'block';
                document.getElementById('matchinginfo').style.display = 'none';
                document.getElementById('container').style.display = 'none';
            }
        }
    }

    function dragStart() {
        selectedId = this.id;
    }

    function dragEnter() {
        this.classList.add('over');
    }

    function dragLeave() {
        this.classList.remove('over');
    }

    function dragOver(ev) {
        ev.preventDefault();
    }

    function dragDrop() {
        dropTargetId = this.id;

        if (checkForMatch(selectedId, dropTargetId) || checkForMatch2(selectedId, dropTargetId)) {
            document.getElementById(selectedId).style.display = 'none';
            document.getElementById(dropTargetId).style.display = 'none';
            matchingCounter++;

            score++; // Adjust the points per match as needed
            document.getElementById('points').innerHTML = "Points: " + score; // Update the displayed score
            $('audio#right')[0].play();
        }

        if (matchingCounter === 5 && lives > 0) {
            document.getElementById('timer').style.display = 'none';
            clearInterval(timer);
            endMessage.style.display = 'block';
            document.getElementById('matchinginfo').style.display = 'none';
            document.getElementById('winnerbutton').style.display = 'block';
            
        }

        this.classList.remove('over');
    }

    function checkForMatch(selected, dropTarget) {
        switch (selected) {
            case 'e1': return dropTarget === 's1';
            case 'e2': return dropTarget === 's2';
            case 'e3': return dropTarget === 's3';
            case 'e4': return dropTarget === 's4';
            case 'e5': return dropTarget === 's5';
            default: return false;
        }
    }

    function checkForMatch2(selected, dropTarget) {
        switch (selected) {
            case 's1': return dropTarget === 'e1';
            case 's2': return dropTarget === 'e2';
            case 's3': return dropTarget === 'e3';
            case 's4': return dropTarget === 'e4';
            case 's5': return dropTarget === 'e5';
            default: return false;
        }
    }

    function addEventListeners() {
        draggableListItems.forEach(item => {
            item.addEventListener('dragstart', dragStart);
            item.addEventListener('dragenter', dragEnter);
            item.addEventListener('drop', dragDrop);
            item.addEventListener('dragover', dragOver);
            item.addEventListener('dragleave', dragLeave);
        });
    }

    const openModal = document.getElementById("winnerbutton");
    const modal = document.getElementById("modal");

    let totalPoints = document.getElementById("totalpoints");
    let totalLives = document.getElementById("totallives");

    openModal.addEventListener("click", () => {
        modal.classList.add("open");
        endMessage.style.display = 'none';
        openModal.style.display = 'none';
        document.getElementById('points').style.display = 'none';
        document.getElementById('lives').style.display = 'none';
        totalPoints.innerHTML = "Points: " + score;
        totalLives.innerHTML = "Lives: " + lives;
        $('audio#success')[0].play();
    });
}

// Function to load points from local storage
function loadPoints(level) {
    return parseInt(localStorage.getItem('level' + level + 'Points')) || 0; // Load points or default to 0
}

// Function to load lives from local storage
function loadLives() {
    return parseInt(localStorage.getItem('lives')) || 3; // Load lives or default to 3
}






        
