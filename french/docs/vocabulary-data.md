# Vocabulary data and attribution

The app bundles 1,000 ranked entries in `src/vocabulary/top1000-data.ts`. Every row includes a French headword, part of speech, English meaning, an English-to-French prompt, and source attribution. Nouns include a gender and article. The four tier controls select the first 100, 250, 500, or 1,000 entries from this bundle. Common irregular present forms for *être*, *avoir*, *aller*, and *faire* are curated in the same module.

Frequency ranks and English meanings are adapted from Noos's [French frequency list](https://noosflashcards.com/resources/frequency-lists/french), built from OpenSubtitles 2018 counts and Wiktionary data. The source download omits entries flagged as vulgar or offensive. To fill the 1,000-word bundle, the next nine eligible rows after published rank 1,000 are included. `frequencyRank` is the dense app order after these omissions; `sourceRank` retains each row's published source rank.

Sources and licenses:

- Noos, [French frequency list](https://noosflashcards.com/resources/frequency-lists/french): adapted frequency ranks, meanings, part of speech, and noun gender; CC BY-SA 4.0.
- [FrequencyWords (OpenSubtitles 2018)](https://github.com/hermitdave/FrequencyWords): underlying subtitle frequency data; CC BY-SA 4.0.
- [Wiktionary data via Kaikki.org](https://kaikki.org/dictionary/French/): adapted English meanings and lexical metadata; CC BY-SA 4.0.
- This adapted vocabulary data is shared under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/).
