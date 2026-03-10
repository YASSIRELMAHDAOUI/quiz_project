import { useState, useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function Login({ onLogin, participantsCount, maxParticipants = 15 }) {
  const [pseudo, setPseudo] = useState("");
  const [error, setError] = useState("");
  const [scanComplete, setScanComplete] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);

  useEffect(() => {
    // Initialiser le scanner QR code
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    scanner.render(success, error);

    function success(result) {
      scanner.clear();
      setScanSuccess(true);
      setScanComplete(true);
      // Le résultat du scan peut être utilisé pour validation si besoin
      console.log("QR Code scanné:", result);
    }

    function error(err) {
      console.warn(err);
    }

    return () => {
      scanner.clear().catch(console.error);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!pseudo) {
      setError("Veuillez entrer votre pseudo");
      return;
    }

    if (!scanSuccess) {
      setError("Veuillez scanner le QR code d'abord");
      return;
    }

    if (participantsCount >= maxParticipants) {
      setError("Désolé, le nombre maximum de participants (15) est atteint");
      return;
    }

    onLogin(pseudo);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fadeIn">
        
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Quiz Challenge</h1>
          <p className="text-gray-600 mt-2">Scannez le QR code pour rejoindre</p>
        </div>

        {/* Compteur de places */}
        <div className="bg-indigo-50 rounded-xl p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-indigo-700 font-semibold">Places disponibles</span>
            <span className="text-2xl font-bold text-indigo-600">
              {maxParticipants - participantsCount}/{maxParticipants}
            </span>
          </div>
          <div className="w-full h-2 bg-indigo-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-600 transition-all duration-500"
              style={{ width: `${(participantsCount / maxParticipants) * 100}%` }}
            />
          </div>
        </div>

        {/* Scanner QR Code */}
        <div className="mb-6">
          <div className="bg-gray-100 rounded-xl p-4">
            <div id="qr-reader" className="w-full"></div>
            {scanSuccess && (
              <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-xl flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">QR code scanné avec succès !</span>
              </div>
            )}
          </div>
        </div>

        {/* Formulaire pseudo */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Votre pseudo
            </label>
            <input
              type="text"
              value={pseudo}
              onChange={(e) => setPseudo(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              placeholder="Entrez votre pseudo"
              disabled={!scanSuccess}
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={!scanSuccess}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
              scanSuccess
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl transform hover:-translate-y-1'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Rejoindre le quiz
          </button>
        </form>
      </div>
    </div>
  );
}