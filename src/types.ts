import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type SkinType = 'oily' | 'dry' | 'combination' | 'sensitive';
export type AcneSeverity = 'mild' | 'moderate' | 'severe';
export type Theme = 'blue' | 'black' | 'white';

export interface UserProfile {
  name: string;
  skinType: SkinType;
  severity: AcneSeverity;
  startDate: string; // ISO string
  theme: Theme;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  morningDone: boolean;
  eveningDone: boolean;
  skinRating?: number; // 1-5
}

export const WEEKLY_ROUTINE = {
  oily: [
    { day: 'Segunda', task: 'Esfoliação química (BHA/Ácido Salicílico)' },
    { day: 'Quarta', task: 'Máscara de argila detox' },
    { day: 'Sexta', task: 'Esfoliação química leve' },
    { day: 'Domingo', task: 'Hidratação profunda e descanso' }
  ],
  dry: [
    { day: 'Terça', task: 'Máscara nutritiva de mel ou óleos' },
    { day: 'Quinta', task: 'Esfoliação enzimática suave' },
    { day: 'Sábado', task: 'Máscara noturna (Sleeping mask)' },
    { day: 'Domingo', task: 'Massagem facial relaxante' }
  ],
  combination: [
    { day: 'Segunda', task: 'Esfoliação na zona T' },
    { day: 'Quarta', task: 'Máscara de argila apenas na zona T' },
    { day: 'Sexta', task: 'Sérum antioxidante potente' },
    { day: 'Domingo', task: 'Hidratação equilibrante' }
  ],
  sensitive: [
    { day: 'Quarta', task: 'Máscara de aveia calmante' },
    { day: 'Sábado', task: 'Compressa de chá de camomila frio' },
    { day: 'Domingo', task: 'Reparação intensiva da barreira' }
  ]
};

export const PRODUCT_RECOMMENDATIONS = {
  oily: [
    { category: 'Limpador', name: 'Effaclar Concentrado ou Actine' },
    { category: 'Tratamento', name: 'Epiduo ou Azelan' },
    { category: 'Protetor', name: 'Anthelios Airlicium ou Minesol' }
  ],
  dry: [
    { category: 'Limpador', name: 'CeraVe Limpeza Hidratante' },
    { category: 'Sérum', name: 'Mineral 89 ou Hyalu B5' },
    { category: 'Creme', name: 'Cetaphil Creme ou Nutrel' }
  ],
  combination: [
    { category: 'Limpador', name: 'Bioderma Sébium Gel Moussant' },
    { category: 'Hidratante', name: 'Hydro Boost Water Gel' },
    { category: 'Protetor', name: 'Bioré Aqua Rich' }
  ],
  sensitive: [
    { category: 'Limpador', name: 'Cetaphil Loção de Limpeza' },
    { category: 'Calmante', name: 'Cicaplast Baume B5' },
    { category: 'Protetor', name: 'Eucerin Sun Sensitive' }
  ]
};

export const SKIN_CARE_METHODS = {
  oily: {
    morning: [
      'Limpador suave com ácido salicílico',
      'Tônico adstringente sem álcool',
      'Hidratante em gel oil-free',
      'Protetor solar toque seco'
    ],
    evening: [
      'Limpeza dupla (Cleansing oil + Gel de limpeza)',
      'Tratamento localizado (Peróxido de benzoíla ou Adapaleno)',
      'Hidratante leve de reparação'
    ]
  },
  dry: {
    morning: [
      'Limpador cremoso hidratante',
      'Sérum de Ácido Hialurônico',
      'Hidratante rico em ceramidas',
      'Protetor solar hidratante'
    ],
    evening: [
      'Limpador suave',
      'Óleo facial nutritivo',
      'Creme de tratamento noturno',
      'Hidratante oclusivo'
    ]
  },
  combination: {
    morning: [
      'Gel de limpeza equilibrante',
      'Hidratante leve na zona T',
      'Creme hidratante nas bochechas',
      'Protetor solar fluido'
    ],
    evening: [
      'Limpador suave',
      'Tratamento focado em áreas com acne',
      'Hidratante reparador'
    ]
  },
  sensitive: {
    morning: [
      'Limpador syndet (sem sabão)',
      'Água termal calmante',
      'Hidratante hipoalergênico',
      'Protetor solar mineral'
    ],
    evening: [
      'Limpador ultra suave',
      'Sérum calmante (Niacinamida)',
      'Creme barreira protetora'
    ]
  }
};
