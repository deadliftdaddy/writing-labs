'use strict';
/* “A Rose for Emily”: the passage and everything written for it. Paragraph numbers match Reading Closely. */
const STORY = {
  slug: 'faulkner-a-rose-for-emily',
  title: 'A Rose for Emily',
  author_name: 'William Faulkner',
  last: 'Faulkner',
  welcome: 'Let’s slow down. You’ve read all of “A Rose for Emily,” so now we’ll spend some time with only its first three paragraphs. What can an opening tell you once you already know the ending? Finish the whole story before you start.',
  about: '<p>“A Rose for Emily” appeared in the magazine <em>The Forum</em> in April 1930. It was Faulkner’s first story in a national magazine. It takes place in Jefferson, a Mississippi town he invented and returned to in many of his books.</p><p>Readers often call the story <strong>Southern Gothic</strong>. Think of a horror-movie house, and then move it to a small Southern town: decay, secrets, and a past that won’t stay buried.</p>',
  author: '<p>William Faulkner (1897 to 1962) spent most of his life in Oxford, Mississippi, a town a lot like Jefferson. He set much of his fiction in an invented county there, which he named Yoknapatawpha. He received the Nobel Prize in Literature for 1949.</p>',
  note: 'paragraph 3 describes a racist town law, in the language of the story’s time. It’s part of what we’ll be reading closely.',
  passage: [
    {n: 1, text: "When Miss Emily Grierson died, our whole town went to her funeral: the men through a sort of respectful affection for a fallen monument, the women mostly out of curiosity to see the inside of her house, which no one save an old man-servant—a combined gardener and cook—had seen in at least ten years."},
    {n: 2, text: "It was a big, squarish frame house that had once been white, decorated with cupolas and spires and scrolled balconies in the heavily lightsome style of the seventies, set on what had once been our most select street. But garages and cotton gins had encroached and obliterated even the august names of that neighborhood; only Miss Emily’s house was left, lifting its stubborn and coquettish decay above the cotton wagons and the gasoline pumps—an eyesore among eyesores. And now Miss Emily had gone to join the representatives of those august names where they lay in the cedar-bemused cemetery among the ranked and anonymous graves of Union and Confederate soldiers who fell at the battle of Jefferson."},
    {n: 3, text: "Alive, Miss Emily had been a tradition, a duty, and a care; a sort of hereditary obligation upon the town, dating from that day in 1894 when Colonel Sartoris, the mayor—he who fathered the edict that no Negro woman should appear on the streets without an apron—remitted her taxes, the dispensation dating from the death of her father on into perpetuity. Not that Miss Emily would have accepted charity. Colonel Sartoris invented an involved tale to the effect that Miss Emily’s father had loaned money to the town, which the town, as a matter of business, preferred this way of repaying. Only a man of Colonel Sartoris’ generation and thought could have invented it, and only a woman could have believed it."}
  ],
  glossary: [
    ['cupolas', 'small domes on top of a roof'],
    ['lightsome', 'light and graceful'],
    ['encroached', 'moved in, little by little, where they weren’t wanted'],
    ['august', 'grand and respected'],
    ['coquettish', 'flirtatious'],
    ['bemused', 'dazed or lost in thought'],
    ['edict', 'an official order'],
    ['remitted', 'canceled, when it’s used about a debt or tax'],
    ['dispensation', 'special permission not to follow a rule'],
    ['into perpetuity', 'forever']
  ],
  source: 'Text from <em>The Forum</em>, April 1930, as printed in <em>Reading Closely</em>. The full story is in your textbook.',
  retellHint: 'Who’s telling us this? What has happened, what do they describe, and what do we learn about Miss Emily’s taxes?',
  look: [
    'Who is included in “our”? Does the whole town get to speak?',
    'The men and the women go to the same funeral. Do they go for the same reasons?',
    'Read the description of the house out loud. Which words would you expect for a building, and which ones surprise you?',
    'What surrounds the house now? What used to?',
    'Paragraph 3 lists three things Miss Emily had been to the town. Would you want to be described that way?',
    'Two different things are blamed on, or credited to, Colonel Sartoris. Why would the narrator put them in the same sentence?',
    'Look at the last sentence of the passage. Who does the narrator seem to be judging?'
  ],
  beyond: 'Chapter 3 already works with “our whole town,” so try to find something we didn’t cover there.',
  contexts: [
    {id: 'war', title: 'After the Civil War', fact: 'The war ended in 1865. “The seventies” in paragraph 2 are the 1870s, when the South was rebuilding and formerly enslaved people were claiming new rights.'},
    {id: 'law', title: 'Laws in the 1890s', fact: 'In 1890, Mississippi adopted a new constitution designed to keep Black men from voting. Across the South, laws and local rules controlled where Black people could go and how they could appear in public. Paragraph 3 is set in 1894.'},
    {id: 'monuments', title: 'Monuments in town squares', fact: 'Between the 1890s and the 1920s, hundreds of Confederate monuments went up in Southern towns. Oxford, Faulkner’s hometown, put one on its courthouse square in 1907.'},
    {id: 'change', title: 'Cars, cotton, and new money', fact: 'By the time Faulkner published this story, cars were replacing horses and wagons, even in small towns. Garages and gas stations were opening on streets where wealthy families had once built their homes.'},
    {id: 'women', title: 'What was expected of “ladies”', fact: 'When Miss Emily was young, a wealthy white Southern woman was expected to be protected and provided for by her father, and later by her husband. Few respectable ways to earn a living were open to her.'}
  ],
  frames: [
    'By describing ____ as “____” (Faulkner, par. ____), Faulkner suggests that ____.',
    'The narrator seems to ____, but the words “____” (Faulkner, par. ____) reveal ____.',
    'Faulkner sets ____ beside ____ to show that the town ____.',
    'At first, this passage seems to be about ____. Look closer, and it’s about ____.'
  ],
  sortsFrom: '“The Story of an Hour”',
  clip: 'Not sure whether your idea is strong enough? Bulk tests three claims in about a minute.',
  dialogue: false,
  sorts: {
    observe: {labels: ['Retelling', 'Observation', 'Interpretation'], items: [
      {t: 'The open window shows Louise a life she hasn’t let herself want.', a: 2, why: 'It says what the window means. You’d need observations to back it up.', hint: 'Does this sentence point to words on the page, or does it say what something means?'},
      {t: 'Chopin describes the armchair as “comfortable, roomy” and sets it “facing the open window.”', a: 1, why: 'It points to exact words and leaves the meaning for later.', hint: 'This one quotes the author’s words. What does that make it?'},
      {t: 'Louise goes upstairs to her room alone and sits down.', a: 0, why: 'It reports what happens. That’s useful, but it doesn’t look at the wording yet.', hint: 'Could you write this sentence without looking at how Chopin worded anything?'},
      {t: 'Chopin writes the same word three times in a row: “free, free, free!”', a: 1, why: 'It points to how the line is written. Next you could ask why the word repeats.', hint: 'It quotes the line and points to a repeated word. It hasn’t explained why.'}
    ]},
    claim: {labels: ['Too obvious to argue', 'No proof in the story', 'Worth arguing'], items: [
      {t: 'Chopin uses several literary elements, such as setting and irony, to tell a story about a woman and her marriage.', a: 0, why: 'Long, but empty. Every reader would nod, and nobody learns anything.', hint: 'Try to imagine someone disagreeing. Could they?'},
      {t: 'Josephine’s kindness is part of what keeps Louise trapped.', a: 2, why: 'Someone could push back, and you could quote Josephine at the door to defend it.', hint: 'Could a reader disagree? Could you quote Josephine to support it?'},
      {t: 'Louise has been pretending to have a weak heart for years so that everyone will leave her alone.', a: 1, why: 'It’s a fun theory, but the narrator tells us about her heart trouble, and nothing in the story says she’s faking.', hint: 'Which line would you quote to prove it?'},
      {t: 'The doctors’ final words are the cruelest joke in the story.', a: 2, why: 'It’s short, but it takes a position. You could quote “the joy that kills” and explain who gets it wrong.', hint: 'Is there a line you could quote? Could someone pick a different moment?'}
    ]}
  },
  further: '<p>Your claim covers only three paragraphs, but it can grow. Does your pattern come back later in the story? Look for another moment when the town watches the house, or explains Miss Emily to itself. If the pattern changes, that’s even better. Now you’ve got the start of an essay.</p><p>You’ll use the same steps on your novel for the Literary Analysis. Pick one short passage, run it through this workout, and bring your claim to the <a href="../../thesis-trail/index.html">Thesis Trail</a>.</p>'
};
