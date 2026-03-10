export default function Timer({ timeLeft, totalTime = 15 }) {
  const percentage = (timeLeft / totalTime) * 100;
  
  // Déterminer la couleur en fonction du temps restant
  const getTimerColor = () => {
    if (percentage > 60) return "from-green-500 to-emerald-500";
    if (percentage > 30) return "from-yellow-500 to-orange-500";
    return "from-red-500 to-rose-500";
  };

  // Déterminer le texte en fonction du temps
  const getTimerMessage = () => {
    if (timeLeft <= 3) return "Dépêchez-vous ! ⚡";
    if (timeLeft <= 5) return "Plus que quelques secondes ! ⏰";
    return "";
  };

  return (
    <div className="flex flex-col items-end">
      {/* Timer circulaire */}
      <div className="relative w-20 h-20">
        {/* Cercle de fond */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="4"
          />
          {/* Cercle de progression */}
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke={`url(#gradient-${timeLeft})`}
            strokeWidth="4"
            strokeDasharray={226.2}
            strokeDashoffset={226.2 - (226.2 * percentage) / 100}
            className="transition-all duration-1000 ease-linear"
            strokeLinecap="round"
          />
          {/* Dégradé dynamique */}
          <defs>
            <linearGradient id={`gradient-${timeLeft}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={percentage > 60 ? "#10b981" : percentage > 30 ? "#f59e0b" : "#ef4444"} />
              <stop offset="100%" stopColor={percentage > 60 ? "#059669" : percentage > 30 ? "#d97706" : "#dc2626"} />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Texte du timer */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${
            timeLeft <= 3 ? 'text-red-500 animate-pulse' : 
            timeLeft <= 5 ? 'text-yellow-500' : 'text-white'
          }`}>
            {timeLeft}
          </span>
          <span className="text-[10px] text-white/60">secondes</span>
        </div>
      </div>

      {/* Message d'alerte */}
      {getTimerMessage() && (
        <div className={`mt-2 text-sm font-medium px-3 py-1 rounded-full animate-bounce ${
          timeLeft <= 3 ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
        }`}>
          {getTimerMessage()}
        </div>
      )}
    </div>
  );
}