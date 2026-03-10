import { useState } from "react";

export default function Options({ options, handleAnswer, isAnswered, selectedOption, correctAnswer }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const getOptionClass = (option, index) => {
    let baseClass = "p-4 rounded-xl border-2 text-left flex items-center transition-all duration-300 w-full ";
    
    if (!isAnswered) {
      return baseClass + "border-gray-200 bg-white hover:border-indigo-500 hover:bg-indigo-50 hover:shadow-lg hover:-translate-y-1 cursor-pointer";
    }
    
    if (option === correctAnswer) {
      return baseClass + "border-green-500 bg-green-100 text-green-700 cursor-not-allowed opacity-90";
    }
    
    if (option === selectedOption && option !== correctAnswer) {
      return baseClass + "border-red-500 bg-red-100 text-red-700 cursor-not-allowed opacity-90";
    }
    
    return baseClass + "border-gray-200 bg-white opacity-50 cursor-not-allowed";
  };

  // Lettres pour les options
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      {options.map((option, index) => (
        <button
          key={index}
          className={getOptionClass(option, index)}
          onClick={() => !isAnswered && handleAnswer(option)}
          disabled={isAnswered}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Lettre de l'option avec effet de hover */}
          <span className={`
            w-8 h-8 rounded-lg flex items-center justify-center font-bold mr-3 transition-all duration-300
            ${!isAnswered && hoveredIndex === index 
              ? 'bg-indigo-500 text-white' 
              : option === correctAnswer && isAnswered
              ? 'bg-green-500 text-white'
              : option === selectedOption && option !== correctAnswer && isAnswered
              ? 'bg-red-500 text-white'
              : 'bg-indigo-100 text-indigo-600'
            }
          `}>
            {letters[index]}
          </span>

          {/* Texte de l'option */}
          <span className="flex-1 text-gray-700 font-medium" dangerouslySetInnerHTML={{ __html: option }} />

          {/* Icône de validation (visible seulement après réponse) */}
          {isAnswered && (
            <span className="ml-3">
              {option === correctAnswer ? (
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : option === selectedOption ? (
                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              ) : null}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}