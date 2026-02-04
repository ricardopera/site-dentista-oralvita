const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-offwhite">
      {/* Watermark */}
      <div className="watermark" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="text-5xl md:text-7xl font-title leading-tight mb-6">
              Excelência e <br />
              <span className="text-brand-sage">Cuidade que</span> <br />
              você sente.
            </h1>
            <p className="text-lg md:text-xl font-body text-gray-600 mb-10 max-w-lg leading-relaxed">
              Descubra um novo conceito em saúde bucal na Oral Vita. 
              Tecnologia de ponta e especialistas dedicados a transformar o seu sorriso com sofisticação e conforto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contato"
                className="bg-brand-wine text-white text-center px-8 py-4 rounded-full font-body text-lg uppercase tracking-widest hover:bg-brand-wine/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 block"
              >
                Agendar Consulta
              </a>
              <a
                href="#clinica"
                className="border-2 border-brand-sage text-brand-wine text-center px-8 py-4 rounded-full font-body text-lg uppercase tracking-widest hover:bg-brand-sage/10 transition-all block"
              >
                Conheça a Clínica
              </a>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <div className="aspect-[4/5] rounded-t-full overflow-hidden shadow-2xl border-8 border-white">
              {/* Replace with actual clinic/professional photo */}
              <div className="w-full h-full bg-gray-200 animate-pulse flex items-center justify-center text-gray-400">
                <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop" alt="Consultório" className="w-full h-full object-cover" />
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-sage/20 rounded-full blur-3xl opacity-60" />
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-brand-wine/5 rounded-full blur-3xl opacity-60" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
