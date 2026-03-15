# Grid OX: The Dynamic Tic-Tac-Toe

Welcome to Grid OX, a high-stakes, dynamic evolution of the classic Tic-Tac-Toe. While traditional games often end in predictable stalemates, Grid OX introduces a Temporal Loop mechanic that ensures the board is constantly shifting, requiring players to think cycles ahead.

## Table of Contents
- [About the Project](#about-the-project)
- [The Twist: Grid OX vs Traditional Tic-Tac-Toe](#the-twist-grid-ox-vs-traditional-tic-tac-toe)
- [How to Play](#how-to-play)
- [AI & Bot Logic (Deep Dive)](#ai--bot-logic-deep-dive)
  - [The Minimax Algorithm](#the-minimax-algorithm)
  - [Evaluation Function](#evaluation-function)
  - [Alpha-Beta Pruning (Optimization)](#alpha-beta-pruning-optimization)

## About the Project
Grid OX is a modern web-based strategy game built with React and Tailwind CSS. The project serves as a showcase for advanced frontend state management and game theory. It features a custom-built AI engine that calculates moves based on a shifting board state, offering a challenge that traditional 3x3 games simply cannot provide.

## The Twist: Grid OX vs Traditional Tic-Tac-Toe
In a standard game, once a mark is placed, it stays until the game ends. In Grid OX, the board has a "memory limit":

- **The 3-Piece Rule:** Each player is limited to exactly three active marks on the grid.
- **The Vanishing Act:** When you place your 4th mark, your 1st mark (the oldest chronological move) instantly destabilizes and vanishes.
- **The Consequence:** Stalemates are impossible. The game only ends when a player creates a line of three within a single "temporal window" before their own pieces start disappearing.

## How to Play
1. **Choose Your Mode:** Select between Local (PvP), BOT (Standard), or Master (Neural AI).
2. **Place Your Marks:** Click any empty cell to place your symbol (X or O).
3. **Watch the Pulse:** When you have three pieces on the board, your oldest piece will begin to pulse, signaling it will vanish on your next move.
4. **Victory Condition:** Connect three marks horizontally, vertically, or diagonally. Remember: your winning line might disappear if you aren't careful!

## AI & Bot Logic (Deep Dive)
The "Master Mode" AI in Grid OX doesn't just look for three-in-a-row; it calculates the "Future State" of the board, knowing which pieces are about to vanish.

### The Minimax Algorithm
The bot utilizes a modified Minimax Algorithm. In a zero-sum game like this, the bot (The Maximizer) seeks the highest score, while assuming the human (The Minimizer) will play perfectly to force the lowest score.

What makes this implementation unique is that the AI must simulate the removal of pieces. For every simulated move, the algorithm:

- Pushes the move to a virtual queue.
- Removes the oldest move if the queue exceeds 3.
- Evaluates if the resulting "future board" is a win, loss, or draw.

### Evaluation Function
The AI assigns numerical values to game outcomes:

- **AI Victory:** +10
- **Human Victory:** -10
- **Draw/Ongoing:** 0
- **Depth Penalty:** To ensure the bot wins as quickly as possible (before its own pieces vanish), we subtract the "depth" of the search from the score. A win in 2 moves is mathematically superior to a win in 5 moves.

### Alpha-Beta Pruning (Optimization)
Because the "vanishing piece" mechanic creates a massive number of possible move permutations, the bot uses Alpha-Beta Pruning.

- **Alpha:** The best score the Maximizer is guaranteed so far.
- **Beta:** The best score the Minimizer is guaranteed so far.

If the algorithm finds a branch that is worse than a previously analyzed move, it "prunes" that branch and stops calculating. This allows the Master AI to look deep into the future of the "temporal loop" without causing any lag in the user interface.

<br>
<br>

---
<p align="center">Developed by sherry</p>