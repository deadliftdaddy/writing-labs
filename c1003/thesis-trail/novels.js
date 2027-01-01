'use strict';
/* The six novels on the ENGL C1003 course list.
   Cards, questions, and "where to look" notes avoid giving away endings.
   Anything that depends on late events sits in `late`, which the page hides behind a spoiler button. */
const ELEMENTS = {
 plot: {name: 'Plot', chapter: 2, ask: 'Why are the events arranged this way?', example: 'the delayed arrival of good news'},
 narration: {name: 'Narration', chapter: 3, ask: 'Who tells the story, and what do they see or miss?', example: 'a narrator who stays close to one character’s thoughts'},
 character: {name: 'Character', chapter: 4, ask: 'How does the story build this person, and what do they reveal?', example: 'two sisters who grieve in opposite ways'},
 setting: {name: 'Setting', chapter: 5, ask: 'What does the world of the story do to the characters?', example: 'a locked upstairs bedroom'},
 symbol: {name: 'Symbol', chapter: 6, ask: 'What do concrete things come to mean?', example: 'the open window'}
};
const NOVELS = [
 {id: 'frankenstein', title: 'Frankenstein', author: 'Mary Shelley', last: 'Shelley', year: '1818', free: true,
  url: 'https://www.gutenberg.org/ebooks/84', link: 'Read Frankenstein free on Project Gutenberg',
  premise: 'A young scientist builds a living being, then runs from it. Three narrators take turns telling you what followed, and they don’t agree about who’s to blame.',
  fit: 'Responsibility, ambition, and how we treat outsiders.',
  size: 'Four opening letters and 24 chapters, with long, formal sentences.',
  cite: 'Cite the chapter: (Shelley, ch. 10). Cite the opening letters by letter: (Shelley, letter 4).',
  questions: [
   {q: 'Where does cruelty come from in this novel?', subject: 'Rejection', note: 'Track how characters are treated before they do harm, and after.', ways: ['Cruelty is made by how a person is treated.', 'Cruelty is a choice, whatever came before it.', 'Treatment and choice feed each other until they’re hard to separate.']},
   {q: 'What does a creator owe to what they create?', subject: 'Responsibility', note: 'Think about who takes responsibility, who only says they do, and when.', ways: ['Making something creates a lifelong duty to it.', 'A creator’s first duty is to everyone the creation could hurt.', 'The duty is real, but the creator defines it in a self-serving way.']},
   {q: 'When does the hunger for knowledge become dangerous?', subject: 'Ambition', note: 'More than one person in this book is chasing a discovery.', ways: ['The danger is in the knowledge itself.', 'The danger is in chasing it alone and in secret.', 'The danger is in refusing to face what the knowledge does.']},
   {q: 'Who gets listened to, and who gets judged first?', subject: 'Sympathy and judgment', note: 'Notice who sees a speaker’s face and who only hears a voice.', ways: ['People judge by sight and rarely recover from it.', 'Listening can undo a judgment, but only for a moment.', 'Even a sympathetic speaker may be steering us.']}
  ],
  look: {
   plot: 'The order of the telling. The creature’s own story waits until chapters 11 to 16. What have you already decided about him by then, and who led you there?',
   narration: 'The story sits inside other stories: Walton’s letters, then Victor’s account, then the creature’s. What does each narrator want from his listener?',
   character: 'Pairs. Compare Walton in the letters with Victor in chapters 2 to 4. Then compare what Victor and the creature say about loneliness.',
   setting: 'Cold, remote places: the Arctic in the letters, the glacier in chapter 10, the hovel in chapter 11. What becomes possible there that couldn’t happen in a town?',
   symbol: 'Fire and lightning (chapters 2 and 11), and the books the creature reads, especially Paradise Lost (chapter 15).'
  },
  late: 'Look at the decision Victor makes in chapter 20, and at who speaks last, and to whom, in chapter 24. Does the ending support your claim, complicate it, or break it?',
  sources: ['A review from when the novel was first published in 1818', 'Mary Shelley’s own introduction to the 1831 edition', 'An article on galvanism or other science of the early 1800s', 'A current article on responsibility for a new technology']},
 {id: 'dorian', title: 'The Picture of Dorian Gray', author: 'Oscar Wilde', last: 'Wilde', year: '1890 and 1891', free: true,
  url: 'https://www.gutenberg.org/ebooks/174', link: 'Read The Picture of Dorian Gray free on Project Gutenberg',
  premise: 'A beautiful young man sits for a portrait and wishes the painting could grow old in his place. Then he gets what he asked for.',
  fit: 'Art, beauty, influence, and what people hide.',
  size: 'A one-page preface and 20 chapters, with lots of witty conversation.',
  cite: 'Cite the chapter: (Wilde, ch. 7). Cite the preface as (Wilde, preface).',
  questions: [
   {q: 'Can beauty or art be separated from right and wrong?', subject: 'Art and morality', note: 'Hold the preface’s bold claims up against what the story shows.', ways: ['The story agrees with the preface: art isn’t there to judge us.', 'The story argues against its own preface.', 'Art is neutral, but what people do with it isn’t.']},
   {q: 'How much are other people responsible for who Dorian becomes?', subject: 'Influence', note: 'Listen for who plants an idea, and for who decides to act on it.', ways: ['Influence shapes a person more than the person admits.', 'Influence is an excuse. The choices belong to Dorian.', 'Influence works because it says what a person already wants to hear.']},
   {q: 'What happens to a person who never has to face a consequence?', subject: 'Conscience', note: 'Look at what Dorian checks, hides, locks, and avoids.', ways: ['Without consequences, conscience disappears.', 'Conscience doesn’t disappear. It moves somewhere else.', 'Hiding becomes its own punishment.']},
   {q: 'What does the novel suggest about living for pleasure?', subject: 'Pleasure', note: 'Compare what characters say about pleasure with how they seem to feel.', ways: ['Pleasure without limits empties out.', 'The real target is a society that shames pleasure and practices it in secret.', 'The novel is tempted by the life it warns about.']}
  ],
  look: {
   plot: 'The pace. The wish comes in chapter 2 and its first result in chapter 7. Then chapter 11 covers years in a single chapter. Why rush there, and slow down elsewhere?',
   narration: 'A third-person narrator who moves into Dorian’s thoughts. When does the narrator describe Dorian, and when does the narration start to sound like him?',
   character: 'The two friends. What does Basil see in Dorian (chapter 1)? What does Lord Henry want to do with him (chapter 2)?',
   setting: 'Rooms and doors. Compare Basil’s garden and studio (chapters 1 and 2), the theater (chapters 4 and 7), and the schoolroom (chapter 10).',
   symbol: 'The portrait, of course. Also follow the yellow book (chapters 10 and 11) and every mirror.'
  },
  late: 'Compare chapter 13 with chapter 20. What does Dorian destroy each time, and what does he think it will fix? Notice who finds what in the final paragraphs.',
  sources: ['An 1890 review reprinted in Stuart Mason’s Oscar Wilde, Art and Morality (Project Gutenberg #33689)', 'Wilde’s own letters answering his reviewers', 'An article on the Aesthetic movement or Victorian London', 'A current article on image, filters, or public reputation']},
 {id: 'virgin', title: 'The Virgin of the Sun', author: 'H. Rider Haggard', last: 'Haggard', year: '1922', free: true,
  url: 'https://www.gutenberg.org/ebooks/3153', link: 'Read The Virgin of the Sun free on Project Gutenberg',
  premise: 'Hubert of Hastings, a merchant in medieval England, sails off the edge of every map he knows and lands in the world of the Incas, where people take him for a god.',
  fit: 'Adventure, belief, loyalty, and what counts as “civilized.”',
  size: 'An introduction and two books of short chapters (6, then 13). It’s the longest of the three free novels.',
  heads: 'This is a 1922 British adventure novel, and its views of Indigenous people, race, and empire show their age. You don’t have to accept them. Questioning them can become part of your analysis.',
  cite: 'Chapter numbers restart in each book, so give both: (Haggard, bk. 2, ch. 3).',
  questions: [
   {q: 'What does it do to a person to be treated as a god?', subject: 'Power and identity', note: 'Notice who benefits each time Hubert is called something more than a man.', ways: ['The title gives him power he couldn’t earn.', 'The title traps him in other people’s plans.', 'He uses the title while telling us he doesn’t want it.']},
   {q: 'Who gets to decide what “civilized” means?', subject: 'Civilization', note: 'Compare what Hubert says about the Incas with what he’s already shown us about England.', ways: ['The novel questions England as much as it questions the Incas.', 'The novel can’t escape the assumptions of its own time.', 'The narrator and the novel don’t always agree.']},
   {q: 'Do these characters choose their path, or follow one laid out for them?', subject: 'Fate and choice', note: 'Prophecies, dreams, and vows are everywhere. Who acts on them, and why?', ways: ['Fate is real here, and people only think they’re choosing.', 'People call it fate when they want permission.', 'Choosing means giving something up, whatever the prophecy says.']},
   {q: 'What happens when loyalty to a person meets loyalty to a faith?', subject: 'Loyalty', note: 'More than one character has to choose between someone they love and something they believe.', ways: ['Faith wins, and the novel counts the cost.', 'Loyalty to a person is the higher duty.', 'The characters who refuse to choose do the most harm.']}
  ],
  look: {
   plot: 'The frame. An “Editor” finds an old manuscript in the Introductory section, and the story splits into two books and two worlds. What echoes from Book I in Book II?',
   narration: 'Hubert writes as an old man looking back (Book I, chapter 1), and the Editor admits he has modernized the text. How many hands has this story passed through?',
   character: 'Kari, whom Hubert shelters in London (Book I, chapter 4). Also compare how the novel introduces Blanche (Book I) and Quilla (Book II, chapter 3).',
   setting: 'Hastings and London in Book I against the land of the Incas in Book II. What does each place reward?',
   symbol: 'The sword Wave-Flame and its rune (Book I, chapter 1), and the sun and moon, which mean different things to different people.'
  },
  late: 'Look at how Kari answers Hubert at the end of Book II, and at where Hubert’s manuscript breaks off. Why might Haggard let the Editor have the last word?',
  sources: ['Haggard’s autobiography, The Days of My Life', 'A museum or university article on the Inca Empire', 'An article on how adventure fiction pictured the British Empire’s world', 'A newspaper review from the 1920s']},
 {id: 'crawdads', title: 'Where the Crawdads Sing', author: 'Delia Owens', last: 'Owens', year: '2018', free: false,
  url: 'https://a.co/d/1Xdfktt', link: 'Find Where the Crawdads Sing on Amazon',
  premise: 'Kya Clark grows up alone in the North Carolina marsh while the nearby town decides who she must be. Years later a local man turns up dead, and the town looks at her.',
  fit: 'Isolation, nature, gossip, and mystery.',
  size: 'A prologue and 57 short chapters in two parts. Modern, quick to read.',
  heads: 'Includes family violence, racism, and an attempted sexual assault.',
  cite: 'Cite the page number in your copy: (Owens 112).',
  questions: [
   {q: 'What does being shut out do to a person?', subject: 'Isolation', note: 'Look at what Kya loses by living alone, and at what she learns to do.', ways: ['Isolation damages her in ways that don’t heal.', 'Isolation teaches her to see what others miss.', 'The town needs an outsider, so it makes one.']},
   {q: 'Is nature a refuge, a teacher, or a warning?', subject: 'Nature', note: 'Notice when Kya explains people by comparing them to animals.', ways: ['Nature gives her the family that people didn’t.', 'Nature teaches her lessons that don’t fit human rules.', 'The novel uses nature to excuse what people do.']},
   {q: 'How do a town’s stories shape what it calls justice?', subject: 'Prejudice and justice', note: 'Separate what people know about Kya from what they say about her.', ways: ['Gossip works like a verdict, long before a trial.', 'The law can correct a town’s prejudice, but only partly.', 'The reader judges Kya too, and the novel knows it.']},
   {q: 'What does it take to trust someone after being left?', subject: 'Trust', note: 'Track who leaves, who comes back, and what Kya does differently each time.', ways: ['Trust has to be rebuilt in small, practical acts.', 'Some losses make full trust impossible.', 'Being self-sufficient protects her and costs her.']}
  ],
  look: {
   plot: 'Two timelines. Chapter headings carry a year, moving forward from 1952 and out from the 1969 investigation. What do you know in one timeline that changes how you read the other?',
   narration: 'A third-person narrator who can follow Kya alone in the marsh and then follow the sheriff. What does the narrator tell you about Kya, and what does it leave out?',
   character: 'Kya across the years, plus the people who show up for her, such as Jumpin’ and Mabel. Who sees her clearly, and how can you tell?',
   setting: 'Marsh and swamp. The prologue separates them, and the two parts of the book are named for them. What belongs to each place?',
   symbol: 'Feathers (chapter 13), shells, gulls, and fireflies (chapter 20). Also notice the poems.'
  },
  late: 'Reread the firefly passage in chapter 20 after you finish chapter 57. Which earlier scenes change now that you know what Tate finds? What did the narrator choose not to tell you?',
  sources: ['An interview with Delia Owens about the novel', 'A newspaper review from 2018', 'A nature or science article on coastal marshes', 'An article on social isolation or on prejudice in jury trials']},
 {id: 'neverletmego', title: 'Never Let Me Go', author: 'Kazuo Ishiguro', last: 'Ishiguro', year: '2005', free: false,
  url: 'https://a.co/d/3c0WbGK', link: 'Find Never Let Me Go on Amazon',
  premise: 'Kathy H. looks back on Hailsham, the English boarding school where she grew up with her friends Ruth and Tommy, and slowly works out what the adults did and didn’t tell them.',
  fit: 'Memory, friendship, and quiet stories that get under your skin.',
  size: '23 chapters in three parts. The sentences are simple. The meaning isn’t.',
  heads: 'The novel reveals its big facts gradually. Try not to look up a summary before you’ve read it.',
  cite: 'Cite the page number in your copy: (Ishiguro 112).',
  questions: [
   {q: 'Why do people accept a future they didn’t choose?', subject: 'Acceptance', note: 'Look for moments when someone could push back, and for what they do instead.', ways: ['They’ve been raised to see it as normal.', 'Small hopes and daily life keep the big question away.', 'Acceptance is its own kind of dignity, or its own kind of tragedy.']},
   {q: 'What does it do to people to half-know the truth?', subject: 'Knowledge', note: 'Track what the guardians say, what they avoid, and what the students pretend not to notice.', ways: ['Half-knowing protects them.', 'Half-knowing makes them part of their own deception.', 'The reader is put in the same position on purpose.']},
   {q: 'What makes a person’s life count?', subject: 'Human worth', note: 'Pay attention to artwork, keepsakes, and the effort to prove something.', ways: ['Creativity proves an inner life.', 'Having to prove it is the real injustice.', 'Care for other people matters more than any proof.']},
   {q: 'Is memory a comfort or a trap?', subject: 'Memory', note: 'Notice when Kathy says she might be remembering it wrong.', ways: ['Memory gives Kathy something no one can take.', 'Memory lets her avoid what she should face.', 'The act of telling matters more than getting it right.']}
  ],
  look: {
   plot: 'The winding order. Kathy often mentions an event, backs up to explain it, and only then tells it. What does all that circling let her put off?',
   narration: 'First person, years later. Notice where Kathy doubts her memory, and where she talks to “you” as if you grew up the way she did.',
   character: 'The three friends. Compare how Ruth, Tommy, and Kathy each handle a fact they don’t want to face.',
   setting: 'Hailsham in Part One and the Cottages in Part Two. What keeps the students in when nobody seems to be guarding the door?',
   symbol: 'The cassette tape, the students’ artwork and the Gallery, and Norfolk, the “lost corner.”'
  },
  late: 'In Part Three, look at the boat, the visit to Madame and Miss Emily, and the last page. What does Kathy allow herself to imagine, and where does she stop?',
  sources: ['An interview with Kazuo Ishiguro', 'His 2017 Nobel Prize lecture', 'A newspaper review from 2005', 'An article on medical ethics or on how memory works']},
 {id: 'parable', title: 'Parable of the Sower', author: 'Octavia E. Butler', last: 'Butler', year: '1993', free: false,
  url: 'https://a.co/d/0iPNA5T', link: 'Find Parable of the Sower on Amazon',
  premise: 'In a collapsing Southern California, teenager Lauren Olamina feels other people’s pain as if it were her own. She keeps a journal, and in it she starts building a belief system.',
  fit: 'Survival, community, religion, and California close to home.',
  size: '25 chapters of dated journal entries, from 2024 to 2027. Modern, direct language.',
  heads: 'Includes graphic violence, including sexual violence.',
  cite: 'Cite the page number in your copy: (Butler 112).',
  questions: [
   {q: 'When a community is failing, should you defend it or change it?', subject: 'Change', note: 'Compare what the older characters want to protect with what Lauren wants to prepare for.', ways: ['Defending the old life makes the danger worse.', 'People can’t change until they’ve lost something.', 'What lasts is the people, not the place.']},
   {q: 'Is feeling other people’s pain a weakness or a strength?', subject: 'Empathy', note: 'Lauren calls her condition one thing. Watch what it actually lets her do.', ways: ['It makes her vulnerable in a world without mercy.', 'It’s the basis of the community she wants.', 'It forces her to count the cost of violence when others don’t have to.']},
   {q: 'What is a belief system for?', subject: 'Belief', note: 'Compare her father’s church with the verses that open the chapters.', ways: ['Belief gives frightened people a plan.', 'Belief is useful whether or not it’s true.', 'A belief system also gives its founder power.']},
   {q: 'What turns strangers into a community?', subject: 'Community', note: 'Notice who gets let in, who decides, and what they’re asked to do.', ways: ['Shared work matters more than shared background.', 'Trust has to be risked before it’s earned.', 'Every community also draws a line around itself.']}
  ],
  look: {
   plot: 'The warnings. Make a list of the smaller breaches that come before the big ones. How does Butler teach you to expect what the adults won’t?',
   narration: 'A dated journal, in Lauren’s voice. She writes soon after events, without knowing what’s next. What can a journal hide that a narrator looking back couldn’t?',
   character: 'Lauren against the people who disagree with her, such as her father, her brother Keith, and her friend Joanne. What does each one think will keep them safe?',
   setting: 'A walled neighborhood in Robledo, in a 2024 imagined from 1993. What does the wall keep out, and what does it keep people from seeing?',
   symbol: 'Walls and gates, fire (starting with the dream in chapter 1), stars, and seeds. Don’t forget the title.'
  },
  late: 'Look at what’s planted in chapter 25, and why. Then read the Bible parable that closes the book. Who or what is the seed in Butler’s version?',
  sources: ['An interview with Octavia E. Butler, or one of her own essays', 'A news article on wildfire, drought, or housing in California', 'An article on climate migration', 'The Parable of the Sower in Luke 8.5-8, for context on the title']}
];
if (typeof module !== 'undefined') module.exports = {ELEMENTS, NOVELS};
