# Vocabulary data format and attribution

The bundled top 100 is defined in `src/vocabulary/top100-data.ts` as compact tuples of rank, lemma, part of speech, concise English gloss, and optional noun gender/article. The module expands those rows into the shared `VocabularyLemma` format. Each item has a stable `lemma:part-of-speech` ID, frequency rank, gloss, English-to-French prompt, selected inflected forms with grammatical cues, and per-item source records. Runtime validation runs before the UI uses the bundle.

Frequency order follows Mindomax's **Most Common French Words: The Top 100, Ranked**. That list groups OpenSubtitles2018 French word counts by dictionary lemma using Lexique 3.83, and applies some manual corrections. It is a useful learner-sized ranking, but its aggregation differs from the project's original Lexique film-dialogue frequency-only plan; rankings below the first 30 may vary by method. Lexique metadata and inflection/source material are attributed to Lexique 3.83. Meanings are concise adaptations of Wiktionary material distributed through Kaikki.org. Selected common irregular present forms are curated with cues in the bundle.

Sources and licenses:

- Mindomax, [Most Common French Words: The Top 100, Ranked](https://www.mindomax.com/common-french-words): derived ranking, based on OpenSubtitles2018/FrequencyWords and Lexique 3.83; source data is identified as CC BY-SA 4.0.
- New, B. and Pallier, C., [Lexique](https://www.lexique.org/): lexical and inflectional source, CC BY-SA 4.0.
- [Wiktionary data via Kaikki.org](https://kaikki.org/dictionary/French/): adapted English gloss source, CC BY-SA 4.0.

This adapted vocabulary release is offered under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). The app code and this data have separate licenses; this notice applies to the adapted vocabulary data.
