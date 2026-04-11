import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Shield, CreditCard, ArrowRight, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          TipLock
        </div>
        <button 
          onClick={() => navigate('/auth')}
          className="px-6 py-2 bg-primary hover:bg-primary/90 rounded-full font-medium transition-all shadow-lg shadow-primary/20"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 hero-gradient min-h-[90vh] flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Unlock the Power of <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
              Secure Connections
            </span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            The ultimate platform for managing your Solana tokens, Notion schedules, and exclusive access in one beautiful dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/auth')}
              className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold flex items-center justify-center gap-2 group transition-all"
            >
              Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white rounded-xl font-semibold transition-all">
              Live Demo
            </button>
          </div>
        </motion.div>

        {/* Floating elements for aesthetic */}
        <div className="absolute top-1/4 left-10 w-32 h-32 bg-primary/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-accent/20 blur-[100px] rounded-full" />
      </section>

      {/* Features */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Calendar className="w-8 h-8 text-primary" />}
            title="Notion Calendar"
            description="Seamlessly sync and manage your course schedules directly through our Notion integration."
          />
          <FeatureCard 
            icon={<Wallet className="w-8 h-8 text-accent" />}
            title="Solana Wallet"
            description="Manage your assets with lightning-fast speeds on the Solana blockchain."
          />
          <FeatureCard 
            icon={<Shield className="w-8 h-8 text-green-500" />}
            title="Secure Access"
            description="Zero-trust security protocol ensures your data and tokens are always protected."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 border-t border-zinc-900 text-center text-zinc-500">
        <p>© 2026 TipLock. Built with ❤️ on Solana.</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:border-zinc-700 transition-all group"
  >
    <div className="mb-4 p-3 bg-zinc-950 rounded-lg w-fit group-hover:bg-zinc-800 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">{description}</p>
  </motion.div>
);

export default LandingPage;
