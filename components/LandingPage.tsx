import React, { useState } from 'react';
import { Lead } from '../types';
import { OCCUPATIONS, INCOME_RANGES, PHRASES } from '../constants';
import { Button } from './ui/Button';
import { ShieldCheck, TrendingUp, Lock } from 'lucide-react';

interface LandingPageProps {
  onSubmit: (lead: Lead) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<Lead>({
    name: '',
    whatsapp: '',
    occupation: '',
    jobTitle: '',
    income: '',
    city: '',
    phrase: '',
    pain: '',
    willingToInvest: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.occupation || !formData.income || !formData.phrase || !formData.willingToInvest) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Left Side: Copy & Branding */}
      <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-panther-blue relative overflow-hidden text-white">
        
        {/* Background Decorative Elements (Clean Blue, no grid lines) */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-panther-light opacity-10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-900 opacity-20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 max-w-xl mx-auto md:mx-0 h-full flex flex-col justify-center">
          <div className="mb-8">
            {/* Logo Image - Exact rendering without filters */}
            <img 
                src="/logo_panther.png" 
                alt="Panther Consultoria" 
                className="h-16 md:h-24 w-auto object-contain"
                onError={(e) => {
                    // Fallback if image fails
                    e.currentTarget.style.display = 'none';
                }} 
            />
            {/* Fallback text logo if image doesn't load immediately and is hidden */}
            <div className="hidden">
                <h1 className="text-4xl font-sans font-bold tracking-[0.2em] mt-2">PANTHER</h1>
                <p className="text-xs tracking-[0.3em] font-light mt-1">INTELIGÊNCIA EMOCIONAL FINANCEIRA</p>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
            Descubra seu <br />
            <span className="text-white font-extrabold">Perfil Emocional Financeiro</span>
          </h1>
          
          <p className="text-blue-100 text-lg mb-8 leading-relaxed">
            Você ganha bem, mas o dinheiro parece desaparecer? Entenda quais padrões emocionais invisíveis estão sabotando sua prosperidade financeira.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-blue-50">
              <TrendingUp className="text-panther-light" />
              <span>Diagnóstico preciso em menos de 3 minutos</span>
            </div>
            <div className="flex items-center space-x-3 text-blue-50">
              <ShieldCheck className="text-panther-light" />
              <span>Metodologia baseada em comportamento financeiro</span>
            </div>
            <div className="flex items-center space-x-3 text-blue-50">
              <Lock className="text-panther-light" />
              <span>100% Seguro e Sigiloso</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="w-full md:w-1/2 bg-white text-panther-slate p-6 md:p-12 lg:p-16 overflow-y-auto">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-serif font-bold mb-2 text-panther-blue">Iniciar Avaliação</h2>
          <p className="text-gray-500 mb-8 text-sm">Preencha seus dados para liberar o teste gratuitamente.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Nome Completo</label>
              <input required name="name" type="text" value={formData.name} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-panther-blue focus:border-transparent outline-none" placeholder="Seu nome" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">WhatsApp</label>
              <input required name="whatsapp" type="tel" value={formData.whatsapp} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-panther-blue focus:border-transparent outline-none" placeholder="(00) 00000-0000" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Ocupação</label>
                <select required name="occupation" value={formData.occupation} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-panther-blue outline-none bg-white">
                  <option value="">Selecione...</option>
                  {OCCUPATIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Cargo Atual</label>
                <input required name="jobTitle" type="text" value={formData.jobTitle} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-panther-blue outline-none" placeholder="Ex: Diretor, Analista..." />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Renda Mensal Atual</label>
              <select required name="income" value={formData.income} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-panther-blue outline-none bg-white">
                <option value="">Selecione sua faixa de renda...</option>
                {INCOME_RANGES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Cidade/UF</label>
              <input required name="city" type="text" value={formData.city} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-panther-blue outline-none" placeholder="Ex: São Paulo - SP" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Frase que mais define seu momento</label>
              <select required name="phrase" value={formData.phrase} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-panther-blue outline-none bg-white text-sm">
                <option value="">Selecione a que melhor se encaixa...</option>
                {PHRASES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Qual é a sua maior dor financeira hoje?</label>
              <textarea required name="pain" value={formData.pain} onChange={handleChange} rows={2} className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-panther-blue outline-none" placeholder="Descreva brevemente..." />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Você está disposto a investir para curar suas emoções financeiras?</label>
              <div className="flex space-x-4 mt-1">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="radio" name="willingToInvest" value="Sim" onChange={handleChange} checked={formData.willingToInvest === 'Sim'} className="text-panther-blue focus:ring-panther-blue" />
                  <span>Sim</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="radio" name="willingToInvest" value="Não" onChange={handleChange} checked={formData.willingToInvest === 'Não'} className="text-panther-blue focus:ring-panther-blue" />
                  <span>Não</span>
                </label>
              </div>
            </div>

            <Button type="submit" fullWidth className="mt-6">
              Acessar Teste Oficial &rarr;
            </Button>
            
            <p className="text-xs text-center text-gray-400 mt-4">
              Ao continuar, você concorda com o processamento dos seus dados pela Panther Consultoria.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};