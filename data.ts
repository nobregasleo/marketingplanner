
import { Campaign, Task, Product, KPI } from './types';

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    product: 'Cloud Manager',
    name: 'Migração Sem Medo',
    objective: 'MQL',
    startDate: '2024-01-01',
    endDate: '2024-02-15',
    audience: 'CTOs de Médias Empresas',
    valueProp: 'Migre sua infra para nuvem em 48h com suporte total.',
    contentPillars: ['Segurança', 'Agilidade', 'Custos'],
    mainAsset: 'Ebook: O Guia Definitivo da Migração',
    channels: ['Social', 'Email', 'Ads'],
    kpiPrimary: 'MQLs',
    kpiTargets: { MQL: 250 },
    risks: 'Dependência de time técnico para demos.',
    status: 'Em Andamento',
    color: '#3B82F6' // Azul (Aquisição)
  },
  {
    id: 'c2',
    product: 'App Analytics',
    name: 'Feature New Dashboard',
    objective: 'Adoção',
    startDate: '2024-02-01',
    endDate: '2024-03-31',
    audience: 'Usuários Atuais',
    valueProp: 'Visualize seus dados 3x mais rápido.',
    contentPillars: ['Velocidade', 'Simplicidade', 'Insights'],
    mainAsset: 'Webinar de Lançamento',
    channels: ['Email', 'In-App'],
    kpiPrimary: 'Taxa de Adoção',
    kpiTargets: { Adoção: '40%' },
    risks: 'Bugs de última hora no front-end.',
    status: 'Planejada',
    color: '#10B981' // Verde (Adoção)
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Cloud Manager',
    q1Objective: 'Dominar o mercado de médias empresas no Brasil.',
    keyMessages: ['Robustez', 'Suporte local', 'Preço em Real'],
    notes: 'Focar em cases de sucesso locais.'
  },
  {
    id: 'p2',
    name: 'App Analytics',
    q1Objective: 'Reduzir churn técnico em 15%.',
    keyMessages: ['Decisões baseadas em dados', 'Integração fácil'],
    notes: 'Priorizar o novo dashboard de performance.'
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    campaignId: 'c1',
    product: 'Cloud Manager',
    type: 'post',
    channel: 'LinkedIn',
    title: 'Anúncio Ebook Migração',
    date: '2024-01-10',
    objective: 'Tráfego LP',
    owner: 'Lucas Silva',
    dependencies: ['Design Ebook'],
    status: 'Publicado'
  },
  {
    id: 't2',
    campaignId: 'c1',
    product: 'Cloud Manager',
    type: 'email',
    channel: 'Newsletter',
    title: 'Nurture Stream #1',
    date: '2024-01-15',
    objective: 'MQL',
    owner: 'Ana Paula',
    dependencies: [],
    status: 'Em criação'
  },
  {
    id: 't3',
    campaignId: 'c2',
    product: 'App Analytics',
    type: 'banner',
    channel: 'In-App',
    title: 'Promoção Dashboard Beta',
    date: '2024-02-05',
    objective: 'Adoção',
    owner: 'Carlos Eduardo',
    dependencies: ['Dev Deploy'],
    status: 'A fazer'
  }
];

export const INITIAL_KPIS: KPI[] = [
  {
    id: 'k1',
    name: 'MQLs Gerados',
    target: 1000,
    result: 450,
    variation: 12,
    unit: '',
    notes: 'Crescimento constante via Ads.'
  },
  {
    id: 'k2',
    name: 'CTR Médio Email',
    target: 3.5,
    result: 2.8,
    variation: -2,
    unit: '%',
    notes: 'Ajustar segmentação das listas.'
  },
  {
    id: 'k3',
    name: 'Churn Rate',
    target: 2.0,
    result: 1.8,
    variation: -5,
    unit: '%',
    notes: 'Excelente performance da retenção.'
  }
];
