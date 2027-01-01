/* Instructor-created examples about "The Story of an Hour," "The Comet," and familiar tales. */
const MODEL = {
 thesis: 'In “The Story of an Hour,” Kate Chopin uses the open window and a plot that squeezes a whole life into one hour to suggest that even a kind marriage can cost a person her freedom.',
 reasons: [
  'Symbol: The body shows that the open window gives Louise a view of spring, sky, and a future she hasn’t let herself want.',
  'Plot: The body shows that Chopin gives Louise this future and takes it away within an hour, so readers feel the size of the loss.',
  'Limit: The body admits that Brently loved his wife and wasn’t cruel. The story’s target is the arrangement, not one bad husband.'
 ],
 conclusion: 'Louise Mallard doesn’t die because her husband comes home. In Chopin’s telling, she dies because the life she saw through that window closes again. The window shows us what she could want, and the clock shows us how little of it she gets. That pairing makes the story hard to file away as a tale about a bad marriage, since Brently isn’t a bad husband. It asks readers to look at ordinary kindness and wonder what it might be covering. People still say “but he’s so good to her” as if that settles the question. Chopin suggests we should also ask whether she gets to choose.'
};
const STATIONS = [
 {title: 'Returning to your interpretation', explanation: 'Remind your reader what you argued, in fresh language. You’ve spent pages proving it, so you can say it with more confidence and more precision than you did in the introduction.',
  weak: 'In conclusion, Kate Chopin uses the open window and a plot that squeezes a whole life into one hour to suggest that even a kind marriage can cost a person her freedom.',
  strong: 'Louise Mallard doesn’t die because her husband comes home. In Chopin’s telling, she dies because the life she saw through that window closes again.',
  why: 'The first version copies the thesis and adds “in conclusion.” The second makes the same argument, but it sounds like a writer who has just finished proving it.', prompt: 'If I had to explain my argument to a friend who just finished the book, what would I say?'},
 {title: 'Connecting your elements', explanation: 'Synthesis means explaining what your elements show together. Each body paragraph looked at one piece. The conclusion is where the pieces meet.',
  weak: 'This essay discussed the window, and it also discussed the plot.',
  strong: 'The window shows us what she could want, and the clock shows us how little of it she gets.',
  why: 'The first version lists two topics. The second explains how they work as a pair, and that’s something no single body paragraph could say.', prompt: 'What can I see now that I couldn’t see by looking at only one element?', clip: 'conclusion-2', clipLabel: 'connecting reasons through synthesis'},
 {title: 'Widening from the story to people', explanation: 'In C1000, you named an affected audience. In a literary analysis, you move from the characters to the kind of experience they represent. Be specific. “Society” and “everyone” are too big to picture.',
  weak: 'This story relates to everyone in society.',
  strong: 'It asks readers to look at ordinary kindness and wonder what it might be covering.',
  why: 'The stronger version moves from one marriage to a situation readers can recognize. It gets bigger without getting vague.', prompt: 'Who, outside this book, lives with a version of this problem?'},
 {title: 'Explaining why your reading matters', explanation: 'Answer the “So what?” question. If a reader accepts your interpretation, what changes about how they understand the work, or how they see something in the world, then or now?',
  weak: 'This is why “The Story of an Hour” is a very important and meaningful story.',
  strong: 'People still say “but he’s so good to her” as if that settles the question. Chopin suggests we should also ask whether she gets to choose.',
  why: 'The first version tells us the story matters. The second shows us where its question still comes up.', prompt: 'What would a reader miss if they never considered my interpretation?'},
 {title: 'Ending on an idea you’ve earned', explanation: 'Your last sentence should grow out of evidence you’ve already discussed. A return to an image from the work, a sharper version of your claim, or a question your essay has prepared can all work.',
  weak: 'In the end, we should all follow our dreams and never give up.',
  strong: 'Chopin suggests we should also ask whether she gets to choose.',
  why: 'The first version could end an essay about almost anything. The second belongs to this story and this argument.', prompt: 'Could this sentence end somebody else’s essay? If so, make it mine.'},
 {title: 'Avoiding repeats, surprises, and sermons', explanation: 'Don’t copy your thesis, add new evidence, or turn the theme into a lecture. Keep the limits you admitted in the body. One story can suggest something about people. It can’t prove something about all of them.',
  weak: 'This proves that all marriages destroy women. Also, Chopin’s other stories have symbols too. Everyone should think twice before getting married.',
  strong: 'That pairing makes the story hard to file away as a tale about a bad marriage, since Brently isn’t a bad husband.',
  why: 'The weaker version overclaims, opens a new topic, and then gives advice. The stronger version keeps an honest limit, and the argument is better for it.', prompt: 'Did I promise more than one book can prove?', clip: 'conclusion-6', clipLabel: 'avoiding repetition, new arguments, and overstatement'}
];
const COMET = {
 thesis: 'In “The Comet,” W. E. B. Du Bois uses an emptied New York and an abrupt ending to suggest that racism lasts because people rebuild it every day.',
 reasons: [
  'Setting: The body shows that Jim can walk into places that refused him a day earlier, once no one is there to refuse him.',
  'Plot: The body shows that the old rules come back within minutes of the rescue party’s arrival.',
  'Limit: The body admits that Jim and Julia don’t become equals instantly. Both of them carry old habits into the empty city.'
 ]
};
const GUIDED = [
 {title: 'Identify the moves', instruction: 'These four sentences are out of order. Match each one to its main job. Some sentences do more than one job, so choose the strongest match.', ...COMET,
  sentences: [
   ['That should bother any reader who thinks of prejudice as something that fades on its own with time.', 'Explain why it matters'],
   ['For Du Bois, the comet doesn’t end racism. It only interrupts it.', 'Return'],
   ['If the old world can be rebuilt in a few minutes, then leaving it broken has to be a decision.', 'End purposefully'],
   ['The empty streets show us that the barriers needed people to hold them up, and the rescue shows us how eager people are to go back to work on them.', 'Connect']
  ], hint: 'Which sentence puts setting and plot together? Which one could be the last line? Which one restates the argument? Which one turns to readers?',
  explanations: ['Sentence 1 explains why this reading matters by naming a belief it challenges.', 'Sentence 2 returns to the interpretation in fresh language.', 'Sentence 3 ends on an idea that grows out of the rest of the essay.', 'Sentence 4 connects the two elements, setting and plot, and says what they show together.'],
  model: 'In a finished conclusion, these sentences could go 2, 4, 1, 3: return, connect, explain why it matters, and end purposefully. They’re jobs, not a four-sentence formula. In a seven-page essay, each one might take two or three sentences.'},
 {title: 'Connect instead of listing', instruction: 'Choose the sentence that explains what the two elements show together.',
  thesis: 'In “The Story of an Hour,” Chopin uses irony and characterization to suggest that protecting someone isn’t the same as understanding her.',
  reasons: ['Irony: The body shows that every attempt to protect Louise misses what she’s really feeling.', 'Characterization: The body shows that Josephine and Richards are kind, careful, and wrong.', 'Limit: The body admits that Louise never tells them the truth, either.'],
  options: [
   ['Chopin uses irony when the doctors explain the death, and she also uses characterization when she describes Josephine and Richards.', 'This lists the elements. What do they do together?'],
   ['Because Josephine and Richards really do care, the irony stings more: kindness alone isn’t enough to let them see her.', 'This explains how one element makes the other stronger.'],
   ['Chopin proves that no one ever understands anyone.', 'One story can’t prove that, and the body didn’t claim it.']
  ], correct: 1, hint: 'Look for a sentence that would stop making sense if you took out one of the elements.', model: 'Because Josephine and Richards really do care, the irony stings more: kindness alone isn’t enough to let them see her.'},
 {title: 'Make the significance specific', instruction: 'Replace “This story is important for everyone” with a sentence that explains why this reading matters.',
  thesis: 'In “Cinderella,” the strict midnight deadline and the glass slipper suggest that being noticed isn’t the same as being known.',
  reasons: ['Plot: The body shows that the prince spends whole evenings with Cinderella and still can’t say who she is.', 'Symbol: The body shows that he has to rely on a shoe to find her.', 'Limit: The body admits that the tale still treats the marriage as a happy ending.'],
  options: [
   ['For anyone who has been admired for an image, the tale’s happy ending leaves an uncomfortable question: does he love her, or the slipper?', 'This names a recognizable experience and uses evidence from the body to show what’s at stake.'],
   ['People should never judge others by how they look.', 'This turns a theme into advice, and it isn’t quite what the essay argued.'],
   ['This matters because fairy tales are an important part of our culture, and people all over the world have been telling them to children for hundreds of years.', 'This is about fairy tales in general. It doesn’t use the essay’s interpretation.']
  ], correct: 0, hint: 'Which choice could only come from an essay about this thesis?', model: 'For anyone who has been admired for an image, the tale’s happy ending leaves an uncomfortable question: does he love her, or the slipper?'},
 {title: 'Repair the whole ending', instruction: 'Find the problems in this draft. Then write your own repair. Keep the interpretation, connect the elements, and end on an idea the essay has earned.', ...COMET,
  weak: 'In conclusion, W. E. B. Du Bois uses an emptied New York and an abrupt ending to suggest that racism lasts because people rebuild it every day. This proves that racism can never be changed. Du Bois also wrote many other books, and his use of Biblical language is interesting too.',
  problems: [['It claims that one story proves something about all of history.', true], ['It explains what the setting and the plot show together.', false], ['It copies the thesis instead of returning to it in fresh language.', true], ['It opens a new topic the essay never discussed.', true]],
  hint: 'Compare the first sentence with the thesis. Then look for the word “proves” and the word “also.”',
  model: 'For Du Bois, the comet doesn’t end racism. It only interrupts it. The empty streets show us that the barriers needed people to hold them up, and the rescue shows us how eager people are to go back to work on them. Even Jim and Julia, alone at the top of a tower, have to fight their own habits before they can look at each other. That should bother any reader who thinks of prejudice as something that fades on its own with time. If the old world can be rebuilt in a few minutes, then leaving it broken has to be a decision.'}
];
const QUESTIONS = [
 {concept: 0, title: 'Say it again, but better', thesis: 'In “The Boy Who Cried Wolf,” repetition and the villagers’ growing silence suggest that trust is something a community spends, not something it owns.', reasons: ['Plot: The body shows how each false alarm gets a smaller response.', 'Character: The body shows that the villagers change more than the boy does.'], prompt: 'Which sentence returns to the interpretation in fresh language?', correct: 2, options: [
  ['In conclusion, repetition and the villagers’ growing silence suggest that trust is something a community spends, not something it owns.', 'This copies the thesis and adds “in conclusion.”'],
  ['In the end, the wolf comes and no one helps the boy.', 'This reports the ending of the story instead of returning to the argument.'],
  ['The boy’s last cry goes unanswered because he has already used up everyone’s belief in him.', 'This makes the same argument in new words, with a detail from the tale to support it.'],
  ['Lying is a serious problem in schools today.', 'This leaves the interpretation behind and starts a new subject.']]},
 {concept: 0, title: 'Keep the size of your claim', thesis: 'In “The Comet,” Du Bois uses the silent city to suggest that segregation depended on people enforcing it.', reasons: ['Setting: The body shows that doors open to Jim once no one guards them.', 'Limit: The body focuses on this story’s New York, not on every place and time.'], prompt: 'Which return keeps the claim the same size?', correct: 0, options: [
  ['In Du Bois’s silent city, the doors were never the barrier. The people at the doors were.', 'It restates the claim about this story’s setting and stays within what the essay proved.'],
  ['Du Bois proves that every law in history has depended on fear, and that no city has ever been free of it.', 'This is a much bigger claim than the essay made.'],
  ['The city is silent.', 'This describes the setting, but the interpretation is missing.'],
  ['Cities should have better emergency plans for comets.', 'This leaves the theme behind for a completely different subject.']]},
 {concept: 1, title: 'Find what the elements share', thesis: 'In the myth of Icarus, the wax wings and the father’s ignored warning suggest that a gift can be dangerous when the giver can’t control how it’s used.', reasons: ['Symbol: The body shows that the wings are both an escape and a hazard.', 'Character: The body shows that Daedalus is brilliant but can’t make his son listen.'], prompt: 'Which sentence synthesizes the two elements?', correct: 1, options: [
  ['The myth uses wings as a symbol, it uses a father as a character, and both of them are important parts of the story that Icarus lives and dies in.', 'This lists two things without connecting them.'],
  ['Daedalus can build wings that fly, but he can’t build a son who’ll listen, and the myth lives in the gap between those two skills.', 'It puts symbol and character together and says something neither one shows alone.'],
  ['Wax melts when it’s heated.', 'True, but that’s a fact about wax, not an insight about the myth.'],
  ['The myth also has an interesting setting, since the sea is often a symbol.', 'This opens a new element instead of connecting the two the essay developed.']]},
 {concept: 1, title: 'Explain how they work together', thesis: 'In “The Story of an Hour,” Chopin uses a close narrator and a crowd of worried friends to suggest that a person can be surrounded and still be alone.', reasons: ['Narration: The body shows that only readers hear Louise’s thoughts.', 'Character: The body shows that her family and friends read her silence as grief.'], prompt: 'Which sentence explains the relationship between the elements?', correct: 3, options: [
  ['The narrator is close. The friends are worried. Louise is alone. All of this is true from the first paragraph to the last.', 'These are separate statements with no relationship. What links them?'],
  ['Narration is the most important element in all fiction.', 'This is a claim about all fiction, and the essay didn’t try to prove it.'],
  ['Louise should have told her sister how she felt.', 'This gives advice to a character instead of explaining the elements.'],
  ['Because the narrator lets us in, we can measure exactly how far outside everyone else is.', 'It shows how the narration changes the way we see the other characters.']]},
 {concept: 2, title: 'Widen it without losing it', thesis: 'In “The Tortoise and the Hare,” the hare’s nap and the tortoise’s silence suggest that confidence can hide a lack of discipline.', reasons: ['Plot: The body shows that the nap comes right after the hare’s biggest boast.', 'Character: The body shows that the tortoise never argues back.'], prompt: 'Which sentence best moves from the fable to people?', correct: 1, options: [
  ['Everyone in the world can relate to this story.', '“Everyone” is too big to picture. Who, exactly?'],
  ['Anyone who has coasted on early praise will recognize the hare’s nap.', 'It names a specific, familiar experience and ties it to a detail from the fable.'],
  ['Tortoises can live for over a hundred years.', 'This is about tortoises, not about the theme.'],
  ['Society needs to change.', 'How, and what does that have to do with the hare? It’s too vague.']]},
 {concept: 2, title: 'Choose the closest connection', thesis: 'In “The Comet,” Du Bois uses the ride to Harlem to suggest that a disaster doesn’t erase the question of whose losses get counted.', reasons: ['Plot: The body shows that Jim has to insist on going to Harlem before they search for Julia’s father.', 'Character: The body shows Julia’s impatience and then her understanding.'], prompt: 'Which group does this interpretation connect to most clearly?', correct: 2, options: [
  ['People who enjoy driving', 'The essay isn’t about the car. It’s about whose grief comes first.'],
  ['All human beings who have ever lived through anything difficult', 'That’s so wide that the connection disappears.'],
  ['Communities whose losses get less attention after a disaster', 'Yes. It comes straight from the body’s point about whose losses get counted.'],
  ['Scientists who study comets', 'The comet drives the plot, but it isn’t what the essay argues about.']]},
 {concept: 3, title: 'Answer “So what?”', thesis: 'In “Little Red Riding Hood,” the wolf’s polite questions and the grandmother’s disguise suggest that danger often borrows a familiar voice.', reasons: ['Dialogue: The body shows that the wolf never threatens her on the path.', 'Symbol: The body shows that the disguise works because it looks like someone she loves.'], prompt: 'Which sentence best explains why this reading matters?', correct: 0, options: [
  ['If the wolf is dangerous because he’s polite, then the tale isn’t warning us about strangers who look scary. It’s warning us about how easily comfort lowers our guard.', 'It explains what changes when we accept this interpretation.'],
  ['This is a very important and meaningful story.', 'It says the story matters without telling us why.'],
  ['The tale has been retold many times around the world.', 'This is background. It doesn’t use the interpretation.'],
  ['This proves that no one should ever talk to strangers.', 'It turns the tale into a rule and claims more than the essay showed.']]},
 {concept: 3, title: 'Connect then and now', thesis: 'In “The Story of an Hour,” Chopin uses the doctors’ final words to suggest that people in authority can be confident and wrong about a woman’s inner life.', reasons: ['Irony: The body shows that readers know something the doctors don’t.', 'Narration: The body shows that Chopin gives the doctors the last word and lets it be mistaken.'], prompt: 'Which sentence explains significance without overclaiming?', correct: 3, options: [
  ['Doctors are always wrong about women.', 'One story can’t support “always.”'],
  ['Chopin’s story was published in 1894.', 'The date belongs in the introduction, and here it doesn’t lead to an idea.'],
  ['This matters because health is important, and people should always get a second opinion when a doctor tells them something about their lives.', 'This is too general. It doesn’t use the essay’s point about who gets to explain Louise.'],
  ['For readers who’ve had their own feelings explained to them by someone in charge, the last line still lands like an insult.', 'It connects the interpretation to a real experience and stays close to the text.']]},
 {concept: 4, title: 'Pick an ending you’ve earned', thesis: 'In “The Three Little Pigs,” the repeated knock and the third pig’s patience suggest that safety depends on work done before anyone is watching.', reasons: ['Plot: The body shows that the same threat arrives three times and only the preparation changes.', 'Character: The body shows that the third pig’s work looks unnecessary until it isn’t.'], prompt: 'Which final sentence grows out of this essay?', correct: 2, options: [
  ['Always believe in yourself and never give up.', 'This could end almost any essay, and it isn’t what this one argued.'],
  ['Brick is also a better choice for fire safety.', 'That’s a new argument, and the essay has no room left to prove it.'],
  ['By the time the wolf knocks, the story is already over. It ended when the third pig picked up the last brick.', 'It returns to an image from the tale and sharpens the essay’s claim about preparation.'],
  ['And that’s all I have to say about the three little pigs.', 'This announces the end instead of making it mean something.']]},
 {concept: 4, title: 'Return to an image', thesis: 'In “The Comet,” Du Bois uses the money pressed into Jim’s hand to suggest that gratitude can be a way of putting someone back in his place.', reasons: ['Symbol: The body shows that the bills turn a shared survival into a paid service.', 'Character: The body shows that Julia’s father thinks he’s being generous.'], prompt: 'Which ending uses an image to develop the interpretation?', correct: 1, options: [
  ['Money is a symbol in many works of literature, and readers can usually find it wherever characters are rich, poor, or somewhere in between.', 'This moves away from the story to a general statement.'],
  ['For one night, no one in the city could tell Jim what he was worth. Then someone reached for his wallet.', 'It brings back the image of the money and lets it finish the argument.'],
  ['Jim should have given the money back.', 'This judges a character’s choice instead of interpreting the author’s.'],
  ['The bills could be worth a lot today because of inflation.', 'This takes the image literally and loses the theme.']]},
 {concept: 5, title: 'Keep an honest limit', thesis: 'In “The Story of an Hour,” Chopin uses Brently’s kindness to suggest that control doesn’t have to be cruel to be real.', reasons: ['Character: The body shows that Louise remembers her husband’s love.', 'Limit: The body admits that we see the marriage only through Louise’s thoughts during one hour.'], prompt: 'Which sentence respects the limit in the body?', correct: 0, options: [
  ['We only get Louise’s side, and only for an hour, but that hour is enough to make his kindness look complicated.', 'It admits what we can’t know and still makes a clear point.'],
  ['Brently controlled every moment of Louise’s life.', 'The story doesn’t show that, and the essay admitted it.'],
  ['All kind husbands are secretly controlling, and any wife who says she’s happy just hasn’t noticed it yet.', 'This jumps from one marriage to all of them.'],
  ['Because we can’t know for sure, the story has no meaning.', 'A limit makes your claim more precise. It doesn’t cancel it.']]},
 {concept: 5, title: 'Spot the new argument', thesis: 'In the myth of Icarus, the wax wings and the father’s ignored warning suggest that a gift can be dangerous when the giver can’t control how it’s used.', reasons: ['Symbol: The body shows that the wings are both an escape and a hazard.', 'Character: The body shows that Daedalus can’t make his son listen.'], prompt: 'Which sentence doesn’t belong in this conclusion?', correct: 3, options: [
  ['Daedalus gets exactly what he designed and nothing he wanted, because he could shape wax but not his son.', 'This returns to the argument in fresh language, so it belongs.'],
  ['Parents who hand over car keys know something about wax wings.', 'This widens from the myth to a familiar experience, so it belongs.'],
  ['The wings work perfectly. That’s the problem.', 'This sharpens the essay’s idea about the gift, so it belongs.'],
  ['The labyrinth is also a symbol, since it represents the mind of King Minos.', 'This adds a new symbol and a new claim with no evidence. It needs its own paragraph, or it needs to go.']]}
];
