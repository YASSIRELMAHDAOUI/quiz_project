import { useState, useEffect } from "react";
import axios from "axios";

import Question from "./components/Question";
import Options from "./components/Options";
import Timer from "./components/Timer";
import Progress from "./components/Progress";
import Login from "./components/Login";
import AdminPanel from "./components/AdminPanel";
import Ranking from "./components/Ranking";

function AppProjet() {
  // États pour les questions
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // États pour la gestion
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [participants, setParticipants] = useState([]);
  const [showRanking, setShowRanking] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Vérifier le mode au chargement
  useEffect(() => {
    // Charger les participants depuis localStorage
    const savedParticipants = localStorage.getItem("quizParticipants");
    if (savedParticipants) {
      setParticipants(JSON.parse(savedParticipants));
    }

    // Vérifier le paramètre mode dans l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get('mode');
    
    // Si mode=login, on est en mode joueur (pas admin)
    if (mode === 'login') {
      console.log("Mode joueur détecté");
      setIsAdmin(false); // S'assurer que ce n'est pas l'admin
    }
  }, []);

  // Sauvegarder les participants
  useEffect(() => {
    if (participants.length > 0) {
      localStorage.setItem("quizParticipants", JSON.stringify(participants));
    }
  }, [participants]);

  // Fetch questions
  useEffect(() => {
    if (gameStarted) {
      axios
        .get("https://opentdb.com/api.php?amount=20&type=multiple")
        .then((res) => setQuestions(res.data.results))
        .catch((err) => console.error("Error fetching questions:", err));
    }
  }, [gameStarted]);

  // Shuffle options
  useEffect(() => {
    if (questions.length > 0 && currentQuestion < questions.length) {
      const q = questions[currentQuestion];
      const shuffled = shuffleArray([
        ...q.incorrect_answers,
        q.correct_answer,
      ]);
      setOptions(shuffled);
      setTimeLeft(15);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  }, [currentQuestion, questions]);

  // Timer
  useEffect(() => {
    if (!gameStarted || !isAuthenticated) return;
    
    if (timeLeft === 0 && !isAnswered && questions.length > 0) {
      handleTimeout();
      return;
    }
    
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, isAnswered, questions.length, gameStarted, isAuthenticated]);

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

  const handleTimeout = () => {
    if (!isAnswered) {
      setIsAnswered(true);
      setTimeout(() => {
        nextQuestion();
      }, 1000);
    }
  };

  const handleAnswer = (option) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);
    
    const isCorrect = questions[currentQuestion].correct_answer === option;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      nextQuestion();
    }, 1500);
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 >= questions.length) {
      finishQuiz();
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const finishQuiz = () => {
    const updatedParticipants = participants.map(p => 
      p.pseudo === currentUser ? { ...p, score: score } : p
    );
    setParticipants(updatedParticipants);
    setShowRanking(true);
  };

  const handleLogin = (pseudo) => {
    const newParticipant = { pseudo, score: 0 };
    const updatedParticipants = [...participants, newParticipant];
    setParticipants(updatedParticipants);
    setCurrentUser(pseudo);
    setIsAuthenticated(true);
    setGameStarted(true);
  };

  const handleGameStart = () => {
    setGameStarted(true);
  };

  const resetGame = () => {
    localStorage.removeItem("quizParticipants");
    setParticipants([]);
    setGameStarted(false);
    setIsAuthenticated(false);
    setCurrentUser("");
    setShowRanking(false);
    setQuestions([]);
    setCurrentQuestion(0);
    setScore(0);
    setIsAdmin(false);
    
    // Rediriger vers la page d'accueil
    window.location.href = window.location.origin;
  };

  // Vérifier le mode dans l'URL
  const urlParams = new URLSearchParams(window.location.search);
  const mode = urlParams.get('mode');

  // LOGIQUE DE RENDU CORRIGÉE
  
  // 1. PRIORITÉ ABSOLUE : Si mode=login et pas authentifié, afficher Login
  if (mode === 'login' && !isAuthenticated) {
    return (
      <Login 
        onLogin={handleLogin} 
        participantsCount={participants.length}
        maxParticipants={15}
      />
    );
  }

  // 2. Si admin activé et jeu pas démarré, afficher AdminPanel
  if (isAdmin && !gameStarted) {
    return (
      <AdminPanel 
        onGameStart={handleGameStart}
        participants={participants}
      />
    );
  }

  // 3. Si classement à afficher
  if (showRanking) {
    return (
      <Ranking 
        participants={participants} 
        currentUser={currentUser}
        onNewGame={resetGame}
      />
    );
  }

  // 4. Si jeu démarré mais questions pas chargées
  if (gameStarted && questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">Chargement des questions...</h2>
        </div>
      </div>
    );
  }

  // 5. PAGE D'ACCUEIL (par défaut)
  if (!isAdmin && !isAuthenticated && !gameStarted && mode !== 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-8">🎮 Quiz Challenge</h1>
          <button
            onClick={() => setIsAdmin(true)}
            className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            🎮 Créer une nouvelle partie
          </button>
          <p className="text-white/80 mt-4">(Mode administrateur)</p>
          
          <div className="mt-8 p-4 bg-white/10 rounded-lg">
            <p className="text-white text-sm">
              URL pour les joueurs : <br />
              <span className="font-mono text-xs bg-white/20 p-2 rounded mt-2 block">
                {window.location.origin}/?mode=login
              </span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Interface du quiz
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">
      {/* Bannière du joueur */}
      <div className="fixed top-0 left-0 right-0 bg-indigo-900/50 backdrop-blur-lg text-white py-2 px-4">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="font-semibold">{currentUser}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Participants: {participants.length}/15</span>
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 font-bold">{score}</span>
              <span className="text-sm">pts</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden animate-slideIn mt-12">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <Progress current={currentQuestion} total={questions.length} />
            <Timer timeLeft={timeLeft} totalTime={15} />
          </div>
        </div>

        <div className="p-8">
          <Question 
            question={questions[currentQuestion].question}
            category={questions[currentQuestion].category}
            difficulty={questions[currentQuestion].difficulty}
          />
          
          <Options 
            options={options} 
            handleAnswer={handleAnswer}
            isAnswered={isAnswered}
            selectedOption={selectedOption}
            correctAnswer={questions[currentQuestion]?.correct_answer}
          />
        </div>

        {isAnswered && (
          <div className="p-6 bg-gray-50 border-t border-gray-200">
            <div className="text-center text-lg font-medium">
              {selectedOption === questions[currentQuestion].correct_answer ? (
                <span className="text-green-600 flex items-center justify-center">
                  <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Bonne réponse ! +1 point
                </span>
              ) : (
                <span className="text-red-600">
                  ✗ La bonne réponse était : {questions[currentQuestion].correct_answer}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}

export default AppProjet;