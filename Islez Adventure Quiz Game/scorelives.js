function saveGameState(score, lives) {
    localStorage.setItem('score', score);
    localStorage.setItem('lives', lives);
}

function loadGameState() {
    return {
        score: localStorage.getItem('score') || 0,
        lives: localStorage.getItem('lives') || 3
    };
}
