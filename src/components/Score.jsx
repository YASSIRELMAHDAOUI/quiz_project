export default function Score({ score, total }) {
  const percentage = (score / total) * 100;
  
  const getMessage = () => {
    if (percentage === 100) return "Parfait ! 🏆";
    if (percentage >= 80) return "Excellent ! 🌟";
    if (percentage >= 60) return "Très bien ! 👏";
    if (percentage >= 40) return "Pas mal ! 💪";
    if (percentage >= 20) return "Peut mieux faire 📚";
    return "Continuez à vous entraîner ! 🎯";
  };

  const getEmoji = () => {
    if (percentage >= 80) return "🎉";
    if (percentage >= 60) return "👍";
    if (percentage >= 40) return "😊";
    return "💪";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full transform hover:scale-105 transition-all duration-500 animate-fadeIn">
        
        {/* Icône de score */}
        <div className="relative mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl">
            <span className="text-5xl font-bold text-white">{score}</span>
          </div>
          
          {/* Cercle de progression */}
          <svg className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-32 -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="58"
              fill="none"
              stroke="#e0e7ff"
              strokeWidth="4"
            />
            <circle
              cx="64"
              cy="64"
              r="58"
              fill="none"
              stroke="#4f46e5"
              strokeWidth="6"
              strokeDasharray={364.4}
              strokeDashoffset={364.4 - (364.4 * percentage) / 100}
              className="transition-all duration-1000 ease-out"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Message de félicitations */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {getEmoji()} Score Final
          </h1>
          <p className="text-2xl font-semibold text-indigo-600 mb-4">
            {score} / {total}
          </p>
          <p className="text-xl text-gray-600">
            {getMessage()}
          </p>
        </div>

        {/* Statistiques */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-500 mb-1">Réussite</p>
              <p className="text-2xl font-bold text-indigo-600">{percentage}%</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Bonnes réponses</p>
              <p className="text-2xl font-bold text-green-600">{score}</p>
            </div>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="space-y-3">
          <button
            onClick={() => window.location.reload()}
            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Rejouer
          </button>
          
          <button
            onClick={() => window.location.href = '/'}
            className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Accueil
          </button>
        </div>

        {/* Message personnalisé selon le score */}
        {percentage === 100 && (
          <div className="mt-6 text-center animate-bounce">
            <span className="inline-block px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">
              🏆 Score parfait ! Vous êtes un champion !
            </span>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}