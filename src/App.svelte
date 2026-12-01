<script lang="ts">
  import { sampleVocabulary } from './vocabulary/sample-data';
  import { validateVocabulary } from './vocabulary/vocabulary';

  const vocabularyResult = validateVocabulary(sampleVocabulary);
  const tiers = [100, 250, 500, 1000] as const;
  let selectedTier = $state<(typeof tiers)[number]>(100);

  const entries = $derived(
    vocabularyResult.isOk()
      ? vocabularyResult.value
          .filter((entry) => entry.frequencyRank <= selectedTier)
          .toSorted((a, b) => a.frequencyRank - b.frequencyRank)
      : [],
  );
</script>

<svelte:head>
  <title>French vocabulary — browse</title>
  <meta name="description" content="Browse French vocabulary by frequency tier, with English glosses alongside each word." />
</svelte:head>

<main>
  <header class="page-header">
    <p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true">F</span> French vocabulary</p>
    <h1>A little French,<br />word by word.</h1>
    <p class="subtitle">Build your vocabulary from the most common words. French and English stay side by side as you browse.</p>
  </header>

  <section class="browse" aria-labelledby="browse-title">
    <div class="section-heading">
      <div>
        <p class="eyebrow section-kicker">First exposure</p>
        <h2 id="browse-title">Browse words</h2>
      </div>
      <p class="sample-note">Sample list</p>
    </div>

    <div class="tier-picker">
      <p id="tier-label" class="tier-label">Show the top</p>
      <div class="tier-options" role="group" aria-labelledby="tier-label">
        {#each tiers as tier}
          <button
            class:active={selectedTier === tier}
            type="button"
            aria-pressed={selectedTier === tier}
            onclick={() => (selectedTier = tier)}
          >
            {tier.toLocaleString()}
          </button>
        {/each}
      </div>
      <span class="tier-suffix">words</span>
    </div>

    {#if vocabularyResult.isOk()}
      <p class="count" aria-live="polite">
        <strong>{entries.length}</strong> of {sampleVocabulary.length} sample entries in this tier
      </p>
      <div class="word-list">
        <table aria-label="French and English vocabulary">
          <thead>
            <tr class="list-head"><th scope="col">Français</th><th scope="col">English</th></tr>
          </thead>
          <tbody>
            {#each entries as entry (entry.id)}
              <tr class="word-row">
            <td class="french-cell">
              <p class="word-meta">
                <span class="part-of-speech">{entry.partOfSpeech}</span>
                <span class="rank">#{entry.frequencyRank}</span>
              </p>
              <p class="french-word">
                {#if entry.article}<span class="article">{entry.article}</span>{/if}{entry.lemma}
              </p>
              {#if entry.gender}
                <p class="gender">{entry.gender}</p>
              {/if}
              {#if entry.forms.length}
                <p class="form-hint">
                  Forms: {#each entry.forms as form, index}{#if index > 0}<span aria-hidden="true"> · </span>{/if}<span>{form.form}</span>{/each}
                </p>
              {/if}
            </td>
            <td class="english-cell">
              {#each entry.glosses as gloss, index}
                {#if index > 0}<span aria-hidden="true"> · </span>{/if}
                <span>{gloss.text}</span>{#if gloss.senseCue}<span class="sense"> ({gloss.senseCue})</span>{/if}
              {/each}
            </td>
              </tr>
            {:else}
              <tr><td colspan="2" class="empty-state">No sample words in this tier yet.</td></tr>
            {/each}
          </tbody>
        </table>
      </div>
      <p class="sample-caption">Frequency positions are illustrative in this sample. The full list will use reviewed Lexique rankings.</p>
    {:else}
      <p class="error" role="alert">The sample vocabulary could not be validated: {vocabularyResult.error.message}</p>
    {/if}
  </section>
</main>
