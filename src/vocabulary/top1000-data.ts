import type { PartOfSpeech, VocabularyLemma } from './types';

// OpenSubtitles 2018 ranks and Wiktionary meanings adapted from the Noos
// French frequency list. The source omits flagged vulgar words; frequencyRank
// is the dense order after those omissions and sourceRank retains the published rank.
const rows: readonly {
  rank: number;
  sourceRank: number;
  lemma: string;
  pos: PartOfSpeech;
  gloss: string;
  gender?: 'masculine' | 'feminine';
}[] = [
  {
    "rank": 1,
    "sourceRank": 1,
    "lemma": "être",
    "pos": "verb",
    "gloss": "to be"
  },
  {
    "rank": 2,
    "sourceRank": 2,
    "lemma": "avoir",
    "pos": "verb",
    "gloss": "to have; to own; to possess; to get"
  },
  {
    "rank": 3,
    "sourceRank": 3,
    "lemma": "de",
    "pos": "preposition",
    "gloss": "from (used to indicate origin)"
  },
  {
    "rank": 4,
    "sourceRank": 4,
    "lemma": "je",
    "pos": "pronoun",
    "gloss": "I"
  },
  {
    "rank": 5,
    "sourceRank": 5,
    "lemma": "pas",
    "pos": "adverb",
    "gloss": "The most common adverb of negation in French, typically translating into English as not, don't, doesn't, etc"
  },
  {
    "rank": 6,
    "sourceRank": 6,
    "lemma": "le",
    "pos": "article",
    "gloss": "the (definite article)"
  },
  {
    "rank": 7,
    "sourceRank": 7,
    "lemma": "que",
    "pos": "conjunction",
    "gloss": "that (introduces a subordinate noun clause and connects it to its parent clause)"
  },
  {
    "rank": 8,
    "sourceRank": 8,
    "lemma": "la",
    "pos": "article",
    "gloss": "feminine of le: the"
  },
  {
    "rank": 9,
    "sourceRank": 9,
    "lemma": "vous",
    "pos": "pronoun",
    "gloss": "you (all)"
  },
  {
    "rank": 10,
    "sourceRank": 10,
    "lemma": "tu",
    "pos": "pronoun",
    "gloss": "you (singular)"
  },
  {
    "rank": 11,
    "sourceRank": 11,
    "lemma": "un",
    "pos": "article",
    "gloss": "an, a"
  },
  {
    "rank": 12,
    "sourceRank": 12,
    "lemma": "c'",
    "pos": "pronoun",
    "gloss": "apocopic form of ce"
  },
  {
    "rank": 13,
    "sourceRank": 13,
    "lemma": "à",
    "pos": "preposition",
    "gloss": "to (destination)"
  },
  {
    "rank": 14,
    "sourceRank": 14,
    "lemma": "et",
    "pos": "conjunction",
    "gloss": "and"
  },
  {
    "rank": 15,
    "sourceRank": 15,
    "lemma": "il",
    "pos": "pronoun",
    "gloss": "he (third-person singular masculine subject pronoun for human subject)"
  },
  {
    "rank": 16,
    "sourceRank": 16,
    "lemma": "l'",
    "pos": "article",
    "gloss": "apocopic form of le, la: the"
  },
  {
    "rank": 17,
    "sourceRank": 17,
    "lemma": "ne",
    "pos": "particle",
    "gloss": "not, no (used before a verb, with a coordinating negative element usually following; see usage notes)"
  },
  {
    "rank": 18,
    "sourceRank": 18,
    "lemma": "les",
    "pos": "article",
    "gloss": "plural of le: the"
  },
  {
    "rank": 19,
    "sourceRank": 19,
    "lemma": "j'",
    "pos": "pronoun",
    "gloss": "clitic form of je"
  },
  {
    "rank": 20,
    "sourceRank": 20,
    "lemma": "faire",
    "pos": "verb",
    "gloss": "to do"
  },
  {
    "rank": 21,
    "sourceRank": 21,
    "lemma": "en",
    "pos": "preposition",
    "gloss": "in (used to indicate space, also see usage notes)"
  },
  {
    "rank": 22,
    "sourceRank": 22,
    "lemma": "aller",
    "pos": "verb",
    "gloss": "to go"
  },
  {
    "rank": 23,
    "sourceRank": 23,
    "lemma": "on",
    "pos": "pronoun",
    "gloss": "one, people, you, someone (an unspecified individual)"
  },
  {
    "rank": 24,
    "sourceRank": 24,
    "lemma": "ça",
    "pos": "pronoun",
    "gloss": "that (distal demonstrative pronoun)"
  },
  {
    "rank": 25,
    "sourceRank": 25,
    "lemma": "une",
    "pos": "article",
    "gloss": "feminine singular of un (“a / an”), the feminine indefinite article"
  },
  {
    "rank": 26,
    "sourceRank": 26,
    "lemma": "d'",
    "pos": "preposition",
    "gloss": "apocopic form of de: of"
  },
  {
    "rank": 27,
    "sourceRank": 27,
    "lemma": "ce",
    "pos": "pronoun",
    "gloss": "it, this, that (see § Usage notes)"
  },
  {
    "rank": 28,
    "sourceRank": 28,
    "lemma": "qu'",
    "pos": "conjunction",
    "gloss": "apocopic form of que (“that, which; only; etc.”)"
  },
  {
    "rank": 29,
    "sourceRank": 29,
    "lemma": "pour",
    "pos": "preposition",
    "gloss": "for (meant for, intended for)"
  },
  {
    "rank": 30,
    "sourceRank": 30,
    "lemma": "n'",
    "pos": "contraction",
    "gloss": "Prevocalic form of ne"
  },
  {
    "rank": 31,
    "sourceRank": 31,
    "lemma": "des",
    "pos": "article",
    "gloss": "plural of un (“some”, the plural indefinite article)"
  },
  {
    "rank": 32,
    "sourceRank": 32,
    "lemma": "pouvoir",
    "pos": "verb",
    "gloss": "can, to be able to"
  },
  {
    "rank": 33,
    "sourceRank": 33,
    "lemma": "dire",
    "pos": "verb",
    "gloss": "to say, to tell (to express through speech)"
  },
  {
    "rank": 34,
    "sourceRank": 34,
    "lemma": "qui",
    "pos": "pronoun",
    "gloss": "who, whom"
  },
  {
    "rank": 35,
    "sourceRank": 35,
    "lemma": "mais",
    "pos": "conjunction",
    "gloss": "but, although"
  },
  {
    "rank": 36,
    "sourceRank": 36,
    "lemma": "vouloir",
    "pos": "verb",
    "gloss": "to want, wish, desire"
  },
  {
    "rank": 37,
    "sourceRank": 37,
    "lemma": "savoir",
    "pos": "verb",
    "gloss": "to know (something)"
  },
  {
    "rank": 38,
    "sourceRank": 38,
    "lemma": "tout",
    "pos": "adverb",
    "gloss": "all"
  },
  {
    "rank": 39,
    "sourceRank": 39,
    "lemma": "dans",
    "pos": "preposition",
    "gloss": "to (indicates direction towards certain large subdivisions, see usage notes)"
  },
  {
    "rank": 40,
    "sourceRank": 40,
    "lemma": "nous",
    "pos": "pronoun",
    "gloss": "the plural personal pronoun in the first person: we"
  },
  {
    "rank": 41,
    "sourceRank": 41,
    "lemma": "elle",
    "pos": "pronoun",
    "gloss": "she"
  },
  {
    "rank": 42,
    "sourceRank": 42,
    "lemma": "me",
    "pos": "pronoun",
    "gloss": "me (direct object)"
  },
  {
    "rank": 43,
    "sourceRank": 43,
    "lemma": "bien",
    "pos": "adverb",
    "gloss": "well"
  },
  {
    "rank": 44,
    "sourceRank": 44,
    "lemma": "si",
    "pos": "conjunction",
    "gloss": "if, whether"
  },
  {
    "rank": 45,
    "sourceRank": 45,
    "lemma": "du",
    "pos": "article",
    "gloss": "Forms the partitive article"
  },
  {
    "rank": 46,
    "sourceRank": 46,
    "lemma": "y",
    "pos": "pronoun",
    "gloss": "there (at a place)"
  },
  {
    "rank": 47,
    "sourceRank": 47,
    "lemma": "non",
    "pos": "adverb",
    "gloss": "no"
  },
  {
    "rank": 48,
    "sourceRank": 48,
    "lemma": "t'",
    "pos": "pronoun",
    "gloss": "elided form of te"
  },
  {
    "rank": 49,
    "sourceRank": 49,
    "lemma": "avec",
    "pos": "preposition",
    "gloss": "with"
  },
  {
    "rank": 50,
    "sourceRank": 50,
    "lemma": "plus",
    "pos": "adverb",
    "gloss": "more, -er (comparative)"
  },
  {
    "rank": 51,
    "sourceRank": 51,
    "lemma": "mon",
    "pos": "determiner",
    "gloss": "my (used to qualify masculine nouns and vowel-initial words regardless of gender)"
  },
  {
    "rank": 52,
    "sourceRank": 52,
    "lemma": "m'",
    "pos": "pronoun",
    "gloss": "prevocalic form of me"
  },
  {
    "rank": 53,
    "sourceRank": 53,
    "lemma": "te",
    "pos": "pronoun",
    "gloss": "you"
  },
  {
    "rank": 54,
    "sourceRank": 54,
    "lemma": "au",
    "pos": "contraction",
    "gloss": "contraction of à + le, literally “to the, for the, at the”"
  },
  {
    "rank": 55,
    "sourceRank": 55,
    "lemma": "devoir",
    "pos": "verb",
    "gloss": "must, to have to, should (as a requirement)"
  },
  {
    "rank": 56,
    "sourceRank": 56,
    "lemma": "moi",
    "pos": "pronoun",
    "gloss": "me (first-person singular disjunctive pronoun)"
  },
  {
    "rank": 57,
    "sourceRank": 57,
    "lemma": "s'",
    "pos": "pronoun",
    "gloss": "Elision of se before a word beginning with a vowel"
  },
  {
    "rank": 58,
    "sourceRank": 58,
    "lemma": "oui",
    "pos": "adverb",
    "gloss": "yes"
  },
  {
    "rank": 59,
    "sourceRank": 59,
    "lemma": "voir",
    "pos": "verb",
    "gloss": "to see (visually)"
  },
  {
    "rank": 60,
    "sourceRank": 60,
    "lemma": "ils",
    "pos": "pronoun",
    "gloss": "they (male or mixed group)"
  },
  {
    "rank": 61,
    "sourceRank": 61,
    "lemma": "sur",
    "pos": "preposition",
    "gloss": "on, upon"
  },
  {
    "rank": 62,
    "sourceRank": 62,
    "lemma": "quoi",
    "pos": "pronoun",
    "gloss": "what"
  },
  {
    "rank": 63,
    "sourceRank": 63,
    "lemma": "se",
    "pos": "pronoun",
    "gloss": "himself"
  },
  {
    "rank": 64,
    "sourceRank": 64,
    "lemma": "comme",
    "pos": "conjunction",
    "gloss": "as (in the role of, by way of)"
  },
  {
    "rank": 65,
    "sourceRank": 65,
    "lemma": "venir",
    "pos": "verb",
    "gloss": "to come (to move from one place to another that is nearer the speaker)"
  },
  {
    "rank": 66,
    "sourceRank": 66,
    "lemma": "ici",
    "pos": "adverb",
    "gloss": "here"
  },
  {
    "rank": 67,
    "sourceRank": 67,
    "lemma": "ma",
    "pos": "determiner",
    "gloss": "feminine singular of mon"
  },
  {
    "rank": 68,
    "sourceRank": 68,
    "lemma": "toi",
    "pos": "pronoun",
    "gloss": "you (informal second-person singular personal pronoun, disjunctive)"
  },
  {
    "rank": 69,
    "sourceRank": 69,
    "lemma": "lui",
    "pos": "pronoun",
    "gloss": "him, he, it; the third-person masculine singular personal pronoun used after a preposition, or as the predicate of a linking verb, or when disjoined from a…"
  },
  {
    "rank": 70,
    "sourceRank": 70,
    "lemma": "votre",
    "pos": "determiner",
    "gloss": "your, belonging to you (plural or formal)"
  },
  {
    "rank": 71,
    "sourceRank": 71,
    "lemma": "pourquoi",
    "pos": "adverb",
    "gloss": "why"
  },
  {
    "rank": 72,
    "sourceRank": 72,
    "lemma": "chose",
    "pos": "noun",
    "gloss": "thing",
    "gender": "feminine"
  },
  {
    "rank": 73,
    "sourceRank": 73,
    "lemma": "où",
    "pos": "adverb",
    "gloss": "where (interrogative)"
  },
  {
    "rank": 74,
    "sourceRank": 74,
    "lemma": "là",
    "pos": "adverb",
    "gloss": "there"
  },
  {
    "rank": 75,
    "sourceRank": 75,
    "lemma": "rien",
    "pos": "pronoun",
    "gloss": "nothing"
  },
  {
    "rank": 76,
    "sourceRank": 76,
    "lemma": "penser",
    "pos": "verb",
    "gloss": "to think, reflect, concentrate one's mind on something"
  },
  {
    "rank": 77,
    "sourceRank": 77,
    "lemma": "parler",
    "pos": "verb",
    "gloss": "to speak, talk"
  },
  {
    "rank": 78,
    "sourceRank": 78,
    "lemma": "quand",
    "pos": "conjunction",
    "gloss": "when (at the time that)"
  },
  {
    "rank": 79,
    "sourceRank": 79,
    "lemma": "prendre",
    "pos": "verb",
    "gloss": "to take"
  },
  {
    "rank": 80,
    "sourceRank": 80,
    "lemma": "son",
    "pos": "determiner",
    "gloss": "his, her, their, its (used to qualify masculine nouns and before a vowel)"
  },
  {
    "rank": 81,
    "sourceRank": 81,
    "lemma": "autre",
    "pos": "adjective",
    "gloss": "other"
  },
  {
    "rank": 82,
    "sourceRank": 82,
    "lemma": "alors",
    "pos": "adverb",
    "gloss": "then (at that time)"
  },
  {
    "rank": 83,
    "sourceRank": 83,
    "lemma": "ton",
    "pos": "noun",
    "gloss": "tone (sound of a particular frequency)",
    "gender": "masculine"
  },
  {
    "rank": 84,
    "sourceRank": 84,
    "lemma": "bon",
    "pos": "adjective",
    "gloss": "good"
  },
  {
    "rank": 85,
    "sourceRank": 85,
    "lemma": "comment",
    "pos": "adverb",
    "gloss": "how"
  },
  {
    "rank": 86,
    "sourceRank": 86,
    "lemma": "par",
    "pos": "preposition",
    "gloss": "through"
  },
  {
    "rank": 87,
    "sourceRank": 87,
    "lemma": "passer",
    "pos": "verb",
    "gloss": "to go past"
  },
  {
    "rank": 88,
    "sourceRank": 88,
    "lemma": "ou",
    "pos": "conjunction",
    "gloss": "or"
  },
  {
    "rank": 89,
    "sourceRank": 89,
    "lemma": "quelque",
    "pos": "determiner",
    "gloss": "some (singular)"
  },
  {
    "rank": 90,
    "sourceRank": 90,
    "lemma": "merci",
    "pos": "noun",
    "gloss": "mercy",
    "gender": "feminine"
  },
  {
    "rank": 91,
    "sourceRank": 91,
    "lemma": "juste",
    "pos": "adverb",
    "gloss": "exactly, precisely"
  },
  {
    "rank": 92,
    "sourceRank": 92,
    "lemma": "très",
    "pos": "adverb",
    "gloss": "very"
  },
  {
    "rank": 93,
    "sourceRank": 93,
    "lemma": "aimer",
    "pos": "verb",
    "gloss": "to love (usually of a person, otherwise the meaning is closer to English like)"
  },
  {
    "rank": 94,
    "sourceRank": 94,
    "lemma": "trouver",
    "pos": "verb",
    "gloss": "to find; to retrieve something lost, turn up something hidden, or encounter something previously unknown to one"
  },
  {
    "rank": 95,
    "sourceRank": 95,
    "lemma": "croire",
    "pos": "verb",
    "gloss": "to believe (someone)"
  },
  {
    "rank": 96,
    "sourceRank": 96,
    "lemma": "jamais",
    "pos": "adverb",
    "gloss": "never"
  },
  {
    "rank": 97,
    "sourceRank": 97,
    "lemma": "aussi",
    "pos": "adverb",
    "gloss": "too, also, as well"
  },
  {
    "rank": 98,
    "sourceRank": 98,
    "lemma": "même",
    "pos": "adverb",
    "gloss": "even"
  },
  {
    "rank": 99,
    "sourceRank": 99,
    "lemma": "vraiment",
    "pos": "adverb",
    "gloss": "truly, really, genuinely"
  },
  {
    "rank": 100,
    "sourceRank": 100,
    "lemma": "sa",
    "pos": "determiner",
    "gloss": "his, her, its, their, one's"
  },
  {
    "rank": 101,
    "sourceRank": 101,
    "lemma": "oh",
    "pos": "interjection",
    "gloss": "oh"
  },
  {
    "rank": 102,
    "sourceRank": 102,
    "lemma": "maintenant",
    "pos": "adverb",
    "gloss": "now, currently"
  },
  {
    "rank": 103,
    "sourceRank": 103,
    "lemma": "tous",
    "pos": "pronoun",
    "gloss": "all"
  },
  {
    "rank": 104,
    "sourceRank": 104,
    "lemma": "falloir",
    "pos": "verb",
    "gloss": "to need, have to, to be necessary (that)"
  },
  {
    "rank": 105,
    "sourceRank": 105,
    "lemma": "partir",
    "pos": "verb",
    "gloss": "to go away, leave, depart"
  },
  {
    "rank": 106,
    "sourceRank": 106,
    "lemma": "deux",
    "pos": "numeral",
    "gloss": "two"
  },
  {
    "rank": 107,
    "sourceRank": 107,
    "lemma": "ces",
    "pos": "determiner",
    "gloss": "masculine/feminine plural of ce: these, those"
  },
  {
    "rank": 108,
    "sourceRank": 108,
    "lemma": "arriver",
    "pos": "verb",
    "gloss": "to arrive (often followed by a location)"
  },
  {
    "rank": 109,
    "sourceRank": 109,
    "lemma": "attendre",
    "pos": "verb",
    "gloss": "to wait for, to await"
  },
  {
    "rank": 110,
    "sourceRank": 110,
    "lemma": "ta",
    "pos": "determiner",
    "gloss": "your"
  },
  {
    "rank": 111,
    "sourceRank": 111,
    "lemma": "peu",
    "pos": "adverb",
    "gloss": "little; not very much/many"
  },
  {
    "rank": 112,
    "sourceRank": 112,
    "lemma": "temps",
    "pos": "noun",
    "gloss": "time (in general)",
    "gender": "masculine"
  },
  {
    "rank": 113,
    "sourceRank": 113,
    "lemma": "petit",
    "pos": "noun",
    "gloss": "small one (anything that is small)",
    "gender": "masculine"
  },
  {
    "rank": 114,
    "sourceRank": 114,
    "lemma": "toujours",
    "pos": "adverb",
    "gloss": "always"
  },
  {
    "rank": 115,
    "sourceRank": 115,
    "lemma": "encore",
    "pos": "adverb",
    "gloss": "still"
  },
  {
    "rank": 116,
    "sourceRank": 116,
    "lemma": "notre",
    "pos": "determiner",
    "gloss": "our"
  },
  {
    "rank": 117,
    "sourceRank": 117,
    "lemma": "appeler",
    "pos": "verb",
    "gloss": "to call (out)"
  },
  {
    "rank": 118,
    "sourceRank": 118,
    "lemma": "besoin",
    "pos": "noun",
    "gloss": "need",
    "gender": "masculine"
  },
  {
    "rank": 119,
    "sourceRank": 119,
    "lemma": "homme",
    "pos": "noun",
    "gloss": "man (adult male human)",
    "gender": "masculine"
  },
  {
    "rank": 120,
    "sourceRank": 120,
    "lemma": "mes",
    "pos": "determiner",
    "gloss": "my (when referring to a plural noun)"
  },
  {
    "rank": 121,
    "sourceRank": 121,
    "lemma": "sortir",
    "pos": "verb",
    "gloss": "to exit, go out, come out"
  },
  {
    "rank": 122,
    "sourceRank": 122,
    "lemma": "vie",
    "pos": "noun",
    "gloss": "life, the state of organisms (organic beings) prior to death",
    "gender": "feminine"
  },
  {
    "rank": 123,
    "sourceRank": 123,
    "lemma": "accord",
    "pos": "noun",
    "gloss": "chord",
    "gender": "masculine"
  },
  {
    "rank": 124,
    "sourceRank": 124,
    "lemma": "personne",
    "pos": "pronoun",
    "gloss": "no one, nobody"
  },
  {
    "rank": 125,
    "sourceRank": 125,
    "lemma": "peut-être",
    "pos": "adverb",
    "gloss": "maybe, perhaps"
  },
  {
    "rank": 126,
    "sourceRank": 126,
    "lemma": "seul",
    "pos": "adjective",
    "gloss": "lonely"
  },
  {
    "rank": 127,
    "sourceRank": 127,
    "lemma": "regarder",
    "pos": "verb",
    "gloss": "to look at"
  },
  {
    "rank": 128,
    "sourceRank": 128,
    "lemma": "femme",
    "pos": "noun",
    "gloss": "woman",
    "gender": "feminine"
  },
  {
    "rank": 129,
    "sourceRank": 129,
    "lemma": "fois",
    "pos": "preposition",
    "gloss": "times, multiplied by"
  },
  {
    "rank": 130,
    "sourceRank": 130,
    "lemma": "aider",
    "pos": "verb",
    "gloss": "to help; to aid"
  },
  {
    "rank": 131,
    "sourceRank": 131,
    "lemma": "jour",
    "pos": "noun",
    "gloss": "day",
    "gender": "masculine"
  },
  {
    "rank": 132,
    "sourceRank": 132,
    "lemma": "donc",
    "pos": "adverb",
    "gloss": "therefore, consequently; thus"
  },
  {
    "rank": 133,
    "sourceRank": 133,
    "lemma": "sans",
    "pos": "preposition",
    "gloss": "without (not having)"
  },
  {
    "rank": 134,
    "sourceRank": 134,
    "lemma": "monde",
    "pos": "noun",
    "gloss": "world",
    "gender": "masculine"
  },
  {
    "rank": 135,
    "sourceRank": 135,
    "lemma": "sûr",
    "pos": "adjective",
    "gloss": "sure, certain"
  },
  {
    "rank": 136,
    "sourceRank": 136,
    "lemma": "vrai",
    "pos": "adjective",
    "gloss": "true"
  },
  {
    "rank": 137,
    "sourceRank": 137,
    "lemma": "parce",
    "pos": "preposition",
    "gloss": "only used in parce que"
  },
  {
    "rank": 138,
    "sourceRank": 138,
    "lemma": "arrêter",
    "pos": "verb",
    "gloss": "to stop, to come to a standstill; to halt, to stop from moving"
  },
  {
    "rank": 139,
    "sourceRank": 139,
    "lemma": "tuer",
    "pos": "verb",
    "gloss": "to kill"
  },
  {
    "rank": 140,
    "sourceRank": 140,
    "lemma": "avant",
    "pos": "preposition",
    "gloss": "before (in time)"
  },
  {
    "rank": 141,
    "sourceRank": 141,
    "lemma": "fille",
    "pos": "noun",
    "gloss": "girl",
    "gender": "feminine"
  },
  {
    "rank": 142,
    "sourceRank": 142,
    "lemma": "trop",
    "pos": "adverb",
    "gloss": "too; too much"
  },
  {
    "rank": 143,
    "sourceRank": 143,
    "lemma": "an",
    "pos": "noun",
    "gloss": "year",
    "gender": "masculine"
  },
  {
    "rank": 144,
    "sourceRank": 144,
    "lemma": "père",
    "pos": "noun",
    "gloss": "father (parent)",
    "gender": "masculine"
  },
  {
    "rank": 145,
    "sourceRank": 145,
    "lemma": "essayer",
    "pos": "verb",
    "gloss": "to test, to try on"
  },
  {
    "rank": 146,
    "sourceRank": 146,
    "lemma": "mort",
    "pos": "adjective",
    "gloss": "dead"
  },
  {
    "rank": 147,
    "sourceRank": 147,
    "lemma": "dieu",
    "pos": "noun",
    "gloss": "a god, male divinity",
    "gender": "masculine"
  },
  {
    "rank": 148,
    "sourceRank": 148,
    "lemma": "après",
    "pos": "preposition",
    "gloss": "after, later than in time"
  },
  {
    "rank": 149,
    "sourceRank": 149,
    "lemma": "connaître",
    "pos": "verb",
    "gloss": "to know (of), to be familiar with (a person, place, fact, event)"
  },
  {
    "rank": 150,
    "sourceRank": 150,
    "lemma": "mettre",
    "pos": "verb",
    "gloss": "to put; to place"
  },
  {
    "rank": 151,
    "sourceRank": 151,
    "lemma": "aux",
    "pos": "contraction",
    "gloss": "Contraction of à + les ('to the' or 'of the')"
  },
  {
    "rank": 152,
    "sourceRank": 152,
    "lemma": "ouais",
    "pos": "interjection",
    "gloss": "synonym of oui; yeah, yep, yup, yes, affirmative expression"
  },
  {
    "rank": 153,
    "sourceRank": 153,
    "lemma": "ses",
    "pos": "determiner",
    "gloss": "his, her, its, their, one's (when referring to a plural noun)"
  },
  {
    "rank": 154,
    "sourceRank": 154,
    "lemma": "laisser",
    "pos": "verb",
    "gloss": "to leave, to leave behind"
  },
  {
    "rank": 155,
    "sourceRank": 155,
    "lemma": "leur",
    "pos": "pronoun",
    "gloss": "(to) them"
  },
  {
    "rank": 156,
    "sourceRank": 156,
    "lemma": "mal",
    "pos": "noun",
    "gloss": "trouble, difficulty",
    "gender": "masculine"
  },
  {
    "rank": 157,
    "sourceRank": 157,
    "lemma": "quel",
    "pos": "determiner",
    "gloss": "which"
  },
  {
    "rank": 158,
    "sourceRank": 158,
    "lemma": "chez",
    "pos": "preposition",
    "gloss": "to, at, in or into the home, office, etc. of"
  },
  {
    "rank": 159,
    "sourceRank": 159,
    "lemma": "ami",
    "pos": "noun",
    "gloss": "friend (one who is affectionately attached to another)",
    "gender": "masculine"
  },
  {
    "rank": 160,
    "sourceRank": 160,
    "lemma": "déjà",
    "pos": "adverb",
    "gloss": "already, before"
  },
  {
    "rank": 161,
    "sourceRank": 161,
    "lemma": "depuis",
    "pos": "preposition",
    "gloss": "since"
  },
  {
    "rank": 162,
    "sourceRank": 162,
    "lemma": "beaucoup",
    "pos": "adverb",
    "gloss": "much, very much, a lot"
  },
  {
    "rank": 163,
    "sourceRank": 163,
    "lemma": "vos",
    "pos": "determiner",
    "gloss": "plural of votre; your (plural or formal you)"
  },
  {
    "rank": 164,
    "sourceRank": 164,
    "lemma": "grand",
    "pos": "adjective",
    "gloss": "big"
  },
  {
    "rank": 165,
    "sourceRank": 165,
    "lemma": "bonne",
    "pos": "noun",
    "gloss": "maid",
    "gender": "feminine"
  },
  {
    "rank": 166,
    "sourceRank": 166,
    "lemma": "mère",
    "pos": "noun",
    "gloss": "mother",
    "gender": "feminine"
  },
  {
    "rank": 167,
    "sourceRank": 167,
    "lemma": "mieux",
    "pos": "adverb",
    "gloss": "comparative degree of bien; better"
  },
  {
    "rank": 168,
    "sourceRank": 168,
    "lemma": "enfant",
    "pos": "noun",
    "gloss": "child (someone who is not yet an adult)",
    "gender": "masculine"
  },
  {
    "rank": 169,
    "sourceRank": 169,
    "lemma": "monsieur",
    "pos": "noun",
    "gloss": "mister, sir (a title or form of address for a man, used with or without the name in direct or third-person address)",
    "gender": "masculine"
  },
  {
    "rank": 170,
    "sourceRank": 170,
    "lemma": "tes",
    "pos": "determiner",
    "gloss": "your (when referring to a plural noun)"
  },
  {
    "rank": 171,
    "sourceRank": 171,
    "lemma": "gens",
    "pos": "noun",
    "gloss": "set of people",
    "gender": "masculine"
  },
  {
    "rank": 172,
    "sourceRank": 172,
    "lemma": "voilà",
    "pos": "verb",
    "gloss": "there (it) is, there (it) comes"
  },
  {
    "rank": 173,
    "sourceRank": 173,
    "lemma": "chercher",
    "pos": "verb",
    "gloss": "to look for, to seek"
  },
  {
    "rank": 174,
    "sourceRank": 174,
    "lemma": "heure",
    "pos": "noun",
    "gloss": "hour, time",
    "gender": "feminine"
  },
  {
    "rank": 175,
    "sourceRank": 175,
    "lemma": "comprendre",
    "pos": "verb",
    "gloss": "to understand, comprehend"
  },
  {
    "rank": 176,
    "sourceRank": 176,
    "lemma": "maison",
    "pos": "adjective",
    "gloss": "homemade"
  },
  {
    "rank": 177,
    "sourceRank": 177,
    "lemma": "désolé",
    "pos": "adjective",
    "gloss": "desolate, forsaken"
  },
  {
    "rank": 178,
    "sourceRank": 178,
    "lemma": "tenir",
    "pos": "verb",
    "gloss": "to have; to hold"
  },
  {
    "rank": 179,
    "sourceRank": 179,
    "lemma": "dernier",
    "pos": "adjective",
    "gloss": "last"
  },
  {
    "rank": 180,
    "sourceRank": 180,
    "lemma": "problème",
    "pos": "noun",
    "gloss": "problem",
    "gender": "masculine"
  },
  {
    "rank": 181,
    "sourceRank": 181,
    "lemma": "rester",
    "pos": "verb",
    "gloss": "to stay"
  },
  {
    "rank": 182,
    "sourceRank": 182,
    "lemma": "soir",
    "pos": "noun",
    "gloss": "evening",
    "gender": "masculine"
  },
  {
    "rank": 183,
    "sourceRank": 183,
    "lemma": "cela",
    "pos": "pronoun",
    "gloss": "that"
  },
  {
    "rank": 184,
    "sourceRank": 184,
    "lemma": "nom",
    "pos": "noun",
    "gloss": "name",
    "gender": "masculine"
  },
  {
    "rank": 185,
    "sourceRank": 185,
    "lemma": "raison",
    "pos": "noun",
    "gloss": "reason (cause)",
    "gender": "feminine"
  },
  {
    "rank": 186,
    "sourceRank": 186,
    "lemma": "reste",
    "pos": "noun",
    "gloss": "rest, remainder",
    "gender": "masculine"
  },
  {
    "rank": 187,
    "sourceRank": 187,
    "lemma": "nos",
    "pos": "determiner",
    "gloss": "plural of notre; our"
  },
  {
    "rank": 188,
    "sourceRank": 188,
    "lemma": "nuit",
    "pos": "noun",
    "gloss": "night",
    "gender": "feminine"
  },
  {
    "rank": 189,
    "sourceRank": 189,
    "lemma": "salut",
    "pos": "noun",
    "gloss": "wave (of the hand)",
    "gender": "masculine"
  },
  {
    "rank": 190,
    "sourceRank": 190,
    "lemma": "cet",
    "pos": "determiner",
    "gloss": "this"
  },
  {
    "rank": 191,
    "sourceRank": 191,
    "lemma": "mourir",
    "pos": "verb",
    "gloss": "to die; to be dying"
  },
  {
    "rank": 192,
    "sourceRank": 192,
    "lemma": "moment",
    "pos": "noun",
    "gloss": "moment (point in time)",
    "gender": "masculine"
  },
  {
    "rank": 193,
    "sourceRank": 193,
    "lemma": "argent",
    "pos": "noun",
    "gloss": "silver",
    "gender": "masculine"
  },
  {
    "rank": 194,
    "sourceRank": 194,
    "lemma": "truc",
    "pos": "noun",
    "gloss": "procedure, technique",
    "gender": "masculine"
  },
  {
    "rank": 195,
    "sourceRank": 195,
    "lemma": "plaire",
    "pos": "verb",
    "gloss": "to please, to appeal to (usually translated into English as like with exchange of subject and object)"
  },
  {
    "rank": 196,
    "sourceRank": 196,
    "lemma": "commencer",
    "pos": "verb",
    "gloss": "to begin, commence"
  },
  {
    "rank": 197,
    "sourceRank": 197,
    "lemma": "revenir",
    "pos": "verb",
    "gloss": "to come back, to return"
  },
  {
    "rank": 198,
    "sourceRank": 198,
    "lemma": "moins",
    "pos": "preposition",
    "gloss": "minus"
  },
  {
    "rank": 199,
    "sourceRank": 199,
    "lemma": "maman",
    "pos": "noun",
    "gloss": "mummy, mommy, mom, mum",
    "gender": "feminine"
  },
  {
    "rank": 200,
    "sourceRank": 200,
    "lemma": "air",
    "pos": "noun",
    "gloss": "air (gases of the atmosphere)",
    "gender": "masculine"
  },
  {
    "rank": 201,
    "sourceRank": 201,
    "lemma": "donner",
    "pos": "verb",
    "gloss": "to give, to transfer the possession/holding of something to someone else"
  },
  {
    "rank": 202,
    "sourceRank": 202,
    "lemma": "entre",
    "pos": "preposition",
    "gloss": "between"
  },
  {
    "rank": 203,
    "sourceRank": 203,
    "lemma": "papa",
    "pos": "noun",
    "gloss": "papa, a child's father; also as form of address: dad, daddy",
    "gender": "masculine"
  },
  {
    "rank": 204,
    "sourceRank": 204,
    "lemma": "affaire",
    "pos": "noun",
    "gloss": "business; matter; affair",
    "gender": "feminine"
  },
  {
    "rank": 205,
    "sourceRank": 205,
    "lemma": "famille",
    "pos": "noun",
    "gloss": "family (group of related people)",
    "gender": "feminine"
  },
  {
    "rank": 206,
    "sourceRank": 206,
    "lemma": "main",
    "pos": "noun",
    "gloss": "hand",
    "gender": "feminine"
  },
  {
    "rank": 207,
    "sourceRank": 207,
    "lemma": "peur",
    "pos": "noun",
    "gloss": "fear",
    "gender": "feminine"
  },
  {
    "rank": 208,
    "sourceRank": 208,
    "lemma": "question",
    "pos": "noun",
    "gloss": "question (sentence, phrase or word which asks for information, reply or response)",
    "gender": "feminine"
  },
  {
    "rank": 209,
    "sourceRank": 209,
    "lemma": "ah",
    "pos": "interjection",
    "gloss": "ah"
  },
  {
    "rank": 210,
    "sourceRank": 210,
    "lemma": "tête",
    "pos": "noun",
    "gloss": "head (part of the body)",
    "gender": "feminine"
  },
  {
    "rank": 211,
    "sourceRank": 211,
    "lemma": "mec",
    "pos": "noun",
    "gloss": "guy, fellow, bloke, chap, dude, boyfriend",
    "gender": "masculine"
  },
  {
    "rank": 212,
    "sourceRank": 212,
    "lemma": "voiture",
    "pos": "noun",
    "gloss": "car (wagon)",
    "gender": "feminine"
  },
  {
    "rank": 213,
    "sourceRank": 213,
    "lemma": "gars",
    "pos": "noun",
    "gloss": "lad, guy",
    "gender": "masculine"
  },
  {
    "rank": 214,
    "sourceRank": 214,
    "lemma": "travail",
    "pos": "noun",
    "gloss": "work; labor",
    "gender": "masculine"
  },
  {
    "rank": 215,
    "sourceRank": 215,
    "lemma": "rentrer",
    "pos": "verb",
    "gloss": "to go back, to re-enter"
  },
  {
    "rank": 216,
    "sourceRank": 216,
    "lemma": "nouveau",
    "pos": "adjective",
    "gloss": "new, novel"
  },
  {
    "rank": 217,
    "sourceRank": 217,
    "lemma": "fils",
    "pos": "noun",
    "gloss": "son",
    "gender": "masculine"
  },
  {
    "rank": 218,
    "sourceRank": 218,
    "lemma": "jusqu'",
    "pos": "adverb",
    "gloss": "apocopic form of jusque"
  },
  {
    "rank": 219,
    "sourceRank": 219,
    "lemma": "prêt",
    "pos": "noun",
    "gloss": "loan",
    "gender": "masculine"
  },
  {
    "rank": 220,
    "sourceRank": 220,
    "lemma": "trois",
    "pos": "numeral",
    "gloss": "three"
  },
  {
    "rank": 221,
    "sourceRank": 221,
    "lemma": "assez",
    "pos": "adverb",
    "gloss": "to a sufficient or moderate degree; enough; sufficiently"
  },
  {
    "rank": 222,
    "sourceRank": 222,
    "lemma": "dû",
    "pos": "noun",
    "gloss": "what is owed, what is due, money's worth",
    "gender": "masculine"
  },
  {
    "rank": 223,
    "sourceRank": 223,
    "lemma": "eh",
    "pos": "interjection",
    "gloss": "signifying indifference or surprise"
  },
  {
    "rank": 224,
    "sourceRank": 224,
    "lemma": "chance",
    "pos": "noun",
    "gloss": "chance",
    "gender": "feminine"
  },
  {
    "rank": 225,
    "sourceRank": 225,
    "lemma": "coup",
    "pos": "noun",
    "gloss": "sound of the action",
    "gender": "masculine"
  },
  {
    "rank": 226,
    "sourceRank": 226,
    "lemma": "demander",
    "pos": "verb",
    "gloss": "to ask"
  },
  {
    "rank": 227,
    "sourceRank": 227,
    "lemma": "porte",
    "pos": "noun",
    "gloss": "door",
    "gender": "feminine"
  },
  {
    "rank": 228,
    "sourceRank": 228,
    "lemma": "minute",
    "pos": "noun",
    "gloss": "minute (etymology 1, time unit, all same senses)",
    "gender": "feminine"
  },
  {
    "rank": 229,
    "sourceRank": 229,
    "lemma": "quelle",
    "pos": "pronoun",
    "gloss": "feminine singular of quel"
  },
  {
    "rank": 230,
    "sourceRank": 230,
    "lemma": "meilleur",
    "pos": "noun",
    "gloss": "best",
    "gender": "masculine"
  },
  {
    "rank": 231,
    "sourceRank": 231,
    "lemma": "devenir",
    "pos": "verb",
    "gloss": "to become"
  },
  {
    "rank": 232,
    "sourceRank": 232,
    "lemma": "vite",
    "pos": "adverb",
    "gloss": "quickly"
  },
  {
    "rank": 233,
    "sourceRank": 233,
    "lemma": "entendre",
    "pos": "verb",
    "gloss": "to hear"
  },
  {
    "rank": 234,
    "sourceRank": 235,
    "lemma": "hé",
    "pos": "noun",
    "gloss": "a wooded slope",
    "gender": "masculine"
  },
  {
    "rank": 235,
    "sourceRank": 236,
    "lemma": "pendant",
    "pos": "preposition",
    "gloss": "during, throughout, for the duration of"
  },
  {
    "rank": 236,
    "sourceRank": 237,
    "lemma": "elles",
    "pos": "pronoun",
    "gloss": "they (female)"
  },
  {
    "rank": 237,
    "sourceRank": 238,
    "lemma": "manger",
    "pos": "verb",
    "gloss": "to eat"
  },
  {
    "rank": 238,
    "sourceRank": 239,
    "lemma": "rendre",
    "pos": "verb",
    "gloss": "to return, to restore, to give back"
  },
  {
    "rank": 239,
    "sourceRank": 240,
    "lemma": "aujourd'hui",
    "pos": "adverb",
    "gloss": "today"
  },
  {
    "rank": 240,
    "sourceRank": 241,
    "lemma": "demain",
    "pos": "adverb",
    "gloss": "tomorrow"
  },
  {
    "rank": 241,
    "sourceRank": 242,
    "lemma": "hein",
    "pos": "interjection",
    "gloss": "huh, hey, eh"
  },
  {
    "rank": 242,
    "sourceRank": 243,
    "lemma": "tard",
    "pos": "adverb",
    "gloss": "late"
  },
  {
    "rank": 243,
    "sourceRank": 244,
    "lemma": "puis",
    "pos": "adverb",
    "gloss": "then; after; next"
  },
  {
    "rank": 244,
    "sourceRank": 245,
    "lemma": "histoire",
    "pos": "noun",
    "gloss": "story",
    "gender": "feminine"
  },
  {
    "rank": 245,
    "sourceRank": 246,
    "lemma": "tant",
    "pos": "adverb",
    "gloss": "so much"
  },
  {
    "rank": 246,
    "sourceRank": 247,
    "lemma": "combien",
    "pos": "adverb",
    "gloss": "how much (for uncountable nouns and portions)"
  },
  {
    "rank": 247,
    "sourceRank": 248,
    "lemma": "sens",
    "pos": "noun",
    "gloss": "meaning, sense",
    "gender": "masculine"
  },
  {
    "rank": 248,
    "sourceRank": 249,
    "lemma": "vieux",
    "pos": "noun",
    "gloss": "old person",
    "gender": "masculine"
  },
  {
    "rank": 249,
    "sourceRank": 250,
    "lemma": "frère",
    "pos": "noun",
    "gloss": "brother (relation, relative)",
    "gender": "masculine"
  },
  {
    "rank": 250,
    "sourceRank": 251,
    "lemma": "super",
    "pos": "adverb",
    "gloss": "extremely, very (as an intensifier)"
  },
  {
    "rank": 251,
    "sourceRank": 252,
    "lemma": "changer",
    "pos": "verb",
    "gloss": "to exchange (something)"
  },
  {
    "rank": 252,
    "sourceRank": 253,
    "lemma": "contre",
    "pos": "preposition",
    "gloss": "against (in physical contact with)"
  },
  {
    "rank": 253,
    "sourceRank": 254,
    "lemma": "entendu",
    "pos": "adjective",
    "gloss": "understood"
  },
  {
    "rank": 254,
    "sourceRank": 255,
    "lemma": "semaine",
    "pos": "noun",
    "gloss": "week",
    "gender": "feminine"
  },
  {
    "rank": 255,
    "sourceRank": 256,
    "lemma": "ensemble",
    "pos": "noun",
    "gloss": "set, grouping, aggregate, collection, body (a coming together of elements forming a whole, a unified or interrelated group)",
    "gender": "masculine"
  },
  {
    "rank": 256,
    "sourceRank": 257,
    "lemma": "fini",
    "pos": "adjective",
    "gloss": "completed, done"
  },
  {
    "rank": 257,
    "sourceRank": 258,
    "lemma": "jouer",
    "pos": "verb",
    "gloss": "to play (engage in games or play)"
  },
  {
    "rank": 258,
    "sourceRank": 259,
    "lemma": "partie",
    "pos": "noun",
    "gloss": "part (portion, amount)",
    "gender": "feminine"
  },
  {
    "rank": 259,
    "sourceRank": 260,
    "lemma": "souvenir",
    "pos": "verb",
    "gloss": "to remember"
  },
  {
    "rank": 260,
    "sourceRank": 261,
    "lemma": "amour",
    "pos": "noun",
    "gloss": "love",
    "gender": "masculine"
  },
  {
    "rank": 261,
    "sourceRank": 262,
    "lemma": "importer",
    "pos": "verb",
    "gloss": "to import"
  },
  {
    "rank": 262,
    "sourceRank": 263,
    "lemma": "désoler",
    "pos": "verb",
    "gloss": "to sadden, distress"
  },
  {
    "rank": 263,
    "sourceRank": 264,
    "lemma": "sang",
    "pos": "noun",
    "gloss": "blood",
    "gender": "masculine"
  },
  {
    "rank": 264,
    "sourceRank": 265,
    "lemma": "fou",
    "pos": "noun",
    "gloss": "madman",
    "gender": "masculine"
  },
  {
    "rank": 265,
    "sourceRank": 266,
    "lemma": "espérer",
    "pos": "verb",
    "gloss": "to hope"
  },
  {
    "rank": 266,
    "sourceRank": 267,
    "lemma": "œil",
    "pos": "noun",
    "gloss": "eye, organ that is sensitive to light, helping organisms to see",
    "gender": "masculine"
  },
  {
    "rank": 267,
    "sourceRank": 268,
    "lemma": "cas",
    "pos": "noun",
    "gloss": "case, situation",
    "gender": "masculine"
  },
  {
    "rank": 268,
    "sourceRank": 269,
    "lemma": "sous",
    "pos": "preposition",
    "gloss": "below, under"
  },
  {
    "rank": 269,
    "sourceRank": 270,
    "lemma": "revoir",
    "pos": "verb",
    "gloss": "to see again"
  },
  {
    "rank": 270,
    "sourceRank": 271,
    "lemma": "mauvais",
    "pos": "adjective",
    "gloss": "bad"
  },
  {
    "rank": 271,
    "sourceRank": 272,
    "lemma": "demande",
    "pos": "noun",
    "gloss": "request (act of requesting)",
    "gender": "feminine"
  },
  {
    "rank": 272,
    "sourceRank": 273,
    "lemma": "type",
    "pos": "noun",
    "gloss": "type; sort, kind",
    "gender": "masculine"
  },
  {
    "rank": 273,
    "sourceRank": 274,
    "lemma": "premier",
    "pos": "noun",
    "gloss": "first",
    "gender": "masculine"
  },
  {
    "rank": 274,
    "sourceRank": 275,
    "lemma": "genre",
    "pos": "adverb",
    "gloss": "like, kind of (approximation, softener, filler in informal speech)"
  },
  {
    "rank": 275,
    "sourceRank": 276,
    "lemma": "seulement",
    "pos": "adverb",
    "gloss": "only"
  },
  {
    "rank": 276,
    "sourceRank": 277,
    "lemma": "bébé",
    "pos": "noun",
    "gloss": "baby",
    "gender": "masculine"
  },
  {
    "rank": 277,
    "sourceRank": 278,
    "lemma": "police",
    "pos": "noun",
    "gloss": "police",
    "gender": "feminine"
  },
  {
    "rank": 278,
    "sourceRank": 279,
    "lemma": "car",
    "pos": "conjunction",
    "gloss": "as, since, because, for"
  },
  {
    "rank": 279,
    "sourceRank": 280,
    "lemma": "point",
    "pos": "noun",
    "gloss": "point (small mark)",
    "gender": "masculine"
  },
  {
    "rank": 280,
    "sourceRank": 281,
    "lemma": "continuer",
    "pos": "verb",
    "gloss": "to continue"
  },
  {
    "rank": 281,
    "sourceRank": 282,
    "lemma": "ville",
    "pos": "noun",
    "gloss": "town, city",
    "gender": "feminine"
  },
  {
    "rank": 282,
    "sourceRank": 283,
    "lemma": "mois",
    "pos": "noun",
    "gloss": "month",
    "gender": "masculine"
  },
  {
    "rank": 283,
    "sourceRank": 284,
    "lemma": "aucun",
    "pos": "determiner",
    "gloss": "no, none, not any"
  },
  {
    "rank": 284,
    "sourceRank": 285,
    "lemma": "certain",
    "pos": "adjective",
    "gloss": "certain, guaranteed (sure, positive)"
  },
  {
    "rank": 285,
    "sourceRank": 286,
    "lemma": "jeune",
    "pos": "adjective",
    "gloss": "young"
  },
  {
    "rank": 286,
    "sourceRank": 287,
    "lemma": "vivre",
    "pos": "verb",
    "gloss": "to live"
  },
  {
    "rank": 287,
    "sourceRank": 288,
    "lemma": "eux",
    "pos": "pronoun",
    "gloss": "disjunctive form of ils; them"
  },
  {
    "rank": 288,
    "sourceRank": 289,
    "lemma": "entrer",
    "pos": "verb",
    "gloss": "to enter"
  },
  {
    "rank": 289,
    "sourceRank": 290,
    "lemma": "endroit",
    "pos": "noun",
    "gloss": "place, spot (specified area)",
    "gender": "masculine"
  },
  {
    "rank": 290,
    "sourceRank": 291,
    "lemma": "travailler",
    "pos": "verb",
    "gloss": "to work"
  },
  {
    "rank": 291,
    "sourceRank": 292,
    "lemma": "écoute",
    "pos": "noun",
    "gloss": "the act of listening",
    "gender": "feminine"
  },
  {
    "rank": 292,
    "sourceRank": 293,
    "lemma": "laisse",
    "pos": "noun",
    "gloss": "leash, lead",
    "gender": "feminine"
  },
  {
    "rank": 293,
    "sourceRank": 294,
    "lemma": "perdu",
    "pos": "adjective",
    "gloss": "lost"
  },
  {
    "rank": 294,
    "sourceRank": 295,
    "lemma": "chaque",
    "pos": "adjective",
    "gloss": "each"
  },
  {
    "rank": 295,
    "sourceRank": 296,
    "lemma": "beau",
    "pos": "adjective",
    "gloss": "handsome, fine, attractive"
  },
  {
    "rank": 296,
    "sourceRank": 298,
    "lemma": "longtemps",
    "pos": "adverb",
    "gloss": "for a long time; over a long period"
  },
  {
    "rank": 297,
    "sourceRank": 299,
    "lemma": "perdre",
    "pos": "verb",
    "gloss": "to lose (be unable to find)"
  },
  {
    "rank": 298,
    "sourceRank": 300,
    "lemma": "sembler",
    "pos": "verb",
    "gloss": "to seem, to resemble, to look like"
  },
  {
    "rank": 299,
    "sourceRank": 301,
    "lemma": "aucune",
    "pos": "determiner",
    "gloss": "feminine singular of aucun"
  },
  {
    "rank": 300,
    "sourceRank": 302,
    "lemma": "façon",
    "pos": "noun",
    "gloss": "way; manner; fashion",
    "gender": "feminine"
  },
  {
    "rank": 301,
    "sourceRank": 303,
    "lemma": "plein",
    "pos": "adverb",
    "gloss": "due"
  },
  {
    "rank": 302,
    "sourceRank": 304,
    "lemma": "compte",
    "pos": "noun",
    "gloss": "account (bank or user account)",
    "gender": "masculine"
  },
  {
    "rank": 303,
    "sourceRank": 305,
    "lemma": "tomber",
    "pos": "verb",
    "gloss": "to fall"
  },
  {
    "rank": 304,
    "sourceRank": 306,
    "lemma": "place",
    "pos": "noun",
    "gloss": "place, square, plaza, piazza",
    "gender": "feminine"
  },
  {
    "rank": 305,
    "sourceRank": 307,
    "lemma": "arme",
    "pos": "noun",
    "gloss": "weapon",
    "gender": "feminine"
  },
  {
    "rank": 306,
    "sourceRank": 308,
    "lemma": "payer",
    "pos": "verb",
    "gloss": "to pay (for)"
  },
  {
    "rank": 307,
    "sourceRank": 309,
    "lemma": "droit",
    "pos": "adverb",
    "gloss": "straight, straight on"
  },
  {
    "rank": 308,
    "sourceRank": 310,
    "lemma": "sentir",
    "pos": "verb",
    "gloss": "to smell (to have a certain odor)"
  },
  {
    "rank": 309,
    "sourceRank": 311,
    "lemma": "compris",
    "pos": "adjective",
    "gloss": "understood"
  },
  {
    "rank": 310,
    "sourceRank": 312,
    "lemma": "ni",
    "pos": "conjunction",
    "gloss": "neither; nor"
  },
  {
    "rank": 311,
    "sourceRank": 313,
    "lemma": "rencontrer",
    "pos": "verb",
    "gloss": "to meet"
  },
  {
    "rank": 312,
    "sourceRank": 314,
    "lemma": "train",
    "pos": "noun",
    "gloss": "train (rail mounted vehicle)",
    "gender": "masculine"
  },
  {
    "rank": 313,
    "sourceRank": 315,
    "lemma": "leurs",
    "pos": "determiner",
    "gloss": "plural of leur: their (used before a plural noun)"
  },
  {
    "rank": 314,
    "sourceRank": 316,
    "lemma": "attention",
    "pos": "noun",
    "gloss": "attention (mental focus)",
    "gender": "feminine"
  },
  {
    "rank": 315,
    "sourceRank": 317,
    "lemma": "fort",
    "pos": "adverb",
    "gloss": "strongly"
  },
  {
    "rank": 316,
    "sourceRank": 318,
    "lemma": "dur",
    "pos": "adjective",
    "gloss": "hard, tough (difficult to penetrate)"
  },
  {
    "rank": 317,
    "sourceRank": 319,
    "lemma": "mot",
    "pos": "noun",
    "gloss": "word",
    "gender": "masculine"
  },
  {
    "rank": 318,
    "sourceRank": 320,
    "lemma": "corps",
    "pos": "noun",
    "gloss": "body",
    "gender": "masculine"
  },
  {
    "rank": 319,
    "sourceRank": 321,
    "lemma": "donné",
    "pos": "adjective",
    "gloss": "affordable, cheap"
  },
  {
    "rank": 320,
    "sourceRank": 322,
    "lemma": "est-il",
    "pos": "phrase",
    "gloss": "is he"
  },
  {
    "rank": 321,
    "sourceRank": 323,
    "lemma": "voici",
    "pos": "verb",
    "gloss": "here (it) is"
  },
  {
    "rank": 322,
    "sourceRank": 324,
    "lemma": "dont",
    "pos": "pronoun",
    "gloss": "of/from whom/which, whose; whereof"
  },
  {
    "rank": 323,
    "sourceRank": 325,
    "lemma": "garçon",
    "pos": "noun",
    "gloss": "boy",
    "gender": "masculine"
  },
  {
    "rank": 324,
    "sourceRank": 326,
    "lemma": "important",
    "pos": "adjective",
    "gloss": "important"
  },
  {
    "rank": 325,
    "sourceRank": 327,
    "lemma": "madame",
    "pos": "noun",
    "gloss": "a title or form of address for a woman, formerly for a married woman and now commonly for any adult woman regardless of marital status, used both in direct and…",
    "gender": "feminine"
  },
  {
    "rank": 326,
    "sourceRank": 328,
    "lemma": "dormir",
    "pos": "verb",
    "gloss": "to sleep"
  },
  {
    "rank": 327,
    "sourceRank": 329,
    "lemma": "matin",
    "pos": "noun",
    "gloss": "morning",
    "gender": "masculine"
  },
  {
    "rank": 328,
    "sourceRank": 330,
    "lemma": "chambre",
    "pos": "noun",
    "gloss": "a chamber in its various senses, including: a room",
    "gender": "feminine"
  },
  {
    "rank": 329,
    "sourceRank": 331,
    "lemma": "première",
    "pos": "noun",
    "gloss": "premiere, première",
    "gender": "feminine"
  },
  {
    "rank": 330,
    "sourceRank": 332,
    "lemma": "terre",
    "pos": "noun",
    "gloss": "earth; soil",
    "gender": "feminine"
  },
  {
    "rank": 331,
    "sourceRank": 333,
    "lemma": "tellement",
    "pos": "adverb",
    "gloss": "so; so much; very"
  },
  {
    "rank": 332,
    "sourceRank": 334,
    "lemma": "retrouver",
    "pos": "verb",
    "gloss": "to find (again); to rediscover"
  },
  {
    "rank": 333,
    "sourceRank": 335,
    "lemma": "heureux",
    "pos": "adjective",
    "gloss": "happy"
  },
  {
    "rank": 334,
    "sourceRank": 336,
    "lemma": "envoyer",
    "pos": "verb",
    "gloss": "to send"
  },
  {
    "rank": 335,
    "sourceRank": 337,
    "lemma": "eau",
    "pos": "noun",
    "gloss": "water, a liquid that is transparent, colorless, odorless, and tasteless in its pure form, the primary constituent of lakes, rivers, seas, and oceans",
    "gender": "feminine"
  },
  {
    "rank": 336,
    "sourceRank": 338,
    "lemma": "gros",
    "pos": "adjective",
    "gloss": "big, thick, fat"
  },
  {
    "rank": 337,
    "sourceRank": 339,
    "lemma": "garder",
    "pos": "verb",
    "gloss": "to keep; to retain; to store; to save"
  },
  {
    "rank": 338,
    "sourceRank": 340,
    "lemma": "pardon",
    "pos": "noun",
    "gloss": "pardon, forgiveness",
    "gender": "masculine"
  },
  {
    "rank": 339,
    "sourceRank": 341,
    "lemma": "là-bas",
    "pos": "adverb",
    "gloss": "there, over there"
  },
  {
    "rank": 340,
    "sourceRank": 342,
    "lemma": "suite",
    "pos": "noun",
    "gloss": "result",
    "gender": "feminine"
  },
  {
    "rank": 341,
    "sourceRank": 343,
    "lemma": "vers",
    "pos": "preposition",
    "gloss": "towards"
  },
  {
    "rank": 342,
    "sourceRank": 344,
    "lemma": "inquiéter",
    "pos": "verb",
    "gloss": "to worry"
  },
  {
    "rank": 343,
    "sourceRank": 345,
    "lemma": "demandé",
    "pos": "adjective",
    "gloss": "in demand"
  },
  {
    "rank": 344,
    "sourceRank": 346,
    "lemma": "devant",
    "pos": "preposition",
    "gloss": "confronted with, faced with"
  },
  {
    "rank": 345,
    "sourceRank": 347,
    "lemma": "acheter",
    "pos": "verb",
    "gloss": "to purchase; buy"
  },
  {
    "rank": 346,
    "sourceRank": 348,
    "lemma": "fin",
    "pos": "noun",
    "gloss": "end, close, finish",
    "gender": "feminine"
  },
  {
    "rank": 347,
    "sourceRank": 349,
    "lemma": "enfin",
    "pos": "adverb",
    "gloss": "finally; in the end"
  },
  {
    "rank": 348,
    "sourceRank": 350,
    "lemma": "mari",
    "pos": "noun",
    "gloss": "husband",
    "gender": "masculine"
  },
  {
    "rank": 349,
    "sourceRank": 351,
    "lemma": "adorer",
    "pos": "verb",
    "gloss": "to love, to adore"
  },
  {
    "rank": 350,
    "sourceRank": 352,
    "lemma": "cause",
    "pos": "noun",
    "gloss": "cause",
    "gender": "feminine"
  },
  {
    "rank": 351,
    "sourceRank": 353,
    "lemma": "nouvelle",
    "pos": "noun",
    "gloss": "news, a piece of information",
    "gender": "feminine"
  },
  {
    "rank": 352,
    "sourceRank": 354,
    "lemma": "retourner",
    "pos": "verb",
    "gloss": "to turn over; to turn upside-down"
  },
  {
    "rank": 353,
    "sourceRank": 355,
    "lemma": "photo",
    "pos": "noun",
    "gloss": "photo",
    "gender": "feminine"
  },
  {
    "rank": 354,
    "sourceRank": 356,
    "lemma": "bureau",
    "pos": "noun",
    "gloss": "desk",
    "gender": "masculine"
  },
  {
    "rank": 355,
    "sourceRank": 357,
    "lemma": "belle",
    "pos": "noun",
    "gloss": "beautiful woman, belle, beauty",
    "gender": "feminine"
  },
  {
    "rank": 356,
    "sourceRank": 358,
    "lemma": "loin",
    "pos": "adverb",
    "gloss": "far, distant"
  },
  {
    "rank": 357,
    "sourceRank": 359,
    "lemma": "boulot",
    "pos": "noun",
    "gloss": "work",
    "gender": "masculine"
  },
  {
    "rank": 358,
    "sourceRank": 360,
    "lemma": "possible",
    "pos": "adjective",
    "gloss": "possible"
  },
  {
    "rank": 359,
    "sourceRank": 361,
    "lemma": "donne",
    "pos": "noun",
    "gloss": "distribution of cards; dealing of cards; (metonymic) the cards that one is given",
    "gender": "feminine"
  },
  {
    "rank": 360,
    "sourceRank": 362,
    "lemma": "prier",
    "pos": "verb",
    "gloss": "to pray"
  },
  {
    "rank": 361,
    "sourceRank": 363,
    "lemma": "rappeler",
    "pos": "verb",
    "gloss": "to call again; to call back"
  },
  {
    "rank": 362,
    "sourceRank": 364,
    "lemma": "ouvrir",
    "pos": "verb",
    "gloss": "to open"
  },
  {
    "rank": 363,
    "sourceRank": 365,
    "lemma": "boire",
    "pos": "verb",
    "gloss": "to drink"
  },
  {
    "rank": 364,
    "sourceRank": 366,
    "lemma": "docteur",
    "pos": "noun",
    "gloss": "a doctor (physician)",
    "gender": "masculine"
  },
  {
    "rank": 365,
    "sourceRank": 367,
    "lemma": "écouter",
    "pos": "verb",
    "gloss": "to listen"
  },
  {
    "rank": 366,
    "sourceRank": 368,
    "lemma": "plutôt",
    "pos": "adverb",
    "gloss": "rather, instead (indicating preference)"
  },
  {
    "rank": 367,
    "sourceRank": 369,
    "lemma": "chérir",
    "pos": "verb",
    "gloss": "to cherish"
  },
  {
    "rank": 368,
    "sourceRank": 370,
    "lemma": "chef",
    "pos": "noun",
    "gloss": "article, principal point",
    "gender": "masculine"
  },
  {
    "rank": 369,
    "sourceRank": 371,
    "lemma": "école",
    "pos": "noun",
    "gloss": "school",
    "gender": "feminine"
  },
  {
    "rank": 370,
    "sourceRank": 372,
    "lemma": "jeu",
    "pos": "noun",
    "gloss": "game (activity performed for amusement)",
    "gender": "masculine"
  },
  {
    "rank": 371,
    "sourceRank": 373,
    "lemma": "hier",
    "pos": "adverb",
    "gloss": "yesterday"
  },
  {
    "rank": 372,
    "sourceRank": 374,
    "lemma": "feu",
    "pos": "noun",
    "gloss": "fire",
    "gender": "masculine"
  },
  {
    "rank": 373,
    "sourceRank": 375,
    "lemma": "celui",
    "pos": "pronoun",
    "gloss": "the one"
  },
  {
    "rank": 374,
    "sourceRank": 376,
    "lemma": "voler",
    "pos": "verb",
    "gloss": "to fly through the air"
  },
  {
    "rank": 375,
    "sourceRank": 377,
    "lemma": "parfait",
    "pos": "adjective",
    "gloss": "perfect (exactly right)"
  },
  {
    "rank": 376,
    "sourceRank": 378,
    "lemma": "garde",
    "pos": "noun",
    "gloss": "a watch, guard",
    "gender": "masculine"
  },
  {
    "rank": 377,
    "sourceRank": 379,
    "lemma": "prochain",
    "pos": "adjective",
    "gloss": "upcoming"
  },
  {
    "rank": 378,
    "sourceRank": 380,
    "lemma": "montrer",
    "pos": "verb",
    "gloss": "to show"
  },
  {
    "rank": 379,
    "sourceRank": 381,
    "lemma": "euh",
    "pos": "interjection",
    "gloss": "er, um, uh; expressing hesitation, reflection, confusion, or doubt"
  },
  {
    "rank": 380,
    "sourceRank": 382,
    "lemma": "dehors",
    "pos": "adverb",
    "gloss": "outside"
  },
  {
    "rank": 381,
    "sourceRank": 383,
    "lemma": "a-t-il",
    "pos": "verb",
    "gloss": "The interrogative form of avoir in the third-person singular masculine"
  },
  {
    "rank": 382,
    "sourceRank": 384,
    "lemma": "confiance",
    "pos": "noun",
    "gloss": "confidence",
    "gender": "feminine"
  },
  {
    "rank": 383,
    "sourceRank": 385,
    "lemma": "année",
    "pos": "noun",
    "gloss": "year (period)",
    "gender": "feminine"
  },
  {
    "rank": 384,
    "sourceRank": 386,
    "lemma": "téléphone",
    "pos": "noun",
    "gloss": "telephone",
    "gender": "masculine"
  },
  {
    "rank": 385,
    "sourceRank": 387,
    "lemma": "journée",
    "pos": "noun",
    "gloss": "day",
    "gender": "feminine"
  },
  {
    "rank": 386,
    "sourceRank": 388,
    "lemma": "seconde",
    "pos": "noun",
    "gloss": "second (for indicating time)",
    "gender": "feminine"
  },
  {
    "rank": 387,
    "sourceRank": 389,
    "lemma": "vérité",
    "pos": "noun",
    "gloss": "truth",
    "gender": "feminine"
  },
  {
    "rank": 388,
    "sourceRank": 390,
    "lemma": "travaillé",
    "pos": "adjective",
    "gloss": "polished, finely wrought, refined, well-made (that has been worked on for a long time and is consequently excellent)"
  },
  {
    "rank": 389,
    "sourceRank": 391,
    "lemma": "film",
    "pos": "noun",
    "gloss": "movie, film",
    "gender": "masculine"
  },
  {
    "rank": 390,
    "sourceRank": 392,
    "lemma": "équipe",
    "pos": "noun",
    "gloss": "team",
    "gender": "feminine"
  },
  {
    "rank": 391,
    "sourceRank": 393,
    "lemma": "propos",
    "pos": "noun",
    "gloss": "aim, intention",
    "gender": "masculine"
  },
  {
    "rank": 392,
    "sourceRank": 394,
    "lemma": "servir",
    "pos": "verb",
    "gloss": "to serve (to help in a shop; to bring a meal to someone)"
  },
  {
    "rank": 393,
    "sourceRank": 395,
    "lemma": "joli",
    "pos": "adjective",
    "gloss": "pretty; cute"
  },
  {
    "rank": 394,
    "sourceRank": 396,
    "lemma": "propre",
    "pos": "adjective",
    "gloss": "own"
  },
  {
    "rank": 395,
    "sourceRank": 397,
    "lemma": "plan",
    "pos": "noun",
    "gloss": "map (schematic maps of streets, subways, etc.)",
    "gender": "masculine"
  },
  {
    "rank": 396,
    "sourceRank": 398,
    "lemma": "promettre",
    "pos": "verb",
    "gloss": "to promise"
  },
  {
    "rank": 397,
    "sourceRank": 399,
    "lemma": "génial",
    "pos": "adjective",
    "gloss": "ingenious, characteristic of a genius"
  },
  {
    "rank": 398,
    "sourceRank": 400,
    "lemma": "parent",
    "pos": "noun",
    "gloss": "relative, relation, family member",
    "gender": "masculine"
  },
  {
    "rank": 399,
    "sourceRank": 401,
    "lemma": "guerre",
    "pos": "noun",
    "gloss": "war",
    "gender": "feminine"
  },
  {
    "rank": 400,
    "sourceRank": 402,
    "lemma": "près",
    "pos": "adverb",
    "gloss": "near (a time or a place); close (to a time or a place)"
  },
  {
    "rank": 401,
    "sourceRank": 403,
    "lemma": "imaginer",
    "pos": "verb",
    "gloss": "to imagine"
  },
  {
    "rank": 402,
    "sourceRank": 404,
    "lemma": "finir",
    "pos": "verb",
    "gloss": "to finish, end, complete"
  },
  {
    "rank": 403,
    "sourceRank": 405,
    "lemma": "répondre",
    "pos": "verb",
    "gloss": "to reply, to answer"
  },
  {
    "rank": 404,
    "sourceRank": 406,
    "lemma": "long",
    "pos": "adjective",
    "gloss": "long"
  },
  {
    "rank": 405,
    "sourceRank": 407,
    "lemma": "occuper",
    "pos": "verb",
    "gloss": "to occupy, to take up"
  },
  {
    "rank": 406,
    "sourceRank": 408,
    "lemma": "dessus",
    "pos": "adverb",
    "gloss": "on (it)"
  },
  {
    "rank": 407,
    "sourceRank": 409,
    "lemma": "mentir",
    "pos": "verb",
    "gloss": "to lie (say something untrue)"
  },
  {
    "rank": 408,
    "sourceRank": 410,
    "lemma": "mariage",
    "pos": "noun",
    "gloss": "marriage",
    "gender": "masculine"
  },
  {
    "rank": 409,
    "sourceRank": 411,
    "lemma": "agent",
    "pos": "noun",
    "gloss": "agent",
    "gender": "masculine"
  },
  {
    "rank": 410,
    "sourceRank": 412,
    "lemma": "vas-y",
    "pos": "phrase",
    "gloss": "go ahead; go on"
  },
  {
    "rank": 411,
    "sourceRank": 413,
    "lemma": "cher",
    "pos": "adjective",
    "gloss": "dear, beloved"
  },
  {
    "rank": 412,
    "sourceRank": 414,
    "lemma": "livre",
    "pos": "noun",
    "gloss": "metrical pound, half a kilogramme, 500 g",
    "gender": "feminine"
  },
  {
    "rank": 413,
    "sourceRank": 415,
    "lemma": "content",
    "pos": "adjective",
    "gloss": "content, satisfied, pleased"
  },
  {
    "rank": 414,
    "sourceRank": 416,
    "lemma": "marche",
    "pos": "noun",
    "gloss": "march (formal, rhythmic way of walking)",
    "gender": "feminine"
  },
  {
    "rank": 415,
    "sourceRank": 417,
    "lemma": "sécurité",
    "pos": "noun",
    "gloss": "security, safety",
    "gender": "feminine"
  },
  {
    "rank": 416,
    "sourceRank": 418,
    "lemma": "secret",
    "pos": "noun",
    "gloss": "secret",
    "gender": "masculine"
  },
  {
    "rank": 417,
    "sourceRank": 419,
    "lemma": "numéro",
    "pos": "noun",
    "gloss": "number",
    "gender": "masculine"
  },
  {
    "rank": 418,
    "sourceRank": 420,
    "lemma": "gentil",
    "pos": "adjective",
    "gloss": "kind, sweet"
  },
  {
    "rank": 419,
    "sourceRank": 421,
    "lemma": "exactement",
    "pos": "adverb",
    "gloss": "exactly, quite"
  },
  {
    "rank": 420,
    "sourceRank": 422,
    "lemma": "service",
    "pos": "noun",
    "gloss": "service",
    "gender": "masculine"
  },
  {
    "rank": 421,
    "sourceRank": 423,
    "lemma": "presque",
    "pos": "adverb",
    "gloss": "almost"
  },
  {
    "rank": 422,
    "sourceRank": 424,
    "lemma": "emmener",
    "pos": "verb",
    "gloss": "to take off, take away or out"
  },
  {
    "rank": 423,
    "sourceRank": 425,
    "lemma": "derrière",
    "pos": "preposition",
    "gloss": "behind"
  },
  {
    "rank": 424,
    "sourceRank": 426,
    "lemma": "ben",
    "pos": "noun",
    "gloss": "pants, trousers",
    "gender": "masculine"
  },
  {
    "rank": 425,
    "sourceRank": 427,
    "lemma": "sauver",
    "pos": "verb",
    "gloss": "to save, rescue; to protect"
  },
  {
    "rank": 426,
    "sourceRank": 428,
    "lemma": "chien",
    "pos": "noun",
    "gloss": "dog",
    "gender": "masculine"
  },
  {
    "rank": 427,
    "sourceRank": 429,
    "lemma": "capitaine",
    "pos": "noun",
    "gloss": "captain, leader",
    "gender": "masculine"
  },
  {
    "rank": 428,
    "sourceRank": 430,
    "lemma": "amie",
    "pos": "noun",
    "gloss": "friend",
    "gender": "feminine"
  },
  {
    "rank": 429,
    "sourceRank": 431,
    "lemma": "ceux",
    "pos": "pronoun",
    "gloss": "masculine plural of celui: those"
  },
  {
    "rank": 430,
    "sourceRank": 432,
    "lemma": "lire",
    "pos": "verb",
    "gloss": "to read"
  },
  {
    "rank": 431,
    "sourceRank": 433,
    "lemma": "quitter",
    "pos": "verb",
    "gloss": "to leave, to quit"
  },
  {
    "rank": 432,
    "sourceRank": 434,
    "lemma": "choisir",
    "pos": "verb",
    "gloss": "to choose"
  },
  {
    "rank": 433,
    "sourceRank": 435,
    "lemma": "ordre",
    "pos": "noun",
    "gloss": "order (way in which things are arranged)",
    "gender": "masculine"
  },
  {
    "rank": 434,
    "sourceRank": 436,
    "lemma": "apprendre",
    "pos": "verb",
    "gloss": "to learn"
  },
  {
    "rank": 435,
    "sourceRank": 437,
    "lemma": "occupé",
    "pos": "adjective",
    "gloss": "busy"
  },
  {
    "rank": 436,
    "sourceRank": 438,
    "lemma": "lieu",
    "pos": "noun",
    "gloss": "place",
    "gender": "masculine"
  },
  {
    "rank": 437,
    "sourceRank": 439,
    "lemma": "rêve",
    "pos": "noun",
    "gloss": "dream",
    "gender": "masculine"
  },
  {
    "rank": 438,
    "sourceRank": 440,
    "lemma": "envie",
    "pos": "noun",
    "gloss": "desire, lust, urge",
    "gender": "feminine"
  },
  {
    "rank": 439,
    "sourceRank": 441,
    "lemma": "pied",
    "pos": "noun",
    "gloss": "foot",
    "gender": "masculine"
  },
  {
    "rank": 440,
    "sourceRank": 442,
    "lemma": "fête",
    "pos": "noun",
    "gloss": "winter holidays (always in plural)",
    "gender": "feminine"
  },
  {
    "rank": 441,
    "sourceRank": 443,
    "lemma": "supposer",
    "pos": "verb",
    "gloss": "to suppose, to think, to reckon, to surmise"
  },
  {
    "rank": 442,
    "sourceRank": 444,
    "lemma": "état",
    "pos": "noun",
    "gloss": "state, condition",
    "gender": "masculine"
  },
  {
    "rank": 443,
    "sourceRank": 445,
    "lemma": "agir",
    "pos": "verb",
    "gloss": "to act, to do (something)"
  },
  {
    "rank": 444,
    "sourceRank": 446,
    "lemma": "oublier",
    "pos": "verb",
    "gloss": "to forget"
  },
  {
    "rank": 445,
    "sourceRank": 447,
    "lemma": "pays",
    "pos": "noun",
    "gloss": "land; region; home ground; homeland; home country; country; nation",
    "gender": "masculine"
  },
  {
    "rank": 446,
    "sourceRank": 448,
    "lemma": "utiliser",
    "pos": "verb",
    "gloss": "to use, to utilize"
  },
  {
    "rank": 447,
    "sourceRank": 449,
    "lemma": "cours",
    "pos": "noun",
    "gloss": "stream of water, river",
    "gender": "masculine"
  },
  {
    "rank": 448,
    "sourceRank": 450,
    "lemma": "instant",
    "pos": "adjective",
    "gloss": "pressing, insistent"
  },
  {
    "rank": 449,
    "sourceRank": 451,
    "lemma": "bientôt",
    "pos": "adverb",
    "gloss": "soon"
  },
  {
    "rank": 450,
    "sourceRank": 452,
    "lemma": "cinq",
    "pos": "numeral",
    "gloss": "five"
  },
  {
    "rank": 451,
    "sourceRank": 453,
    "lemma": "battre",
    "pos": "verb",
    "gloss": "to beat; to defeat"
  },
  {
    "rank": 452,
    "sourceRank": 454,
    "lemma": "moyen",
    "pos": "adjective",
    "gloss": "middle"
  },
  {
    "rank": 453,
    "sourceRank": 455,
    "lemma": "excusez-moi",
    "pos": "interjection",
    "gloss": "excuse me"
  },
  {
    "rank": 454,
    "sourceRank": 456,
    "lemma": "suivre",
    "pos": "verb",
    "gloss": "to follow (literal sense)"
  },
  {
    "rank": 455,
    "sourceRank": 457,
    "lemma": "sérieux",
    "pos": "adjective",
    "gloss": "serious"
  },
  {
    "rank": 456,
    "sourceRank": 458,
    "lemma": "décider",
    "pos": "verb",
    "gloss": "to decide"
  },
  {
    "rank": 457,
    "sourceRank": 459,
    "lemma": "ainsi",
    "pos": "adverb",
    "gloss": "in this way, thus"
  },
  {
    "rank": 458,
    "sourceRank": 460,
    "lemma": "retour",
    "pos": "noun",
    "gloss": "return",
    "gender": "masculine"
  },
  {
    "rank": 459,
    "sourceRank": 461,
    "lemma": "autant",
    "pos": "adverb",
    "gloss": "so much"
  },
  {
    "rank": 460,
    "sourceRank": 462,
    "lemma": "peine",
    "pos": "noun",
    "gloss": "punishment",
    "gender": "feminine"
  },
  {
    "rank": 461,
    "sourceRank": 463,
    "lemma": "carte",
    "pos": "noun",
    "gloss": "card",
    "gender": "feminine"
  },
  {
    "rank": 462,
    "sourceRank": 464,
    "lemma": "prison",
    "pos": "noun",
    "gloss": "prison",
    "gender": "feminine"
  },
  {
    "rank": 463,
    "sourceRank": 465,
    "lemma": "différent",
    "pos": "adjective",
    "gloss": "different"
  },
  {
    "rank": 464,
    "sourceRank": 466,
    "lemma": "facile",
    "pos": "adjective",
    "gloss": "easy, simple"
  },
  {
    "rank": 465,
    "sourceRank": 467,
    "lemma": "difficile",
    "pos": "adjective",
    "gloss": "difficult"
  },
  {
    "rank": 466,
    "sourceRank": 468,
    "lemma": "valoir",
    "pos": "verb",
    "gloss": "to be worth"
  },
  {
    "rank": 467,
    "sourceRank": 469,
    "lemma": "ressembler",
    "pos": "verb",
    "gloss": "to resemble (to share similar qualities with)"
  },
  {
    "rank": 468,
    "sourceRank": 470,
    "lemma": "meurtre",
    "pos": "noun",
    "gloss": "murder",
    "gender": "masculine"
  },
  {
    "rank": 469,
    "sourceRank": 471,
    "lemma": "tirer",
    "pos": "verb",
    "gloss": "to draw, drag, pull"
  },
  {
    "rank": 470,
    "sourceRank": 472,
    "lemma": "quatre",
    "pos": "numeral",
    "gloss": "four"
  },
  {
    "rank": 471,
    "sourceRank": 473,
    "lemma": "route",
    "pos": "noun",
    "gloss": "road (sometimes route like \"Route 66\")",
    "gender": "feminine"
  },
  {
    "rank": 472,
    "sourceRank": 474,
    "lemma": "ignorer",
    "pos": "verb",
    "gloss": "to ignore"
  },
  {
    "rank": 473,
    "sourceRank": 475,
    "lemma": "suffire",
    "pos": "verb",
    "gloss": "to be enough, to suffice"
  },
  {
    "rank": 474,
    "sourceRank": 476,
    "lemma": "pire",
    "pos": "noun",
    "gloss": "the worst",
    "gender": "masculine"
  },
  {
    "rank": 475,
    "sourceRank": 477,
    "lemma": "choix",
    "pos": "noun",
    "gloss": "choice",
    "gender": "masculine"
  },
  {
    "rank": 476,
    "sourceRank": 478,
    "lemma": "pièce",
    "pos": "noun",
    "gloss": "room in a house, etc",
    "gender": "feminine"
  },
  {
    "rank": 477,
    "sourceRank": 479,
    "lemma": "lit",
    "pos": "noun",
    "gloss": "bed",
    "gender": "masculine"
  },
  {
    "rank": 478,
    "sourceRank": 480,
    "lemma": "parfois",
    "pos": "adverb",
    "gloss": "sometimes"
  },
  {
    "rank": 479,
    "sourceRank": 481,
    "lemma": "esprit",
    "pos": "noun",
    "gloss": "immaterial or incorporeal substance",
    "gender": "masculine"
  },
  {
    "rank": 480,
    "sourceRank": 482,
    "lemma": "flic",
    "pos": "noun",
    "gloss": "police officer; copper; pig; rozzer",
    "gender": "masculine"
  },
  {
    "rank": 481,
    "sourceRank": 483,
    "lemma": "bizarre",
    "pos": "adjective",
    "gloss": "bizarre, odd, strange, funny"
  },
  {
    "rank": 482,
    "sourceRank": 484,
    "lemma": "dollar",
    "pos": "noun",
    "gloss": "dollar, usually the US dollar",
    "gender": "masculine"
  },
  {
    "rank": 483,
    "sourceRank": 485,
    "lemma": "abord",
    "pos": "noun",
    "gloss": "the manner with which one acts in the presence of another person or persons, especially in a first encounter",
    "gender": "masculine"
  },
  {
    "rank": 484,
    "sourceRank": 486,
    "lemma": "sujet",
    "pos": "noun",
    "gloss": "subject (in a monarchy)",
    "gender": "masculine"
  },
  {
    "rank": 485,
    "sourceRank": 487,
    "lemma": "faute",
    "pos": "noun",
    "gloss": "error, mistake",
    "gender": "feminine"
  },
  {
    "rank": 486,
    "sourceRank": 488,
    "lemma": "verre",
    "pos": "noun",
    "gloss": "glass (substance)",
    "gender": "masculine"
  },
  {
    "rank": 487,
    "sourceRank": 489,
    "lemma": "bas",
    "pos": "adjective",
    "gloss": "low"
  },
  {
    "rank": 488,
    "sourceRank": 490,
    "lemma": "expliquer",
    "pos": "verb",
    "gloss": "to explain"
  },
  {
    "rank": 489,
    "sourceRank": 491,
    "lemma": "drôle",
    "pos": "adjective",
    "gloss": "funny, amusing"
  },
  {
    "rank": 490,
    "sourceRank": 492,
    "lemma": "humain",
    "pos": "adjective",
    "gloss": "human"
  },
  {
    "rank": 491,
    "sourceRank": 493,
    "lemma": "plaisir",
    "pos": "noun",
    "gloss": "pleasure",
    "gender": "masculine"
  },
  {
    "rank": 492,
    "sourceRank": 494,
    "lemma": "porter",
    "pos": "verb",
    "gloss": "to carry"
  },
  {
    "rank": 493,
    "sourceRank": 495,
    "lemma": "détester",
    "pos": "verb",
    "gloss": "to hate, to detest (to thoroughly dislike)"
  },
  {
    "rank": 494,
    "sourceRank": 496,
    "lemma": "tour",
    "pos": "noun",
    "gloss": "turn, circumference",
    "gender": "masculine"
  },
  {
    "rank": 495,
    "sourceRank": 497,
    "lemma": "ensuite",
    "pos": "adverb",
    "gloss": "in turn, subsequently, thereafter, then"
  },
  {
    "rank": 496,
    "sourceRank": 498,
    "lemma": "ramener",
    "pos": "verb",
    "gloss": "to take back, bring back, restore"
  },
  {
    "rank": 497,
    "sourceRank": 499,
    "lemma": "tourner",
    "pos": "verb",
    "gloss": "to turn; to change (direction); to rotate; to spin"
  },
  {
    "rank": 498,
    "sourceRank": 500,
    "lemma": "terminer",
    "pos": "verb",
    "gloss": "to end; to finish; to terminate"
  },
  {
    "rank": 499,
    "sourceRank": 501,
    "lemma": "malade",
    "pos": "noun",
    "gloss": "an ill or sick person; a patient",
    "gender": "masculine"
  },
  {
    "rank": 500,
    "sourceRank": 502,
    "lemma": "allons-y",
    "pos": "phrase",
    "gloss": "let's go"
  },
  {
    "rank": 501,
    "sourceRank": 503,
    "lemma": "victime",
    "pos": "noun",
    "gloss": "victim",
    "gender": "feminine"
  },
  {
    "rank": 502,
    "sourceRank": 504,
    "lemma": "erreur",
    "pos": "noun",
    "gloss": "error (a faulty process of thought that leads to conclusions out of agreement with reality)",
    "gender": "feminine"
  },
  {
    "rank": 503,
    "sourceRank": 505,
    "lemma": "rapport",
    "pos": "noun",
    "gloss": "ratio",
    "gender": "masculine"
  },
  {
    "rank": 504,
    "sourceRank": 506,
    "lemma": "force",
    "pos": "noun",
    "gloss": "force",
    "gender": "feminine"
  },
  {
    "rank": 505,
    "sourceRank": 507,
    "lemma": "pauvre",
    "pos": "adjective",
    "gloss": "poor (financially deprived)"
  },
  {
    "rank": 506,
    "sourceRank": 508,
    "lemma": "appel",
    "pos": "noun",
    "gloss": "call",
    "gender": "masculine"
  },
  {
    "rank": 507,
    "sourceRank": 509,
    "lemma": "idiot",
    "pos": "adjective",
    "gloss": "idiotic; stupid"
  },
  {
    "rank": 508,
    "sourceRank": 510,
    "lemma": "noir",
    "pos": "adjective",
    "gloss": "black in colour"
  },
  {
    "rank": 509,
    "sourceRank": 511,
    "lemma": "message",
    "pos": "noun",
    "gloss": "message",
    "gender": "masculine"
  },
  {
    "rank": 510,
    "sourceRank": 512,
    "lemma": "preuve",
    "pos": "noun",
    "gloss": "evidence, proof",
    "gender": "feminine"
  },
  {
    "rank": 511,
    "sourceRank": 513,
    "lemma": "calme",
    "pos": "adjective",
    "gloss": "calm"
  },
  {
    "rank": 512,
    "sourceRank": 514,
    "lemma": "tel",
    "pos": "conjunction",
    "gloss": "like, as"
  },
  {
    "rank": 513,
    "sourceRank": 515,
    "lemma": "cœur",
    "pos": "noun",
    "gloss": "heart (organ)",
    "gender": "masculine"
  },
  {
    "rank": 514,
    "sourceRank": 516,
    "lemma": "ceci",
    "pos": "pronoun",
    "gloss": "this"
  },
  {
    "rank": 515,
    "sourceRank": 517,
    "lemma": "raconter",
    "pos": "verb",
    "gloss": "to recount; to tell; to narrate"
  },
  {
    "rank": 516,
    "sourceRank": 518,
    "lemma": "million",
    "pos": "numeral",
    "gloss": "million (10⁶)"
  },
  {
    "rank": 517,
    "sourceRank": 519,
    "lemma": "impossible",
    "pos": "adjective",
    "gloss": "impossible"
  },
  {
    "rank": 518,
    "sourceRank": 520,
    "lemma": "accepter",
    "pos": "verb",
    "gloss": "to accept"
  },
  {
    "rank": 519,
    "sourceRank": 521,
    "lemma": "enlever",
    "pos": "verb",
    "gloss": "to remove, take off, take away, clear"
  },
  {
    "rank": 520,
    "sourceRank": 522,
    "lemma": "simple",
    "pos": "adjective",
    "gloss": "single"
  },
  {
    "rank": 521,
    "sourceRank": 523,
    "lemma": "café",
    "pos": "noun",
    "gloss": "coffee (drink)",
    "gender": "masculine"
  },
  {
    "rank": 522,
    "sourceRank": 524,
    "lemma": "vérifier",
    "pos": "verb",
    "gloss": "to confirm"
  },
  {
    "rank": 523,
    "sourceRank": 525,
    "lemma": "préférer",
    "pos": "verb",
    "gloss": "to prefer"
  },
  {
    "rank": 524,
    "sourceRank": 526,
    "lemma": "hôpital",
    "pos": "noun",
    "gloss": "hospital",
    "gender": "masculine"
  },
  {
    "rank": 525,
    "sourceRank": 527,
    "lemma": "oublié",
    "pos": "adjective",
    "gloss": "forgotten"
  },
  {
    "rank": 526,
    "sourceRank": 528,
    "lemma": "haut",
    "pos": "adjective",
    "gloss": "high"
  },
  {
    "rank": 527,
    "sourceRank": 529,
    "lemma": "tôt",
    "pos": "adverb",
    "gloss": "early"
  },
  {
    "rank": 528,
    "sourceRank": 530,
    "lemma": "dîner",
    "pos": "noun",
    "gloss": "dinner, evening meal",
    "gender": "masculine"
  },
  {
    "rank": 529,
    "sourceRank": 531,
    "lemma": "dès",
    "pos": "preposition",
    "gloss": "starting from (a specific point in time) onward; as early as"
  },
  {
    "rank": 530,
    "sourceRank": 532,
    "lemma": "préparer",
    "pos": "verb",
    "gloss": "to prepare"
  },
  {
    "rank": 531,
    "sourceRank": 533,
    "lemma": "visage",
    "pos": "noun",
    "gloss": "face (of a human)",
    "gender": "masculine"
  },
  {
    "rank": 532,
    "sourceRank": 534,
    "lemma": "marcher",
    "pos": "verb",
    "gloss": "to walk"
  },
  {
    "rank": 533,
    "sourceRank": 535,
    "lemma": "gagner",
    "pos": "verb",
    "gloss": "to win"
  },
  {
    "rank": 534,
    "sourceRank": 536,
    "lemma": "salle",
    "pos": "noun",
    "gloss": "hall",
    "gender": "feminine"
  },
  {
    "rank": 535,
    "sourceRank": 537,
    "lemma": "ferme",
    "pos": "adjective",
    "gloss": "firm"
  },
  {
    "rank": 536,
    "sourceRank": 538,
    "lemma": "poser",
    "pos": "verb",
    "gloss": "to stop carrying, to put down (something or somebody)"
  },
  {
    "rank": 537,
    "sourceRank": 539,
    "lemma": "nul",
    "pos": "adjective",
    "gloss": "of poor quality, lousy, rubbish"
  },
  {
    "rank": 538,
    "sourceRank": 540,
    "lemma": "sûrement",
    "pos": "adverb",
    "gloss": "surely, certainly"
  },
  {
    "rank": 539,
    "sourceRank": 541,
    "lemma": "rue",
    "pos": "noun",
    "gloss": "street, road",
    "gender": "feminine"
  },
  {
    "rank": 540,
    "sourceRank": 542,
    "lemma": "chemin",
    "pos": "noun",
    "gloss": "path, way, road",
    "gender": "masculine"
  },
  {
    "rank": 541,
    "sourceRank": 543,
    "lemma": "doute",
    "pos": "noun",
    "gloss": "doubt",
    "gender": "masculine"
  },
  {
    "rank": 542,
    "sourceRank": 544,
    "lemma": "musique",
    "pos": "noun",
    "gloss": "music",
    "gender": "feminine"
  },
  {
    "rank": 543,
    "sourceRank": 545,
    "lemma": "courant",
    "pos": "adjective",
    "gloss": "current, present"
  },
  {
    "rank": 544,
    "sourceRank": 546,
    "lemma": "sauf",
    "pos": "preposition",
    "gloss": "except, save"
  },
  {
    "rank": 545,
    "sourceRank": 547,
    "lemma": "nouvelles",
    "pos": "noun",
    "gloss": "news",
    "gender": "feminine"
  },
  {
    "rank": 546,
    "sourceRank": 548,
    "lemma": "balle",
    "pos": "noun",
    "gloss": "ball",
    "gender": "feminine"
  },
  {
    "rank": 547,
    "sourceRank": 549,
    "lemma": "puis-je",
    "pos": "verb",
    "gloss": "an interrogative form of je peux"
  },
  {
    "rank": 548,
    "sourceRank": 550,
    "lemma": "apporter",
    "pos": "verb",
    "gloss": "to bring (something)"
  },
  {
    "rank": 549,
    "sourceRank": 551,
    "lemma": "roi",
    "pos": "noun",
    "gloss": "king",
    "gender": "masculine"
  },
  {
    "rank": 550,
    "sourceRank": 552,
    "lemma": "avis",
    "pos": "noun",
    "gloss": "opinion",
    "gender": "masculine"
  },
  {
    "rank": 551,
    "sourceRank": 553,
    "lemma": "soirée",
    "pos": "noun",
    "gloss": "evening",
    "gender": "feminine"
  },
  {
    "rank": 552,
    "sourceRank": 554,
    "lemma": "taire",
    "pos": "verb",
    "gloss": "to be quiet, to be silent"
  },
  {
    "rank": 553,
    "sourceRank": 555,
    "lemma": "avocat",
    "pos": "noun",
    "gloss": "lawyer, attorney",
    "gender": "masculine"
  },
  {
    "rank": 554,
    "sourceRank": 556,
    "lemma": "vendre",
    "pos": "verb",
    "gloss": "to sell"
  },
  {
    "rank": 555,
    "sourceRank": 557,
    "lemma": "descendre",
    "pos": "verb",
    "gloss": "to go down"
  },
  {
    "rank": 556,
    "sourceRank": 558,
    "lemma": "protéger",
    "pos": "verb",
    "gloss": "to protect"
  },
  {
    "rank": 557,
    "sourceRank": 559,
    "lemma": "effet",
    "pos": "noun",
    "gloss": "effect",
    "gender": "masculine"
  },
  {
    "rank": 558,
    "sourceRank": 560,
    "lemma": "cool",
    "pos": "adjective",
    "gloss": "cool (only its informal senses, mainly fashionable)"
  },
  {
    "rank": 559,
    "sourceRank": 561,
    "lemma": "marché",
    "pos": "noun",
    "gloss": "market",
    "gender": "masculine"
  },
  {
    "rank": 560,
    "sourceRank": 562,
    "lemma": "sac",
    "pos": "noun",
    "gloss": "bag, sack",
    "gender": "masculine"
  },
  {
    "rank": 561,
    "sourceRank": 564,
    "lemma": "réussir",
    "pos": "verb",
    "gloss": "to manage to do something"
  },
  {
    "rank": 562,
    "sourceRank": 565,
    "lemma": "groupe",
    "pos": "noun",
    "gloss": "group",
    "gender": "masculine"
  },
  {
    "rank": 563,
    "sourceRank": 566,
    "lemma": "clé",
    "pos": "noun",
    "gloss": "key (device for unlocking)",
    "gender": "feminine"
  },
  {
    "rank": 564,
    "sourceRank": 567,
    "lemma": "six",
    "pos": "numeral",
    "gloss": "six"
  },
  {
    "rank": 565,
    "sourceRank": 568,
    "lemma": "celle",
    "pos": "pronoun",
    "gloss": "feminine singular of celui"
  },
  {
    "rank": 566,
    "sourceRank": 569,
    "lemma": "appris",
    "pos": "adjective",
    "gloss": "learnt"
  },
  {
    "rank": 567,
    "sourceRank": 570,
    "lemma": "recherche",
    "pos": "noun",
    "gloss": "research",
    "gender": "feminine"
  },
  {
    "rank": 568,
    "sourceRank": 571,
    "lemma": "seigneur",
    "pos": "noun",
    "gloss": "lord (aristocrat, man of high rank)",
    "gender": "masculine"
  },
  {
    "rank": 569,
    "sourceRank": 572,
    "lemma": "partout",
    "pos": "adverb",
    "gloss": "everywhere"
  },
  {
    "rank": 570,
    "sourceRank": 573,
    "lemma": "rire",
    "pos": "verb",
    "gloss": "to laugh"
  },
  {
    "rank": 571,
    "sourceRank": 574,
    "lemma": "bras",
    "pos": "noun",
    "gloss": "arm",
    "gender": "masculine"
  },
  {
    "rank": 572,
    "sourceRank": 575,
    "lemma": "vivant",
    "pos": "noun",
    "gloss": "living person",
    "gender": "masculine"
  },
  {
    "rank": 573,
    "sourceRank": 576,
    "lemma": "intérieur",
    "pos": "adjective",
    "gloss": "interior"
  },
  {
    "rank": 574,
    "sourceRank": 577,
    "lemma": "client",
    "pos": "noun",
    "gloss": "customer (one who purchases or receives a product or service)",
    "gender": "masculine"
  },
  {
    "rank": 575,
    "sourceRank": 578,
    "lemma": "risque",
    "pos": "noun",
    "gloss": "risk",
    "gender": "masculine"
  },
  {
    "rank": 576,
    "sourceRank": 579,
    "lemma": "général",
    "pos": "noun",
    "gloss": "general",
    "gender": "masculine"
  },
  {
    "rank": 577,
    "sourceRank": 580,
    "lemma": "lettre",
    "pos": "noun",
    "gloss": "letter (written character)",
    "gender": "feminine"
  },
  {
    "rank": 578,
    "sourceRank": 581,
    "lemma": "crime",
    "pos": "noun",
    "gloss": "a category of severe offences within French law, comparable to a felony under United States laws. Crime are tied to the strongest of penalties, 10 years and…",
    "gender": "masculine"
  },
  {
    "rank": 579,
    "sourceRank": 582,
    "lemma": "face",
    "pos": "noun",
    "gloss": "face",
    "gender": "feminine"
  },
  {
    "rank": 580,
    "sourceRank": 583,
    "lemma": "invité",
    "pos": "noun",
    "gloss": "guest (person who is invited)",
    "gender": "masculine"
  },
  {
    "rank": 581,
    "sourceRank": 584,
    "lemma": "surtout",
    "pos": "adverb",
    "gloss": "above all"
  },
  {
    "rank": 582,
    "sourceRank": 585,
    "lemma": "retard",
    "pos": "noun",
    "gloss": "delay",
    "gender": "masculine"
  },
  {
    "rank": 583,
    "sourceRank": 586,
    "lemma": "écrit",
    "pos": "adjective",
    "gloss": "written"
  },
  {
    "rank": 584,
    "sourceRank": 587,
    "lemma": "chéri",
    "pos": "adjective",
    "gloss": "cherished; beloved"
  },
  {
    "rank": 585,
    "sourceRank": 588,
    "lemma": "ouvert",
    "pos": "adjective",
    "gloss": "open"
  },
  {
    "rank": 586,
    "sourceRank": 590,
    "lemma": "président",
    "pos": "noun",
    "gloss": "president",
    "gender": "masculine"
  },
  {
    "rank": 587,
    "sourceRank": 591,
    "lemma": "écrire",
    "pos": "verb",
    "gloss": "to write"
  },
  {
    "rank": 588,
    "sourceRank": 592,
    "lemma": "plait",
    "pos": "verb",
    "gloss": "post-1990 spelling of plaît (third-person singular present indicative of plaire)"
  },
  {
    "rank": 589,
    "sourceRank": 593,
    "lemma": "pareil",
    "pos": "adjective",
    "gloss": "such"
  },
  {
    "rank": 590,
    "sourceRank": 594,
    "lemma": "médecin",
    "pos": "noun",
    "gloss": "physician; (medical) doctor",
    "gender": "masculine"
  },
  {
    "rank": 591,
    "sourceRank": 595,
    "lemma": "bois",
    "pos": "noun",
    "gloss": "wood (substance making up the central part of the trunk and branches of a tree)",
    "gender": "masculine"
  },
  {
    "rank": 592,
    "sourceRank": 596,
    "lemma": "sinon",
    "pos": "conjunction",
    "gloss": "except, apart from"
  },
  {
    "rank": 593,
    "sourceRank": 597,
    "lemma": "cacher",
    "pos": "verb",
    "gloss": "to hide"
  },
  {
    "rank": 594,
    "sourceRank": 598,
    "lemma": "sale",
    "pos": "adjective",
    "gloss": "dirty"
  },
  {
    "rank": 595,
    "sourceRank": 599,
    "lemma": "Mr",
    "pos": "noun",
    "gloss": "(dated) abbreviation of Monsieur",
    "gender": "masculine"
  },
  {
    "rank": 596,
    "sourceRank": 600,
    "lemma": "rendez-vous",
    "pos": "noun",
    "gloss": "date",
    "gender": "masculine"
  },
  {
    "rank": 597,
    "sourceRank": 601,
    "lemma": "maître",
    "pos": "noun",
    "gloss": "master",
    "gender": "masculine"
  },
  {
    "rank": 598,
    "sourceRank": 602,
    "lemma": "joue",
    "pos": "noun",
    "gloss": "cheek",
    "gender": "feminine"
  },
  {
    "rank": 599,
    "sourceRank": 603,
    "lemma": "ancien",
    "pos": "adjective",
    "gloss": "old, former, ex- (no longer current)"
  },
  {
    "rank": 600,
    "sourceRank": 604,
    "lemma": "refuser",
    "pos": "verb",
    "gloss": "to refuse"
  },
  {
    "rank": 601,
    "sourceRank": 605,
    "lemma": "réponse",
    "pos": "noun",
    "gloss": "response, answer, reply (a communication)",
    "gender": "feminine"
  },
  {
    "rank": 602,
    "sourceRank": 606,
    "lemma": "début",
    "pos": "noun",
    "gloss": "start, beginning",
    "gender": "masculine"
  },
  {
    "rank": 603,
    "sourceRank": 607,
    "lemma": "cadeau",
    "pos": "noun",
    "gloss": "present, gift",
    "gender": "masculine"
  },
  {
    "rank": 604,
    "sourceRank": 608,
    "lemma": "sœur",
    "pos": "noun",
    "gloss": "sister",
    "gender": "feminine"
  },
  {
    "rank": 605,
    "sourceRank": 609,
    "lemma": "souvent",
    "pos": "adverb",
    "gloss": "often"
  },
  {
    "rank": 606,
    "sourceRank": 610,
    "lemma": "reçu",
    "pos": "adjective",
    "gloss": "accomplished"
  },
  {
    "rank": 607,
    "sourceRank": 611,
    "lemma": "loi",
    "pos": "noun",
    "gloss": "law (legal code)",
    "gender": "feminine"
  },
  {
    "rank": 608,
    "sourceRank": 612,
    "lemma": "grave",
    "pos": "adjective",
    "gloss": "serious"
  },
  {
    "rank": 609,
    "sourceRank": 613,
    "lemma": "mets",
    "pos": "noun",
    "gloss": "dish",
    "gender": "masculine"
  },
  {
    "rank": 610,
    "sourceRank": 614,
    "lemma": "blanc",
    "pos": "noun",
    "gloss": "white (color)",
    "gender": "masculine"
  },
  {
    "rank": 611,
    "sourceRank": 615,
    "lemma": "libre",
    "pos": "adjective",
    "gloss": "free, at liberty"
  },
  {
    "rank": 612,
    "sourceRank": 616,
    "lemma": "honneur",
    "pos": "noun",
    "gloss": "honor",
    "gender": "masculine"
  },
  {
    "rank": 613,
    "sourceRank": 617,
    "lemma": "utilisé",
    "pos": "adjective",
    "gloss": "used, in use"
  },
  {
    "rank": 614,
    "sourceRank": 618,
    "lemma": "voyage",
    "pos": "noun",
    "gloss": "trip, journey, voyage",
    "gender": "masculine"
  },
  {
    "rank": 615,
    "sourceRank": 619,
    "lemma": "rouge",
    "pos": "adjective",
    "gloss": "red (of a red color)"
  },
  {
    "rank": 616,
    "sourceRank": 620,
    "lemma": "accident",
    "pos": "noun",
    "gloss": "accident",
    "gender": "masculine"
  },
  {
    "rank": 617,
    "sourceRank": 621,
    "lemma": "remettre",
    "pos": "verb",
    "gloss": "to put back, replace"
  },
  {
    "rank": 618,
    "sourceRank": 622,
    "lemma": "manque",
    "pos": "noun",
    "gloss": "lack, absence",
    "gender": "masculine"
  },
  {
    "rank": 619,
    "sourceRank": 623,
    "lemma": "patron",
    "pos": "noun",
    "gloss": "a boss, employer,",
    "gender": "masculine"
  },
  {
    "rank": 620,
    "sourceRank": 624,
    "lemma": "envoyé",
    "pos": "noun",
    "gloss": "envoy",
    "gender": "masculine"
  },
  {
    "rank": 621,
    "sourceRank": 625,
    "lemma": "chaud",
    "pos": "adjective",
    "gloss": "warm, hot"
  },
  {
    "rank": 622,
    "sourceRank": 626,
    "lemma": "scène",
    "pos": "noun",
    "gloss": "stage (where performances are held)",
    "gender": "feminine"
  },
  {
    "rank": 623,
    "sourceRank": 627,
    "lemma": "bonsoir",
    "pos": "interjection",
    "gloss": "good evening"
  },
  {
    "rank": 624,
    "sourceRank": 628,
    "lemma": "bout",
    "pos": "noun",
    "gloss": "end, extremity, tip (of a physical object)",
    "gender": "masculine"
  },
  {
    "rank": 625,
    "sourceRank": 629,
    "lemma": "ligne",
    "pos": "noun",
    "gloss": "line",
    "gender": "feminine"
  },
  {
    "rank": 626,
    "sourceRank": 630,
    "lemma": "obtenir",
    "pos": "verb",
    "gloss": "to get, to obtain"
  },
  {
    "rank": 627,
    "sourceRank": 631,
    "lemma": "venue",
    "pos": "noun",
    "gloss": "coming, arrival",
    "gender": "feminine"
  },
  {
    "rank": 628,
    "sourceRank": 632,
    "lemma": "relation",
    "pos": "noun",
    "gloss": "relation",
    "gender": "feminine"
  },
  {
    "rank": 629,
    "sourceRank": 633,
    "lemma": "incroyable",
    "pos": "adjective",
    "gloss": "incredible"
  },
  {
    "rank": 630,
    "sourceRank": 634,
    "lemma": "juré",
    "pos": "noun",
    "gloss": "juror (a member of a jury)",
    "gender": "masculine"
  },
  {
    "rank": 631,
    "sourceRank": 635,
    "lemma": "chanter",
    "pos": "verb",
    "gloss": "to sing"
  },
  {
    "rank": 632,
    "sourceRank": 636,
    "lemma": "dossier",
    "pos": "noun",
    "gloss": "back of furniture, to rest the sitter's back on",
    "gender": "masculine"
  },
  {
    "rank": 633,
    "sourceRank": 637,
    "lemma": "excuse",
    "pos": "noun",
    "gloss": "excuse",
    "gender": "feminine"
  },
  {
    "rank": 634,
    "sourceRank": 638,
    "lemma": "stupide",
    "pos": "adjective",
    "gloss": "stupid"
  },
  {
    "rank": 635,
    "sourceRank": 639,
    "lemma": "amener",
    "pos": "verb",
    "gloss": "to bring (a person), take, fetch, give a lift, give a ride"
  },
  {
    "rank": 636,
    "sourceRank": 640,
    "lemma": "pote",
    "pos": "noun",
    "gloss": "mate (UK), buddy (US)",
    "gender": "masculine"
  },
  {
    "rank": 637,
    "sourceRank": 641,
    "lemma": "voix",
    "pos": "noun",
    "gloss": "voice",
    "gender": "feminine"
  },
  {
    "rank": 638,
    "sourceRank": 642,
    "lemma": "situation",
    "pos": "noun",
    "gloss": "situation (all meanings)",
    "gender": "feminine"
  },
  {
    "rank": 639,
    "sourceRank": 643,
    "lemma": "noël",
    "pos": "noun",
    "gloss": "A Christmas gift",
    "gender": "masculine"
  },
  {
    "rank": 640,
    "sourceRank": 644,
    "lemma": "grâce",
    "pos": "noun",
    "gloss": "grace, charm",
    "gender": "feminine"
  },
  {
    "rank": 641,
    "sourceRank": 645,
    "lemma": "prix",
    "pos": "noun",
    "gloss": "prize",
    "gender": "masculine"
  },
  {
    "rank": 642,
    "sourceRank": 646,
    "lemma": "système",
    "pos": "noun",
    "gloss": "system (various meanings)",
    "gender": "masculine"
  },
  {
    "rank": 643,
    "sourceRank": 647,
    "lemma": "bateau",
    "pos": "noun",
    "gloss": "a vessel of any size, a ship or boat",
    "gender": "masculine"
  },
  {
    "rank": 644,
    "sourceRank": 648,
    "lemma": "détruire",
    "pos": "verb",
    "gloss": "to destroy"
  },
  {
    "rank": 645,
    "sourceRank": 649,
    "lemma": "lumière",
    "pos": "noun",
    "gloss": "light",
    "gender": "feminine"
  },
  {
    "rank": 646,
    "sourceRank": 650,
    "lemma": "âge",
    "pos": "noun",
    "gloss": "age",
    "gender": "masculine"
  },
  {
    "rank": 647,
    "sourceRank": 651,
    "lemma": "gamin",
    "pos": "noun",
    "gloss": "kid",
    "gender": "masculine"
  },
  {
    "rank": 648,
    "sourceRank": 652,
    "lemma": "cheveu",
    "pos": "noun",
    "gloss": "a headhair",
    "gender": "masculine"
  },
  {
    "rank": 649,
    "sourceRank": 653,
    "lemma": "pleurer",
    "pos": "verb",
    "gloss": "to cry, to weep; to shed tears"
  },
  {
    "rank": 650,
    "sourceRank": 654,
    "lemma": "spécial",
    "pos": "adjective",
    "gloss": "special"
  },
  {
    "rank": 651,
    "sourceRank": 655,
    "lemma": "armée",
    "pos": "noun",
    "gloss": "army",
    "gender": "feminine"
  },
  {
    "rank": 652,
    "sourceRank": 656,
    "lemma": "dix",
    "pos": "numeral",
    "gloss": "ten"
  },
  {
    "rank": 653,
    "sourceRank": 657,
    "lemma": "probablement",
    "pos": "adverb",
    "gloss": "probably"
  },
  {
    "rank": 654,
    "sourceRank": 658,
    "lemma": "conseil",
    "pos": "noun",
    "gloss": "piece of advice",
    "gender": "masculine"
  },
  {
    "rank": 655,
    "sourceRank": 659,
    "lemma": "cheval",
    "pos": "noun",
    "gloss": "horse",
    "gender": "masculine"
  },
  {
    "rank": 656,
    "sourceRank": 660,
    "lemma": "clair",
    "pos": "adjective",
    "gloss": "clear (see-through)"
  },
  {
    "rank": 657,
    "sourceRank": 661,
    "lemma": "cru",
    "pos": "noun",
    "gloss": "growth",
    "gender": "masculine"
  },
  {
    "rank": 658,
    "sourceRank": 662,
    "lemma": "habitude",
    "pos": "noun",
    "gloss": "habit (action done on a regular basis)",
    "gender": "feminine"
  },
  {
    "rank": 659,
    "sourceRank": 663,
    "lemma": "règle",
    "pos": "noun",
    "gloss": "rule, regulation",
    "gender": "feminine"
  },
  {
    "rank": 660,
    "sourceRank": 664,
    "lemma": "patient",
    "pos": "noun",
    "gloss": "patient, outpatient",
    "gender": "masculine"
  },
  {
    "rank": 661,
    "sourceRank": 665,
    "lemma": "hôtel",
    "pos": "noun",
    "gloss": "mansion, town house, hotel (sense 1)",
    "gender": "masculine"
  },
  {
    "rank": 662,
    "sourceRank": 666,
    "lemma": "exister",
    "pos": "verb",
    "gloss": "to exist"
  },
  {
    "rank": 663,
    "sourceRank": 667,
    "lemma": "ailleurs",
    "pos": "adverb",
    "gloss": "elsewhere; somewhere else"
  },
  {
    "rank": 664,
    "sourceRank": 668,
    "lemma": "monter",
    "pos": "verb",
    "gloss": "to go up, to climb (go to a higher position)"
  },
  {
    "rank": 665,
    "sourceRank": 669,
    "lemma": "oublie",
    "pos": "noun",
    "gloss": "wafer",
    "gender": "feminine"
  },
  {
    "rank": 666,
    "sourceRank": 670,
    "lemma": "surprise",
    "pos": "noun",
    "gloss": "surprise (something unexpected)",
    "gender": "feminine"
  },
  {
    "rank": 667,
    "sourceRank": 671,
    "lemma": "bienvenue",
    "pos": "noun",
    "gloss": "welcome",
    "gender": "feminine"
  },
  {
    "rank": 668,
    "sourceRank": 672,
    "lemma": "disparu",
    "pos": "noun",
    "gloss": "missing in action person",
    "gender": "masculine"
  },
  {
    "rank": 669,
    "sourceRank": 673,
    "lemma": "fermer",
    "pos": "verb",
    "gloss": "to shut"
  },
  {
    "rank": 670,
    "sourceRank": 674,
    "lemma": "magnifique",
    "pos": "adjective",
    "gloss": "magnificent, splendid, superb"
  },
  {
    "rank": 671,
    "sourceRank": 675,
    "lemma": "contrôle",
    "pos": "noun",
    "gloss": "control (all senses)",
    "gender": "masculine"
  },
  {
    "rank": 672,
    "sourceRank": 676,
    "lemma": "table",
    "pos": "noun",
    "gloss": "table (furniture with a top surface to accommodate a variety of uses)",
    "gender": "feminine"
  },
  {
    "rank": 673,
    "sourceRank": 677,
    "lemma": "bouger",
    "pos": "verb",
    "gloss": "to move (in general)"
  },
  {
    "rank": 674,
    "sourceRank": 678,
    "lemma": "simplement",
    "pos": "adverb",
    "gloss": "simply"
  },
  {
    "rank": 675,
    "sourceRank": 679,
    "lemma": "sympa",
    "pos": "adjective",
    "gloss": "nice; likeable"
  },
  {
    "rank": 676,
    "sourceRank": 680,
    "lemma": "oncle",
    "pos": "noun",
    "gloss": "uncle",
    "gender": "masculine"
  },
  {
    "rank": 677,
    "sourceRank": 681,
    "lemma": "liste",
    "pos": "noun",
    "gloss": "list",
    "gender": "feminine"
  },
  {
    "rank": 678,
    "sourceRank": 682,
    "lemma": "complètement",
    "pos": "adverb",
    "gloss": "completely"
  },
  {
    "rank": 679,
    "sourceRank": 683,
    "lemma": "dos",
    "pos": "noun",
    "gloss": "back (of a person)",
    "gender": "masculine"
  },
  {
    "rank": 680,
    "sourceRank": 684,
    "lemma": "espèce",
    "pos": "noun",
    "gloss": "type, sort, kind",
    "gender": "feminine"
  },
  {
    "rank": 681,
    "sourceRank": 685,
    "lemma": "paix",
    "pos": "noun",
    "gloss": "peace",
    "gender": "feminine"
  },
  {
    "rank": 682,
    "sourceRank": 686,
    "lemma": "froid",
    "pos": "adjective",
    "gloss": "cold (temperature)"
  },
  {
    "rank": 683,
    "sourceRank": 687,
    "lemma": "empêcher",
    "pos": "verb",
    "gloss": "to stop; to prevent; to hinder"
  },
  {
    "rank": 684,
    "sourceRank": 688,
    "lemma": "anniversaire",
    "pos": "noun",
    "gloss": "birthday",
    "gender": "masculine"
  },
  {
    "rank": 685,
    "sourceRank": 689,
    "lemma": "présent",
    "pos": "adjective",
    "gloss": "present"
  },
  {
    "rank": 686,
    "sourceRank": 690,
    "lemma": "chanson",
    "pos": "noun",
    "gloss": "song",
    "gender": "feminine"
  },
  {
    "rank": 687,
    "sourceRank": 691,
    "lemma": "ravi",
    "pos": "adjective",
    "gloss": "thrilled, overjoyed, delighted, ravished, chuffed"
  },
  {
    "rank": 688,
    "sourceRank": 692,
    "lemma": "bouge",
    "pos": "noun",
    "gloss": "hovel; dive",
    "gender": "masculine"
  },
  {
    "rank": 689,
    "sourceRank": 693,
    "lemma": "inspecteur",
    "pos": "noun",
    "gloss": "inspector",
    "gender": "masculine"
  },
  {
    "rank": 690,
    "sourceRank": 694,
    "lemma": "arrêté",
    "pos": "noun",
    "gloss": "agreement, resolution, a thing agreed on, resolved upon",
    "gender": "masculine"
  },
  {
    "rank": 691,
    "sourceRank": 695,
    "lemma": "récupérer",
    "pos": "verb",
    "gloss": "to get back, to recover, to recuperate"
  },
  {
    "rank": 692,
    "sourceRank": 696,
    "lemma": "journal",
    "pos": "noun",
    "gloss": "diary, journal",
    "gender": "masculine"
  },
  {
    "rank": 693,
    "sourceRank": 697,
    "lemma": "témoin",
    "pos": "noun",
    "gloss": "witness",
    "gender": "masculine"
  },
  {
    "rank": 694,
    "sourceRank": 698,
    "lemma": "okay",
    "pos": "interjection",
    "gloss": "alternative spelling of OK"
  },
  {
    "rank": 695,
    "sourceRank": 699,
    "lemma": "neuf",
    "pos": "numeral",
    "gloss": "nine"
  },
  {
    "rank": 696,
    "sourceRank": 700,
    "lemma": "absolument",
    "pos": "adverb",
    "gloss": "absolutely; totally; completely"
  },
  {
    "rank": 697,
    "sourceRank": 701,
    "lemma": "normal",
    "pos": "adjective",
    "gloss": "normal (according to norms, usual)"
  },
  {
    "rank": 698,
    "sourceRank": 702,
    "lemma": "dame",
    "pos": "noun",
    "gloss": "lady",
    "gender": "feminine"
  },
  {
    "rank": 699,
    "sourceRank": 703,
    "lemma": "personnel",
    "pos": "adjective",
    "gloss": "personal"
  },
  {
    "rank": 700,
    "sourceRank": 704,
    "lemma": "impression",
    "pos": "noun",
    "gloss": "an impression, the overall effect of something",
    "gender": "feminine"
  },
  {
    "rank": 701,
    "sourceRank": 705,
    "lemma": "tueur",
    "pos": "noun",
    "gloss": "killer",
    "gender": "masculine"
  },
  {
    "rank": 702,
    "sourceRank": 706,
    "lemma": "lever",
    "pos": "verb",
    "gloss": "to raise, lift"
  },
  {
    "rank": 703,
    "sourceRank": 707,
    "lemma": "avion",
    "pos": "noun",
    "gloss": "aeroplane",
    "gender": "masculine"
  },
  {
    "rank": 704,
    "sourceRank": 708,
    "lemma": "blessé",
    "pos": "adjective",
    "gloss": "injured, wounded"
  },
  {
    "rank": 705,
    "sourceRank": 709,
    "lemma": "signe",
    "pos": "noun",
    "gloss": "sign (indicator; indication; mathematical polarity)",
    "gender": "masculine"
  },
  {
    "rank": 706,
    "sourceRank": 710,
    "lemma": "bordel",
    "pos": "noun",
    "gloss": "brothel",
    "gender": "masculine"
  },
  {
    "rank": 707,
    "sourceRank": 711,
    "lemma": "dangereux",
    "pos": "adjective",
    "gloss": "dangerous"
  },
  {
    "rank": 708,
    "sourceRank": 712,
    "lemma": "reprendre",
    "pos": "verb",
    "gloss": "to take back, recover, regain"
  },
  {
    "rank": 709,
    "sourceRank": 713,
    "lemma": "censé",
    "pos": "adjective",
    "gloss": "supposed to, meant to"
  },
  {
    "rank": 710,
    "sourceRank": 714,
    "lemma": "public",
    "pos": "adjective",
    "gloss": "of the people as a whole"
  },
  {
    "rank": 711,
    "sourceRank": 715,
    "lemma": "faim",
    "pos": "noun",
    "gloss": "hunger (desire of food)",
    "gender": "feminine"
  },
  {
    "rank": 712,
    "sourceRank": 716,
    "lemma": "toucher",
    "pos": "verb",
    "gloss": "to touch (physically)"
  },
  {
    "rank": 713,
    "sourceRank": 717,
    "lemma": "autour",
    "pos": "adverb",
    "gloss": "around"
  },
  {
    "rank": 714,
    "sourceRank": 718,
    "lemma": "fond",
    "pos": "noun",
    "gloss": "back",
    "gender": "masculine"
  },
  {
    "rank": 715,
    "sourceRank": 719,
    "lemma": "camp",
    "pos": "noun",
    "gloss": "camp (outdoor area for tents, etc.)",
    "gender": "masculine"
  },
  {
    "rank": 716,
    "sourceRank": 720,
    "lemma": "fier",
    "pos": "adjective",
    "gloss": "proud, gratified, honoured"
  },
  {
    "rank": 717,
    "sourceRank": 721,
    "lemma": "sortie",
    "pos": "noun",
    "gloss": "exit; way out",
    "gender": "feminine"
  },
  {
    "rank": 718,
    "sourceRank": 722,
    "lemma": "décision",
    "pos": "noun",
    "gloss": "decision",
    "gender": "feminine"
  },
  {
    "rank": 719,
    "sourceRank": 723,
    "lemma": "arrière",
    "pos": "adverb",
    "gloss": "far, far away"
  },
  {
    "rank": 720,
    "sourceRank": 724,
    "lemma": "papier",
    "pos": "noun",
    "gloss": "paper (A material used for writing or printing on, made from cellulose pulp rolled into thin sheets)",
    "gender": "masculine"
  },
  {
    "rank": 721,
    "sourceRank": 726,
    "lemma": "boîte",
    "pos": "noun",
    "gloss": "box (a container)",
    "gender": "feminine"
  },
  {
    "rank": 722,
    "sourceRank": 727,
    "lemma": "proche",
    "pos": "adjective",
    "gloss": "close, near, closeby, nearby (to a place)"
  },
  {
    "rank": 723,
    "sourceRank": 728,
    "lemma": "remercier",
    "pos": "verb",
    "gloss": "to thank (someone)"
  },
  {
    "rank": 724,
    "sourceRank": 729,
    "lemma": "colère",
    "pos": "noun",
    "gloss": "anger, rage",
    "gender": "feminine"
  },
  {
    "rank": 725,
    "sourceRank": 730,
    "lemma": "forme",
    "pos": "noun",
    "gloss": "shape (geometrical representation)",
    "gender": "feminine"
  },
  {
    "rank": 726,
    "sourceRank": 731,
    "lemma": "coin",
    "pos": "noun",
    "gloss": "wedge, cornerpiece",
    "gender": "masculine"
  },
  {
    "rank": 727,
    "sourceRank": 732,
    "lemma": "déranger",
    "pos": "verb",
    "gloss": "to bother; to disrupt"
  },
  {
    "rank": 728,
    "sourceRank": 733,
    "lemma": "or",
    "pos": "noun",
    "gloss": "gold",
    "gender": "masculine"
  },
  {
    "rank": 729,
    "sourceRank": 734,
    "lemma": "hors",
    "pos": "preposition",
    "gloss": "outside"
  },
  {
    "rank": 730,
    "sourceRank": 735,
    "lemma": "coucher",
    "pos": "verb",
    "gloss": "to lay, to lay down"
  },
  {
    "rank": 731,
    "sourceRank": 736,
    "lemma": "soin",
    "pos": "noun",
    "gloss": "care",
    "gender": "masculine"
  },
  {
    "rank": 732,
    "sourceRank": 737,
    "lemma": "permettre",
    "pos": "verb",
    "gloss": "to permit, to allow (to grant permission or access)"
  },
  {
    "rank": 733,
    "sourceRank": 738,
    "lemma": "jambe",
    "pos": "noun",
    "gloss": "leg",
    "gender": "feminine"
  },
  {
    "rank": 734,
    "sourceRank": 739,
    "lemma": "club",
    "pos": "noun",
    "gloss": "club (an association of members joining together for some common purpose, especially sports or recreation)",
    "gender": "masculine"
  },
  {
    "rank": 735,
    "sourceRank": 740,
    "lemma": "exact",
    "pos": "adjective",
    "gloss": "exact; precise"
  },
  {
    "rank": 736,
    "sourceRank": 741,
    "lemma": "soldat",
    "pos": "noun",
    "gloss": "soldier",
    "gender": "masculine"
  },
  {
    "rank": 737,
    "sourceRank": 742,
    "lemma": "tranquille",
    "pos": "adjective",
    "gloss": "calm, quiet, tranquil, still, peaceful, serene"
  },
  {
    "rank": 738,
    "sourceRank": 743,
    "lemma": "reconnaître",
    "pos": "verb",
    "gloss": "to recognise (something or someone that one has encountered before)"
  },
  {
    "rank": 739,
    "sourceRank": 744,
    "lemma": "réfléchir",
    "pos": "verb",
    "gloss": "to reflect"
  },
  {
    "rank": 740,
    "sourceRank": 745,
    "lemma": "mission",
    "pos": "noun",
    "gloss": "mission (duty that involves fulfilling a request)",
    "gender": "feminine"
  },
  {
    "rank": 741,
    "sourceRank": 746,
    "lemma": "créer",
    "pos": "verb",
    "gloss": "to create"
  },
  {
    "rank": 742,
    "sourceRank": 747,
    "lemma": "âme",
    "pos": "noun",
    "gloss": "soul",
    "gender": "feminine"
  },
  {
    "rank": 743,
    "sourceRank": 748,
    "lemma": "parlez",
    "pos": "verb",
    "gloss": "second-person plural present indicative/imperative of parler"
  },
  {
    "rank": 744,
    "sourceRank": 749,
    "lemma": "visite",
    "pos": "noun",
    "gloss": "visit",
    "gender": "feminine"
  },
  {
    "rank": 745,
    "sourceRank": 750,
    "lemma": "compter",
    "pos": "verb",
    "gloss": "to count"
  },
  {
    "rank": 746,
    "sourceRank": 751,
    "lemma": "plusieurs",
    "pos": "adjective",
    "gloss": "several, many, a lot"
  },
  {
    "rank": 747,
    "sourceRank": 752,
    "lemma": "gauche",
    "pos": "adjective",
    "gloss": "left"
  },
  {
    "rank": 748,
    "sourceRank": 753,
    "lemma": "professeur",
    "pos": "noun",
    "gloss": "teacher",
    "gender": "masculine"
  },
  {
    "rank": 749,
    "sourceRank": 754,
    "lemma": "manière",
    "pos": "noun",
    "gloss": "manner, way",
    "gender": "feminine"
  },
  {
    "rank": 750,
    "sourceRank": 755,
    "lemma": "gosse",
    "pos": "noun",
    "gloss": "child, kid",
    "gender": "masculine"
  },
  {
    "rank": 751,
    "sourceRank": 756,
    "lemma": "vaisseau",
    "pos": "noun",
    "gloss": "ship, vessel",
    "gender": "masculine"
  },
  {
    "rank": 752,
    "sourceRank": 757,
    "lemma": "bar",
    "pos": "noun",
    "gloss": "bar (establishment)",
    "gender": "masculine"
  },
  {
    "rank": 753,
    "sourceRank": 758,
    "lemma": "dedans",
    "pos": "adverb",
    "gloss": "towards the inside; inwardly; internally"
  },
  {
    "rank": 754,
    "sourceRank": 759,
    "lemma": "information",
    "pos": "noun",
    "gloss": "piece of information]",
    "gender": "feminine"
  },
  {
    "rank": 755,
    "sourceRank": 760,
    "lemma": "poste",
    "pos": "noun",
    "gloss": "job, post",
    "gender": "masculine"
  },
  {
    "rank": 756,
    "sourceRank": 761,
    "lemma": "craindre",
    "pos": "verb",
    "gloss": "to fear"
  },
  {
    "rank": 757,
    "sourceRank": 762,
    "lemma": "offre",
    "pos": "noun",
    "gloss": "offer",
    "gender": "feminine"
  },
  {
    "rank": 758,
    "sourceRank": 763,
    "lemma": "réaliser",
    "pos": "verb",
    "gloss": "to direct (a movie)"
  },
  {
    "rank": 759,
    "sourceRank": 764,
    "lemma": "allez-y",
    "pos": "phrase",
    "gloss": "go ahead; go on"
  },
  {
    "rank": 760,
    "sourceRank": 765,
    "lemma": "drogue",
    "pos": "noun",
    "gloss": "drug",
    "gender": "feminine"
  },
  {
    "rank": 761,
    "sourceRank": 766,
    "lemma": "ennemi",
    "pos": "adjective",
    "gloss": "enemy"
  },
  {
    "rank": 762,
    "sourceRank": 767,
    "lemma": "attaquer",
    "pos": "verb",
    "gloss": "to attack"
  },
  {
    "rank": 763,
    "sourceRank": 768,
    "lemma": "montre",
    "pos": "noun",
    "gloss": "watch, wristwatch",
    "gender": "feminine"
  },
  {
    "rank": 764,
    "sourceRank": 769,
    "lemma": "prouver",
    "pos": "verb",
    "gloss": "to prove"
  },
  {
    "rank": 765,
    "sourceRank": 770,
    "lemma": "paraître",
    "pos": "verb",
    "gloss": "to appear (become visible)"
  },
  {
    "rank": 766,
    "sourceRank": 771,
    "lemma": "jeter",
    "pos": "verb",
    "gloss": "to throw"
  },
  {
    "rank": 767,
    "sourceRank": 772,
    "lemma": "conduire",
    "pos": "verb",
    "gloss": "to drive (a vehicle)"
  },
  {
    "rank": 768,
    "sourceRank": 773,
    "lemma": "américain",
    "pos": "adjective",
    "gloss": "of or pertaining to America; American"
  },
  {
    "rank": 769,
    "sourceRank": 774,
    "lemma": "blague",
    "pos": "noun",
    "gloss": "pouch, especially for tobacco",
    "gender": "feminine"
  },
  {
    "rank": 770,
    "sourceRank": 775,
    "lemma": "allô",
    "pos": "interjection",
    "gloss": "hello (when answering at the beginning of a call)"
  },
  {
    "rank": 771,
    "sourceRank": 776,
    "lemma": "ciel",
    "pos": "noun",
    "gloss": "sky",
    "gender": "masculine"
  },
  {
    "rank": 772,
    "sourceRank": 777,
    "lemma": "offrir",
    "pos": "verb",
    "gloss": "to offer; to provide"
  },
  {
    "rank": 773,
    "sourceRank": 778,
    "lemma": "marié",
    "pos": "adjective",
    "gloss": "married"
  },
  {
    "rank": 774,
    "sourceRank": 779,
    "lemma": "intérêt",
    "pos": "noun",
    "gloss": "interest (great attention and concern from someone)",
    "gender": "masculine"
  },
  {
    "rank": 775,
    "sourceRank": 780,
    "lemma": "étrange",
    "pos": "adjective",
    "gloss": "strange (bizarre, odd, abnormal)"
  },
  {
    "rank": 776,
    "sourceRank": 781,
    "lemma": "soleil",
    "pos": "noun",
    "gloss": "sun (star)",
    "gender": "masculine"
  },
  {
    "rank": 777,
    "sourceRank": 782,
    "lemma": "moitié",
    "pos": "noun",
    "gloss": "half",
    "gender": "feminine"
  },
  {
    "rank": 778,
    "sourceRank": 783,
    "lemma": "connu",
    "pos": "adjective",
    "gloss": "known"
  },
  {
    "rank": 779,
    "sourceRank": 784,
    "lemma": "selon",
    "pos": "preposition",
    "gloss": "according to; whichever applies; depending on"
  },
  {
    "rank": 780,
    "sourceRank": 785,
    "lemma": "grosse",
    "pos": "noun",
    "gloss": "gross (twelve dozens)",
    "gender": "feminine"
  },
  {
    "rank": 781,
    "sourceRank": 786,
    "lemma": "manquer",
    "pos": "verb",
    "gloss": "to lack; to be lacking in; to be short of [with de] (something)"
  },
  {
    "rank": 782,
    "sourceRank": 787,
    "lemma": "classe",
    "pos": "noun",
    "gloss": "class, type, group",
    "gender": "feminine"
  },
  {
    "rank": 783,
    "sourceRank": 788,
    "lemma": "enquête",
    "pos": "noun",
    "gloss": "inquest, investigation, examination",
    "gender": "feminine"
  },
  {
    "rank": 784,
    "sourceRank": 789,
    "lemma": "sentiment",
    "pos": "noun",
    "gloss": "a sentiment, general thought, sense or feeling",
    "gender": "masculine"
  },
  {
    "rank": 785,
    "sourceRank": 790,
    "lemma": "responsable",
    "pos": "adjective",
    "gloss": "responsible"
  },
  {
    "rank": 786,
    "sourceRank": 791,
    "lemma": "trou",
    "pos": "noun",
    "gloss": "hole",
    "gender": "masculine"
  },
  {
    "rank": 787,
    "sourceRank": 792,
    "lemma": "apprécier",
    "pos": "verb",
    "gloss": "to appreciate"
  },
  {
    "rank": 788,
    "sourceRank": 793,
    "lemma": "dégager",
    "pos": "verb",
    "gloss": "to free (someone or something)"
  },
  {
    "rank": 789,
    "sourceRank": 794,
    "lemma": "doucement",
    "pos": "adverb",
    "gloss": "softly"
  },
  {
    "rank": 790,
    "sourceRank": 795,
    "lemma": "avance",
    "pos": "noun",
    "gloss": "progression, advance",
    "gender": "feminine"
  },
  {
    "rank": 791,
    "sourceRank": 796,
    "lemma": "recevoir",
    "pos": "verb",
    "gloss": "to receive"
  },
  {
    "rank": 792,
    "sourceRank": 797,
    "lemma": "triste",
    "pos": "adjective",
    "gloss": "sad"
  },
  {
    "rank": 793,
    "sourceRank": 798,
    "lemma": "intéressant",
    "pos": "adjective",
    "gloss": "interesting"
  },
  {
    "rank": 794,
    "sourceRank": 799,
    "lemma": "arrivée",
    "pos": "noun",
    "gloss": "arrival",
    "gender": "feminine"
  },
  {
    "rank": 795,
    "sourceRank": 800,
    "lemma": "amuser",
    "pos": "verb",
    "gloss": "to amuse, to entertain"
  },
  {
    "rank": 796,
    "sourceRank": 801,
    "lemma": "laquelle",
    "pos": "pronoun",
    "gloss": "feminine singular of lequel"
  },
  {
    "rank": 797,
    "sourceRank": 802,
    "lemma": "excuser",
    "pos": "verb",
    "gloss": "to excuse (to forgive, to pardon)"
  },
  {
    "rank": 798,
    "sourceRank": 803,
    "lemma": "don",
    "pos": "noun",
    "gloss": "gift, talent, knack",
    "gender": "masculine"
  },
  {
    "rank": 799,
    "sourceRank": 804,
    "lemma": "capable",
    "pos": "adjective",
    "gloss": "able, capable"
  },
  {
    "rank": 800,
    "sourceRank": 805,
    "lemma": "intéresser",
    "pos": "verb",
    "gloss": "to interest; to make interested"
  },
  {
    "rank": 801,
    "sourceRank": 806,
    "lemma": "tromper",
    "pos": "verb",
    "gloss": "to trick, dupe"
  },
  {
    "rank": 802,
    "sourceRank": 807,
    "lemma": "parole",
    "pos": "noun",
    "gloss": "speech, language (the faculty of using spoken language to communicate or express thought, the usage of this faculty, and the words articulated through its use)",
    "gender": "feminine"
  },
  {
    "rank": 803,
    "sourceRank": 808,
    "lemma": "opération",
    "pos": "noun",
    "gloss": "operation (method by which a device performs its function)",
    "gender": "feminine"
  },
  {
    "rank": 804,
    "sourceRank": 809,
    "lemma": "animal",
    "pos": "adjective",
    "gloss": "animal"
  },
  {
    "rank": 805,
    "sourceRank": 810,
    "lemma": "éviter",
    "pos": "verb",
    "gloss": "to avoid"
  },
  {
    "rank": 806,
    "sourceRank": 811,
    "lemma": "discuter",
    "pos": "verb",
    "gloss": "to argue, to debate"
  },
  {
    "rank": 807,
    "sourceRank": 812,
    "lemma": "danger",
    "pos": "noun",
    "gloss": "danger",
    "gender": "masculine"
  },
  {
    "rank": 808,
    "sourceRank": 813,
    "lemma": "folle",
    "pos": "noun",
    "gloss": "madwoman",
    "gender": "feminine"
  },
  {
    "rank": 809,
    "sourceRank": 814,
    "lemma": "réunion",
    "pos": "noun",
    "gloss": "meeting",
    "gender": "feminine"
  },
  {
    "rank": 810,
    "sourceRank": 815,
    "lemma": "bleu",
    "pos": "noun",
    "gloss": "the color blue",
    "gender": "masculine"
  },
  {
    "rank": 811,
    "sourceRank": 816,
    "lemma": "tiré",
    "pos": "noun",
    "gloss": "down bow",
    "gender": "masculine"
  },
  {
    "rank": 812,
    "sourceRank": 817,
    "lemma": "but",
    "pos": "noun",
    "gloss": "aim",
    "gender": "masculine"
  },
  {
    "rank": 813,
    "sourceRank": 818,
    "lemma": "projet",
    "pos": "noun",
    "gloss": "project",
    "gender": "masculine"
  },
  {
    "rank": 814,
    "sourceRank": 819,
    "lemma": "contact",
    "pos": "noun",
    "gloss": "contact; contact (with another person)",
    "gender": "masculine"
  },
  {
    "rank": 815,
    "sourceRank": 820,
    "lemma": "compagnie",
    "pos": "noun",
    "gloss": "company",
    "gender": "feminine"
  },
  {
    "rank": 816,
    "sourceRank": 821,
    "lemma": "coupable",
    "pos": "adjective",
    "gloss": "guilty"
  },
  {
    "rank": 817,
    "sourceRank": 822,
    "lemma": "joué",
    "pos": "adjective",
    "gloss": "irrevocable"
  },
  {
    "rank": 818,
    "sourceRank": 823,
    "lemma": "test",
    "pos": "noun",
    "gloss": "test, a cupel or cupelling hearth in which precious metals are melted for trial and refinement",
    "gender": "masculine"
  },
  {
    "rank": 819,
    "sourceRank": 824,
    "lemma": "attaque",
    "pos": "noun",
    "gloss": "attack",
    "gender": "feminine"
  },
  {
    "rank": 820,
    "sourceRank": 825,
    "lemma": "doux",
    "pos": "adjective",
    "gloss": "sweet"
  },
  {
    "rank": 821,
    "sourceRank": 826,
    "lemma": "juge",
    "pos": "noun",
    "gloss": "judge",
    "gender": "masculine"
  },
  {
    "rank": 822,
    "sourceRank": 827,
    "lemma": "moi-même",
    "pos": "pronoun",
    "gloss": "myself"
  },
  {
    "rank": 823,
    "sourceRank": 828,
    "lemma": "bord",
    "pos": "noun",
    "gloss": "border, edge, limit; boundary",
    "gender": "masculine"
  },
  {
    "rank": 824,
    "sourceRank": 829,
    "lemma": "debout",
    "pos": "adverb",
    "gloss": "standing, stood up, upright"
  },
  {
    "rank": 825,
    "sourceRank": 830,
    "lemma": "bière",
    "pos": "noun",
    "gloss": "bier",
    "gender": "feminine"
  },
  {
    "rank": 826,
    "sourceRank": 831,
    "lemma": "plaisanter",
    "pos": "verb",
    "gloss": "to joke (make a joke)"
  },
  {
    "rank": 827,
    "sourceRank": 832,
    "lemma": "mener",
    "pos": "verb",
    "gloss": "to lead, to take"
  },
  {
    "rank": 828,
    "sourceRank": 833,
    "lemma": "doigt",
    "pos": "noun",
    "gloss": "finger",
    "gender": "masculine"
  },
  {
    "rank": 829,
    "sourceRank": 834,
    "lemma": "riche",
    "pos": "adjective",
    "gloss": "rich (possessing wealth)"
  },
  {
    "rank": 830,
    "sourceRank": 835,
    "lemma": "privé",
    "pos": "adjective",
    "gloss": "private"
  },
  {
    "rank": 831,
    "sourceRank": 837,
    "lemma": "fiche",
    "pos": "noun",
    "gloss": "record",
    "gender": "feminine"
  },
  {
    "rank": 832,
    "sourceRank": 838,
    "lemma": "touche",
    "pos": "noun",
    "gloss": "touch",
    "gender": "feminine"
  },
  {
    "rank": 833,
    "sourceRank": 839,
    "lemma": "rejoindre",
    "pos": "verb",
    "gloss": "to join, to join up"
  },
  {
    "rank": 834,
    "sourceRank": 840,
    "lemma": "télé",
    "pos": "noun",
    "gloss": "TV, telly",
    "gender": "feminine"
  },
  {
    "rank": 835,
    "sourceRank": 841,
    "lemma": "appartement",
    "pos": "noun",
    "gloss": "apartment, flat",
    "gender": "masculine"
  },
  {
    "rank": 836,
    "sourceRank": 842,
    "lemma": "pourtant",
    "pos": "adverb",
    "gloss": "however, yet"
  },
  {
    "rank": 837,
    "sourceRank": 843,
    "lemma": "change",
    "pos": "noun",
    "gloss": "exchange",
    "gender": "masculine"
  },
  {
    "rank": 838,
    "sourceRank": 844,
    "lemma": "droite",
    "pos": "noun",
    "gloss": "straight line",
    "gender": "feminine"
  },
  {
    "rank": 839,
    "sourceRank": 845,
    "lemma": "gueule",
    "pos": "noun",
    "gloss": "gullet, snout, face (of an animal)",
    "gender": "feminine"
  },
  {
    "rank": 840,
    "sourceRank": 846,
    "lemma": "tombe",
    "pos": "noun",
    "gloss": "grave",
    "gender": "feminine"
  },
  {
    "rank": 841,
    "sourceRank": 847,
    "lemma": "travers",
    "pos": "noun",
    "gloss": "outside (the external part of)",
    "gender": "masculine"
  },
  {
    "rank": 842,
    "sourceRank": 848,
    "lemma": "horrible",
    "pos": "adjective",
    "gloss": "horrible (causing horror)"
  },
  {
    "rank": 843,
    "sourceRank": 849,
    "lemma": "santé",
    "pos": "noun",
    "gloss": "health",
    "gender": "feminine"
  },
  {
    "rank": 844,
    "sourceRank": 850,
    "lemma": "cerveau",
    "pos": "noun",
    "gloss": "brain (organ of thought)",
    "gender": "masculine"
  },
  {
    "rank": 845,
    "sourceRank": 851,
    "lemma": "entier",
    "pos": "adjective",
    "gloss": "whole"
  },
  {
    "rank": 846,
    "sourceRank": 853,
    "lemma": "base",
    "pos": "noun",
    "gloss": "base (bottom part of something)",
    "gender": "feminine"
  },
  {
    "rank": 847,
    "sourceRank": 854,
    "lemma": "sacré",
    "pos": "adjective",
    "gloss": "sacred, holy"
  },
  {
    "rank": 848,
    "sourceRank": 855,
    "lemma": "cuisine",
    "pos": "noun",
    "gloss": "kitchen",
    "gender": "feminine"
  },
  {
    "rank": 849,
    "sourceRank": 856,
    "lemma": "courir",
    "pos": "verb",
    "gloss": "to run"
  },
  {
    "rank": 850,
    "sourceRank": 857,
    "lemma": "épouser",
    "pos": "verb",
    "gloss": "to marry, to wed"
  },
  {
    "rank": 851,
    "sourceRank": 858,
    "lemma": "monte",
    "pos": "noun",
    "gloss": "copulation",
    "gender": "feminine"
  },
  {
    "rank": 852,
    "sourceRank": 859,
    "lemma": "signifier",
    "pos": "verb",
    "gloss": "to signify, mean"
  },
  {
    "rank": 853,
    "sourceRank": 860,
    "lemma": "centre",
    "pos": "noun",
    "gloss": "centre, center",
    "gender": "masculine"
  },
  {
    "rank": 854,
    "sourceRank": 861,
    "lemma": "bruit",
    "pos": "noun",
    "gloss": "a noise",
    "gender": "masculine"
  },
  {
    "rank": 855,
    "sourceRank": 862,
    "lemma": "chacun",
    "pos": "pronoun",
    "gloss": "each, each one"
  },
  {
    "rank": 856,
    "sourceRank": 863,
    "lemma": "dommage",
    "pos": "noun",
    "gloss": "damage",
    "gender": "masculine"
  },
  {
    "rank": 857,
    "sourceRank": 864,
    "lemma": "expérience",
    "pos": "noun",
    "gloss": "experiment, trial, test",
    "gender": "feminine"
  },
  {
    "rank": 858,
    "sourceRank": 865,
    "lemma": "dingue",
    "pos": "adjective",
    "gloss": "mad, crazy, nuts"
  },
  {
    "rank": 859,
    "sourceRank": 866,
    "lemma": "robe",
    "pos": "noun",
    "gloss": "dress, frock",
    "gender": "feminine"
  },
  {
    "rank": 860,
    "sourceRank": 867,
    "lemma": "membre",
    "pos": "noun",
    "gloss": "member (of a group or organization)",
    "gender": "masculine"
  },
  {
    "rank": 861,
    "sourceRank": 868,
    "lemma": "découvrir",
    "pos": "verb",
    "gloss": "to discover"
  },
  {
    "rank": 862,
    "sourceRank": 869,
    "lemma": "retirer",
    "pos": "verb",
    "gloss": "to take off; to remove (e.g. clothes)"
  },
  {
    "rank": 863,
    "sourceRank": 870,
    "lemma": "signer",
    "pos": "verb",
    "gloss": "to sign (put a signature on)"
  },
  {
    "rank": 864,
    "sourceRank": 871,
    "lemma": "vol",
    "pos": "noun",
    "gloss": "flight",
    "gender": "masculine"
  },
  {
    "rank": 865,
    "sourceRank": 872,
    "lemma": "image",
    "pos": "noun",
    "gloss": "picture, image",
    "gender": "feminine"
  },
  {
    "rank": 866,
    "sourceRank": 873,
    "lemma": "disparaître",
    "pos": "verb",
    "gloss": "to disappear"
  },
  {
    "rank": 867,
    "sourceRank": 874,
    "lemma": "vidéo",
    "pos": "adjective",
    "gloss": "video"
  },
  {
    "rank": 868,
    "sourceRank": 875,
    "lemma": "machine",
    "pos": "noun",
    "gloss": "machine, device",
    "gender": "feminine"
  },
  {
    "rank": 869,
    "sourceRank": 876,
    "lemma": "deviner",
    "pos": "verb",
    "gloss": "to guess; to work out, figure out"
  },
  {
    "rank": 870,
    "sourceRank": 877,
    "lemma": "caméra",
    "pos": "noun",
    "gloss": "video camera",
    "gender": "feminine"
  },
  {
    "rank": 871,
    "sourceRank": 878,
    "lemma": "adresse",
    "pos": "noun",
    "gloss": "address (the description or instructions to determine a geographic location)",
    "gender": "feminine"
  },
  {
    "rank": 872,
    "sourceRank": 879,
    "lemma": "déjeuner",
    "pos": "verb",
    "gloss": "to lunch, to eat lunch, to have lunch"
  },
  {
    "rank": 873,
    "sourceRank": 880,
    "lemma": "attraper",
    "pos": "verb",
    "gloss": "to trap (to capture in a trap)"
  },
  {
    "rank": 874,
    "sourceRank": 881,
    "lemma": "tire",
    "pos": "noun",
    "gloss": "tire, tyre (of a car, truck, etc)",
    "gender": "masculine"
  },
  {
    "rank": 875,
    "sourceRank": 882,
    "lemma": "société",
    "pos": "noun",
    "gloss": "society",
    "gender": "feminine"
  },
  {
    "rank": 876,
    "sourceRank": 883,
    "lemma": "danser",
    "pos": "verb",
    "gloss": "to dance"
  },
  {
    "rank": 877,
    "sourceRank": 884,
    "lemma": "intelligent",
    "pos": "adjective",
    "gloss": "intelligent"
  },
  {
    "rank": 878,
    "sourceRank": 885,
    "lemma": "fleur",
    "pos": "noun",
    "gloss": "flower; bloom; blossom; collectively, the reproductive organs and the envelope which surrounds them in angiosperms (also called \"flowering plants\")",
    "gender": "feminine"
  },
  {
    "rank": 879,
    "sourceRank": 886,
    "lemma": "enfer",
    "pos": "noun",
    "gloss": "Hell",
    "gender": "masculine"
  },
  {
    "rank": 880,
    "sourceRank": 887,
    "lemma": "prévenir",
    "pos": "verb",
    "gloss": "to prevent, to avert, to guard against"
  },
  {
    "rank": 881,
    "sourceRank": 888,
    "lemma": "fenêtre",
    "pos": "noun",
    "gloss": "window",
    "gender": "feminine"
  },
  {
    "rank": 882,
    "sourceRank": 889,
    "lemma": "naître",
    "pos": "verb",
    "gloss": "to be born"
  },
  {
    "rank": 883,
    "sourceRank": 891,
    "lemma": "couper",
    "pos": "verb",
    "gloss": "to cut, cut up; to chop, to sever"
  },
  {
    "rank": 884,
    "sourceRank": 892,
    "lemma": "monstre",
    "pos": "noun",
    "gloss": "monster",
    "gender": "masculine"
  },
  {
    "rank": 885,
    "sourceRank": 893,
    "lemma": "parier",
    "pos": "verb",
    "gloss": "to bet (make a guess about the outcome of an event)"
  },
  {
    "rank": 886,
    "sourceRank": 894,
    "lemma": "méchant",
    "pos": "adjective",
    "gloss": "mean, unkind"
  },
  {
    "rank": 887,
    "sourceRank": 895,
    "lemma": "lieutenant",
    "pos": "noun",
    "gloss": "lieutenant",
    "gender": "masculine"
  },
  {
    "rank": 888,
    "sourceRank": 896,
    "lemma": "diable",
    "pos": "noun",
    "gloss": "devil",
    "gender": "masculine"
  },
  {
    "rank": 889,
    "sourceRank": 897,
    "lemma": "officier",
    "pos": "verb",
    "gloss": "to officiate"
  },
  {
    "rank": 890,
    "sourceRank": 898,
    "lemma": "foutu",
    "pos": "adjective",
    "gloss": "done for, screwed, fucked, doomed"
  },
  {
    "rank": 891,
    "sourceRank": 899,
    "lemma": "présente",
    "pos": "noun",
    "gloss": "the letter, document etc. that the reader is reading",
    "gender": "feminine"
  },
  {
    "rank": 892,
    "sourceRank": 900,
    "lemma": "là-dedans",
    "pos": "adverb",
    "gloss": "inside there"
  },
  {
    "rank": 893,
    "sourceRank": 901,
    "lemma": "vide",
    "pos": "adjective",
    "gloss": "empty"
  },
  {
    "rank": 894,
    "sourceRank": 902,
    "lemma": "banque",
    "pos": "noun",
    "gloss": "bank",
    "gender": "feminine"
  },
  {
    "rank": 895,
    "sourceRank": 903,
    "lemma": "honte",
    "pos": "noun",
    "gloss": "shame (feeling)",
    "gender": "feminine"
  },
  {
    "rank": 896,
    "sourceRank": 904,
    "lemma": "bouche",
    "pos": "noun",
    "gloss": "mouth",
    "gender": "feminine"
  },
  {
    "rank": 897,
    "sourceRank": 905,
    "lemma": "copain",
    "pos": "noun",
    "gloss": "friend, chum, mate (UK), pal, buddy",
    "gender": "masculine"
  },
  {
    "rank": 898,
    "sourceRank": 906,
    "lemma": "terrible",
    "pos": "adjective",
    "gloss": "terrible"
  },
  {
    "rank": 899,
    "sourceRank": 907,
    "lemma": "urgence",
    "pos": "noun",
    "gloss": "emergency, urgency",
    "gender": "feminine"
  },
  {
    "rank": 900,
    "sourceRank": 908,
    "lemma": "milieu",
    "pos": "noun",
    "gloss": "middle; center",
    "gender": "masculine"
  },
  {
    "rank": 901,
    "sourceRank": 909,
    "lemma": "action",
    "pos": "noun",
    "gloss": "action, act, deed",
    "gender": "feminine"
  },
  {
    "rank": 902,
    "sourceRank": 910,
    "lemma": "abandonné",
    "pos": "adjective",
    "gloss": "given up, abandoned"
  },
  {
    "rank": 903,
    "sourceRank": 911,
    "lemma": "entrée",
    "pos": "noun",
    "gloss": "entry, act of entering",
    "gender": "feminine"
  },
  {
    "rank": 904,
    "sourceRank": 912,
    "lemma": "présenter",
    "pos": "verb",
    "gloss": "to present, to introduce"
  },
  {
    "rank": 905,
    "sourceRank": 913,
    "lemma": "inutile",
    "pos": "adjective",
    "gloss": "useless, unnecessary, pointless"
  },
  {
    "rank": 906,
    "sourceRank": 914,
    "lemma": "trace",
    "pos": "noun",
    "gloss": "trace",
    "gender": "feminine"
  },
  {
    "rank": 907,
    "sourceRank": 915,
    "lemma": "bain",
    "pos": "noun",
    "gloss": "bath",
    "gender": "masculine"
  },
  {
    "rank": 908,
    "sourceRank": 916,
    "lemma": "rose",
    "pos": "adjective",
    "gloss": "pink"
  },
  {
    "rank": 909,
    "sourceRank": 917,
    "lemma": "excellent",
    "pos": "adjective",
    "gloss": "excellent; splendid"
  },
  {
    "rank": 910,
    "sourceRank": 918,
    "lemma": "époque",
    "pos": "noun",
    "gloss": "epoch",
    "gender": "feminine"
  },
  {
    "rank": 911,
    "sourceRank": 919,
    "lemma": "pierre",
    "pos": "noun",
    "gloss": "stone (substance)",
    "gender": "feminine"
  },
  {
    "rank": 912,
    "sourceRank": 920,
    "lemma": "réveiller",
    "pos": "verb",
    "gloss": "to awaken"
  },
  {
    "rank": 913,
    "sourceRank": 921,
    "lemma": "répéter",
    "pos": "verb",
    "gloss": "to repeat"
  },
  {
    "rank": 914,
    "sourceRank": 922,
    "lemma": "anglais",
    "pos": "adjective",
    "gloss": "English"
  },
  {
    "rank": 915,
    "sourceRank": 923,
    "lemma": "allée",
    "pos": "noun",
    "gloss": "path, lane, allée",
    "gender": "feminine"
  },
  {
    "rank": 916,
    "sourceRank": 924,
    "lemma": "combat",
    "pos": "noun",
    "gloss": "combat (hostile interaction)",
    "gender": "masculine"
  },
  {
    "rank": 917,
    "sourceRank": 925,
    "lemma": "copine",
    "pos": "noun",
    "gloss": "female equivalent of copain: female friend, girl friend, chum, pal",
    "gender": "feminine"
  },
  {
    "rank": 918,
    "sourceRank": 926,
    "lemma": "bande",
    "pos": "noun",
    "gloss": "band, strip",
    "gender": "feminine"
  },
  {
    "rank": 919,
    "sourceRank": 927,
    "lemma": "position",
    "pos": "noun",
    "gloss": "position",
    "gender": "feminine"
  },
  {
    "rank": 920,
    "sourceRank": 928,
    "lemma": "silence",
    "pos": "noun",
    "gloss": "silence",
    "gender": "masculine"
  },
  {
    "rank": 921,
    "sourceRank": 929,
    "lemma": "niveau",
    "pos": "noun",
    "gloss": "level (general)",
    "gender": "masculine"
  },
  {
    "rank": 922,
    "sourceRank": 930,
    "lemma": "ressentir",
    "pos": "verb",
    "gloss": "to feel (an emotion, usually strongly)"
  },
  {
    "rank": 923,
    "sourceRank": 931,
    "lemma": "ennui",
    "pos": "noun",
    "gloss": "boredom; lassitude",
    "gender": "masculine"
  },
  {
    "rank": 924,
    "sourceRank": 932,
    "lemma": "quartier",
    "pos": "noun",
    "gloss": "quarter, district (part of town), neighbourhood",
    "gender": "masculine"
  },
  {
    "rank": 925,
    "sourceRank": 933,
    "lemma": "radio",
    "pos": "noun",
    "gloss": "radio, tuner",
    "gender": "feminine"
  },
  {
    "rank": 926,
    "sourceRank": 934,
    "lemma": "commandant",
    "pos": "noun",
    "gloss": "commander (function)",
    "gender": "masculine"
  },
  {
    "rank": 927,
    "sourceRank": 935,
    "lemma": "code",
    "pos": "noun",
    "gloss": "code",
    "gender": "masculine"
  },
  {
    "rank": 928,
    "sourceRank": 936,
    "lemma": "surveiller",
    "pos": "verb",
    "gloss": "to monitor, to survey, to watch"
  },
  {
    "rank": 929,
    "sourceRank": 937,
    "lemma": "court",
    "pos": "adjective",
    "gloss": "short"
  },
  {
    "rank": 930,
    "sourceRank": 938,
    "lemma": "magasin",
    "pos": "noun",
    "gloss": "shop, store",
    "gender": "masculine"
  },
  {
    "rank": 931,
    "sourceRank": 939,
    "lemma": "rôle",
    "pos": "noun",
    "gloss": "role",
    "gender": "masculine"
  },
  {
    "rank": 932,
    "sourceRank": 940,
    "lemma": "suspect",
    "pos": "adjective",
    "gloss": "suspicious; suspect"
  },
  {
    "rank": 933,
    "sourceRank": 941,
    "lemma": "gouvernement",
    "pos": "noun",
    "gloss": "government",
    "gender": "masculine"
  },
  {
    "rank": 934,
    "sourceRank": 942,
    "lemma": "résultat",
    "pos": "noun",
    "gloss": "outcome; result",
    "gender": "masculine"
  },
  {
    "rank": 935,
    "sourceRank": 943,
    "lemma": "peau",
    "pos": "noun",
    "gloss": "skin of a person or animal",
    "gender": "feminine"
  },
  {
    "rank": 936,
    "sourceRank": 944,
    "lemma": "peuple",
    "pos": "noun",
    "gloss": "people (nation, distinct ethnic group)",
    "gender": "masculine"
  },
  {
    "rank": 937,
    "sourceRank": 945,
    "lemma": "exemple",
    "pos": "noun",
    "gloss": "example",
    "gender": "masculine"
  },
  {
    "rank": 938,
    "sourceRank": 946,
    "lemma": "chat",
    "pos": "noun",
    "gloss": "cat (feline)",
    "gender": "masculine"
  },
  {
    "rank": 939,
    "sourceRank": 947,
    "lemma": "espoir",
    "pos": "noun",
    "gloss": "hope",
    "gender": "masculine"
  },
  {
    "rank": 940,
    "sourceRank": 948,
    "lemma": "engager",
    "pos": "verb",
    "gloss": "to pledge, commit"
  },
  {
    "rank": 941,
    "sourceRank": 949,
    "lemma": "lequel",
    "pos": "pronoun",
    "gloss": "which, that, whom"
  },
  {
    "rank": 942,
    "sourceRank": 950,
    "lemma": "fonctionner",
    "pos": "verb",
    "gloss": "to function, to work"
  },
  {
    "rank": 943,
    "sourceRank": 951,
    "lemma": "tort",
    "pos": "noun",
    "gloss": "fault",
    "gender": "masculine"
  },
  {
    "rank": 944,
    "sourceRank": 952,
    "lemma": "sept",
    "pos": "numeral",
    "gloss": "seven"
  },
  {
    "rank": 945,
    "sourceRank": 953,
    "lemma": "baiser",
    "pos": "verb",
    "gloss": "to kiss"
  },
  {
    "rank": 946,
    "sourceRank": 954,
    "lemma": "héros",
    "pos": "noun",
    "gloss": "hero",
    "gender": "masculine"
  },
  {
    "rank": 947,
    "sourceRank": 955,
    "lemma": "zone",
    "pos": "noun",
    "gloss": "zone",
    "gender": "feminine"
  },
  {
    "rank": 948,
    "sourceRank": 956,
    "lemma": "mer",
    "pos": "noun",
    "gloss": "sea (large body of water)",
    "gender": "feminine"
  },
  {
    "rank": 949,
    "sourceRank": 957,
    "lemma": "étranger",
    "pos": "noun",
    "gloss": "foreigner",
    "gender": "masculine"
  },
  {
    "rank": 950,
    "sourceRank": 958,
    "lemma": "assis",
    "pos": "adjective",
    "gloss": "sat, sat down, seated"
  },
  {
    "rank": 951,
    "sourceRank": 959,
    "lemma": "douleur",
    "pos": "noun",
    "gloss": "pain",
    "gender": "feminine"
  },
  {
    "rank": 952,
    "sourceRank": 960,
    "lemma": "appartenir",
    "pos": "verb",
    "gloss": "to belong"
  },
  {
    "rank": 953,
    "sourceRank": 962,
    "lemma": "félicitation",
    "pos": "noun",
    "gloss": "congratulation",
    "gender": "feminine"
  },
  {
    "rank": 954,
    "sourceRank": 963,
    "lemma": "morceau",
    "pos": "noun",
    "gloss": "piece, slice, bit, morsel",
    "gender": "masculine"
  },
  {
    "rank": 955,
    "sourceRank": 964,
    "lemma": "note",
    "pos": "noun",
    "gloss": "note (written or spoken)",
    "gender": "feminine"
  },
  {
    "rank": 956,
    "sourceRank": 965,
    "lemma": "prévu",
    "pos": "adjective",
    "gloss": "planned, expected"
  },
  {
    "rank": 957,
    "sourceRank": 966,
    "lemma": "match",
    "pos": "noun",
    "gloss": "match, game",
    "gender": "masculine"
  },
  {
    "rank": 958,
    "sourceRank": 967,
    "lemma": "dent",
    "pos": "noun",
    "gloss": "tooth",
    "gender": "feminine"
  },
  {
    "rank": 959,
    "sourceRank": 968,
    "lemma": "enfuir",
    "pos": "verb",
    "gloss": "to escape (somewhere)"
  },
  {
    "rank": 960,
    "sourceRank": 969,
    "lemma": "vin",
    "pos": "noun",
    "gloss": "wine",
    "gender": "masculine"
  },
  {
    "rank": 961,
    "sourceRank": 970,
    "lemma": "ordinateur",
    "pos": "noun",
    "gloss": "a computer, a computing device",
    "gender": "masculine"
  },
  {
    "rank": 962,
    "sourceRank": 971,
    "lemma": "camion",
    "pos": "noun",
    "gloss": "lorry (UK); truck (US)",
    "gender": "masculine"
  },
  {
    "rank": 963,
    "sourceRank": 972,
    "lemma": "colonel",
    "pos": "noun",
    "gloss": "a colonel, highest commissioned officer below generals",
    "gender": "masculine"
  },
  {
    "rank": 964,
    "sourceRank": 973,
    "lemma": "honnête",
    "pos": "adjective",
    "gloss": "honest (scrupulous with regard to telling the truth)"
  },
  {
    "rank": 965,
    "sourceRank": 974,
    "lemma": "frapper",
    "pos": "verb",
    "gloss": "to hit, to strike, to bash"
  },
  {
    "rank": 966,
    "sourceRank": 975,
    "lemma": "nez",
    "pos": "noun",
    "gloss": "nose",
    "gender": "masculine"
  },
  {
    "rank": 967,
    "sourceRank": 976,
    "lemma": "chaussure",
    "pos": "noun",
    "gloss": "shoe",
    "gender": "feminine"
  },
  {
    "rank": 968,
    "sourceRank": 977,
    "lemma": "justice",
    "pos": "noun",
    "gloss": "justice",
    "gender": "feminine"
  },
  {
    "rank": 969,
    "sourceRank": 978,
    "lemma": "rapide",
    "pos": "noun",
    "gloss": "rapid (stretch of river)",
    "gender": "masculine"
  },
  {
    "rank": 970,
    "sourceRank": 979,
    "lemma": "découvert",
    "pos": "adjective",
    "gloss": "discovered"
  },
  {
    "rank": 971,
    "sourceRank": 980,
    "lemma": "départ",
    "pos": "noun",
    "gloss": "departure, start",
    "gender": "masculine"
  },
  {
    "rank": 972,
    "sourceRank": 981,
    "lemma": "secours",
    "pos": "noun",
    "gloss": "aid; assistance; help",
    "gender": "masculine"
  },
  {
    "rank": 973,
    "sourceRank": 982,
    "lemma": "planète",
    "pos": "noun",
    "gloss": "planet",
    "gender": "feminine"
  },
  {
    "rank": 974,
    "sourceRank": 983,
    "lemma": "enceinte",
    "pos": "noun",
    "gloss": "enclosure, compound",
    "gender": "feminine"
  },
  {
    "rank": 975,
    "sourceRank": 984,
    "lemma": "souffrir",
    "pos": "verb",
    "gloss": "to suffer"
  },
  {
    "rank": 976,
    "sourceRank": 985,
    "lemma": "mise",
    "pos": "noun",
    "gloss": "placement; (act of) putting",
    "gender": "feminine"
  },
  {
    "rank": 977,
    "sourceRank": 986,
    "lemma": "directeur",
    "pos": "noun",
    "gloss": "director",
    "gender": "masculine"
  },
  {
    "rank": 978,
    "sourceRank": 987,
    "lemma": "environ",
    "pos": "adverb",
    "gloss": "about, close to, around"
  },
  {
    "rank": 979,
    "sourceRank": 988,
    "lemma": "couleur",
    "pos": "noun",
    "gloss": "color/colour",
    "gender": "feminine"
  },
  {
    "rank": 980,
    "sourceRank": 989,
    "lemma": "arbre",
    "pos": "noun",
    "gloss": "tree (plant, diagram, anything in the form of a tree)",
    "gender": "masculine"
  },
  {
    "rank": 981,
    "sourceRank": 990,
    "lemma": "danse",
    "pos": "noun",
    "gloss": "dance",
    "gender": "feminine"
  },
  {
    "rank": 982,
    "sourceRank": 991,
    "lemma": "fuir",
    "pos": "verb",
    "gloss": "to escape"
  },
  {
    "rank": 983,
    "sourceRank": 992,
    "lemma": "apparemment",
    "pos": "adverb",
    "gloss": "apparently (seemingly)"
  },
  {
    "rank": 984,
    "sourceRank": 993,
    "lemma": "diriger",
    "pos": "verb",
    "gloss": "to run; to direct (be the director of)"
  },
  {
    "rank": 985,
    "sourceRank": 994,
    "lemma": "avenir",
    "pos": "noun",
    "gloss": "future",
    "gender": "masculine"
  },
  {
    "rank": 986,
    "sourceRank": 995,
    "lemma": "glace",
    "pos": "noun",
    "gloss": "ice",
    "gender": "feminine"
  },
  {
    "rank": 987,
    "sourceRank": 996,
    "lemma": "virer",
    "pos": "verb",
    "gloss": "to bear, veer (change direction slightly)"
  },
  {
    "rank": 988,
    "sourceRank": 997,
    "lemma": "sérieusement",
    "pos": "adverb",
    "gloss": "seriously"
  },
  {
    "rank": 989,
    "sourceRank": 998,
    "lemma": "bravo",
    "pos": "noun",
    "gloss": "applause, cheers",
    "gender": "masculine"
  },
  {
    "rank": 990,
    "sourceRank": 999,
    "lemma": "détail",
    "pos": "noun",
    "gloss": "detail (something small enough to escape casual notice, or a profusion of details)",
    "gender": "masculine"
  },
  {
    "rank": 991,
    "sourceRank": 1000,
    "lemma": "approche",
    "pos": "noun",
    "gloss": "approach",
    "gender": "feminine"
  },
  {
    "rank": 992,
    "sourceRank": 1001,
    "lemma": "nourriture",
    "pos": "noun",
    "gloss": "food, nourishment",
    "gender": "feminine"
  },
  {
    "rank": 993,
    "sourceRank": 1002,
    "lemma": "souci",
    "pos": "noun",
    "gloss": "worry; concern",
    "gender": "masculine"
  },
  {
    "rank": 994,
    "sourceRank": 1003,
    "lemma": "politique",
    "pos": "noun",
    "gloss": "politics",
    "gender": "feminine"
  },
  {
    "rank": 995,
    "sourceRank": 1004,
    "lemma": "fric",
    "pos": "noun",
    "gloss": "dosh, dough, bread (money)",
    "gender": "masculine"
  },
  {
    "rank": 996,
    "sourceRank": 1005,
    "lemma": "plupart",
    "pos": "noun",
    "gloss": "main part, majority",
    "gender": "feminine"
  },
  {
    "rank": 997,
    "sourceRank": 1006,
    "lemma": "lycée",
    "pos": "noun",
    "gloss": "a public secondary school",
    "gender": "masculine"
  },
  {
    "rank": 998,
    "sourceRank": 1007,
    "lemma": "tas",
    "pos": "noun",
    "gloss": "heap, pile, a great many",
    "gender": "masculine"
  },
  {
    "rank": 999,
    "sourceRank": 1008,
    "lemma": "sexe",
    "pos": "noun",
    "gloss": "sex (the biological category)",
    "gender": "masculine"
  },
  {
    "rank": 1000,
    "sourceRank": 1009,
    "lemma": "énorme",
    "pos": "adjective",
    "gloss": "enormous, huge"
  }
];

const formsByLemma: Readonly<Record<string, VocabularyLemma['forms']>> = {
  être: [{ form: 'suis', grammaticalCue: 'present, first-person singular', writingPrompt: { english: 'I am', acceptedAnswers: [{ text: 'je suis' }] } }, { form: 'sommes', grammaticalCue: 'present, first-person plural', writingPrompt: { english: 'we are', acceptedAnswers: [{ text: 'nous sommes' }] } }, { form: 'est', grammaticalCue: 'present, third-person singular' }],
  avoir: [{ form: 'ai', grammaticalCue: 'present, first-person singular', writingPrompt: { english: 'I have', acceptedAnswers: [{ text: "j'ai" }] } }, { form: 'a', grammaticalCue: 'present, third-person singular' }],
  aller: [{ form: 'vais', grammaticalCue: 'present, first-person singular', writingPrompt: { english: 'I go', acceptedAnswers: [{ text: 'je vais' }] } }, { form: 'va', grammaticalCue: 'present, third-person singular' }],
  faire: [{ form: 'fais', grammaticalCue: 'present, first-person singular' }, { form: 'fait', grammaticalCue: 'present, third-person singular' }],
};

const frequencyList = { name: 'Noos, French frequency list', url: 'https://noosflashcards.com/resources/frequency-lists/french', license: 'CC BY-SA 4.0', note: 'OpenSubtitles 2018 frequencies with vulgar entries excluded; frequencyRank is the resulting dense tier order and sourceRank is the published rank.' } as const;
const frequencySource = { name: 'FrequencyWords (OpenSubtitles 2018)', url: 'https://github.com/hermitdave/FrequencyWords', license: 'CC BY-SA 4.0' } as const;
const wiktionary = { name: 'Wiktionary data via Kaikki.org', url: 'https://kaikki.org/dictionary/French/', license: 'CC BY-SA 4.0', note: 'Adapted English meanings.' } as const;
const dataLicense = { name: 'French vocabulary adaptation', url: 'https://creativecommons.org/licenses/by-sa/4.0/', license: 'CC BY-SA 4.0' } as const;

export const top1000Vocabulary: readonly VocabularyLemma[] = rows.map(({ rank, sourceRank, lemma, pos, gloss, gender }) => {
  const prompt = { english: gloss, acceptedAnswers: [{ text: lemma }] };
  return {
    id: `${lemma}:${pos}`, lemma, frequencyRank: rank, sourceRank, partOfSpeech: pos,
    ...(gender ? { gender, article: gender === 'feminine' ? 'la' : 'le' } : {}),
    glosses: [{ text: gloss }], writingPrompts: [prompt], forms: formsByLemma[lemma] ?? [],
    sources: [frequencyList, frequencySource, wiktionary, dataLicense],
  };
});
