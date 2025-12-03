import React from 'react';
import { TestResult } from '../types';

interface ResultDisqualifiedProps {
  result: TestResult;
}

export const ResultDisqualified: React.FC<ResultDisqualifiedProps> = ({ result }) => {
  return (
    <div className="min-h-screen bg-panther-bg flex flex-col items-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden mt-10">
        <div className="bg-gray-100 p-8 text-center border-b border-gray-200">
          <p className="text-panther-light uppercase text-sm font-bold tracking-wider mb-2">Resultado do Teste</p>
          <h1 className="text-3xl font-serif font-bold text-panther-blue">{result.profileName}</h1>
          <div className="mt-4 inline-block bg-white px-4 py-1 rounded-full text-panther-blue font-mono font-bold border border-panther-blue/20">
            Pontuação: {result.score} / 75
          </div>
        </div>
        
        <div className="p-8 md:p-12">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Sobre o seu perfil:</h3>
          <p className="text-gray-600 leading-relaxed text-lg">
            {result.profileDescription}
          </p>
          
          <hr className="my-8 border-gray-100" />
          
          <p className="text-sm text-gray-400 text-center">
            Agradecemos por participar do nosso mapeamento de perfil emocional financeiro.
          </p>
        </div>
      </div>
      
      <footer className="mt-12 text-gray-400 text-sm">
        &copy; Panther Consultoria
      </footer>
    </div>
  );
};