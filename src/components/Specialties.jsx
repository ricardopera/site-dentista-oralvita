const specialties = [
  {
    title: "Implantes Dentários",
    description: "Recupere a funcionalidade e a estética do seu sorriso com tecnologia de implantes de última geração.",
    doctor: "Dr. Roberto Silva",
  },
  {
    title: "Ortodontia Estética",
    description: "Alinhamento dental com aparelhos discretos e tecnologia Invisalign para resultados rápidos e precisos.",
    doctor: "Dra. Ana Costa",
  },
  {
    title: "Lentes de Contato",
    description: "Transforme seu sorriso com lâminas ultrafinas de porcelana que corrigem imperfeições de forma duradoura.",
    doctor: "Dr. Carlos Eduardo",
  },
  {
    title: "Endodontia (Canal)",
    description: "Tratamentos especializados para preservar seus dentes naturais com o máximo de conforto e eficiência.",
    doctor: "Dra. Juliana Mendes",
  },
  {
    title: "Clareamento a Laser",
    description: "Sorriso radiante e natural com técnicas seguras e resultados visíveis desde a primeira sessão.",
    doctor: "Dr. Roberto Silva",
  },
  {
    title: "Odontopediatria",
    description: "Cuidado lúdico e especializado para garantir a saúde bucal dos pequenos desde os primeiros anos.",
    doctor: "Dra. Fernanda Lima",
  },
];

const Specialties = () => {
  return (
    <section id="clinica" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Institutional Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <span className="text-brand-sage font-body uppercase tracking-[0.3em] text-sm mb-4 block">Sobre Nós</span>
            <h2 className="text-4xl md:text-5xl font-title mb-8 leading-tight">
              A Oral Vita: Onde a <span className="italic">excelência</span> encontra o <span className="italic">cuidado</span>.
            </h2>
            <p className="text-gray-600 font-body text-lg mb-6 leading-relaxed">
              Fundada com o propósito de elevar o padrão da odontologia, a Oral Vita combina um ambiente sofisticado com tecnologia de ponta para oferecer uma experiência única aos nossos pacientes.
            </p>
            <p className="text-gray-600 font-body text-lg mb-8 leading-relaxed">
              Nossos valores são pautados no profissionalismo, na confiança e no acolhimento, garantindo que cada tratamento seja planejado de forma personalizada para atender às suas necessidades e expectativas.
            </p>
            <div className="flex gap-8 border-t border-gray-100 pt-8">
              <div>
                <span className="text-3xl font-title text-brand-wine">+15</span>
                <p className="text-sm text-gray-500 font-body uppercase tracking-widest">Anos de Experiência</p>
              </div>
              <div>
                <span className="text-3xl font-title text-brand-wine">+5k</span>
                <p className="text-sm text-gray-500 font-body uppercase tracking-widest">Pacientes Sorrindo</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" alt="Clínica Oral Vita" className="w-full h-full object-cover" />
            </div>
            {/* Pattern detail overlay */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-pattern opacity-10 pointer-events-none" />
          </div>
        </div>

        {/* Specialties Grid */}
        <div id="especialidades" className="scroll-mt-24">
          <div className="text-center mb-16">
            <span className="text-brand-sage font-body uppercase tracking-[0.3em] text-sm mb-4 block">Serviços Premiums</span>
            <h2 className="text-4xl font-title">Nossas Especialidades</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialties.map((spec, index) => (
              <div 
                key={index} 
                className="group p-10 bg-brand-offwhite rounded-3xl border border-transparent hover:border-brand-sage/30 hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-12 h-12 mb-6 flex items-center justify-center bg-brand-wine/5 rounded-2xl text-brand-wine group-hover:bg-brand-wine group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-title mb-4">{spec.title}</h3>
                <p className="text-gray-600 font-body mb-6 leading-relaxed">
                  {spec.description}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200/50">
                  <div className="w-8 h-8 rounded-full bg-brand-sage/30" />
                  <span className="text-sm font-body text-gray-500 uppercase tracking-widest">{spec.doctor}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specialties;
