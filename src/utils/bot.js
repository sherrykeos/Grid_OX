const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]           // Diagonals
];

// Internal helper to check winners during simulation
const checkWinner = (board) => {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
};

// --- NORMAL BOT (Random) ---
export const getNormalMove = (board) => {
    const emptyCells = board.map((v, i) => v === '' ? i : null).filter(v => v !== null);
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
};

// --- MASTER BOT (Minimax with Quantum Awareness) ---
export const getMasterMove = (board, xQueue, oQueue) => {
    let bestScore = -Infinity;
    let move;

    // The Bot knows it can reclaim its own oldest piece
    const botOldestIndex = oQueue.length === 3 ? oQueue[0] : null;

    for (let i = 0; i < 9; i++) {
        // A move is valid if empty OR if it's the bot's own expiring piece
        if (board[i] === '' || i === botOldestIndex) {
            let tempBoard = [...board];
            let tempOQueue = [...oQueue];

            // Simulate the 3-move logic removal
            if (tempOQueue.length === 3) {
                const removed = tempOQueue.shift();
                tempBoard[removed] = '';
            }

            tempBoard[i] = 'O';
            tempOQueue.push(i);

            // Minimax call: depth 0, isMaximizing = false (Player X's turn next)
            let score = minimax(tempBoard, xQueue, tempOQueue, 0, false);
            
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
};

function minimax(board, xQueue, oQueue, depth, isMaximizing) {
    const winner = checkWinner(board);
    if (winner === 'O') return 10 - depth;
    if (winner === 'X') return depth - 10;
    
    // Depth limit to prevent lag (5 moves ahead is usually plenty for Tic-Tac-Toe)
    if (depth >= 5) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        const botOldest = oQueue.length === 3 ? oQueue[0] : null;

        for (let i = 0; i < 9; i++) {
            if (board[i] === '' || i === botOldest) {
                let nextBoard = [...board];
                let nextOQueue = [...oQueue];

                if (nextOQueue.length === 3) nextBoard[nextOQueue.shift()] = '';
                nextBoard[i] = 'O';
                nextOQueue.push(i);

                let score = minimax(nextBoard, xQueue, nextOQueue, depth + 1, false);
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        const playerOldest = xQueue.length === 3 ? xQueue[0] : null;

        for (let i = 0; i < 9; i++) {
            if (board[i] === '' || i === playerOldest) {
                let nextBoard = [...board];
                let nextXQueue = [...xQueue];

                if (nextXQueue.length === 3) nextBoard[nextXQueue.shift()] = '';
                nextBoard[i] = 'X';
                nextXQueue.push(i);

                let score = minimax(nextBoard, nextXQueue, oQueue, depth + 1, true);
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}