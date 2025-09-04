import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Floating Neon Particles Component
const FloatingNeonParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => i);
  
  return (
    <div className="floating-neon-particles">
      {particles.map((i) => (
        <motion.div
          key={i}
          className="neon-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        />
      ))}
    </div>
  );
};

// Flame Particles Component
const FlameParticles = () => {
  const flames = Array.from({ length: 20 }, (_, i) => i);
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {flames.map((i) => (
        <motion.div
          key={i}
          className="flame-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 3}s`
          }}
        />
      ))}
    </div>
  );
};

// Hell-themed Navbar Component
const HellNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'HOME', href: '#home' },
    { name: 'MAGIC', href: '#magic' },
    { name: 'DEMONS', href: '#demons' },
    { name: 'STORY', href: '#story' },
    { name: 'CONTACT', href: '#contact' }
  ];

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'hell-navbar-scrolled' 
          : 'hell-navbar'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-3xl font-neon font-black text-yellow-400 neon-text-glow">
              🔥 CROW MAN 🔥
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="hell-nav-link text-white hover:text-red-400 px-4 py-3 text-base font-neon font-bold uppercase tracking-wider transition-all duration-300 relative group"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {item.name}
                  {/* Hover effect line */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-yellow-400 group-hover:w-full transition-all duration-300"></span>
                  {/* Glow effect */}
                  <span className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-yellow-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded"></span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-red-400 p-2"
              whileTap={{ scale: 0.95 }}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div 
            className="md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/95 backdrop-blur-md border-t border-red-500/30">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-red-400 block px-4 py-3 text-lg font-neon font-bold uppercase tracking-wider transition-colors duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Hellish border effect */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-60"></div>
    </motion.nav>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <FloatingNeonParticles />
      <FlameParticles />
      
      {/* Background with neon gradients */}
      <div className="absolute inset-0 neon-bg" />
      
      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {/* Main Title with Nosifer Font */}
        <motion.h1 
          className="text-6xl md:text-8xl font-nosifer font-black mb-6 nosifer-dripping fire-glow-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          CROW MAN
        </motion.h1>
        
        {/* Hellish Subtitle */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="text-xl md:text-2xl font-neon text-neon-red hell-text blood-red-hover">
            🔥 HELL'S INFERNO OF REDEMPTION 🔥
          </div>
        </motion.div>
        
        {/* Tagline */}
        <motion.div
          className="mb-8 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="text-2xl md:text-3xl font-neon text-neon-cyan neon-marquee whitespace-nowrap molten-orange-hover">
            Welcome to Hell's Finest Hotel ✨ Where Sinners Become Saints 😈
          </div>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-neon-cyan rounded-full flex justify-center neon-glow">
          <motion.div 
            className="w-1 h-3 bg-neon-cyan rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

// Character Card Component
const CharacterCard = ({ name, description, image, delay }) => {
  return (
    <motion.div
      className="neon-character-card rounded-xl p-6 backdrop-blur-sm relative w-96 h-96"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -10 }}
    >
      {/* Casino Lights Frame */}
      <div className="casino-lights-frame" />
      
      <div className="w-24 h-24 mx-auto mb-4 neon-avatar flex items-center justify-center text-2xl font-bold text-white relative z-10">
        {image}
      </div>
      <h3 className="text-xl font-neon font-bold text-neon-cyan mb-2 text-center neon-text-glow relative z-10">
        {name}
      </h3>
      <p className="text-sm text-white text-center leading-relaxed neon-body-glow relative z-10">
        {description}
      </p>
    </motion.div>
  );
};

// Character Showcase Section
const CharacterShowcase = () => {
  const characters = [
    {
      name: "CHARLIE",
      description: "The optimistic princess of Hell, determined to rehabilitate sinners through her hotel.",
      image: "👑"
    },
    {
      name: "VAGGIE",
      description: "Charlie's protective girlfriend and the hotel's manager, keeping everything in order.",
      image: "💖"
    },
    {
      name: "ALASTOR",
      description: "The mysterious Radio Demon with a charming smile and dark intentions.",
      image: "📻"
    }
  ];

  return (
    <section id="demons" className="py-20 px-4 neon-section-bg">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <motion.h2 
          className="text-6xl md:text-7xl font-creepster font-black text-center mb-16 creepster-hero-style"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          MEET OUR DEMONIC GUESTS
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 justify-items-center">
          {characters.map((character, index) => (
            <CharacterCard
              key={character.name}
              {...character}
              delay={index * 0.2}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

// About Section Component
const AboutSection = () => {
  return (
    <section id="story" className="py-20 px-4 neon-section-bg">
      <motion.div 
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-creepster font-black mb-6 creepster-hero-style">
            A SECOND CHANCE IN HELL
          </h2>
          <p className="text-lg text-white mb-6 leading-relaxed neon-body-glow">
            In the depths of Hell, where sinners roam and chaos reigns, stands the Hazbin Hotel - 
            a beacon of hope in the darkest of places. Founded by Princess Charlotte Morningstar, 
            this unique establishment offers redemption to those who seek it.
          </p>
          <p className="text-lg text-white mb-6 leading-relaxed neon-body-glow">
            Through rehabilitation programs, therapy sessions, and genuine care, the hotel aims to 
            prove that even the most wicked souls can find their way to Heaven. It's a place where 
            second chances aren't just given - they're earned through fire and determination.
          </p>
          <motion.button
            className="neon-button px-6 py-3 text-lg font-bold text-black rounded-lg"
            whileHover={{ scale: 1.05, rotate: [0, -1, 1, -1, 0] }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.button>
        </motion.div>
        
        {/* Artwork */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="w-full h-96 neon-artwork rounded-2xl flex items-center justify-center relative overflow-hidden backdrop-blur-sm border border-neon-pink/40">
            <div className="text-8xl mb-4">🏨</div>
            <div className="absolute inset-0 bg-black bg-opacity-20" />
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <div className="text-2xl font-neon font-bold text-neon-pink neon-text-glow">
                CROW MAN
              </div>
              <div className="text-sm text-white neon-body-glow">
                Where Redemption Begins
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Media Section Component
const MediaSection = () => {
  const mediaItems = [
    {
      title: "Hellish Magic",
      description: "Experience the dark arts and demonic powers",
      icon: "🔥",
      link: "#"
    },
    {
      title: "Infernal Beats",
      description: "Music that echoes through the depths of Hell",
      icon: "🎵",
      link: "#"
    },
    {
      title: "Demonic Tales",
      description: "Stories from the depths of the underworld",
      icon: "📖",
      link: "#"
    }
  ];

  return (
    <section id="magic" className="neon-section-bg py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-creepster font-black mb-6 creepster-hero-style">
            HELLISH MAGIC
          </h2>
          <p className="text-xl md:text-2xl yellow-subheading max-w-3xl mx-auto">
            Experience the dark arts and demonic powers that lurk in the shadows
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
          {mediaItems.map((item, index) => (
            <motion.div
              key={index}
              className="neon-media-card rounded-xl p-8 backdrop-blur-sm relative w-80 h-80 flex flex-col items-center justify-center text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Crow Image with Bold Dotted Border */}
              <div className="w-80 h-80 mb-6 relative">
                <div className="w-full h-full border-8 border-dotted border-neon-yellow rounded-lg flex items-center justify-center p-2">
                  <img 
                    src="images/crow.jpeg" 
                    alt="Crow" 
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer id="contact" className="py-16 px-4 relative overflow-hidden neon-section-bg">
      {/* Neon curtain effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-neon-purple/10 to-transparent" />
      
      <motion.div 
        className="max-w-4xl mx-auto text-center relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="text-6xl mb-6"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          😈
        </motion.div>
        
        <h3 className="text-5xl md:text-6xl font-creepster font-black creepster-hero-style mb-6">
          SEE YOU IN HELL
        </h3>
        
        <p className="text-xl text-white mb-8 max-w-2xl mx-auto neon-body-glow">
          Thank you for visiting the Hazbin Hotel. Remember, redemption is always possible, 
          even in the darkest corners of the underworld. The flames of hope never truly die.
        </p>
        
        <div className="flex justify-center space-x-6 text-neon-cyan">
          <motion.a 
            href="#" 
            className="text-2xl hover:text-neon-pink transition-colors duration-300 neon-text-glow"
            whileHover={{ scale: 1.2 }}
          >
            🎭
          </motion.a>
          <motion.a 
            href="#" 
            className="text-2xl hover:text-neon-pink transition-colors duration-300 neon-text-glow"
            whileHover={{ scale: 1.2 }}
          >
            🎵
          </motion.a>
          <motion.a 
            href="#" 
            className="text-2xl hover:text-neon-pink transition-colors duration-300 neon-text-glow"
            whileHover={{ scale: 1.2 }}
          >
            🎬
          </motion.a>
        </div>
        
        <div className="mt-8 pt-8 border-t border-neon-cyan/30">
          <p className="text-gray-300 text-sm neon-body-glow">
            © 2024 Hazbin Hotel. All rights reserved. Welcome to the family.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="min-h-screen neon-bg relative overflow-x-hidden">
      {/* Hell-themed Navbar */}
      <HellNavbar />
      
      <FloatingNeonParticles />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Hellish Magic Section */}
      <MediaSection />
      
      {/* Character Showcase */}
      <CharacterShowcase />
      
      {/* About Section */}
      <AboutSection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
