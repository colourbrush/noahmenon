// Saturday auto-drops. Merged on top of the Google Sheet content.
// quiz: [deckId, question, correctAnswer, [wrong answers], explanation]
// Saturday drop 2026-12-12
export const WEEKLY = {
  quiz: [
    ["econ", "A country's nominal GDP grows by 7% in a year while the inflation rate is 3%. What is the approximate growth rate of real GDP?", "4%", ["10%", "21%", "7%"], "Real growth ≈ nominal growth − inflation = 7% − 3% = 4%. Real GDP strips out price rises to show the change in actual output."],
    ["econ", "The government places a specific (per-unit) tax on producers of energy drinks. What happens to the supply curve?", "It shifts vertically upwards by the amount of the tax", ["It shifts vertically downwards by the amount of the tax", "The demand curve shifts right instead", "It becomes perfectly inelastic"], "Each unit now costs producers the tax extra, so they need a higher price to supply any quantity. A subsidy does the opposite."],
    ["psych", "A fan says a striker missed a penalty 'because he's a choker', ignoring the wet pitch and the crowd noise. Which bias is this?", "The fundamental attribution error", ["The serial position effect", "The placebo effect", "Proactive interference"], "We overestimate personality (dispositional) causes and underestimate situational ones when explaining other people's behaviour."],
    ["psych", "Peterson & Peterson (1959) stopped participants rehearsing by having them count backwards. Roughly how long did information last in short-term memory?", "About 18–30 seconds", ["About half a second", "About 24 hours", "Indefinitely"], "Recall of trigrams fell to around 10% after 18 seconds, supporting the idea that STM has a short duration without rehearsal."],
    ["bio", "Which blood vessels carry blood away from the heart at high pressure?", "Arteries", ["Veins", "Capillaries", "Lymph vessels"], "Arteries have thick walls of muscle and elastic fibres to withstand and maintain high pressure. Veins return blood at low pressure, helped by valves."],
    ["bio", "What does ATP synthase do in the mitochondria of a sprinter's muscle cells?", "It uses protons flowing down their concentration gradient to make ATP", ["It pumps glucose into the mitochondrion", "It splits water to release oxygen", "It copies mitochondrial DNA"], "This is chemiosmosis: the electron transport chain pumps protons into the intermembrane space, and their flow back through ATP synthase drives ADP + Pi → ATP."],
    ["sport", "How long is each quarter of an NBA game?", "12 minutes", ["5 minutes", "20 minutes", "30 minutes"], "Four 12-minute quarters make 48 minutes of game time. FIBA international games use 10-minute quarters."],
    ["sport", "In soccer, a player receives a second yellow card in the same match. What happens?", "They are sent off (shown a red card) and cannot be replaced", ["Nothing happens until a third yellow card", "They spend 10 minutes in a sin bin", "Their team automatically concedes a penalty"], "Two cautions in one match equal a sending-off, so the team plays the rest of the game with one player fewer."],
    ["f1", "In a dry F1 race, how many different dry-weather tyre compounds must each driver use?", "At least two", ["Exactly one", "All five", "None: the rule only applies in qualifying"], "The rule forces at least one pit stop and creates strategy choices. It does not apply if intermediate or wet tyres are used in the race."],
    ["f1", "What does a red flag mean during an F1 session?", "The session is stopped and cars must return slowly to the pit lane", ["There is one lap to go", "A faster car is about to lap you", "The leader has won the race"], "Red flags are shown after a big crash, dangerous weather or a blocked track. The session can resume once it is safe."],
    ["chess", "In a king-and-pawn endgame, two kings stand on the same file with one square between them. What is this called, and who benefits?", "The opposition; the side NOT to move has it", ["Zugzwang; the side to move always wins", "Stalemate; the game is drawn", "Castling rights; the side with more pawns"], "The side to move must give way, letting the other king advance. Winning the opposition often decides whether a pawn promotes."],
    ["chess", "A pawn reaches the opponent's back rank. What can it be promoted to?", "A queen, rook, bishop or knight of the same colour", ["Only a queen", "Any piece, including a second king", "Nothing: it stays a pawn"], "You can choose any piece except a king. Choosing something other than a queen is called underpromotion, often used to avoid stalemate."]
  ],
  puzzles: [
    { name: "Epaulette Mate", fen: "3rkr2/pp4pp/8/8/8/1Q6/PP4PP/6K1 w - - 0 1", n: 1, hint: "The black rooks sit on the king's shoulders like epaulettes. Find the diagonal." },
    { name: "Damiano's Mate", fen: "4r1k1/ppq1bp2/6P1/7Q/8/8/PP3P2/6K1 w - - 0 1", n: 2, hint: "The g6 pawn is your queen's bodyguard. Check first, then follow the king." }
  ],
  links: [
    [ ["Economics curves", ["LORENZ", "PHILLIPS", "LAFFER", "ENGEL"]],
      ["Famous F1 circuits", ["MONZA", "SUZUKA", "SPA", "IMOLA"]],
      ["Hormones", ["INSULIN", "GLUCAGON", "ADRENALINE", "MELATONIN"]],
      ["Endgame terms", ["OPPOSITION", "ZUGZWANG", "TRIANGULATION", "PROMOTION"]] ]
  ],
  oracle: [
    "Test yourself instead of rereading: close your notes, write everything you remember, then check what you missed. Spacing these sessions out (next day, a few days later, a week later) makes the memory stick far longer.",
    "Before every move, do a blunder check: list all of your opponent's checks, captures and threats. Most club games are lost to a one-move threat nobody looked for.",
    "Inside the Oracle, each token becomes a vector. Attention scores how relevant every earlier token is with a dot product q·k, divides by √d so big vectors don't swamp the softmax, turns the scores into weights that sum to 1, then takes a weighted average of the tokens' value vectors. Stack dozens of these layers and you get a language model."
  ]
};
