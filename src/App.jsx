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

  // Charger les participants
  useEffect(() => {
    const savedParticipants = localStorage.getItem("quizParticipants");
    if (savedParticipants) {
      setParticipants(JSON.parse(savedParticipants));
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
  };

  // Mode Admin
  if (!gameStarted && !isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="text-center">
          <button
            onClick={() => setIsAdmin(true)}
            className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            🎮 Créer une nouvelle partie
          </button>
          <p className="text-white/80 mt-4">(Mode administrateur)</p>
        </div>
      </div>
    );
  }

  if (isAdmin && !gameStarted) {
    return (
      <AdminPanel 
        onGameStart={handleGameStart}
        participants={participants}
      />
    );
  }

  if (!isAuthenticated && gameStarted) {
    return (
      <Login 
        onLogin={handleLogin} 
        participantsCount={participants.length}
        maxParticipants={15}
      />
    );
  }

  if (showRanking) {
    return (
      <Ranking 
        participants={participants} 
        currentUser={currentUser}
        onNewGame={resetGame}
      />
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">Chargement des questions...</h2>
        </div>
      </div>
    );
  }

  // Interface du quiz (identique à avant)
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">
      {/* ... reste du code du quiz ... */}
    </div>
  );
}

export default AppProjet;