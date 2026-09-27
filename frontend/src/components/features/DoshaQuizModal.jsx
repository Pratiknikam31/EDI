import React, { useState, useEffect } from 'react';
import { jsonServerUrl } from '../../utils/jsonServer';

export const DoshaQuizModal = ({ isOpen, onClose, onQuizComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentAnswers, setCurrentAnswers] = useState({}); // Stores { questionId: selectedOptionIndex }
  const [doshaResultsMap, setDoshaResultsMap] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quizComplete, setQuizComplete] = useState(false);
  const [userDosha, setUserDosha] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      // Reset quiz state when modal closes
      setCurrentQuestionIndex(0);
      setCurrentAnswers({});
      setQuizComplete(false);
      setUserDosha(null);
      return;
    }

    const fetchQuizData = async () => {
      try {
        const questionsRes = await fetch(jsonServerUrl('doshaQuizQuestions'));
        const resultsRes = await fetch(jsonServerUrl('doshaResults'));

        if (!questionsRes.ok || !resultsRes.ok) {
          throw new Error('Failed to fetch quiz data.');
        }

        const fetchedQuestions = await questionsRes.json();
        const fetchedResults = await resultsRes.json();

        setQuestions(fetchedQuestions);
        setDoshaResultsMap(fetchedResults);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching quiz data:", err);
        setError(err);
        setLoading(false);
      }
    };

    fetchQuizData();
  }, [isOpen]);

  if (!isOpen) return null;

  if (loading) return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white/80 backdrop-blur-lg rounded-xl shadow-2xl border border-primary-200 p-6 sm:p-8 w-full max-w-md text-gray-700 text-center">
        <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 border-b-2 border-primary-600 mx-auto mb-4"></div>
        <p className="text-sm sm:text-base">Loading quiz...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white/80 backdrop-blur-lg rounded-xl shadow-2xl border border-red-200 p-6 sm:p-8 w-full max-w-md text-red-600 text-center">
        <p className="text-sm sm:text-base mb-4">Error loading quiz: {error.message}</p>
        <button onClick={onClose} className="mt-4 px-4 sm:px-6 py-2 sm:py-3 bg-health-500 text-white rounded-lg font-medium text-sm sm:text-base">Close</button>
      </div>
    </div>
  );

  const handleOptionChange = (questionId, optionIndex) => {
    setCurrentAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleNextQuestion = () => {
    // Check if an answer is selected for the current question
    if (currentAnswers[questions[currentQuestionIndex].id] === undefined) {
      alert('Please select an option before proceeding!');
      return;
    }
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateDosha();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateDosha = async () => {
    let vataScore = 0;
    let pittaScore = 0;
    let kaphaScore = 0;

    questions.forEach(q => {
      const selectedOptionIndex = currentAnswers[q.id];
      if (selectedOptionIndex !== undefined) {
        const scores = q.options[selectedOptionIndex].score;
        vataScore += scores.vata || 0;
        pittaScore += scores.pitta || 0;
        kaphaScore += scores.kapha || 0;
      }
    });

    // Determine the dominant dosha
    const scores = { Vata: vataScore, Pitta: pittaScore, Kapha: kaphaScore };
    let dominantDosha = '';
    let maxScore = -1;

    for (const dosha in scores) {
      if (scores[dosha] > maxScore) {
        maxScore = scores[dosha];
        dominantDosha = dosha;
      } else if (scores[dosha] === maxScore) {
        // Handle ties: For simplicity, if tied, prioritize Vata > Pitta > Kapha or state 'balanced' or a dual-dosha
        // For now, let's just pick the first one encountered if tied.
        // A more sophisticated system would have specific rules for dual/tri-doshas.
      }
    }

    const result = doshaResultsMap.find(d => d.type === dominantDosha);

    // Save user's dosha to localStorage and potentially backend
    const currentUser = JSON.parse(localStorage.getItem('ayu_currentUser'));
    if (currentUser) {
      const updatedUser = { ...currentUser, doshaType: dominantDosha };
      localStorage.setItem('ayu_currentUser', JSON.stringify(updatedUser));

      // Mock API update for the user (PUT request to update existing user)
      try {
        await fetch(jsonServerUrl(`users/${currentUser.id || currentUser._id}`), {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedUser),
        });
      } catch (apiError) {
        console.error("Failed to update user's dosha on mock API:", apiError);
        // Don't block the frontend, but log the error
      }
    }

    setUserDosha(result);
    setQuizComplete(true);
    if (onQuizComplete) {
      onQuizComplete(result); // Notify parent component (AyurvedicInsightsPage)
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white/90 backdrop-blur-lg rounded-xl shadow-2xl border border-primary-200 p-4 sm:p-6 md:p-8 w-full max-w-lg min-h-[400px] flex flex-col my-4 sm:my-8 animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-3 sm:top-4 right-3 sm:right-4 text-gray-600 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-gray-100"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <h2 className="text-2xl sm:text-3xl font-bold text-health-600 mb-4 sm:mb-6 text-center font-rajdhani">
          {quizComplete ? 'Your Dosha Result' : 'Discover Your Dosha'}
        </h2>

        {!quizComplete ? (
          <div className="flex-grow flex flex-col justify-between">
            <div className="mb-4 sm:mb-6">
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <p className="text-sm sm:text-base text-gray-600">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </p>
                <div className="w-1/3 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary-500 to-health-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-primary-600 mb-3 sm:mb-4">{currentQuestion?.question}</h3>
              <div className="space-y-2 sm:space-y-3">
                {currentQuestion?.options.map((option, index) => (
                  <label key={index} className="flex items-center p-3 sm:p-4 rounded-lg bg-white hover:bg-primary-50 border border-gray-200 hover:border-primary-300 cursor-pointer transition-all duration-200">
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      checked={currentAnswers[currentQuestion.id] === index}
                      onChange={() => handleOptionChange(currentQuestion.id, index)}
                      className="form-radio h-4 w-4 sm:h-5 sm:w-5 text-health-500 focus:ring-health-500"
                    />
                    <span className="ml-3 text-sm sm:text-base text-gray-700">{option.text}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex justify-between mt-auto pt-4 border-t border-gray-200">
              <button
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all text-sm sm:text-base ${
                  currentQuestionIndex === 0 ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-primary-500 text-white hover:bg-primary-600'
                }`}
              >
                Previous
              </button>
              <button
                onClick={handleNextQuestion}
                className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg bg-health-500 text-white font-medium hover:bg-health-600 transition-all text-sm sm:text-base"
              >
                {currentQuestionIndex === questions.length - 1 ? 'Get My Dosha' : 'Next'}
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center flex-grow flex flex-col justify-center">
            {userDosha ? (
              <>
                <p className="text-base sm:text-lg text-gray-600 mb-2">Based on your answers, your dominant Dosha is:</p>
                <p className="text-4xl sm:text-5xl font-bold text-primary-600 mb-4 font-rajdhani">{userDosha.type}</p>
                <p className="text-sm sm:text-base text-gray-600 mb-4">{userDosha.description}</p>
                <h4 className="text-lg sm:text-xl font-semibold text-health-600 mt-4 sm:mt-6 mb-2 sm:mb-3">Personalized Advice:</h4>
                <ul className="list-disc list-inside text-left mx-auto max-w-xs sm:max-w-sm text-gray-600 text-sm sm:text-base space-y-1 sm:space-y-2">
                  {userDosha.advice.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="text-red-500 text-sm sm:text-base">Could not determine your Dosha. Please try again.</p>
            )}
            <button
              onClick={onClose}
              className="mt-6 sm:mt-8 mx-auto px-6 sm:px-8 py-2 sm:py-3 rounded-lg bg-gradient-to-r from-primary-500 to-health-500 text-white font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all text-sm sm:text-base"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};