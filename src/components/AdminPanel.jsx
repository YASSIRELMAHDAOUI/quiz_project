import { useState, useEffect } from "react";
import QRCode from "qrcode";

export default function AdminPanel({ onGameStart, participants }) {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [gameReady, setGameReady] = useState(false);

  // Générer le QR code au chargement
  useEffect(() => {
    generateQRCode();
  }, []);

  const generateQRCode = async () => {
    try {
      // URL FIXE avec le paramètre mode=login pour que les joueurs arrivent directement sur la page de connexion
      const gameUrl = "https://quiz-project-qfmg3ya6k-yasser-elmehdaouis-projects.vercel.app/?mode=login";
      
      const url = await QRCode.toDataURL(gameUrl, {
        width: 400,
        margin: 2,
        color: {
          dark: "#4f46e5",
          light: "#ffffff"
        }
      });
      setQrCodeUrl(url);
      setGameReady(true);
    } catch (err) {
      console.error("Erreur génération QR code:", err);
    }
  };

  const startGame = () => {
    if (participants.length >= 1) {
      onGameStart();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 max-w-2xl w-full border border-white/20">
        
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🎮 Panneau d'Administration</h1>
          <p className="text-white/80">Les joueurs scannent ce QR code pour rejoindre</p>
        </div>

        {/* QR Code */}
        <div className="bg-white rounded-2xl p-8 mb-8 flex flex-col items-center">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">QR Code d'accès</h3>
          {qrCodeUrl ? (
            <>
              <img 
                src={qrCodeUrl} 
                alt="QR Code" 
                className="w-64 h-64 mb-4"
              />
              <p className="text-sm text-gray-500 text-center">
                Scannez ce code avec votre téléphone<br />
                pour rejoindre la partie
              </p>
              {/* Affichage de l'URL pour vérification */}
              <div className="mt-4 p-3 bg-indigo-50 rounded-lg w-full">
                <p className="text-xs text-indigo-600 font-mono break-all text-center">
                  URL: https://quiz-project-qfmg3ya6k-yasser-elmehdaouis-projects.vercel.app/?mode=login
                </p>
              </div>
            </>
          ) : (
            <div className="w-64 h-64 bg-gray-200 rounded-xl flex items-center justify-center mb-4">
              <span className="text-gray-400">Génération du QR code...</span>
            </div>
          )}
        </div>

        {/* Participants */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Participants inscrits ({participants.length}/15)
          </h3>
          
          {participants.length === 0 ? (
            <p className="text-white/60 text-center py-4">
              En attente de joueurs...
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {participants.map((p, index) => (
                <div key={index} className="bg-white/10 rounded-lg px-3 py-2 flex items-center gap-2">
                  <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                  <span className="text-white text-sm truncate">{p.pseudo}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bouton de lancement */}
        <button
          onClick={startGame}
          disabled={participants.length === 0}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 ${
            participants.length > 0
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-xl transform hover:-translate-y-1' 
              : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
          }`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Lancer le quiz ({participants.length} joueur{participants.length > 1 ? 's' : ''})
        </button>

        {/* Instructions */}
        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
          <h4 className="text-white font-semibold mb-2">📋 Instructions :</h4>
          <ul className="text-white/70 text-sm space-y-1">
            <li>1. Les joueurs scannent le QR code avec leur téléphone</li>
            <li>2. Ils arrivent directement sur la page de connexion</li>
            <li>3. Ils entrent leur pseudo et rejoignent la partie</li>
            <li>4. Lancez le quiz quand tous les joueurs sont connectés</li>
          </ul>
        </div>
      </div>
    </div>
  );
}