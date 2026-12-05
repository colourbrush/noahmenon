// Saturday auto-drops. Merged on top of the Google Sheet content.
// quiz: [deckId, question, correctAnswer, [wrong answers], explanation]
// Saturday drop 2026-12-05
export const WEEKLY = {
  quiz: [
    ["econ", "If the marginal propensity to consume is 0.8, what is the value of the Keynesian multiplier?", "5", ["0.8", "1.25", "8"], "Multiplier = 1 ÷ (1 − MPC) = 1 ÷ 0.2 = 5. Each $1 of new spending generates $5 of national income as it is re-spent."],
    ["econ", "A central bank sells government bonds on the open market. What is the most likely short-run effect?", "The money supply falls and interest rates rise", ["The money supply rises and interest rates fall", "Government spending automatically rises", "The exchange rate becomes permanently fixed"], "Buyers pay the central bank for the bonds, draining money from the banking system. This is contractionary monetary policy."],
    ["psych", "Which brain structure is most closely associated with processing fear and emotional memories?", "The amygdala", ["The cerebellum", "The occipital lobe", "The spinal cord"], "The amygdala flags threats and helps strengthen emotional memories, which is why frightening events are often remembered vividly."],
    ["psych", "In Bartlett's 1932 'War of the Ghosts' study, how did participants change the unfamiliar story when they recalled it?", "They shortened it and made it fit their own cultural expectations", ["They recalled it word for word", "They made it longer and added more unfamiliar details", "They could not recall any of it after one minute"], "Bartlett's evidence for schema theory: memory is reconstructive, so we reshape what we recall to match what we already know."],
    ["bio", "In which phase of mitosis are sister chromatids pulled apart to opposite poles of the cell?", "Anaphase", ["Prophase", "Metaphase", "Interphase"], "Spindle microtubules shorten and separate the chromatids in anaphase. In metaphase they only line up at the equator."],
    ["bio", "Why does a soccer player's breathing rate rise during a match?", "Rising CO₂ in the blood lowers its pH, which chemoreceptors detect", ["Falling CO₂ in the blood raises its pH", "The lungs start producing extra oxygen", "Haemoglobin stops binding oxygen completely"], "Chemoreceptors in the aorta, carotid arteries and medulla sense the lower pH and signal the breathing muscles to work faster and deeper."],
    ["sport", "How long is the shot clock in the NBA?", "24 seconds", ["30 seconds", "45 seconds", "60 seconds"], "Introduced in 1954 to stop teams stalling, the 24-second clock made the game faster and higher scoring."],
    ["sport", "In soccer, the attacking team last touches the ball before it crosses the goal line outside the goal. What restart is awarded?", "A goal kick", ["A corner kick", "A throw-in", "A penalty kick"], "If the defending team had touched it last, it would be a corner. Throw-ins are only for the touchlines."],
    ["f1", "Under the current F1 points system, how many points does the driver finishing 10th in a Grand Prix score?", "1", ["0", "2", "5"], "Points go 25-18-15-12-10-8-6-4-2-1 for the top ten. The bonus point for fastest lap was dropped from 2025."],
    ["f1", "Which tyre does an F1 team fit when there is heavy rain and standing water on the track?", "Full wet tyres (blue sidewall)", ["Soft slicks", "Medium slicks", "Hard slicks"], "Full wets have deep grooves that clear water to prevent aquaplaning. Slicks have no grooves at all."],
    ["chess", "In chess notation, what does the move 'O-O-O' mean?", "Castling queenside", ["Castling kingside", "Offering a draw", "Checkmate"], "O-O is kingside castling and O-O-O is queenside: the extra O shows the rook travels one square further."],
    ["chess", "White gives up a rook and a bishop to win Black's queen. On the standard 9-5-3-3-1 scale, who gains material and by how much?", "White, by 1 point", ["Black, by 1 point", "Neither: it's equal", "White, by 4 points"], "White gives 5 + 3 = 8 points and receives 9, a net gain of 1. Piece activity can still matter more than the count."]
  ],
  puzzles: [
    { name: "Anastasia's Mate", fen: "8/4N1pk/8/8/8/R7/8/1K6 w - - 0 1", n: 1, hint: "The knight already guards g6 and g8. Use the open file." },
    { name: "Opera House Finale", fen: "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1", n: 2, hint: "Morphy, 1858: give away the queen to drag the knight off the d-file." }
  ],
  links: [
    [ ["F1 flags", ["BLUE", "YELLOW", "CHEQUERED", "BLACK"]],
      ["___ market", ["BULL", "BEAR", "LABOUR", "STOCK"]],
      ["Chessboard geometry", ["FILE", "RANK", "DIAGONAL", "SQUARE"]],
      ["Basketball violations", ["TRAVEL", "CARRY", "BACKCOURT", "GOALTENDING"]] ]
  ],
  oracle: [
    "Interleave your revision: mix problem types (an econ diagram, then a bio question, then econ again). It feels harder than doing one topic in a block, but you remember more weeks later.",
    "Knights on the rim are dim: a knight in the corner controls just 2 squares, but in the centre it controls 8.",
    "When the Oracle picks its next token, softmax turns raw scores z into probabilities: p = e^(z/T) ÷ Σ e^(z/T). As the temperature T shrinks towards 0 it almost always picks the top token; a higher T flattens the odds, so answers get more varied but less reliable."
  ]
};
