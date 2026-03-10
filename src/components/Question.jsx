export default function Question({ question, category, difficulty }) {
  const difficultyColors = {
    easy: "bg-green-100 text-green-700 border-green-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    hard: "bg-red-100 text-red-700 border-red-200"
  };

  // Nettoyer le texte des entités HTML
  const cleanQuestion = question.replace(/&quot;/g, '"')
                                 .replace(/&#039;/g, "'")
                                 .replace(/&amp;/g, "&")
                                 .replace(/&lt;/g, "<")
                                 .replace(/&gt;/g, ">")
                                 .replace(/&eacute;/g, "é")
                                 .replace(/&egrave;/g, "è")
                                 .replace(/&ecirc;/g, "ê")
                                 .replace(/&agrave;/g, "à")
                                 .replace(/&ccedil;/g, "ç");

  return (
    <div className="space-y-6">
      {/* Métadonnées de la question */}
      {(category || difficulty) && (
        <div className="flex items-center gap-3 flex-wrap">
          {category && (
            <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-5-5A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span className="text-sm font-medium">{category}</span>
            </div>
          )}
          
          {difficulty && (
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${difficultyColors[difficulty] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-sm font-medium capitalize">{difficulty}</span>
            </div>
          )}
        </div>
      )}

      {/* La question */}
      <div className="relative">
        {/* Décoration */}
        <div className="absolute -left-2 top-0 w-1 h-12 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
        
        {/* Titre de la question */}
        <h2 
          className="text-2xl md:text-3xl font-bold text-gray-800 pl-4 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: cleanQuestion }}
        />
      </div>

      {/* Indicateur de progression visuel */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Sélectionnez la bonne réponse parmi les propositions ci-dessous</span>
      </div>
    </div>
  );
}