import { Question, IncomeRange, Occupation, FinancialPhrase } from './types';

export const OCCUPATIONS: Occupation[] = [
  'Funcionário público',
  'Funcionário empresa privada',
  'Aposentado',
  'Empresário',
  'Profissional liberal',
  'Desempregado'
];

export const INCOME_RANGES: IncomeRange[] = [
  '0 a R$ 3 mil',
  'R$ 3 mil a R$ 5 mil',
  'R$ 5 mil a R$ 10 mil',
  'R$ 10 mil a R$ 20 mil',
  'Acima de R$ 20 mil'
];

export const PHRASES: FinancialPhrase[] = [
  'Estou sobrevivendo, todos os meses deixo de pagar varias contas...',
  'Estou vivendo no rotativo e no cheque especial...',
  'Estou no limite, não sobra nada mas também não falta....',
  'Estou apertado, mas tenho conseguido guardar um pouquinho...',
  'Estou bem, tenho uma reserva e todos os meses sobra bastante dinheiro ...'
];

// 15 Questions designed to measure financial emotional intelligence
// Based on the profiles: Balanced, Sensitive, Impulsive, Anxious/Avoidant
export const QUESTIONS: Question[] = [
  { id: 1, text: "Eu costumo planejar meus gastos mensais com antecedência e sigo o planejado.", inverted: false },
  { id: 2, text: "Quando estou triste ou ansioso, sinto uma vontade incontrolável de comprar algo.", inverted: true },
  { id: 3, text: "Frequentemente compro coisas por impulso e me arrependo depois.", inverted: true },
  { id: 4, text: "Evito olhar meu extrato bancário por medo do que vou encontrar.", inverted: true },
  { id: 5, text: "Tenho clareza de para onde vai cada centavo do meu dinheiro.", inverted: false },
  { id: 6, text: "Sinto que o dinheiro 'queima' na minha mão; preciso gastá-lo logo.", inverted: true },
  { id: 7, text: "Consigo dizer 'não' para mim mesmo quando desejo algo que está fora do orçamento.", inverted: false },
  { id: 8, text: "Minhas emoções oscilam muito dependendo de quanto dinheiro tenho na conta.", inverted: true },
  { id: 9, text: "Prefiro não pensar no futuro financeiro e viver apenas o hoje.", inverted: true },
  { id: 10, text: "Tenho uma reserva de emergência que me traz tranquilidade.", inverted: false },
  { id: 11, text: "Muitas vezes escondo minhas compras ou gastos da minha família/cônjuge.", inverted: true },
  { id: 12, text: "Sinto muita culpa depois de gastar dinheiro, mesmo com coisas necessárias.", inverted: true },
  { id: 13, text: "Consigo conversar sobre dinheiro com naturalidade, sem brigar ou me estressar.", inverted: false },
  { id: 14, text: "Acredito que o dinheiro é uma ferramenta de liberdade, não uma fonte de prisão.", inverted: false },
  { id: 15, text: "Deixo contas vencerem mesmo tendo dinheiro, por desorganização ou bloqueio emocional.", inverted: true }
];

export const PROFILES = {
  BALANCED: {
    name: "Equilibrado",
    description: "Você possui uma relação saudável com o dinheiro. Suas decisões são majoritariamente racionais e você consegue planejar o futuro sem deixar de viver o presente. O desafio é manter a constância e buscar a multiplicação patrimonial.",
    min: 61,
    max: 75
  },
  SENSITIVE: {
    name: "Emocionalmente Sensível",
    description: "Suas finanças são um reflexo direto do seu estado de humor. Quando está bem, organiza; quando está mal, descompensa. O dinheiro é visto como uma extensão do afeto ou da autoestima, o que gera oscilações perigosas.",
    min: 46,
    max: 60
  },
  IMPULSIVE: {
    name: "Impulsivo",
    description: "O desejo de gratificação imediata domina suas escolhas. Você tende a agir primeiro e pensar depois, o que gera ciclos de euforia na compra seguidos de culpa e endividamento. A dificuldade está em tolerar a frustração do 'não'.",
    min: 31,
    max: 45
  },
  ANXIOUS: {
    name: "Ansioso e Evitativo",
    description: "O dinheiro é fonte de medo e estresse para você. Sua estratégia de defesa é evitar o problema: não olhar a conta, não abrir faturas. Essa negação gera uma bola de neve que aumenta a ansiedade, criando um ciclo paralisante.",
    min: 0, // Covers 15-30 technically, but catch-all for low scores
    max: 30
  }
};