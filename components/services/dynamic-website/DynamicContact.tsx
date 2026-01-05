export default function DynamicContact() {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center text-center overflow-hidden bg-cover bg-center" 
             style={{ backgroundImage: `url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80')` }}>
      
      {/* AtmosphereOverlay - The Dark Tint */}
      <div className="absolute inset-0 bg-slate-900/70 z-10"></div>
      
      {/* InteractionContainer */}
      <div className="relative z-20 text-white px-6 max-w-3xl">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight capitalize">
          Let’s Start a Conversation
        </h2>
        
        <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed font-light">
          Whether you have a specific question or a big idea, our team is ready 
          to provide the support you need to move forward.
        </p>
        
        <a href="/contact" 
           className="inline-block px-10 py-4 bg-white text-slate-950 font-bold rounded-sm border-2 border-white transition-all duration-300 hover:bg-transparent hover:text-white">
          Get In Touch
        </a>
      </div>
    </section>
  );
}