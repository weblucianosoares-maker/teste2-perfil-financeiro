export type Occupation = 
  | 'Funcionário público'
  | 'Funcionário empresa privada'
  | 'Aposentado'
  | 'Empresário'
  | 'Profissional liberal'
  | 'Desempregado' // Added for logic handling as per rules
  | '';

export type IncomeRange = 
  | '0 a R$ 3 mil'
  | 'R$ 3 mil a R$ 5 mil'
  | 'R$ 5 mil a R$ 10 mil'
  | 'R$ 10 mil a R$ 20 mil'
  | 'Acima de R$ 20 mil'
  | '';

export type FinancialPhrase = 
  | 'Estou sobrevivendo, todos os meses deixo de pagar varias contas...'
  | 'Estou vivendo no rotativo e no cheque especial...'
  | 'Estou apertado, mas tenho conseguido guardar um pouquinho...'
  | 'Estou no limite, não sobra nada mas também não falta....'
  | 'Estou bem, tenho uma reserva e todos os meses sobra bastante dinheiro ...'
  | '';

export interface Lead {
  name: string;
  whatsapp: string;
  occupation: Occupation;
  jobTitle: string;
  income: IncomeRange;
  city: string;
  phrase: FinancialPhrase;
  pain: string;
  willingToInvest: 'Sim' | 'Não' | '';
}

export interface Question {
  id: number;
  text: string;
  inverted: boolean; // If true, 5 = 1 point, 1 = 5 points
}

export interface TestResult {
  score: number;
  profileName: string;
  profileDescription: string;
  isQualified: boolean;
  date: string;
}

export type AppStep = 'landing' | 'assessment' | 'processing' | 'result';