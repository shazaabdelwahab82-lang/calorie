
import React, { useState } from 'react';
import { UserProfile, Gender, Language } from '../types';
import { translations } from '../translations';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
  currentLang: Language;
  onToggleLang: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, currentLang, onToggleLang }) => {
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState<Gender | ''>('');
  const t = translations[currentLang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (birthDate && gender) {
      onComplete({ birthDate, gender, language: currentLang });
    }
  };

  return (
    <div className="p-8 flex-1 flex flex-col justify-center items-center text-center relative">
      <button 
        onClick={onToggleLang}
        className="absolute top-6 right-6 px-3 py-1 rounded-full bg-green-50 text-green-700 font-bold text-sm border border-green-200"
      >
        {currentLang === 'ar' ? 'English' : 'عربي'}
      </button>

      <div className="w-24 h-24 lime-gradient rounded-full mb-8 flex items-center justify-center shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      
      <h1 className="text-3xl font-bold text-green-800 mb-2">{t.welcome}</h1>
      <p className="text-gray-600 mb-10 text-lg leading-relaxed">{t.onboardingDesc}</p>

      <form onSubmit={handleSubmit} className="w-full space-y-6">
        <div className={currentLang === 'ar' ? 'text-right' : 'text-left'}>
          <label className="block text-green-700 font-semibold mb-2 pr-1 pl-1">{t.birthDate}</label>
          <input
            type="date"
            required
            className="w-full p-4 rounded-2xl border-2 border-green-100 focus:border-lime-400 focus:outline-none transition-all"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />
        </div>

        <div className={currentLang === 'ar' ? 'text-right' : 'text-left'}>
          <label className="block text-green-700 font-semibold mb-2 pr-1 pl-1">{t.gender}</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setGender('male')}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                gender === 'male' ? 'border-lime-500 bg-lime-50' : 'border-green-100'
              }`}
            >
              <span className="text-2xl">👨</span>
              <span className="font-bold">{t.male}</span>
            </button>
            <button
              type="button"
              onClick={() => setGender('female')}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                gender === 'female' ? 'border-lime-500 bg-lime-50' : 'border-green-100'
              }`}
            >
              <span className="text-2xl">👩</span>
              <span className="font-bold">{t.female}</span>
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={!birthDate || !gender}
          className="w-full lime-gradient text-white font-bold py-4 rounded-2xl shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50 mt-4"
        >
          {t.startNow}
        </button>
      </form>
    </div>
  );
};

export default Onboarding;
