<script setup lang="ts">
/**
 * "Our AI approach": the AI operating system method (Align, Prove, Extend,
 * plus the Rewire management track). Copy: content/<locale>/pages/ai-approach.yml.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const { data: page } = await usePageContent('ai-approach')

if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

usePageSeo({ title: () => page.value?.title, description: () => page.value?.description })

const brain = computed(() => findSection(page.value, 'brain'))
const principle = computed(() => findSection(page.value, 'principle'))
const phasesIntro = computed(() => findSection(page.value, 'phases'))
const buildPhases = computed(() =>
  ['phase-align', 'phase-prove', 'phase-extend']
    .map(id => findSection(page.value, id))
    .filter(section => !!section),
)
const rewire = computed(() => findSection(page.value, 'phase-rewire'))
const compounding = computed(() => findSection(page.value, 'compounding'))
const start = computed(() => findSection(page.value, 'start'))
const cta = computed(() => findSection(page.value, 'cta'))

/** Hero title split around the highlighted words, so they can wear the gradient in place. */
const heroTitle = computed(() => {
  const title = page.value?.hero.title ?? ''
  const highlight = page.value?.hero.highlight
  const at = highlight ? title.indexOf(highlight) : -1
  if (!highlight || at < 0) return { before: title, highlight: '', after: '' }
  return { before: title.slice(0, at), highlight, after: title.slice(at + highlight.length) }
})

/** Illustrative bar heights for "value compounds" (percent of chart height). */
const bars = [22, 40, 58, 78, 100]
</script>

<template>
  <div v-if="page">
    <!-- Hero with the "second brain" visual -->
    <section class="page-hero aios-hero">
      <div class="container aios-hero__grid">
        <div>
          <nav
            class="breadcrumbs"
            :aria-label="t('a11y.breadcrumbs')"
          >
            <NuxtLink :to="localePath('/')">
              {{ t('nav.home') }}
            </NuxtLink>
            <span
              class="breadcrumbs__sep"
              aria-hidden="true"
            >/</span>
            <span aria-current="page">{{ t('nav.aiApproach') }}</span>
          </nav>
          <p
            v-if="page.hero.eyebrow"
            class="eyebrow"
          >
            {{ page.hero.eyebrow }}
          </p>
          <h1 class="page-hero__title aios-hero__title">
            {{ heroTitle.before }}<span
              v-if="heroTitle.highlight"
              class="text-gradient"
            >{{ heroTitle.highlight }}</span>{{ heroTitle.after }}
          </h1>
          <p
            v-if="page.hero.lead"
            class="page-hero__lead"
          >
            {{ page.hero.lead }}
          </p>
          <div class="cluster aios-hero__actions">
            <UiButton
              v-if="page.hero.primaryCta"
              :to="page.hero.primaryCta.to"
              variant="primary"
              size="lg"
              icon="lucide:arrow-right"
            >
              {{ page.hero.primaryCta.label }}
            </UiButton>
            <a
              v-if="page.hero.secondaryCta"
              :href="page.hero.secondaryCta.to"
              class="btn btn--ghost btn--lg"
            >
              {{ page.hero.secondaryCta.label }}
            </a>
          </div>
        </div>

        <figure
          v-if="brain"
          class="aios-brain"
          :aria-label="brain.title"
        >
          <span
            class="aios-brain__ring aios-brain__ring--outer"
            aria-hidden="true"
          />
          <span
            class="aios-brain__ring aios-brain__ring--inner"
            aria-hidden="true"
          />
          <span class="aios-brain__core">{{ brain.title }}</span>
          <ul
            class="aios-brain__nodes"
            role="list"
          >
            <li
              v-for="(node, i) in brain.items"
              :key="node.title"
              class="aios-brain__node"
              :class="`aios-brain__node--${i + 1}`"
            >
              {{ node.title }}
            </li>
          </ul>
        </figure>
      </div>
    </section>

    <!-- Guiding principle -->
    <section
      v-if="principle"
      class="aios-principle"
    >
      <div class="container">
        <div
          v-reveal
          class="aios-principle__box"
        >
          <div>
            <p
              v-if="principle.eyebrow"
              class="eyebrow"
            >
              {{ principle.eyebrow }}
            </p>
            <h2 class="aios-principle__title">
              {{ principle.title }}
            </h2>
          </div>
          <p class="aios-principle__text">
            {{ principle.text }}
          </p>
        </div>
      </div>
    </section>

    <!-- Phases timeline -->
    <section
      v-if="phasesIntro"
      id="phases"
      class="section section--spaced"
    >
      <div class="container">
        <UiSectionHeader
          :eyebrow="phasesIntro.eyebrow"
          :title="phasesIntro.title"
          :lead="phasesIntro.lead"
        />
        <ol
          class="aios-timeline"
          role="list"
        >
          <li
            v-for="(phase, i) in buildPhases"
            :key="phase.id"
            v-reveal="i * 100"
            class="aios-phase"
            :class="`aios-phase--${i + 1}`"
          >
            <span
              class="aios-phase__when"
              aria-hidden="true"
            >{{ phase.eyebrow }}</span>
            <span
              class="aios-phase__dot"
              aria-hidden="true"
            />
            <div class="aios-phase__card">
              <p class="aios-phase__index">
                {{ t('aiApproach.phase', { n: i + 1 }) }}
              </p>
              <h3 class="aios-phase__title">
                {{ phase.title }}
              </h3>
              <p class="aios-phase__duration">
                {{ phase.eyebrow }}
              </p>
              <ul
                class="aios-phase__list"
                role="list"
              >
                <li
                  v-for="item in phase.items"
                  :key="item.title"
                >
                  {{ item.title }}
                </li>
              </ul>
              <p
                v-if="phase.text"
                class="aios-phase__output"
              >
                <strong>{{ t('aiApproach.output') }}</strong> {{ phase.text }}
              </p>
            </div>
          </li>
        </ol>

        <div
          v-if="rewire"
          v-reveal
          class="aios-rewire"
        >
          <p
            class="aios-rewire__label"
            aria-hidden="true"
          >
            {{ rewire.eyebrow }}
          </p>
          <div class="aios-rewire__band">
            <div>
              <p class="aios-rewire__index">
                {{ t('aiApproach.phase', { n: 4 }) }}
                <span class="sr-only">· {{ rewire.eyebrow }}</span>
              </p>
              <h3 class="aios-rewire__title">
                {{ rewire.title }}
              </h3>
            </div>
            <div
              v-for="item in rewire.items"
              :key="item.title"
              class="aios-rewire__item"
            >
              <h4 class="aios-rewire__item-title">
                {{ item.title }}
              </h4>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why it pays off -->
    <section
      v-if="compounding"
      class="section"
    >
      <div class="container aios-compound">
        <div>
          <UiSectionHeader
            :eyebrow="compounding.eyebrow"
            :title="compounding.title"
            :lead="compounding.lead"
          />
          <ul
            class="aios-compare"
            role="list"
          >
            <li
              v-for="(item, i) in compounding.items"
              :key="item.title"
              v-reveal="i * 80"
              class="aios-compare__item"
              :class="{ 'aios-compare__item--us': i === (compounding.items?.length ?? 0) - 1 }"
            >
              <h3 class="aios-compare__title">
                {{ item.title }}
              </h3>
              <p>{{ item.text }}</p>
            </li>
          </ul>
        </div>
        <figure
          v-reveal
          class="aios-chart"
        >
          <div
            class="aios-chart__bars"
            aria-hidden="true"
          >
            <span
              v-for="(height, i) in bars"
              :key="i"
              class="aios-chart__bar"
              :style="{ blockSize: `${height}%` }"
            >
              <span class="aios-chart__value">{{ i + 1 }}</span>
              <span class="aios-chart__label">{{ t('aiApproach.area', { n: i + 1 }) }}</span>
            </span>
          </div>
          <figcaption class="aios-chart__caption">
            {{ compounding.text }}
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- Start small, then scale -->
    <section
      v-if="start?.items?.length"
      class="section"
    >
      <div class="container">
        <UiSectionHeader
          :eyebrow="start.eyebrow"
          :title="start.title"
        />
        <ol
          class="aios-path"
          role="list"
        >
          <li
            v-for="(step, i) in start.items"
            :key="step.title"
            v-reveal="i * 100"
            class="aios-path__step"
            :class="{ 'aios-path__step--highlight': i === 1 }"
          >
            <span
              class="aios-path__index text-gradient"
              aria-hidden="true"
            >0{{ i + 1 }}</span>
            <h3 class="aios-path__title">
              {{ step.title }}
            </h3>
            <p>{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <UiCtaBanner
      :title="cta?.title"
      :text="cta?.text"
      :label="cta?.cta?.label"
      :to="cta?.cta?.to"
    />
  </div>
</template>
