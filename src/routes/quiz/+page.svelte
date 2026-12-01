<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { resolve } from '$app/paths';
  import { mdiCheck, mdiClose } from '@mdi/js';
  import VailTag from '#lib/components/VailTag.svelte';
  import { i18n } from '#lib/i18n/index.svelte';
  import { getLanguageOptions } from '#lib/languages';
  import { sanitizeCustomCategory } from '#lib/sanitize';
  import {
    describePillar,
    getDeviceName,
    getLocalizedCategory,
    getTierLabel,
    INPUT_DEVICES,
    type Tier
  } from '#lib/vail';

  type CategoryChoice = 'g' | 's' | 't' | 'o';
  type StepId =
    | 'category'
    | 'v-tier'
    | 'v-assisted'
    | 'a-tier'
    | 'a-assisted'
    | 'i-tier'
    | 'i-assisted'
    | 'i-methods'
    | 'l-tier'
    | 'l-assisted'
    | 'l-count'
    | 'l-codes'
    | 'result';

  const STORAGE_KEY = 'vail-quiz-state-v1';
  const ALL_TIERS: Tier[] = ['0', '1', '-', '', '!'];
  const INPUT_TIERS: Tier[] = ['-', '', '!'];
  const DEVICE_CODES = Object.keys(INPUT_DEVICES);

  let hydrated = $state(false);
  let stepIndex = $state(0);
  let stepHeading = $state<HTMLHeadingElement | null>(null);

  // Answers
  let categoryChoice = $state<CategoryChoice | null>(null);
  let customCategory = $state('');

  let vTier = $state<Tier | null>(null);
  let vAssisted = $state<boolean | null>(null);

  let aTier = $state<Tier | null>(null);
  let aAssisted = $state<boolean | null>(null);

  let iTier = $state<Tier | null>(null);
  let iAssisted = $state<boolean | null>(null);
  let inputMethods = $state<string[][]>([[]]);

  let lTier = $state<Tier | null>(null);
  let lAssisted = $state<boolean | null>(null);
  let langCountInput = $state<string>('1');
  let langSearch = $state('');
  let selectedLangs = $state<string[]>([]);

  let origin = $state('');
  let copiedKey = $state<string | null>(null);

  const languageOptions = $derived(getLanguageOptions(i18n.locale));
  const languageByCode = $derived(new Map(languageOptions.map((l) => [l.code, l.name])));

  const customSanitized = $derived(sanitizeCustomCategory(customCategory));
  const customTrimmed = $derived(customCategory.trim());
  const isCustomValid = $derived(customTrimmed.length > 0 && !customSanitized.wasRejected);

  const categoryLabel = $derived.by(() => {
    if (categoryChoice === 'g') return 'game';
    if (categoryChoice === 's') return 'software';
    if (categoryChoice === 't') return 'thing';
    if (categoryChoice === 'o' && isCustomValid) return customSanitized.label;
    return 'thing';
  });

  const localizedCategory = $derived.by(() => {
    void i18n.locale;
    return getLocalizedCategory(categoryLabel);
  });

  const parsedLangCount = $derived.by(() => {
    const trimmed = String(langCountInput ?? '').trim();
    if (!/^\d+$/.test(trimmed)) return null;
    const n = Number(trimmed);
    return Number.isInteger(n) && n >= 1 ? n : null;
  });

  const steps = $derived.by<StepId[]>(() => {
    const list: StepId[] = [
      'category',
      'v-tier',
      'v-assisted',
      'a-tier',
      'a-assisted',
      'i-tier',
      'i-assisted',
      'i-methods',
      'l-tier'
    ];
    if (lTier !== '0') {
      list.push('l-assisted', 'l-count');
      if (parsedLangCount !== null && parsedLangCount <= 3) {
        list.push('l-codes');
      }
    }
    list.push('result');
    return list;
  });

  const currentStepIndex = $derived(Math.min(stepIndex, steps.length - 1));
  const currentStep = $derived(steps[currentStepIndex]);
  const isLastQuestion = $derived(steps[stepIndex + 1] === 'result');

  const activeLangCount = $derived(
    parsedLangCount !== null && parsedLangCount <= 3 ? parsedLangCount : 0
  );

  const isLangLimitReached = $derived(
    activeLangCount > 0 && selectedLangs.length >= activeLangCount
  );

  const displayedLanguages = $derived.by(() => {
    if (isLangLimitReached) {
      return selectedLangs.map((code) => ({
        code,
        name: languageByCode.get(code) ?? code.toUpperCase()
      }));
    }

    const q = langSearch.trim().toLowerCase();
    const matches = q
      ? languageOptions.filter(
          (lang) => lang.name.toLowerCase().includes(q) || lang.code.toLowerCase().includes(q)
        )
      : languageOptions;

    const ticked = new Set(selectedLangs);
    const tickedRows = matches.filter((lang) => ticked.has(lang.code));
    const untickedRows = matches.filter((lang) => !ticked.has(lang.code));
    return [...tickedRows, ...untickedRows];
  });

  const canContinue = $derived.by(() => {
    switch (currentStep) {
      case 'category':
        if (categoryChoice === 'g' || categoryChoice === 's' || categoryChoice === 't') return true;
        if (categoryChoice === 'o') return isCustomValid;
        return false;
      case 'v-tier':
        return vTier !== null;
      case 'v-assisted':
        return vAssisted !== null;
      case 'a-tier':
        return aTier !== null;
      case 'a-assisted':
        return aAssisted !== null;
      case 'i-tier':
        return iTier !== null;
      case 'i-assisted':
        return iAssisted !== null;
      case 'i-methods':
        return inputMethods.length > 0 && inputMethods.every((method) => method.length > 0);
      case 'l-tier':
        return lTier !== null;
      case 'l-assisted':
        return lAssisted !== null;
      case 'l-count':
        return parsedLangCount !== null;
      case 'l-codes':
        return activeLangCount > 0 && selectedLangs.length === activeLangCount;
      default:
        return false;
    }
  });

  const generatedTag = $derived.by(() => {
    const v = `V${vTier ?? ''}${vAssisted ? '*' : ''}`;
    const a = `A${aTier ?? ''}${aAssisted ? '*' : ''}`;
    const methodsStr = inputMethods
      .filter((m) => m.length > 0)
      .map((m) => m.join(''))
      .join('/');
    const i = `I${iTier ?? ''}${iAssisted ? '*' : ''}${methodsStr}`;

    let lSuffix = '';
    if (lTier !== '0' && parsedLangCount !== null) {
      if (parsedLangCount <= 3) {
        lSuffix = selectedLangs.slice(0, parsedLangCount).join('/');
      } else {
        lSuffix = `(${parsedLangCount})`;
      }
    }
    const l = `L${lTier ?? ''}${lTier !== '0' && lAssisted ? '*' : ''}${lSuffix}`;

    return `${v}:${a}:${i}:${l}`;
  });

  const explainerPath = $derived.by(() => {
    if (categoryChoice === 'g') return `${resolve('/g')}#${generatedTag}`;
    if (categoryChoice === 's') return `${resolve('/s')}#${generatedTag}`;
    if (categoryChoice === 't') return `${resolve('/t')}#${generatedTag}`;
    const slug = categoryLabel.replace(/\s+/g, '+');
    return `${resolve('/o')}#${slug}=${generatedTag}`;
  });

  const TIER_HEX: Record<Tier, string> = {
    '0': '#22c55e',
    '1': '#a3e635',
    '-': '#facc15',
    '': '#fb923c',
    '!': '#f87171'
  };

  const TIER_CLASS: Record<Tier, string> = {
    '0': 'tier-0',
    '1': 'tier-1',
    '-': 'tier-low',
    '': 'tier-std',
    '!': 'tier-heavy'
  };

  const explainerUrl = $derived(origin ? `${origin}${explainerPath}` : explainerPath);
  const inputMethodsPreview = $derived.by(() => {
    void i18n.locale;
    const groups = inputMethods
      .filter((m) => m.length > 0)
      .map((m) => m.map((code) => getDeviceName(code)).join(' + '));
    return groups.join(', ');
  });
  const markdownSnippet = $derived(`[${generatedTag}](${explainerUrl})`);
  const htmlSnippet = $derived.by(() => {
    const parts = generatedTag.split(':');
    const tiers: Tier[] = [vTier ?? '', aTier ?? '', iTier ?? '', lTier ?? ''];
    const spans = parts
      .map((part, idx) => `<span style="color:${TIER_HEX[tiers[idx]]}">${part}</span>`)
      .join('<span style="color:#ffffff">:</span>');
    return `<a href="${explainerUrl}" style="display:inline-block;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-weight:600;background:#111318;border:1px solid #262b36;border-radius:4px;padding:0.15em 0.45em;text-decoration:none;white-space:nowrap">${spans}</a>`;
  });

  function isTier(value: unknown, allowed: readonly Tier[]): value is Tier {
    return typeof value === 'string' && allowed.includes(value as Tier);
  }

  function isBoolOrNull(value: unknown): value is boolean | null {
    return typeof value === 'boolean' || value === null;
  }

  onMount(() => {
    origin = window.location.origin;

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Record<string, unknown>;
        if (
          saved.categoryChoice === 'g' ||
          saved.categoryChoice === 's' ||
          saved.categoryChoice === 't' ||
          saved.categoryChoice === 'o' ||
          saved.categoryChoice === null
        ) {
          categoryChoice = saved.categoryChoice;
        }
        if (typeof saved.customCategory === 'string') customCategory = saved.customCategory;

        if (isTier(saved.vTier, ALL_TIERS)) vTier = saved.vTier;
        if (isBoolOrNull(saved.vAssisted)) vAssisted = saved.vAssisted;

        if (isTier(saved.aTier, ALL_TIERS)) aTier = saved.aTier;
        if (isBoolOrNull(saved.aAssisted)) aAssisted = saved.aAssisted;

        if (isTier(saved.iTier, INPUT_TIERS)) iTier = saved.iTier;
        if (isBoolOrNull(saved.iAssisted)) iAssisted = saved.iAssisted;
        if (
          Array.isArray(saved.inputMethods) &&
          saved.inputMethods.length > 0 &&
          saved.inputMethods.every(
            (m) => Array.isArray(m) && m.every((c) => typeof c === 'string' && c in INPUT_DEVICES)
          )
        ) {
          inputMethods = saved.inputMethods;
        }

        if (isTier(saved.lTier, ALL_TIERS)) lTier = saved.lTier;
        if (isBoolOrNull(saved.lAssisted)) lAssisted = saved.lAssisted;
        if (typeof saved.langCountInput === 'string' || typeof saved.langCountInput === 'number') {
          langCountInput = String(saved.langCountInput);
        }
        if (
          Array.isArray(saved.selectedLangs) &&
          saved.selectedLangs.every((v) => typeof v === 'string' && languageByCode.has(v))
        ) {
          selectedLangs = [...new Set(saved.selectedLangs)];
        }

        if (typeof saved.stepIndex === 'number' && Number.isInteger(saved.stepIndex)) {
          stepIndex = Math.max(0, saved.stepIndex);
        }
      }
    } catch {
      // ignore corrupted storage
    }

    hydrated = true;
  });

  $effect(() => {
    if (!hydrated) return;
    if (currentStep === 'result') {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      return;
    }
    const payload = {
      stepIndex,
      categoryChoice,
      customCategory,
      vTier,
      vAssisted,
      aTier,
      aAssisted,
      iTier,
      iAssisted,
      inputMethods,
      lTier,
      lAssisted,
      langCountInput: String(langCountInput ?? ''),
      selectedLangs
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota / private mode errors
    }
  });

  async function focusStepHeading() {
    await tick();
    stepHeading?.focus();
  }

  async function nextStep() {
    if (!canContinue) return;
    if (stepIndex < steps.length - 1) {
      stepIndex += 1;
      await focusStepHeading();
    }
  }

  async function prevStep() {
    if (stepIndex > 0) {
      stepIndex -= 1;
      await focusStepHeading();
    }
  }

  async function resetQuiz() {
    stepIndex = 0;
    categoryChoice = null;
    customCategory = '';
    vTier = null;
    vAssisted = null;
    aTier = null;
    aAssisted = null;
    iTier = null;
    iAssisted = null;
    inputMethods = [[]];
    lTier = null;
    lAssisted = null;
    langCountInput = '1';
    langSearch = '';
    selectedLangs = [];
    copiedKey = null;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    await focusStepHeading();
  }

  function selectLTier(tier: Tier) {
    lTier = tier;
    if (tier === '0') {
      lAssisted = false;
      selectedLangs = [];
    }
  }

  function handleLangCountInput() {
    const trimmed = String(langCountInput ?? '').trim();
    if (/^\d+$/.test(trimmed)) {
      const n = Number(trimmed);
      if (Number.isInteger(n) && n >= 1 && n <= 3 && selectedLangs.length > n) {
        selectedLangs = selectedLangs.slice(0, n);
      }
    }
  }

  function toggleLanguage(code: string) {
    if (selectedLangs.includes(code)) {
      selectedLangs = selectedLangs.filter((c) => c !== code);
    } else if (activeLangCount > 0 && selectedLangs.length < activeLangCount) {
      selectedLangs = [...selectedLangs, code];
    }
  }

  function toggleDevice(methodIdx: number, code: string) {
    const current = inputMethods[methodIdx];
    if (current.includes(code)) {
      inputMethods[methodIdx] = current.filter((c) => c !== code);
    } else {
      inputMethods[methodIdx] = [...current, code];
    }
  }

  function addInputMethod() {
    inputMethods = [...inputMethods, []];
  }

  function removeInputMethod(methodIdx: number) {
    if (inputMethods.length <= 1) return;
    inputMethods = inputMethods.filter((_, idx) => idx !== methodIdx);
  }

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      copiedKey = key;
      setTimeout(() => {
        if (copiedKey === key) copiedKey = null;
      }, 2000);
    } catch {
      // clipboard unavailable
    }
  }

  function tierDescription(code: 'V' | 'A' | 'I' | 'L', tier: Tier): string {
    void i18n.locale;
    return describePillar(
      { raw: '', code, tier, assisted: false, valid: true },
      categoryLabel,
      categoryChoice ?? 't'
    ).demandText;
  }
</script>

<svelte:head>
  <title>{i18n.t('quiz-title')}</title>
</svelte:head>

<div class="quiz-page">
  <p class="sr-only" aria-live="polite">
    {i18n.t('quiz-step-status', { current: currentStepIndex + 1, total: steps.length })}
  </p>

  {#if currentStep === 'category'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">{i18n.t('quiz-cat-heading')}</h1>
      <div class="category-grid" role="radiogroup" aria-labelledby="step-heading">
        <button
          type="button"
          class="option-btn"
          class:selected={categoryChoice === 'g'}
          role="radio"
          aria-checked={categoryChoice === 'g'}
          onclick={() => (categoryChoice = 'g')}
        >
          <strong>{i18n.t('quiz-cat-game')}</strong>
          <span class="muted">{i18n.t('quiz-cat-game-desc')}</span>
        </button>
        <button
          type="button"
          class="option-btn"
          class:selected={categoryChoice === 's'}
          role="radio"
          aria-checked={categoryChoice === 's'}
          onclick={() => (categoryChoice = 's')}
        >
          <strong>{i18n.t('quiz-cat-software')}</strong>
          <span class="muted">{i18n.t('quiz-cat-software-desc')}</span>
        </button>
        <button
          type="button"
          class="option-btn"
          class:selected={categoryChoice === 't'}
          role="radio"
          aria-checked={categoryChoice === 't'}
          onclick={() => (categoryChoice = 't')}
        >
          <strong>{i18n.t('quiz-cat-thing')}</strong>
          <span class="muted">{i18n.t('quiz-cat-thing-desc')}</span>
        </button>
        <label class="option-btn custom-option" class:selected={categoryChoice === 'o'} for="custom-cat-input">
          <strong>{i18n.t('quiz-cat-other')}</strong>
          <input
            id="custom-cat-input"
            class="input custom-input"
            type="text"
            maxlength="40"
            placeholder={i18n.t('quiz-cat-other-placeholder')}
            bind:value={customCategory}
            onfocus={() => (categoryChoice = 'o')}
            oninput={() => (categoryChoice = 'o')}
          />
        </label>
      </div>

      {#if categoryChoice === 'o' && customTrimmed.length > 0 && customSanitized.wasRejected}
        <p class="error-text" role="alert">{i18n.t('quiz-cat-other-error')}</p>
      {/if}
    </section>
  {:else if currentStep === 'v-tier'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-v-tier-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <div class="tier-options" role="radiogroup" aria-labelledby="step-heading">
        {#each ALL_TIERS as tier}
          <button
            type="button"
            class="tier-option"
            class:selected={vTier === tier}
            role="radio"
            aria-checked={vTier === tier}
            onclick={() => (vTier = tier)}
          >
            <span class="tier-badge {TIER_CLASS[tier]}" aria-hidden="true">{tier === '' ? '∅' : tier}</span>
            <div>
              <strong>{getTierLabel(tier)}</strong>
              <p class="muted">{tierDescription('V', tier)}</p>
            </div>
          </button>
        {/each}
      </div>
    </section>
  {:else if currentStep === 'v-assisted'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-v-assisted-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <div class="yesno-grid" role="radiogroup" aria-labelledby="step-heading">
        <button
          type="button"
          class="option-btn"
          class:selected={vAssisted === true}
          role="radio"
          aria-checked={vAssisted === true}
          onclick={() => (vAssisted = true)}
        >
          <strong>{i18n.t('quiz-yes')}</strong>
          <span class="muted">{i18n.t('quiz-v-assisted-yes-desc')}</span>
        </button>
        <button
          type="button"
          class="option-btn"
          class:selected={vAssisted === false}
          role="radio"
          aria-checked={vAssisted === false}
          onclick={() => (vAssisted = false)}
        >
          <strong>{i18n.t('quiz-no')}</strong>
          <span class="muted">{i18n.t('quiz-v-assisted-no-desc')}</span>
        </button>
      </div>
    </section>
  {:else if currentStep === 'a-tier'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-a-tier-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <div class="tier-options" role="radiogroup" aria-labelledby="step-heading">
        {#each ALL_TIERS as tier}
          <button
            type="button"
            class="tier-option"
            class:selected={aTier === tier}
            role="radio"
            aria-checked={aTier === tier}
            onclick={() => (aTier = tier)}
          >
            <span class="tier-badge {TIER_CLASS[tier]}" aria-hidden="true">{tier === '' ? '∅' : tier}</span>
            <div>
              <strong>{getTierLabel(tier)}</strong>
              <p class="muted">{tierDescription('A', tier)}</p>
            </div>
          </button>
        {/each}
      </div>
    </section>
  {:else if currentStep === 'a-assisted'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-a-assisted-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <div class="yesno-grid" role="radiogroup" aria-labelledby="step-heading">
        <button
          type="button"
          class="option-btn"
          class:selected={aAssisted === true}
          role="radio"
          aria-checked={aAssisted === true}
          onclick={() => (aAssisted = true)}
        >
          <strong>{i18n.t('quiz-yes')}</strong>
          <span class="muted">{i18n.t('quiz-a-assisted-yes-desc')}</span>
        </button>
        <button
          type="button"
          class="option-btn"
          class:selected={aAssisted === false}
          role="radio"
          aria-checked={aAssisted === false}
          onclick={() => (aAssisted = false)}
        >
          <strong>{i18n.t('quiz-no')}</strong>
          <span class="muted">{i18n.t('quiz-a-assisted-no-desc')}</span>
        </button>
      </div>
    </section>
  {:else if currentStep === 'i-tier'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-i-tier-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <p class="muted">{i18n.t('quiz-i-tier-note')}</p>
      <div class="tier-options" role="radiogroup" aria-labelledby="step-heading">
        {#each INPUT_TIERS as tier}
          <button
            type="button"
            class="tier-option"
            class:selected={iTier === tier}
            role="radio"
            aria-checked={iTier === tier}
            onclick={() => (iTier = tier)}
          >
            <span class="tier-badge {TIER_CLASS[tier]}" aria-hidden="true">{tier === '' ? '∅' : tier}</span>
            <div>
              <strong>{getTierLabel(tier)}</strong>
              <p class="muted">{tierDescription('I', tier)}</p>
            </div>
          </button>
        {/each}
      </div>
    </section>
  {:else if currentStep === 'i-assisted'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-i-assisted-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <div class="yesno-grid" role="radiogroup" aria-labelledby="step-heading">
        <button
          type="button"
          class="option-btn"
          class:selected={iAssisted === true}
          role="radio"
          aria-checked={iAssisted === true}
          onclick={() => (iAssisted = true)}
        >
          <strong>{i18n.t('quiz-yes')}</strong>
          <span class="muted">{i18n.t('quiz-i-assisted-yes-desc')}</span>
        </button>
        <button
          type="button"
          class="option-btn"
          class:selected={iAssisted === false}
          role="radio"
          aria-checked={iAssisted === false}
          onclick={() => (iAssisted = false)}
        >
          <strong>{i18n.t('quiz-no')}</strong>
          <span class="muted">{i18n.t('quiz-i-assisted-no-desc')}</span>
        </button>
      </div>
    </section>
  {:else if currentStep === 'i-methods'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">{i18n.t('quiz-i-methods-heading')}</h1>
      <p class="muted" aria-live="polite">{inputMethodsPreview || i18n.t('quiz-i-methods-placeholder')}</p>

      <div class="methods-stack">
        {#each inputMethods as method, mIdx}
          <div class="method-card" role="group" aria-label={i18n.t('quiz-i-methods-group', { index: mIdx + 1 })}>
            <div class="device-picker">
              {#each DEVICE_CODES as code}
                {@const active = method.includes(code)}
                <button
                  type="button"
                  class="device-chip"
                  class:active
                  aria-pressed={active}
                  onclick={() => toggleDevice(mIdx, code)}
                >
                  <span>{getDeviceName(code)}</span>
                </button>
              {/each}
            </div>
            {#if inputMethods.length > 1}
              <button
                type="button"
                class="btn btn-icon"
                aria-label={i18n.t('quiz-i-methods-remove')}
                title={i18n.t('quiz-i-methods-remove')}
                onclick={() => removeInputMethod(mIdx)}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d={mdiClose} />
                </svg>
              </button>
            {/if}
          </div>
        {/each}
      </div>

      <div>
        <button type="button" class="btn" onclick={addInputMethod}>
          {i18n.t('quiz-i-methods-add')}
        </button>
      </div>
    </section>
  {:else if currentStep === 'l-tier'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-l-tier-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <div class="tier-options" role="radiogroup" aria-labelledby="step-heading">
        {#each ALL_TIERS as tier}
          <button
            type="button"
            class="tier-option"
            class:selected={lTier === tier}
            role="radio"
            aria-checked={lTier === tier}
            onclick={() => selectLTier(tier)}
          >
            <span class="tier-badge {TIER_CLASS[tier]}" aria-hidden="true">{tier === '' ? '∅' : tier}</span>
            <div>
              <strong>{getTierLabel(tier)}</strong>
              <p class="muted">{tierDescription('L', tier)}</p>
            </div>
          </button>
        {/each}
      </div>
    </section>
  {:else if currentStep === 'l-assisted'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-l-assisted-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <div class="yesno-grid" role="radiogroup" aria-labelledby="step-heading">
        <button
          type="button"
          class="option-btn"
          class:selected={lAssisted === true}
          role="radio"
          aria-checked={lAssisted === true}
          onclick={() => (lAssisted = true)}
        >
          <strong>{i18n.t('quiz-yes')}</strong>
          <span class="muted">{i18n.t('quiz-l-assisted-yes-desc')}</span>
        </button>
        <button
          type="button"
          class="option-btn"
          class:selected={lAssisted === false}
          role="radio"
          aria-checked={lAssisted === false}
          onclick={() => (lAssisted = false)}
        >
          <strong>{i18n.t('quiz-no')}</strong>
          <span class="muted">{i18n.t('quiz-l-assisted-no-desc')}</span>
        </button>
      </div>
    </section>
  {:else if currentStep === 'l-count'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-l-count-heading', { category: localizedCategory, categoryType: categoryChoice ?? 't' })}
      </h1>
      <div class="lang-count-row">
        <input
          class="input lang-count-input"
          type="number"
          min="1"
          step="1"
          bind:value={langCountInput}
          oninput={handleLangCountInput}
          aria-label={i18n.t('quiz-l-count-aria')}
        />
        {#if parsedLangCount === null}
          <span class="error-text" role="alert">{i18n.t('quiz-l-count-error')}</span>
        {:else if parsedLangCount >= 4}
          <span class="muted">{i18n.t('quiz-l-count-note', { count: parsedLangCount })}</span>
        {/if}
      </div>
    </section>
  {:else if currentStep === 'l-codes'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">
        {i18n.t('quiz-l-codes-heading', {
          count: activeLangCount,
          category: localizedCategory,
          categoryType: categoryChoice ?? 't'
        })}
      </h1>

      <div class="lang-picker">
        <div class="lang-search-row">
          <input
            class="input lang-search-input"
            type="search"
            placeholder={i18n.t('quiz-l-search-placeholder')}
            bind:value={langSearch}
            disabled={isLangLimitReached}
            aria-label={i18n.t('quiz-l-search-aria')}
          />
          <span class="muted lang-selected-count" aria-live="polite">
            {i18n.t('quiz-l-selected-count', { selected: selectedLangs.length, total: activeLangCount })}
          </span>
        </div>

        <div class="lang-list-scroll">
          {#each displayedLanguages as lang (lang.code)}
            {@const isSelected = selectedLangs.includes(lang.code)}
            <button
              type="button"
              class="lang-row"
              class:selected={isSelected}
              aria-pressed={isSelected}
              onclick={() => toggleLanguage(lang.code)}
            >
              <span class="lang-row-main">
                <span class="lang-tick" class:checked={isSelected} aria-hidden="true">
                  {#if isSelected}
                    <svg viewBox="0 0 24 24" width="14" height="14">
                      <path fill="currentColor" d={mdiCheck} />
                    </svg>
                  {/if}
                </span>
                <code>{lang.code}</code>
                <span>{lang.name}</span>
              </span>
            </button>
          {/each}
          {#if displayedLanguages.length === 0}
            <p class="muted empty-lang">{i18n.t('quiz-l-empty', { query: langSearch })}</p>
          {/if}
        </div>
      </div>
    </section>
  {:else if currentStep === 'result'}
    <section class="quiz-step">
      <h1 id="step-heading" bind:this={stepHeading} tabindex="-1">{i18n.t('quiz-result-heading')}</h1>
      <div class="result-tag-row">
        <VailTag tag={generatedTag} size="lg" />
        <a class="btn" href={explainerPath}>{i18n.t('quiz-open-explainer')}</a>
      </div>

      <div class="snippets">
        <div class="snippet-block">
          <div class="snippet-header">
            <strong>{i18n.t('quiz-snippet-md')}</strong>
            <button
              type="button"
              class="btn btn-sm"
              onclick={() => copyText('md', markdownSnippet)}
            >
              {copiedKey === 'md' ? i18n.t('quiz-copied') : i18n.t('quiz-copy')}
            </button>
          </div>
          <pre class="snippet-code"><code>{markdownSnippet}</code></pre>
        </div>

        <div class="snippet-block">
          <div class="snippet-header">
            <strong>{i18n.t('quiz-snippet-html')}</strong>
            <button
              type="button"
              class="btn btn-sm"
              onclick={() => copyText('html', htmlSnippet)}
            >
              {copiedKey === 'html' ? i18n.t('quiz-copied') : i18n.t('quiz-copy')}
            </button>
          </div>
          <pre class="snippet-code"><code>{htmlSnippet}</code></pre>
        </div>

        <div class="snippet-block">
          <div class="snippet-header">
            <strong>{i18n.t('quiz-snippet-url')}</strong>
            <button
              type="button"
              class="btn btn-sm"
              onclick={() => copyText('url', explainerUrl)}
            >
              {copiedKey === 'url' ? i18n.t('quiz-copied') : i18n.t('quiz-copy')}
            </button>
          </div>
          <pre class="snippet-code"><code>{explainerUrl}</code></pre>
        </div>

        <div class="snippet-block">
          <div class="snippet-header">
            <strong>{i18n.t('quiz-snippet-tag')}</strong>
            <button
              type="button"
              class="btn btn-sm"
              onclick={() => copyText('tag', generatedTag)}
            >
              {copiedKey === 'tag' ? i18n.t('quiz-copied') : i18n.t('quiz-copy')}
            </button>
          </div>
          <pre class="snippet-code"><code>{generatedTag}</code></pre>
        </div>
      </div>
    </section>
  {/if}

  <div class="quiz-nav">
    <div class="quiz-nav-left">
      {#if stepIndex > 0}
        <button type="button" class="btn" onclick={prevStep}>{i18n.t('quiz-back')}</button>
      {/if}
      {#if currentStep === 'result'}
        <button type="button" class="btn" onclick={resetQuiz}>{i18n.t('quiz-start-over')}</button>
      {/if}
    </div>
    {#if currentStep !== 'result'}
      <button
        type="button"
        class="btn btn-primary"
        disabled={!canContinue}
        onclick={nextStep}
      >
        {isLastQuestion ? i18n.t('quiz-finish') : i18n.t('quiz-continue')}
      </button>
    {/if}
  </div>
</div>

<style>
  .quiz-page {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    max-width: 720px;
    margin: 0 auto;
  }

  .quiz-step {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .quiz-step h1 {
    margin: 0;
    font-size: 1.35rem;
  }

  .quiz-step h1:focus {
    outline: none;
  }

  .quiz-step > p {
    margin: 0;
    font-size: 0.92rem;
  }

  .category-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }

  @media (max-width: 520px) {
    .category-grid {
      grid-template-columns: 1fr;
    }
  }

  .yesno-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 0.75rem;
  }

  .option-btn,
  .tier-option {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.35rem;
    text-align: left;
    background-color: var(--surface-2);
    color: var(--text);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.85rem 1rem;
    cursor: pointer;
    font-family: inherit;
    font-size: 0.95rem;
  }

  .option-btn:hover,
  .tier-option:hover {
    border-color: var(--border-strong);
    background-color: var(--surface-hover);
  }

  .option-btn.selected,
  .tier-option.selected {
    border-color: var(--link);
    background-color: var(--surface-selected);
  }

  .option-btn span,
  .tier-option p {
    margin: 0;
    font-size: 0.86rem;
  }

  .custom-option {
    justify-content: center;
  }

  .custom-input {
    width: 100%;
    padding: 0.4rem 0.6rem;
    font-size: 0.9rem;
  }

  .tier-options {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .tier-option {
    flex-direction: row;
    align-items: center;
    gap: 0.9rem;
  }

  .tier-badge {
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 1.2rem;
    width: 2rem;
    text-align: center;
    flex-shrink: 0;
  }

  .tier-0 {
    color: var(--tier-0);
  }

  .tier-1 {
    color: var(--tier-1);
  }

  .tier-low {
    color: var(--tier-low);
  }

  .tier-std {
    color: var(--tier-std);
  }

  .tier-heavy {
    color: var(--tier-heavy);
  }

  .error-text {
    margin: 0;
    color: var(--error);
    font-size: 0.88rem;
  }

  .methods-stack {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .method-card {
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.85rem;
    display: flex;
    align-items: flex-start;
    gap: 0.65rem;
  }

  .method-card .device-picker {
    flex: 1;
  }

  .btn-icon {
    padding: 0.35rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .device-picker {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .device-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.35rem 0.65rem;
    border-radius: 6px;
    border: 1px solid var(--border);
    background-color: var(--surface);
    color: var(--text);
    font-family: inherit;
    font-size: 0.86rem;
    cursor: pointer;
  }

  .device-chip:hover {
    border-color: var(--border-strong);
  }

  .device-chip.active {
    border-color: var(--link);
    background-color: var(--surface-selected);
  }

  .lang-count-row {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    flex-wrap: wrap;
  }

  .lang-count-input {
    width: 6rem;
  }

  .lang-picker {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .lang-search-row {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    flex-wrap: wrap;
  }

  .lang-search-input {
    flex: 1;
    min-width: 200px;
  }

  .lang-search-input:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .lang-selected-count {
    font-size: 0.88rem;
    white-space: nowrap;
  }

  .lang-list-scroll {
    max-height: 280px;
    overflow-y: auto;
    border: 1px solid var(--border);
    border-radius: 6px;
    background-color: var(--surface-2);
    display: flex;
    flex-direction: column;
  }

  .lang-row {
    display: flex;
    align-items: center;
    padding: 0.55rem 0.8rem;
    background: transparent;
    color: var(--text);
    border: none;
    border-bottom: 1px solid var(--border);
    font-family: inherit;
    font-size: 0.9rem;
    cursor: pointer;
    text-align: left;
  }

  .lang-row:last-child {
    border-bottom: none;
  }

  .lang-row:hover {
    background-color: var(--surface-hover);
  }

  .lang-row.selected {
    background-color: var(--surface-selected-green);
  }

  .lang-row.selected:hover {
    background-color: var(--surface-selected-green-hover);
  }

  .lang-row-main {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
  }

  .lang-tick {
    width: 1.15rem;
    height: 1.15rem;
    border-radius: 4px;
    border: 1px solid var(--tick-border);
    background-color: var(--bg);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .lang-tick.checked {
    border-color: var(--tick-checked-border);
    background-color: var(--tick-checked-bg);
    color: #ffffff;
  }

  .empty-lang {
    padding: 0.85rem;
    margin: 0;
  }

  .result-tag-row {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    flex-wrap: wrap;
  }

  .snippets {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .snippet-block {
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.75rem 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }

  .snippet-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.88rem;
  }

  .snippet-code {
    margin: 0;
    overflow-x: auto;
    font-size: 0.86rem;
    color: var(--text-soft);
  }

  .quiz-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
  }

  .quiz-nav-left {
    display: flex;
    gap: 0.6rem;
  }

  .btn-sm {
    padding: 0.25rem 0.6rem;
    font-size: 0.82rem;
  }

  .btn-primary {
    background-color: var(--btn-primary-bg);
    border-color: var(--btn-primary-border);
    color: var(--btn-primary-text);
  }

  .btn-primary:hover:not(:disabled) {
    background-color: var(--btn-primary-hover);
  }

  .btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
</style>
