import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { PrimaryButton, SecondaryButton } from '../components/common/Button';
import { getDoshaQuizData } from '../data/doshaQuizData';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const DoshaQuizPage = () => {
  const { language, t } = useLanguage();
  const { user, updateProfile } = useAuth();
  const quizData = getDoshaQuizData(language);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndices, setSelectedOptionIndices] = useState({});
  const [doshaScores, setDoshaScores] = useState({ vata: 0, pitta: 0, kapha: 0 });
  const [resultKey, setResultKey] = useState(null);

  const handleOptionSelect = (questionId, optionIndex) => {
    setSelectedOptionIndices(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      calculateDosha();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prevIndex => prevIndex - 1);
    }
  };

  const calculateDosha = () => {
    let finalVata = 0;
    let finalPitta = 0;
    let finalKapha = 0;

    quizData.questions.forEach(q => {
      const selectedIdx = selectedOptionIndices[q.id];
      if (selectedIdx !== undefined && q.options[selectedIdx]) {
        const impact = q.options[selectedIdx].doshaImpact;
        finalVata += impact.vata;
        finalPitta += impact.pitta;
        finalKapha += impact.kapha;
      }
    });

    setDoshaScores({ vata: finalVata, pitta: finalPitta, kapha: finalKapha });

    const scores = [
      { name: 'Vata', score: finalVata },
      { name: 'Pitta', score: finalPitta },
      { name: 'Kapha', score: finalKapha },
    ];

    scores.sort((a, b) => b.score - a.score);

    const highestScore = scores[0].score;
    const dominantDoshas = scores.filter(s => s.score === highestScore);

    let calculatedKey;
    if (dominantDoshas.length === 3) {
      calculatedKey = "Tri-Dosha";
    } else if (dominantDoshas.length === 2) {
      calculatedKey = "Dual-Dosha";
    } else {
      calculatedKey = dominantDoshas[0].name;
    }

    setResultKey(calculatedKey);
    if (updateProfile) {
      updateProfile({ bodyType: calculatedKey });
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionIndices({});
    setDoshaScores({ vata: 0, pitta: 0, kapha: 0 });
    setResultKey(null);
  };

  const currentQuestion = quizData.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quizData.questions.length - 1;
  const progress = ((currentQuestionIndex + 1) / quizData.questions.length) * 100;
  const resultDosha = resultKey && quizData.doshaResults ? quizData.doshaResults[resultKey] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-health-50">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-12" />
      
      <div className="relative overflow-hidden">
        <DNAHelixBackground />
        
        <div className="relative z-10 container-medical py-16">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-health-100 rounded-full text-health-700 text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"></path>
              </svg>
              {t('doshaQuiz.discoverYourConstitution')}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 font-rajdhani">
              {quizData.title}
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {quizData.description}
            </p>
          </div>

          {!resultDosha ? (
            <div className="max-w-3xl mx-auto">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{t('doshaQuiz.question')} {currentQuestionIndex + 1} {t('doshaQuiz.of')} {quizData.questions.length}</span>
                  <span>{Math.round(progress)}% {t('doshaQuiz.complete')}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary-500 to-health-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Question Card */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
                  {currentQuestion.text}
                </h3>
                
                <div className="space-y-4">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedOptionIndices[currentQuestion.id] === index;
                    return (
                      <button
                        key={index}
                        onClick={() => handleOptionSelect(currentQuestion.id, index)}
                        className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 flex items-center
                          ${isSelected
                            ? 'bg-primary-50 border-primary-500 text-primary-700 shadow-md'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-primary-300 hover:bg-primary-50'
                          }`}
                      >
                        <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center flex-shrink-0
                          ${isSelected
                            ? 'border-primary-500 bg-primary-500'
                            : 'border-gray-300'
                          }`}>
                          {isSelected && (
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                            </svg>
                          )}
                        </div>
                        <span className="flex-1">{option.text}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                  <SecondaryButton
                    onClick={handlePreviousQuestion}
                    disabled={currentQuestionIndex === 0}
                    className="disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t('doshaQuiz.previous')}
                  </SecondaryButton>
                  <PrimaryButton
                    onClick={handleNextQuestion}
                    disabled={selectedOptionIndices[currentQuestion.id] === undefined}
                    className="disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLastQuestion ? t('doshaQuiz.getMyDosha') : t('doshaQuiz.nextQuestion')}
                  </PrimaryButton>
                </div>
              </div>
            </div>
          ) : (
            /* Results Display */
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                {/* Results Header */}
                <div className="bg-gradient-to-r from-primary-500 to-health-500 p-8 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-white font-rajdhani mb-2">
                    {t('doshaQuiz.yourPrimaryDosha')} {resultDosha.name}
                  </h2>
                  <p className="text-white/80">
                    Vata: {doshaScores.vata} | Pitta: {doshaScores.pitta} | Kapha: {doshaScores.kapha}
                  </p>
                </div>

                {/* Results Content */}
                <div className="p-8">
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {t('doshaQuiz.aboutYourDoshaType')}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{resultDosha.description}</p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-health-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                      </svg>
                      {t('doshaQuiz.tipsForBalance')}
                    </h3>
                    <ul className="space-y-3">
                      {resultDosha.balanceTips.map((tip, index) => (
                        <li key={index} className="flex items-start text-gray-600">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-health-100 text-health-600 flex items-center justify-center mr-3 mt-0.5">
                            {index + 1}
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-center pt-6 border-t border-gray-100">
                    <PrimaryButton onClick={resetQuiz} className="px-8 py-4">
                      {t('doshaQuiz.retakeQuiz')}
                    </PrimaryButton>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoshaQuizPage;