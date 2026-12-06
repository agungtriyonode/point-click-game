// TASK: every line of writing in THE LAST POSTMARK — greetings that follow the ledger,
// denials that differ per verb, the objective steps, the hint ladder and the three endings.
// The sim picks lines from here; it never invents text of its own.

const GREETINGS = {
  snooped: 'I have nothing to say to you.',
  returned: 'You put them back. Nobody does that any more.',
  window: 'Wind has dropped since you latched that. Sit a moment.',
  plain: 'Post office is closed, girl. Storm sees to that.',
  trusting: 'Mara. You came back through the rain. Ask, then.',
};

const ELIAS_LINES = {
  story: 'Forty years I kept this office. Every letter in Greyhaven passed my hands — every one but one. She wrote it the night the pier light went out, and I never sent it on.',
  storyHeard: 'You already heard an old man’s story once tonight. That is more than most give him.',
  sorryAccepted: '…Aye. Well. Sorry is a stamp most folk never buy. Sit down, Mara.',
  sorryNone: 'You have nothing to be sorry for.',
  askLastLetter: 'The last letter goes in the old slot, the brass one. It opens for a key, not for hands — and I give that key to folk the ledger speaks well of.',
  showSuccess: 'That tear… that hand. Aye — this is hers. Take the brass key, Mara. The slot under the window. Send her home.',
  showTooEarly: 'Paper. The town is full of paper. Show me you know whose it is, and that you can be trusted with it.',
  showCold: 'Do not wave paper at me, girl. Not after that drawer.',
  cooldown: 'Enough. Let an old man breathe. Do something useful first.',
  leave: 'Mind the puddles. They are older than you and twice as patient.',
};

const NARRATION = {
  deskLookFirst: 'Under the scattered post, one envelope corner shows through the ink: an address, half drowned.',
  deskLookAgain: 'Envelopes, twine, a dead stamp pad. The corner you fished out still reads “…NORTH PIER”.',
  deskTidy: 'You gather the scattered letters, square the pile, tie it with twine. The desk breathes again.',
  deskTidyAgain: 'The desk is tidy. Elias pretends not to watch you notice.',
  windowLook: 'Through the rain: the pier, the black water, and the old lighthouse keeping its one slow eye open.',
  windowLatch: 'You throw the latch. The window stops its rattling and the room goes quieter by one ghost.',
  windowLatchAgain: 'Latched fast. Outside, the storm argues with the sea instead.',
  mapLook: 'Greyhaven in pins and string: the pier, the chapel, two lights on the coast road.',
  mapNoAddress: 'This stamp’s lighthouse could be either of two. You need the pier’s name before the map can help.',
  mapStamped: 'The postmark’s lighthouse matches the pin at NORTH PIER — “NORTH PIER LIGHT”. The letter came from the lighthouse keeper’s house.',
  drawerLook: 'A shallow drawer in the counter. Elias’s, by the way his eyes go to it.',
  drawerOpen: 'Inside: twine, a knife for string — and a coast chart folded small. NORTH PIER LIGHT is ringed in pencil. You shut it softly, but he heard.',
  drawerAgain: 'You leave the drawer alone. Some doors you only open once.',
  clockLook: 'Eleven minutes to midnight. When the storm bell rings, the road out of Greyhaven goes under.',
  slotLook: 'A brass mail slot in a iron cabinet, green with age. The keyhole is small and patient.',
  slotLocked: 'Locked. It wants its brass key, not fingernails.',
  slotWrongItem: 'That does not belong in the slot.',
  slotPosted: 'The last letter drops into the dark with a soft, final knock.',
  eliasLook: 'Elias, sixty-seven, keeper of the last post office in Greyhaven. His hands remember every street.',
  maraIdle: 'The rain gets on with it. So should you.',
};

const DENIALS = {
  genericUse: 'Not like that.',
  genericItem: 'That does not go there.',
  deskItem: 'The desk wants order, not objects.',
  windowItem: 'The window wants latching, not luggage.',
  mapItem: 'The map only answers the postmark.',
  clockItem: 'The clock is not short of things. It is short of time.',
  eliasItem: 'Elias eyes it. “And what am I to do with that?”',
};

const STEPS = [
  'Find where the torn letter was headed.',
  'Prove where the torn letter came from.',
  'Earn Elias’s trust — the ledger decides.',
  'Open the locked mail slot with the brass key.',
  'The last letter is on its way.',
];

const HINT_LADDER = [
  'The sorting desk is a mess. Somewhere under it, the letter’s address is hiding.',
  'A torn address names a pier. A brass postmark names a light. The town map knows both.',
  'Elias trusts deeds, not speeches. The ledger on the wall keeps the count — fill it kindly.',
  'Show Elias the torn letter when the ledger speaks well of you: trust of two or more.',
  'The brass key turns in the slot under the rain window. That is the whole road home.',
];

const ENDINGS = {
  WARM: {
    kind: 'WARM', title: 'THE LAST POSTMARK',
    body: 'The letter goes home before the bell. Elias hangs the CLOSED sign himself, and for the first time in forty years, he locks up smiling. Greyhaven keeps its last postman — and gains a keeper.',
  },
  CAUTIOUS: {
    kind: 'CAUTIOUS', title: 'THE LAST POSTMARK',
    body: 'The letter goes home before the bell. Elias says little, but he pours two teas, and the second cup is not for a ghost. Trust, like post, arrives — just later than you hoped.',
  },
  SCARRED: {
    kind: 'SCARRED', title: 'THE LAST POSTMARK',
    body: 'The letter goes home before the bell. Elias watches you the whole while, the way you watch weather. Some drawers, once opened, are never quite shut — but the post, at least, is delivered.',
  },
};
