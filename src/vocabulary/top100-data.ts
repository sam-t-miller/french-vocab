import type { PartOfSpeech, VocabularyLemma } from './types';

// Ranks, headwords, POS and concise meanings adapted from the CC BY-SA 4.0
// source below. The app's prompts and form cues are a learner-focused curation.
const rows: readonly [number, string, PartOfSpeech, string, string?, string?][] = [
  [1,'le','determiner','the'],[2,'être','verb','to be'],[3,'je','pronoun','I'],[4,'de','preposition','of; from'],[5,'avoir','verb','to have'],
  [6,'ce','determiner','this; that'],[7,'que','conjunction','that; what; than'],[8,'un','determiner','a; an; one'],[9,'pas','adverb','not'],[10,'ne','adverb','not (with pas)'],
  [11,'il','pronoun','he; it'],[12,'vous','pronoun','you (polite or plural)'],[13,'tu','pronoun','you (informal)'],[14,'à','preposition','to; at; in'],[15,'et','conjunction','and'],
  [16,'aller','verb','to go'],[17,'en','preposition','in; some; of it'],[18,'faire','verb','to do; to make'],[19,'ça','pronoun','that; it'],[20,'on','pronoun','we; one; people'],
  [21,'me','pronoun','me; myself'],[22,'pour','preposition','for; to'],[23,'te','pronoun','you (informal)'],[24,'mon','determiner','my'],[25,'pouvoir','verb','can; to be able to'],
  [26,'dire','verb','to say; to tell'],[27,'tout','determiner','all; every'],[28,'se','pronoun','oneself'],[29,'des','determiner','some; of the'],[30,'vouloir','verb','to want'],
  [31,'elle','pronoun','she; it'],[32,'qui','pronoun','who; which; that'],[33,'mais','conjunction','but'],[34,'moi','pronoun','me (stressed)'],[35,'nous','pronoun','we; us'],
  [36,'savoir','verb','to know'],[37,'dans','preposition','in; inside'],[38,'y','pronoun','there'],[39,'bien','adverb','well; really'],[40,'si','conjunction','if; so; yes'],
  [41,'du','determiner','some; of the'],[42,'non','adverb','no'],[43,'avec','preposition','with'],[44,'devoir','verb','must; to have to'],[45,'son','determiner','his; her; its'],
  [46,'plus','adverb','more; no longer'],[47,'voir','verb','to see'],[48,'ton','determiner','your (informal)'],[49,'au','preposition','to the; at the'],[50,'oui','interjection','yes'],
  [51,'sur','preposition','on; about'],[52,'toi','pronoun','you (stressed, informal)'],[53,'quoi','pronoun','what'],[54,'votre','determiner','your (polite or plural)'],[55,'comme','conjunction','like; as'],
  [56,'venir','verb','to come'],[57,'lui','pronoun','him; to him; to her'],[58,'ici','adverb','here'],[59,'bon','adjective','good; well; OK'],[60,'est-ce','interjection','question marker'],
  [61,'là','adverb','there; here'],[62,'pourquoi','adverb','why'],[63,'parler','verb','to speak; to talk'],[64,'chose','noun','thing','feminine','la'],[65,'penser','verb','to think'],
  [66,'où','adverb','where'],[67,'rien','pronoun','nothing'],[68,'prendre','verb','to take'],[69,'quand','conjunction','when'],[70,'alors','adverb','so; then'],
  [71,'comment','adverb','how'],[72,'croire','verb','to believe; to think'],[73,'par','preposition','by; through'],[74,'aimer','verb','to love; to like'],[75,'notre','determiner','our'],
  [76,'ou','conjunction','or'],[77,'passer','verb','to pass; to spend (time)'],[78,'trouver','verb','to find'],[79,'merci','interjection','thank you'],[80,'juste','adjective','just; fair'],
  [81,'monsieur','noun','sir; Mr.','masculine','le'],[82,'très','adverb','very'],[83,'jamais','adverb','never'],[84,'laisser','verb','to leave; to let'],[85,'aussi','adverb','also; too'],
  [86,'autre','adjective','other'],[87,'vraiment','adverb','really'],[88,'même','adverb','even; same'],[89,'attendre','verb','to wait (for)'],[90,'falloir','verb','to be necessary (il faut)'],
  [91,'deux','determiner','two'],[92,'arriver','verb','to arrive; to happen'],[93,'donner','verb','to give'],[94,'appeler','verb','to call'],[95,'maintenant','adverb','now'],
  [96,'temps','noun','time; weather','masculine','le'],[97,'petit','adjective','small; little'],[98,'peu','adverb','little; not much'],[99,'quelque','determiner','some'],[100,'regarder','verb','to look at; to watch'],
];

const idFor = (lemma: string, pos: PartOfSpeech) => `${lemma}:${pos}`;
const formsByLemma: Readonly<Record<string, VocabularyLemma['forms']>> = {
  être: [{ form: 'suis', grammaticalCue: 'present, first-person singular', writingPrompt: { english: 'I am', acceptedAnswers: [{ text: 'je suis' }] } }, { form: 'sommes', grammaticalCue: 'present, first-person plural', writingPrompt: { english: 'we are', acceptedAnswers: [{ text: 'nous sommes' }] } }, { form: 'est', grammaticalCue: 'present, third-person singular' }],
  avoir: [{ form: 'ai', grammaticalCue: 'present, first-person singular', writingPrompt: { english: 'I have', acceptedAnswers: [{ text: 'j\'ai' }] } }, { form: 'a', grammaticalCue: 'present, third-person singular' }],
  aller: [{ form: 'vais', grammaticalCue: 'present, first-person singular', writingPrompt: { english: 'I go', acceptedAnswers: [{ text: 'je vais' }] } }, { form: 'va', grammaticalCue: 'present, third-person singular' }],
  faire: [{ form: 'fais', grammaticalCue: 'present, first-person singular' }, { form: 'fait', grammaticalCue: 'present, third-person singular' }],
};
const lexique = { name: 'Lexique 3.83', url: 'https://www.lexique.org/', license: 'CC BY-SA 4.0', note: 'Frequency ranks aggregated over lemmas from film and television dialogue.' } as const;
const frequencyList = { name: 'Mindomax, Most Common French Words: The Top 100, Ranked', url: 'https://www.mindomax.com/common-french-words', license: 'CC BY-SA 4.0', note: 'Ranked aggregation of OpenSubtitles2018 word counts grouped into lemmas with Lexique 3.83.' } as const;
const wiktionary = { name: 'Wiktionary (via Kaikki.org)', url: 'https://kaikki.org/dictionary/French/', license: 'CC BY-SA 4.0', note: 'Adapted English glosses.' } as const;

export const top100Vocabulary: readonly VocabularyLemma[] = rows.map(([frequencyRank, lemma, partOfSpeech, gloss, gender, article]) => {
  const prompt = { english: gloss, acceptedAnswers: [{ text: lemma }] };
  return {
    id: idFor(lemma, partOfSpeech), lemma, frequencyRank, partOfSpeech,
    ...(gender ? { gender: gender as 'feminine' | 'masculine', article } : {}),
    glosses: [{ text: gloss }], writingPrompts: [prompt], forms: formsByLemma[lemma] ?? [],
    sources: [frequencyList, lexique, wiktionary],
  };
});
