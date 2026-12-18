import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { defineAsyncComponent } from 'vue'
import Layout from './Layout.vue'
import './custom.css'

import AffiliateCta from './components/AffiliateCta.vue'
import GuangsuyunObservatory from './components/GuangsuyunObservatory.vue'
import BrandObservatory from './components/BrandObservatory.vue'

// Code-split heavy data-backed directory & decision workbench components so each route loads only what it needs
const SiteHero = defineAsyncComponent(() => import('./components/SiteHero.vue'))
const ObservatoryEvidence = defineAsyncComponent(() => import('./components/ObservatoryEvidence.vue'))
const BrandDirectory = defineAsyncComponent(() => import('./components/BrandDirectory.vue'))
const PlanMatcher = defineAsyncComponent(() => import('./components/PlanMatcher.vue'))
const BrandCompare = defineAsyncComponent(() => import('./components/BrandCompare.vue'))
const TrafficCalculator = defineAsyncComponent(() => import('./components/TrafficCalculator.vue'))
const PriceTableExplorer = defineAsyncComponent(() => import('./components/PriceTableExplorer.vue'))
const ClientDirectory = defineAsyncComponent(() => import('./components/ClientDirectory.vue'))
const AiDirectory = defineAsyncComponent(() => import('./components/AiDirectory.vue'))
const ShortDramaStudio = defineAsyncComponent(() => import('./components/ShortDramaStudio.vue'))
const ResourceDirectory = defineAsyncComponent(() => import('./components/ResourceDirectory.vue'))
const PagefindSearch = defineAsyncComponent(() => import('./components/PagefindSearch.vue'))

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('SiteHero', SiteHero)
    app.component('AffiliateCta', AffiliateCta)
    app.component('ObservatoryEvidence', ObservatoryEvidence)
    app.component('GuangsuyunObservatory', GuangsuyunObservatory)
    app.component('BrandObservatory', BrandObservatory)
    app.component('BrandDirectory', BrandDirectory)
    app.component('PlanMatcher', PlanMatcher)
    app.component('BrandCompare', BrandCompare)
    app.component('TrafficCalculator', TrafficCalculator)
    app.component('PriceTableExplorer', PriceTableExplorer)
    app.component('ClientDirectory', ClientDirectory)
    app.component('AiDirectory', AiDirectory)
    app.component('ShortDramaStudio', ShortDramaStudio)
    app.component('ResourceDirectory', ResourceDirectory)
    app.component('PagefindSearch', PagefindSearch)
  },
} satisfies Theme
