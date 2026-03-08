export default function handler(req, res) {

  const facts = [
    "Who forged the One Ring?",
    "What is Gandalf's Elvish name?",
    "What race is Gimli?",
    "What is the capital city of Gondor?",
    "Who is Frodo's gardener and closest companion?",
    "What creature is Shelob?",
    "What is the name of Aragorn's sword reforged from Narsil?",
    "What kind of creature is Treebeard?",
    "In what land is Mount Doom located?",
    "Who says 'You shall not pass'?",
    "What is the name of the inn where Frodo meets Aragorn?",
    "Who is the steward of Gondor during the War of the Ring?",
    "What is Legolas' homeland called?",
    "What gift does Galadriel give Frodo?",
    "What creature attacks the Fellowship in the Mines of Moria?",
    "What is the name of Bilbo's sword?",
    "What race is Boromir?",
    "What does Sam carry for Frodo into Mordor?",
    "What word opens the gates of Moria?",
    "Who kills the Witch-king of Angmar?",
    "What is the name of Frodo's uncle?",
    "What forest do the hobbits encounter elves in early in the journey?",
    "What is the name of Saruman's tower?",
    "What does Gollum call the One Ring?",
    "What mountain range borders Mordor?"
  ];

  const fact = facts[Math.floor(Math.random() * facts.length)];

  res.status(200).json({
    fact,
    length: fact.length
  });

}
