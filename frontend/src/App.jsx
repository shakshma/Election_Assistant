import React, { useState } from 'react';
import Timeline from './components/Timeline';
import ChatWidget from './components/ChatWidget';
import FAQ from './components/FAQ';
import { BookOpen, Languages } from 'lucide-react';

function App() {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <header className="bg-slate-800/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent hidden sm:block">
              {language === 'hi' ? 'चुनाव प्रक्रिया सहायक' : 'Election Process Assistant'}
            </h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-slate-400 text-sm font-medium hidden md:block">
              {language === 'hi' ? 'भारतीय चुनाव प्रणाली के बारे में जानें' : 'Learn about the Indian Election System'}
            </div>
            
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-full text-sm font-medium transition-colors border border-slate-600"
            >
              <Languages className="w-4 h-4 text-blue-400" />
              <span>{language === 'hi' ? 'English' : 'हिंदी'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold mb-4">
            {language === 'hi' ? 'एक वोट की यात्रा' : 'Journey of a Vote'}
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            {language === 'hi' 
              ? 'लोकतांत्रिक प्रक्रिया को चरण-दर-चरण जानें। दुनिया के सबसे बड़े लोकतंत्र में चुनाव कैसे होते हैं, यह जानने के लिए किसी भी चरण पर क्लिक करें।' 
              : 'Discover the democratic process step-by-step. Click on any stage to learn more about how elections are conducted in the world\'s largest democracy.'}
          </p>
        </div>

        <div className="mb-24">
          <Timeline language={language} />
        </div>

        <div className="mb-16">
          <FAQ language={language} />
        </div>
      </main>

      <ChatWidget language={language} />
    </div>
  );
}

export default App;
