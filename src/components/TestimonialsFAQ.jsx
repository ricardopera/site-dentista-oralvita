import { useState } from 'react';

const testimonials = [
  {
    name: "Mariana Oliveira",
    role: "Empresária",
    text: "O atendimento na Oral Vita é diferenciado. Desde a recepção até o resultado final das minhas lentes de contato, senti total segurança e profissionalismo.",
    rating: 5,
  },
  {
    name: "Guilherme Santos",
    role: "Advogado",
    text: "Fiz um implante completo e a recuperação foi surpreendente. A tecnologia usada realmente faz a diferença. Recomendo a todos!",
    rating: 5,
  },
  {
    name: "Beatriz Lima",
    role: "Arquiteta",
    text: "Clínica impecável. O Dr. Roberto é extremamente atencioso e o resultado do meu tratamento ortodôntico foi perfeito.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "Quais são as formas de pagamento disponíveis?",
    answer: "Trabalhamos com diversas modalidades: parcelamento no cartão de crédito em até 12x, boleto bancário (sob análise), PIX e transferências bancárias.",
  },
  {
    question: "A clínica atende convênios?",
    answer: "Atendemos principalmente de forma particular para garantir o tempo e a qualidade premium de cada procedimento. No entanto, emitimos toda a documentação necessária para pedido de reembolso junto ao seu convênio.",
  },
  {
    question: "Como posso agendar uma avaliação?",
    answer: "Você pode agendar diretamente pelo nosso WhatsApp, telefone fixo ou através do botão 'Agendar Consulta' aqui no nosso site.",
  },
  {
    question: "Onde a clínica está localizada?",
    answer: "Estamos localizados em uma área nobre da cidade, com estacionamento privativo e fácil acesso para sua maior comodidade.",
  },
];

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-sage/20 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
      >
        <span className="font-title text-xl text-brand-wine pr-8">{question}</span>
        <span className={`text-brand-sage transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-gray-600 font-body leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const TestimonialsFAQ = () => {
  return (
    <section className="py-24 bg-brand-offwhite relative overflow-hidden">
      {/* Watermark */}
      <div className="watermark opacity-[0.02] -left-1/4 top-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonials */}
        <div id="depoimentos" className="mb-24 scroll-mt-24">
          <div className="text-center mb-16">
            <span className="text-brand-sage font-body uppercase tracking-[0.3em] text-sm mb-4 block">Experiências</span>
            <h2 className="text-4xl font-title">O que nossos pacientes dizem</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-brand-sage/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <svg className="w-12 h-12 text-brand-wine" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C11.1216 16 12.017 16.8954 12.017 18V21C12.017 22.1046 11.1216 23 10.017 23H7.017C5.91243 23 5.017 22.1046 5.017 21ZM12.017 12V3H21.017V12H12.017ZM3.017 12V3H12.017V12H3.017Z" />
                  </svg>
                </div>
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, idx) => (
                    <svg key={idx} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 font-body mb-8 italic leading-relaxed">"{t.text}"</p>
                <div>
                  <h4 className="font-title text-xl text-brand-wine">{t.name}</h4>
                  <p className="text-sm font-body text-gray-500 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div id="faq" className="max-w-3xl mx-auto scroll-mt-24">
          <div className="text-center mb-16">
            <span className="text-brand-sage font-body uppercase tracking-[0.3em] text-sm mb-4 block">Dúvidas Frequentes</span>
            <h2 className="text-4xl font-title">Perguntas Comuns</h2>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-brand-sage/10">
            {faqs.map((f, i) => (
              <FAQItem key={i} question={f.question} answer={f.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsFAQ;
