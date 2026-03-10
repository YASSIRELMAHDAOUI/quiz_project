export default function Progress({ current, total }) {
  const progress = ((current + 1) / total) * 100;
  
  return (
    <div className="w-full space-y-2">
      {/* Texte et pourcentage */}
      <div className="flex justify-between items-center text-sm">
        <span className="font-medium text-white/90">
          Question {current + 1} / {total}
        </span>
        <span className="font-bold text-white">
          {Math.round(progress)}%
        </span>
      </div>
      
      {/* Barre de progression */}
      <div className="relative h-2 bg-white/30 rounded-full overflow-hidden">
        {/* Barre de progression animée */}
        <div 
          className="absolute left-0 top-0 h-full bg-white rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        >
          {/* Effet de brillance */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
        </div>
      </div>

      {/* Indicateurs visuels optionnels */}
      <div className="flex justify-between text-xs text-white/60">
        <span>Début</span>
        <span>Fin</span>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}