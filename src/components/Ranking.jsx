// Ajoutez cette prop et ce bouton
export default function Ranking({ participants, currentUser, onNewGame }) {
  // ... reste du code ...

  {/* Boutons d'action */}
  <div className="flex gap-4 mt-8">
    <button
      onClick={onNewGame}
      className="flex-1 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
    >
      Nouvelle partie
    </button>
    <button
      onClick={() => window.location.href = '/'}
      className="flex-1 py-4 bg-white/10 backdrop-blur-lg text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
    >
      Accueil
    </button>
  </div>
}