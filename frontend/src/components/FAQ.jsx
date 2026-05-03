import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, HelpCircle, Bot, Loader2 } from 'lucide-react';
import axios from 'axios';

const faqs = [
  {
    id: 1,
    question: {
      en: 'How do I check if my name is on the voter list?',
      hi: 'मैं कैसे जांच सकता हूं कि मेरा नाम मतदाता सूची में है या नहीं?'
    },
    answer: {
      en: 'You can check your name on the electoral roll online via the National Voters\' Service Portal (NVSP) or the Voter Helpline App by entering your EPIC number or personal details.',
      hi: 'आप अपने EPIC नंबर या व्यक्तिगत विवरण दर्ज करके राष्ट्रीय मतदाता सेवा पोर्टल (NVSP) या वोटर हेल्पलाइन ऐप के माध्यम से ऑनलाइन मतदाता सूची में अपना नाम देख सकते हैं।'
    },
    isAI: false
  },
  {
    id: 2,
    question: {
      en: 'What is VVPAT?',
      hi: 'VVPAT क्या है?'
    },
    answer: {
      en: 'VVPAT stands for Voter Verifiable Paper Audit Trail. It provides feedback to voters using a slip of paper to confirm that their vote has gone to the correct candidate.',
      hi: 'VVPAT का मतलब वोटर वेरिफिएबल पेपर ऑडिट ट्रेल है। यह कागज की एक पर्ची का उपयोग करके मतदाताओं को यह पुष्टि करने के लिए प्रतिक्रिया प्रदान करता है कि उनका वोट सही उम्मीदवार को गया है।'
    },
    isAI: false
  },
  {
    id: 3,
    question: {
      en: 'What happens if I don\'t want to vote for any candidate?',
      hi: 'अगर मैं किसी भी उम्मीदवार को वोट नहीं देना चाहता तो क्या होगा?'
    },
    isAI: true
  },
  {
    id: 4,
    question: {
      en: 'Can I vote online in India?',
      hi: 'क्या मैं भारत में ऑनलाइन वोट कर सकता हूँ?'
    },
    isAI: true
  }
];

const FAQ = ({ language }) => {
  const [openId, setOpenId] = useState(null);
  const [aiAnswers, setAiAnswers] = useState({});
  const [loadingIds, setLoadingIds] = useState(new Set());

  const handleToggle = async (faq) => {
    const isOpening = openId !== faq.id;
    setOpenId(isOpening ? faq.id : null);

    if (isOpening && faq.isAI && !aiAnswers[faq.id]) {
      setLoadingIds(prev => new Set(prev).add(faq.id));
      try {
        const response = await axios.post('http://localhost:8080/api/ask', { 
          question: faq.question[language],
          language 
        });
        setAiAnswers(prev => ({ ...prev, [faq.id]: response.data.answer }));
      } catch (error) {
        console.error('Error fetching AI answer:', error);
        setAiAnswers(prev => ({ ...prev, [faq.id]: language === 'hi' ? 'क्षमा करें, उत्तर प्राप्त करने में त्रुटि हुई।' : 'Sorry, there was an error fetching the answer.' }));
      } finally {
        setLoadingIds(prev => {
          const next = new Set(prev);
          next.delete(faq.id);
          return next;
        });
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="flex items-center gap-3 mb-8 justify-center">
        <HelpCircle className="w-8 h-8 text-blue-400" />
        <h2 className="text-3xl font-bold text-center">
          {language === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          const isLoading = loadingIds.has(faq.id);

          return (
            <motion.div 
              key={faq.id}
              className="bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden"
              initial={false}
            >
              <button
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-800 transition-colors"
                onClick={() => handleToggle(faq)}
              >
                <div className="flex items-center gap-3">
                  {faq.isAI && <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />}
                  <span className="font-semibold text-lg text-slate-200">
                    {faq.question[language]}
                  </span>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 pt-1 border-t border-slate-700/50">
                      {faq.isAI ? (
                        <div className="mt-4 flex gap-3 bg-indigo-500/10 p-4 rounded-xl border border-indigo-500/20">
                          <Bot className="w-6 h-6 text-indigo-400 shrink-0" />
                          {isLoading ? (
                            <div className="flex items-center gap-2 text-indigo-300">
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span className="text-sm">
                                {language === 'hi' ? 'AI सोच रहा है...' : 'AI is thinking...'}
                              </span>
                            </div>
                          ) : (
                            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                              {aiAnswers[faq.id]}
                            </p>
                          )}
                        </div>
                      ) : (
                        <p className="text-slate-300 mt-2 leading-relaxed">
                          {faq.answer[language]}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQ;
