import React from 'react';
import { TestResult, Lead } from '../types';
import { Button } from './ui/Button';
import { Star, Check, ArrowRight, Lock } from 'lucide-react';

interface ResultQualifiedProps {
  result: TestResult;
  lead: Lead;
}

export const ResultQualified: React.FC<ResultQualifiedProps> = ({ result, lead }) => {
  const firstName = lead.name.split(' ')[0];
  const whatsAppLink = `https://wa.me/55${lead.whatsapp.replace(/\D/g, '')}?text=Olá, fiz o teste Panther e meu resultado foi ${result.profileName}. Gostaria de saber mais sobre a Sessão de Alinhamento.`;

  return (
    <div className="bg-white text-gray-800">
      
      {/* SECTION 1: HEADER & RESULT */}
      <header className="bg-panther-blue text-white pt-20 pb-24 px-6 text-center relative overflow-hidden">
        {/* Soft Background Blur instead of lines */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-panther-light opacity-10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="text-panther-light uppercase tracking-widest font-semibold mb-4">Diagnóstico Concluído</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Seu Perfil: <span className="text-white font-extrabold">{result.profileName}</span>
          </h1>
          <div className="text-6xl font-bold text-white/10 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
            {result.score}/75
          </div>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed border-l-4 border-panther-light pl-6 text-left bg-blue-900/30 p-6 rounded-r-lg">
            {result.profileDescription}
          </p>
        </div>
      </header>

      {/* SECTION 2: SALES COPY START */}
      <section className="py-16 px-6 max-w-3xl mx-auto">
        {/* DOBRA 1 */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-panther-blue mb-6">
            Você descobriu seu Perfil Emocional Financeiro. <br/>Agora é hora de descobrir como virar esse jogo.
          </h2>
          <p className="text-lg mb-4 text-gray-600">
            Você ganha acima da média, trabalha duro, produz, entrega resultado — mas suas finanças continuam presas num padrão que não faz sentido para o seu nível profissional.
          </p>
          <p className="text-lg mb-4 font-semibold text-panther-blue">
            E aqui vai a verdade que quase ninguém fala:
          </p>
          <div className="bg-blue-50 border-l-4 border-panther-blue p-4 mb-6 italic text-gray-700">
            Não é falta de renda.<br/>
            É falta de clareza emocional.
          </div>
          <p className="text-lg mb-6 text-gray-600">
            Você acabou de responder um teste que revela, com precisão cirúrgica, como suas emoções moldam suas decisões com dinheiro — mesmo quando você acredita que é racional.
          </p>
          <p className="text-lg mb-8 font-bold text-panther-blue">
            Esse padrão pode ser ajustado. E quando ele muda, TODO o resto muda junto.
          </p>
          <a href={whatsAppLink} target="_blank" rel="noreferrer">
            <Button className="w-full md:w-auto px-12 py-4 text-xl shadow-2xl shadow-blue-500/30 animate-pulse">
              Quero desbloquear meu padrão emocional
            </Button>
          </a>
        </div>

        {/* DOBRA 2 */}
        <div className="mb-16 bg-gray-50 p-8 md:p-12 rounded-2xl shadow-inner border border-gray-100">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-panther-blue mb-6">
            A Grande Promessa
          </h2>
          <p className="text-lg mb-4 text-gray-600">
            Você pode reorganizar sua vida financeira sem ganhar 1 real a mais — apenas mudando o padrão emocional que sabota suas decisões.
          </p>
          <p className="text-lg mb-4 text-gray-600">
            O que está travando sua evolução não está no extrato bancário. Está nos gatilhos emocionais que definem como você gasta, como você guarda, como você decide.
          </p>
          <div className="my-8 text-center">
            <p className="text-xl font-serif font-bold text-panther-blue">Pessoas de alta renda têm problemas financeiros sofisticados.</p>
            <p className="text-panther-light font-medium mt-2">E problemas sofisticados exigem soluções sofisticadas.</p>
          </div>
          <ul className="space-y-3 mb-8 text-gray-600">
            <li className="flex items-center"><span className="text-red-500 mr-2">✕</span> Planilha não resolve.</li>
            <li className="flex items-center"><span className="text-red-500 mr-2">✕</span> Cortar cafezinho não resolve.</li>
            <li className="flex items-center"><span className="text-red-500 mr-2">✕</span> “Fazer renda extra” não resolve.</li>
          </ul>
          <p className="text-lg mb-8 text-gray-700">
            O que resolve é desmontar o padrão emocional que te leva a repetir o mesmo ciclo — mês após mês — mesmo sabendo exatamente “o que deveria fazer”.
            Na <strong>Sessão de Alinhamento Emocional Financeiro</strong>, você vai finalmente entender O PORQUÊ do padrão, e O COMO sair dele.
          </p>
          <a href={whatsAppLink} target="_blank" rel="noreferrer">
            <Button variant="outline" fullWidth className="text-lg">
              Quero minha Sessão de Alinhamento
            </Button>
          </a>
        </div>

        {/* DOBRA 3: DIAGNOSTICO */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-panther-blue mb-8 text-center">
            O que você vai destravar na Sessão
          </h2>
          <div className="space-y-6">
            {[
              { title: "Seu padrão emocional financeiro atual", desc: "Com base no teste que você acabou de fazer, você terá uma análise objetiva do que realmente está guiando suas escolhas." },
              { title: "Identificação dos gatilhos emocionais", desc: "As emoções que te levam ao impulso, ao medo, à paralisia, ao excesso de controle ou à fuga do dinheiro." },
              { title: "A raiz do problema", desc: "A causa emocional por trás do comportamento financeiro repetitivo." },
              { title: "Estratégia prática", desc: "Um plano de ação emocional + financeiro que você começa a aplicar na mesma semana." },
              { title: "Seu mapa de libertação", desc: "Um plano de 3 passos para reorganizar sua vida financeira sem sofrimento." }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start">
                <div className="bg-panther-light/20 p-2 rounded-full mr-4 mt-1 text-panther-blue">
                  <Check size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-panther-blue">{item.title}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <a href={whatsAppLink} target="_blank" rel="noreferrer">
              <Button fullWidth className="text-lg flex justify-center items-center shadow-lg shadow-blue-500/20">
                Quero romper meu padrão emocional <ArrowRight className="ml-2" />
              </Button>
            </a>
          </div>
        </div>

        {/* DOBRA 4: AUTORIDADE */}
        <div className="mb-16 bg-panther-blue text-white p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-4">Quem vai conduzir sua sessão: <span className="text-panther-light">Adriana Juwer</span></h2>
            <p className="text-blue-100 mb-6">
              Mentora, consultora e especialista em Inteligência Emocional Financeira pela Panther Consultoria. Ela une ciência, educação e tecnologia para transformar sua relação com o dinheiro.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-bold text-panther-light mb-2">Adriana ajuda:</h4>
                <ul className="space-y-1 text-sm text-blue-100">
                  <li>• Funcionários públicos</li>
                  <li>• Gerentes & Diretores</li>
                  <li>• Executivos</li>
                  <li>• Empresários</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-panther-light mb-2">Ela combina:</h4>
                <ul className="space-y-1 text-sm text-blue-100">
                  <li>• Psicologia emocional aplicada</li>
                  <li>• Comportamento financeiro</li>
                  <li>• Metodologia Panther</li>
                </ul>
              </div>
            </div>
            <p className="italic text-blue-200 mb-8 border-l-2 border-panther-light pl-4">
              "Se você chegou até aqui, é porque já entendeu que não é apenas sobre dinheiro. É sobre COMO você se relaciona com ele."
            </p>
            <a href={whatsAppLink} target="_blank" rel="noreferrer">
              <Button variant="white" className="w-full text-panther-blue hover:bg-gray-100">
                Quero falar com a Adriana
              </Button>
            </a>
          </div>
        </div>

        {/* DOBRA 5: FECHAMENTO */}
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold text-panther-blue mb-4">
            O ciclo financeiro que você vive hoje tem uma causa.
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-8">
            Você já sabe o que não funciona. Nada muda porque a causa não está no comportamento. Está na emoção que antecede a decisão.
            Com a Sessão de Alinhamento, você recebe clareza, diagnóstico e uma rota de saída definitiva.
          </p>
          
          <a href={whatsAppLink} target="_blank" rel="noreferrer">
            <Button className="w-full md:w-auto px-12 py-4 text-xl shadow-2xl shadow-blue-500/30 animate-pulse">
              Quero minha Sessão de Alinhamento
            </Button>
          </a>

          {/* DOBRA 6: SIGILO */}
          <div className="mt-8 flex items-center justify-center space-x-2 text-gray-500 text-sm max-w-md mx-auto">
            <Lock size={16} />
            <p>
              A sessão é individual, sigilosa e 100% personalizada com base no seu teste.
            </p>
          </div>
        </div>

      </section>

      <footer className="bg-gray-100 py-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Panther Consultoria. Todos os direitos reservados.
      </footer>
    </div>
  );
};