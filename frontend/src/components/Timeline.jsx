import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserPlus, 
  FileSignature, 
  Megaphone, 
  Vote, 
  Calculator, 
  Trophy,
  ChevronRight,
  Info
} from 'lucide-react';

const steps = [
  {
    id: 1,
    title: { en: 'Voter Registration', hi: 'मतदाता पंजीकरण' },
    icon: UserPlus,
    color: 'from-blue-400 to-cyan-400',
    bgColor: 'bg-blue-500/10',
    iconColor: 'text-blue-400',
    description: {
      en: 'The first step is enrolling eligible citizens (18+ years) into the electoral roll. You must have a Voter ID card (EPIC) to cast your vote.',
      hi: 'पहला कदम पात्र नागरिकों (18+ वर्ष) को मतदाता सूची में दर्ज करना है। वोट डालने के लिए आपके पास वोटर आईडी कार्ड (EPIC) होना चाहिए।'
    },
    details: {
      en: 'The Election Commission of India (ECI) regularly updates the voter list. You can register online via the National Voters Service Portal (NVSP) or by filling out Form 6.',
      hi: 'भारत निर्वाचन आयोग (ECI) नियमित रूप से मतदाता सूची को अपडेट करता है। आप राष्ट्रीय मतदाता सेवा पोर्टल (NVSP) के माध्यम से ऑनलाइन या फॉर्म 6 भरकर पंजीकरण कर सकते हैं।'
    }
  },
  {
    id: 2,
    title: { en: 'Candidate Nomination', hi: 'उम्मीदवार नामांकन' },
    icon: FileSignature,
    color: 'from-purple-400 to-pink-400',
    bgColor: 'bg-purple-500/10',
    iconColor: 'text-purple-400',
    description: {
      en: 'Political parties announce their candidates, and independent candidates also file their nomination papers with the Returning Officer.',
      hi: 'राजनीतिक दल अपने उम्मीदवारों की घोषणा करते हैं, और निर्दलीय उम्मीदवार भी रिटर्निंग ऑफिसर के पास अपना नामांकन पत्र दाखिल करते हैं।'
    },
    details: {
      en: 'Candidates must submit details about their assets, liabilities, and any criminal background via an affidavit. These are scrutinized by the ECI.',
      hi: 'उम्मीदवारों को एक हलफनामे के माध्यम से अपनी संपत्ति, देनदारियों और किसी भी आपराधिक पृष्ठभूमि के बारे में विवरण प्रस्तुत करना होगा। ECI द्वारा इनकी जांच की जाती है।'
    }
  },
  {
    id: 3,
    title: { en: 'Campaigning', hi: 'चुनाव प्रचार' },
    icon: Megaphone,
    color: 'from-orange-400 to-red-400',
    bgColor: 'bg-orange-500/10',
    iconColor: 'text-orange-400',
    description: {
      en: 'Candidates and parties rally to win voters over. This period is strictly monitored under the Model Code of Conduct (MCC).',
      hi: 'उम्मीदवार और पार्टियां मतदाताओं को जीतने के लिए रैली करते हैं। आदर्श आचार संहिता (MCC) के तहत इस अवधि की सख्ती से निगरानी की जाती है।'
    },
    details: {
      en: 'Campaigning must stop 48 hours before the polling day to give voters a peaceful time to think and decide. During this time, parties release their manifestos.',
      hi: 'मतदाताओं को सोचने और निर्णय लेने के लिए शांतिपूर्ण समय देने के लिए मतदान के दिन से 48 घंटे पहले प्रचार बंद हो जाना चाहिए। इस दौरान पार्टियां अपना घोषणापत्र जारी करती हैं।'
    }
  },
  {
    id: 4,
    title: { en: 'Voting Day', hi: 'मतदान का दिन' },
    icon: Vote,
    color: 'from-green-400 to-emerald-400',
    bgColor: 'bg-green-500/10',
    iconColor: 'text-green-400',
    description: {
      en: 'Citizens visit their designated polling booths to cast their votes securely using Electronic Voting Machines (EVMs).',
      hi: 'नागरिक इलेक्ट्रॉनिक वोटिंग मशीन (EVM) का उपयोग करके सुरक्षित रूप से अपना वोट डालने के लिए अपने निर्दिष्ट मतदान केंद्रों पर जाते हैं।'
    },
    details: {
      en: 'Indelible ink is applied to the voter\'s left index finger to prevent double voting. The Voter Verifiable Paper Audit Trail (VVPAT) ensures transparency.',
      hi: 'दोहरे मतदान को रोकने के लिए मतदाता की बाईं तर्जनी पर अमिट स्याही लगाई जाती है। वोटर वेरिफिएबल पेपर ऑडिट ट्रेल (VVPAT) पारदर्शिता सुनिश्चित करता है।'
    }
  },
  {
    id: 5,
    title: { en: 'Vote Counting', hi: 'वोटों की गिनती' },
    icon: Calculator,
    color: 'from-yellow-400 to-amber-400',
    bgColor: 'bg-yellow-500/10',
    iconColor: 'text-yellow-400',
    description: {
      en: 'After all phases of voting are complete, EVMs are opened under strict security on a designated counting day.',
      hi: 'मतदान के सभी चरण पूरे होने के बाद, एक निर्धारित मतगणना के दिन कड़ी सुरक्षा के बीच ईवीएम खोली जाती हैं।'
    },
    details: {
      en: 'Counting is supervised by the Returning Officer and observed by candidates or their agents to ensure fairness.',
      hi: 'निष्पक्षता सुनिश्चित करने के लिए मतगणना रिटर्निंग ऑफिसर की देखरेख में होती है और उम्मीदवारों या उनके एजेंटों द्वारा इसका अवलोकन किया जाता है।'
    }
  },
  {
    id: 6,
    title: { en: 'Results Declaration', hi: 'परिणाम की घोषणा' },
    icon: Trophy,
    color: 'from-indigo-400 to-violet-400',
    bgColor: 'bg-indigo-500/10',
    iconColor: 'text-indigo-400',
    description: {
      en: 'The candidate with the maximum valid votes in a constituency is declared the winner by the Returning Officer.',
      hi: 'किसी निर्वाचन क्षेत्र में अधिकतम वैध मत प्राप्त करने वाले उम्मीदवार को रिटर्निंग ऑफिसर द्वारा विजेता घोषित किया जाता है।'
    },
    details: {
      en: 'The party or coalition with a majority of seats in the Lok Sabha or State Assembly forms the government.',
      hi: 'लोकसभा या राज्य विधानसभा में बहुमत वाली पार्टी या गठबंधन सरकार बनाता है।'
    }
  }
];

const Timeline = ({ language }) => {
  const [activeStep, setActiveStep] = useState(steps[0]);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Timeline Steps */}
      <div className="flex-1 space-y-4">
        {steps.map((step, index) => {
          const isActive = activeStep.id === step.id;
          const Icon = step.icon;
          
          return (
            <motion.div
              key={step.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveStep(step)}
              className={`relative cursor-pointer p-5 rounded-2xl border transition-all duration-300 ${
                isActive 
                  ? 'bg-slate-800 border-slate-600 shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
                  : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${isActive ? step.bgColor : 'bg-slate-700'}`}>
                  <Icon className={`w-6 h-6 ${isActive ? step.iconColor : 'text-slate-400'}`} />
                </div>
                <div className="flex-1">
                  <h3 className={`text-xl font-bold transition-colors ${isActive ? 'text-white' : 'text-slate-300'}`}>
                    {step.title[language]}
                  </h3>
                  <div className="text-sm text-slate-500 mt-1 font-medium flex items-center gap-2">
                    {language === 'hi' ? `चरण ${step.id} / ${steps.length}` : `Step ${step.id} of ${steps.length}`}
                  </div>
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform ${isActive ? 'text-white rotate-90 lg:rotate-0 lg:translate-x-1' : 'text-slate-600'}`} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Details Panel */}
      <div className="flex-1">
        <div className="sticky top-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden group"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${activeStep.color}`} />
              <div className="absolute top-0 right-0 p-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
              
              <div className="relative z-10">
                <div className={`inline-flex p-4 rounded-2xl mb-6 ${activeStep.bgColor}`}>
                  {React.createElement(activeStep.icon, { className: `w-10 h-10 ${activeStep.iconColor}` })}
                </div>
                
                <h2 className="text-3xl font-bold text-white mb-4">
                  {activeStep.title[language]}
                </h2>
                
                <p className="text-lg text-slate-300 leading-relaxed mb-8">
                  {activeStep.description[language]}
                </p>

                <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-700/50">
                  <div className="flex items-start gap-3">
                    <Info className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-white font-semibold mb-2">
                        {language === 'hi' ? 'क्या आप जानते हैं?' : 'Did you know?'}
                      </h4>
                      <p className="text-slate-400 leading-relaxed">
                        {activeStep.details[language]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
