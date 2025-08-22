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

// Neon Light Streaks Component
const NeonLightStreaks = () => {
  const streaks = Array.from({ length: 8 }, (_, i) => i);
  
  return (
    <div className="neon-light-streaks">
      {streaks.map((i) => (
        <motion.div
          key={i}
          className="neon-streak"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 4}s`
          }}
        />
      ))}
    </div>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <FloatingNeonParticles />
      <NeonLightStreaks />
      
      {/* Background with neon gradients */}
      <div className="absolute inset-0 neon-bg" />
      
      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {/* Logo */}
        <motion.div
          className="mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="w-32 h-32 mx-auto mb-6 neon-logo flex items-center justify-center shadow-2xl">
            <span className="text-4xl font-bold text-black neon-text-glow">H</span>
          </div>
        </motion.div>
        
        {/* Main Title */}
        <motion.h1 
          className="text-6xl md:text-8xl font-neon font-black mb-6 text-neon-pink neon-glitch-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          HAZBIN HOTEL
        </motion.h1>
        
        {/* Tagline */}
        <motion.div
          className="mb-8 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="text-2xl md:text-3xl font-neon text-neon-cyan neon-marquee whitespace-nowrap">
            Welcome to Hell's Finest Hotel ✨
          </div>
        </motion.div>
        
        {/* CTA Button */}
        <motion.button
          className="neon-button px-8 py-4 text-xl font-bold text-black rounded-lg shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          whileHover={{ scale: 1.05, rotate: [0, -1, 1, -1, 0] }}
          whileTap={{ scale: 0.95 }}
        >
          🎫 Book Your Stay
        </motion.button>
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
      className="neon-character-card rounded-xl p-6 backdrop-blur-sm"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -10 }}
    >
      <div className="w-24 h-24 mx-auto mb-4 neon-avatar flex items-center justify-center text-2xl font-bold text-white">
        {image}
      </div>
      <h3 className="text-xl font-neon font-bold text-neon-cyan mb-2 text-center neon-text-glow">
        {name}
      </h3>
      <p className="text-sm text-white text-center leading-relaxed neon-body-glow">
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
    },
    {
      name: "HUSK",
      description: "A cynical cat demon and former overlord, now working at the hotel bar.",
      image: "🐱"
    }
  ];

  return (
    <section className="py-20 px-4 neon-section-bg">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <motion.h2 
          className="text-5xl md:text-6xl font-neon font-bold text-center mb-16 text-neon-pink neon-glitch-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          MEET OUR GUESTS
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
    <section className="py-20 px-4 neon-section-bg">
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
          <h2 className="text-4xl md:text-5xl font-neon font-bold mb-6 text-neon-cyan neon-text-glow">
            A SECOND CHANCE
          </h2>
          <p className="text-lg text-white mb-6 leading-relaxed neon-body-glow">
            In the depths of Hell, where sinners roam and chaos reigns, stands the Hazbin Hotel - 
            a beacon of hope in the darkest of places. Founded by Princess Charlotte Morningstar, 
            this unique establishment offers redemption to those who seek it.
          </p>
          <p className="text-lg text-white mb-6 leading-relaxed neon-body-glow">
            Through rehabilitation programs, therapy sessions, and genuine care, the hotel aims to 
            prove that even the most wicked souls can find their way to Heaven. It's a place where 
            second chances aren't just given - they're earned.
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
                HAZBIN HOTEL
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
      title: "HOTEL SONG",
      description: "Experience the musical magic of Hell's finest establishment",
      icon: "🎵",
      type: "Music"
    },
    {
      title: "OFFICIAL TRAILER",
      description: "Get a glimpse into the world of Hazbin Hotel",
      icon: "🎬",
      type: "Video"
    },
    {
      title: "BEHIND THE SCENES",
      description: "Discover the making of this animated masterpiece",
      icon: "🎭",
      type: "Documentary"
    }
  ];

  return (
    <section className="py-20 px-4 neon-section-bg relative overflow-hidden">
      {/* Neon spotlight background effect */}
      <div className="absolute inset-0 neon-spotlight opacity-30" />
      
      <motion.div 
        className="max-w-6xl mx-auto relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <motion.h2 
          className="text-5xl md:text-6xl font-neon font-bold text-center mb-16 text-neon-yellow neon-glitch-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          EXPERIENCE THE MAGIC
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mediaItems.map((item, index) => (
            <motion.div
              key={item.title}
              className="neon-media-card backdrop-blur-sm rounded-xl p-8 text-center border border-neon-cyan/40 hover:border-neon-cyan/80 transition-all duration-300 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 40px rgba(0, 255, 255, 0.3)" 
              }}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <div className="text-xs text-neon-cyan mb-2 font-semibold tracking-wider neon-text-glow">
                {item.type}
              </div>
              <h3 className="text-2xl font-neon font-bold text-neon-pink mb-3 neon-text-glow">
                {item.title}
              </h3>
              <p className="text-white leading-relaxed neon-body-glow">
                {item.description}
              </p>
              <motion.button
                className="mt-6 px-6 py-2 neon-button text-black font-bold rounded-lg"
                whileHover={{ scale: 1.05, rotate: [0, -1, 1, -1, 0] }}
                whileTap={{ scale: 0.95 }}
              >
                Watch Now
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="py-16 px-4 relative overflow-hidden neon-section-bg">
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
        
        <h3 className="text-4xl md:text-5xl font-neon font-bold text-neon-pink neon-glitch-text mb-6">
          SEE YOU IN HELL
        </h3>
        
        <p className="text-xl text-white mb-8 max-w-2xl mx-auto neon-body-glow">
          Thank you for visiting the Hazbin Hotel. Remember, redemption is always possible, 
          even in the darkest corners of the underworld.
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
function AppNeon() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-neon-pink text-2xl font-neon neon-text-glow">Loading...</div>
      </div>
    );
  }

  return (
    <div className="AppNeon">
      <HeroSection />
      <CharacterShowcase />
      <AboutSection />
      <MediaSection />
      <Footer />
    </div>
  );
}

export default AppNeon;
