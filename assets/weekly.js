// Saturday auto-drops. Merged on top of the Google Sheet content.
// quiz: [deckId, question, correctAnswer, [wrong answers], explanation]
// Saturday drop 2026-12-19
export const WEEKLY = {
  quiz: [
    ["econ", "Which of these is an example of a negative consumption externality?", "Second-hand smoke harming people standing near a smoker", ["A factory's waste polluting a river used by fishermen", "A vaccine protecting people who were not vaccinated themselves", "A beekeeper's bees pollinating a nearby orchard"], "The harm comes from consuming the good and falls on third parties. The factory is a negative production externality; the vaccine and the bees are positive externalities."],
    ["econ", "A country's currency depreciates and nothing else changes. What happens to the price of its exports when measured in foreign currency?", "Its exports become cheaper for foreign buyers", ["Its exports become more expensive for foreign buyers", "Export prices are unaffected by the exchange rate", "Its exports can no longer be sold abroad"], "Each unit of foreign currency now buys more of the home currency, so the same goods cost foreigners less. This tends to raise export volumes."],
    ["psych", "A researcher follows the same group of children every year until they are adults. What kind of study is this?", "A longitudinal study", ["A cross-sectional study carried out on a single day", "A one-hour laboratory experiment", "A single structured interview"], "Longitudinal studies measure the same people over time, so they can track change and development. Cross-sectional studies compare different groups at one moment."],
    ["psych", "Glanzer and Cunitz (1966) found that people recall the first and last words of a list better than the middle ones. What is this pattern called?", "The serial position effect", ["The bystander effect", "The halo effect", "The mere exposure effect"], "Early words benefit from rehearsal into long-term memory (primacy) and the last words are still in short-term memory (recency). A delay before recall removed the recency effect."],
    ["bio", "Which molecule carries amino acids to the ribosome during translation?", "tRNA", ["DNA polymerase", "Glycogen", "Messenger RNA"], "Each tRNA has an anticodon that pairs with a codon on the mRNA and carries the matching amino acid. The mRNA carries the code; it does not carry amino acids."],
    ["bio", "A soccer player sweats heavily during a match. How does sweating cool the body?", "Water evaporating from the skin absorbs heat energy", ["Sweat is always colder than the surrounding air", "Sweat reflects sunlight away from the skin", "The salt in sweat absorbs heat by dissolving"], "Water has a high latent heat of vaporisation, so each gram that evaporates carries a lot of heat away. That is why humid days, when sweat evaporates slowly, feel so hot."],
    ["sport", "In the NBA, how many personal fouls does it take for a player to foul out of a game?", "6", ["3", "10", "15"], "An NBA player is disqualified on his sixth personal foul. In FIBA international games the limit is five."],
    ["sport", "Under the IFAB Laws of the Game, what is the maximum number of substitutes a team may use in a top-level soccer match, not counting concussion substitutes?", "Five", ["Two", "Eleven", "There is no limit"], "Competitions may allow up to five substitutes, usually used in no more than three stoppages plus half-time. Some competitions also allow extra concussion substitutes."],
    ["f1", "In F1, what do the parc fermé rules do?", "They stop teams from changing a car's set-up between qualifying and the race", ["They set the speed limit in the pit lane", "They decide which tyre compounds are softest", "They give a penalty for jumping the start"], "Once qualifying begins, cars are under parc fermé conditions, so teams must race the set-up they qualified with, apart from limited permitted changes."],
    ["f1", "During a safety car period in an F1 race, what must drivers do?", "Slow down and follow in line behind the safety car without overtaking", ["Return to the pits and switch off their engines", "Race at full speed until the safety car leaves", "Swap positions so the slowest car leads"], "The safety car bunches the field at a safe speed while marshals clear the track. Gaps disappear, which is why a safety car can turn a race strategy upside down."],
    ["chess", "A knight attacks the enemy king and queen at the same time. What is this tactic called?", "A fork", ["A pin", "Castling", "En passant"], "A fork is one piece attacking two or more targets at once. The king must move out of check, so the queen is lost."],
    ["chess", "Which piece always stays on squares of the same colour for the whole game?", "A bishop", ["A knight", "A rook", "A queen"], "A bishop moves only diagonally, so it never changes square colour. A knight does the opposite: every knight move lands on the other colour."]
  ],
  puzzles: [
    { name: "Dovetail Mate", fen: "3nkb2/ppp2ppp/2P5/8/6Q1/8/PP3PPP/6K1 w - - 0 1", n: 1, hint: "Black's own pieces block the king's escape. Find the protected diagonal check." },
    { name: "The f6 Spike", fen: "r4rk1/pp3p1p/5Pp1/8/8/8/PP1Q2PP/6K1 w - - 0 1", n: 2, hint: "Your f6 pawn already guards g7. A quiet queen move threatens mate that Black can't stop." }
  ],
  links: [
    [ ["___ cell", ["STEM", "SOLAR", "FUEL", "PRISON"]],
      ["Neurotransmitters", ["DOPAMINE", "SEROTONIN", "GLUTAMATE", "GABA"]],
      ["World chess champions", ["TAL", "LASKER", "FISCHER", "CARLSEN"]],
      ["Types of goods in economics", ["NORMAL", "INFERIOR", "GIFFEN", "VEBLEN"]] ]
  ],
  oracle: [
    "Be the examiner: after each topic, write three questions you would set, with a mark scheme. Answer them a day later and mark yourself honestly. Writing questions forces you to find what really matters in a topic.",
    "When you're ahead in material, trade pieces, not pawns. Every swap makes your extra material count for more, and an endgame a piece up is usually easy to win.",
    "Why the Oracle can sound sure and still be wrong: it was trained to minimise cross-entropy loss, −ln p of the real next token. Giving the right word p = 0.01 costs −ln 0.01 ≈ 4.6, while p = 0.9 costs only ≈ 0.11. That rewards plausible, fluent text rather than checked facts, so always verify the numbers it gives you."
  ]
};
