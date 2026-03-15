export const insults = {
  start: [
    "Processing... You look beatable.",
    "Scanning human... Low threat level detected.",
    "Ready to lose?"
  ],
  playerBlocked: [
    "Denied.",
    "I saw that move in 2024.",
    "Predictable. Try harder.",
    "Calculated."
  ],
  botThreat: [
    "I'm 4 moves ahead of you.",
    "Checkmate is coming soon.",
    "You might want to reconsider that."
  ],
  win: [
    "SYSTEM OVERRIDE. You never had a chance.",
    "Go back to checkers, human.",
    "Is that the best you can do?",
    "01001100 01001111 01001100 (That's LOL in binary)."
  ],
  draw: [
    "A draw? You got lucky this time.",
    "Stalemate. My processors are bored."
  ]
};

export const getRandomInsult = (type) => {
  const list = insults[type];
  return list[Math.floor(Math.random() * list.length)];
};