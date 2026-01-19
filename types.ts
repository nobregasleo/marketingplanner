
export type Status = 'A fazer' | 'Em criação' | 'Em revisão' | 'Aprovado' | 'Publicado';

export interface Campaign {
  id: string;
  product: string;
  name: string;
  objective: 'MQL' | 'SQL' | 'Adoção' | 'Retenção';
  startDate: string;
  endDate: string;
  audience: string;
  valueProp: string;
  contentPillars: string[];
  mainAsset: string;
  channels: string[];
  kpiPrimary: string;
  kpiTargets: Record<string, string | number>;
  risks: string;
  status: 'Planejada' | 'Em Andamento' | 'Concluída';
  color: string;
}

export interface Task {
  id: string;
  campaignId: string;
  product: string;
  type: 'post' | 'email' | 'artigo' | 'banner' | 'LP' | 'enablement';
  channel: string;
  title: string;
  date: string;
  objective: string;
  owner: string;
  dependencies: string[];
  status: Status;
}

export interface Product {
  id: string;
  name: string;
  q1Objective: string;
  keyMessages: string[];
  notes: string;
}

export interface KPI {
  id: string;
  name: string;
  target: number;
  result: number;
  variation: number;
  unit: string;
  notes: string;
}

export interface ContentAsset {
  id: string;
  type: string;
  title: string;
  link: string;
  channel: string;
  product: string;
  campaignId: string;
}
