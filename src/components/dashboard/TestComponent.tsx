import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import Confetti from "react-confetti";

// Icons for better UI
import { FaArrowRight, FaArrowLeft, FaTrophy, FaRedo } from "react-icons/fa";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";

// --- Type Definitions ---

// Defines the shape of the 'options' object and the 'answer' key
type OptionKey = "a" | "b" | "c" | "d";

// Defines the structure of a single quiz question
interface Question {
  question: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
}

// Defines the structure for a leaderboard entry
interface LeaderboardEntry {
  username: string;
  score: number;
  date: string; // Stored as a string from toLocaleString()
  total: number;
}

// Defines the possible values for sorting the leaderboard
type SortByType = "score" | "date";

// --- Data ---
const computerQuizQuestions: Question[] = [
  {
    question: "What is the full form of CPU?",
    options: {
      a: "Central Program Unit",
      b: "Central Processing Unit",
      c: "Control Processing Unit",
      d: "Central Peripheral Unit",
    },
    answer: "b",
  },
  {
    question:
      "Which of the following is considered the 'brain' of the computer?",
    options: { a: "RAM", b: "Motherboard", c: "CPU", d: "Hard Drive" },
    answer: "c",
  },
  {
    question: "What does RAM stand for?",
    options: {
      a: "Read-Only Memory",
      b: "Random Access Memory",
      c: "Rapid Application Memory",
      d: "Real-time Access Memory",
    },
    answer: "b",
  },
  {
    question: "Which of these is an example of an output device?",
    options: { a: "Keyboard", b: "Mouse", c: "Scanner", d: "Monitor" },
    answer: "d",
  },
  {
    question:
      "What type of memory is volatile, meaning it loses its content when the power is turned off?",
    options: { a: "SSD", b: "HDD", c: "RAM", d: "ROM" },
    answer: "c",
  },
  {
    question: "How many bits are in a single byte?",
    options: { a: "4", b: "8", c: "16", d: "32" },
    answer: "b",
  },
  {
    question:
      "Which component is responsible for rendering images and video for display?",
    options: { a: "CPU", b: "PSU", c: "GPU", d: "RAM" },
    answer: "c",
  },
  {
    question: "What does 'OS' stand for in computing?",
    options: {
      a: "Operating System",
      b: "Open Software",
      c: "Optical Sensor",
      d: "Output Server",
    },
    answer: "a",
  },
  {
    question: "Which of the following is NOT an operating system?",
    options: { a: "Windows", b: "macOS", c: "Linux", d: "Microsoft Office" },
    answer: "d",
  },
  {
    question: "The main circuit board in a computer is called the...",
    options: {
      a: "Daughterboard",
      b: "Breadboard",
      c: "Motherboard",
      d: "Switchboard",
    },
    answer: "c",
  },
  {
    question:
      "Which storage device uses spinning magnetic platters to store data?",
    options: { a: "SSD", b: "USB Flash Drive", c: "RAM", d: "HDD" },
    answer: "d",
  },
  {
    question: "What does HTTP stand for?",
    options: {
      a: "HyperText Transfer Protocol",
      b: "High-Tier Transfer Protocol",
      c: "Home Tasking Transport Page",
      d: "Hyperlink Text Transfer Process",
    },
    answer: "a",
  },
  {
    question: "Which file extension commonly indicates a text document?",
    options: { a: ".jpg", b: ".mp3", c: ".txt", d: ".exe" },
    answer: "c",
  },
  {
    question: "What does LAN stand for?",
    options: {
      a: "Long Area Network",
      b: "Local Area Network",
      c: "Light Access Node",
      d: "Landline Associated Network",
    },
    answer: "b",
  },
  {
    question:
      "What piece of software is designed to prevent unauthorized access to a network?",
    options: { a: "Antivirus", b: "Firewall", c: "Ad-blocker", d: "VPN" },
    answer: "b",
  },
  {
    question: "A computer 'peripheral' is a device that is...",
    options: {
      a: "Essential for the computer to boot",
      b: "Connected externally to the computer",
      c: "Only used for gaming",
      d: "Part of the CPU",
    },
    answer: "b",
  },
  {
    question: "Which of these is a programming language?",
    options: { a: "HTML", b: "JPEG", c: "Python", d: "HTTP" },
    answer: "c",
  },
  {
    question: "What is the primary function of a web browser?",
    options: {
      a: "To send emails",
      b: "To create documents",
      c: "To access and display websites",
      d: "To protect against viruses",
    },
    answer: "c",
  },
  {
    question: "What does DNS stand for?",
    options: {
      a: "Data Naming System",
      b: "Domain Name System",
      c: "Digital Network Service",
      d: "Dynamic Naming Standard",
    },
    answer: "b",
  },
  {
    question: "Which unit represents one billion bytes?",
    options: {
      a: "Kilobyte (KB)",
      b: "Megabyte (MB)",
      c: "Gigabyte (GB)",
      d: "Terabyte (TB)",
    },
    answer: "c",
  },
  {
    question: "What type of software is a 'driver'?",
    options: {
      a: "Application Software",
      b: "System Software",
      c: "Malware",
      d: "Freeware",
    },
    answer: "b",
  },
  {
    question:
      "Which of the following is a type of malware that replicates itself to spread to other computers?",
    options: { a: "Trojan Horse", b: "Spyware", c: "Worm", d: "Ransomware" },
    answer: "c",
  },
  {
    question: "What is 'cloud computing'?",
    options: {
      a: "Storing data on your local computer",
      b: "Using weather prediction software",
      c: "Accessing services and data over the internet",
      d: "A new type of monitor display",
    },
    answer: "c",
  },
  {
    question: "What does GUI stand for?",
    options: {
      a: "General User Input",
      b: "Graphical User Interface",
      c: "Gaming Utility Integration",
      d: "Global User ID",
    },
    answer: "b",
  },
  {
    question: "What is the function of the BIOS or UEFI in a computer?",
    options: {
      a: "To run application software",
      b: "To cool the CPU",
      c: "To perform initial startup and hardware checks",
      d: "To connect to the internet",
    },
    answer: "c",
  },
  {
    question:
      "Which of these ports is most commonly used to connect a monitor for high-definition video?",
    options: { a: "USB 2.0", b: "Ethernet", c: "HDMI", d: "PS/2" },
    answer: "c",
  },
  {
    question: "The binary number system uses which digits?",
    options: { a: "0 and 1", b: "0 through 9", c: "1 and 2", d: "A through F" },
    answer: "a",
  },
  {
    question: "What is a 'pixel'?",
    options: {
      a: "A unit of CPU speed",
      b: "A type of computer memory",
      c: "The smallest unit of a digital image or display",
      d: "A network protocol",
    },
    answer: "c",
  },
  {
    question: "Which company developed the Windows operating system?",
    options: { a: "Apple", b: "Google", c: "Microsoft", d: "IBM" },
    answer: "c",
  },
  {
    question:
      "What is the file extension for a standard image file created by digital cameras?",
    options: { a: ".gif", b: ".jpeg", c: ".svg", d: ".png" },
    answer: "b",
  },
  {
    question: "What does an IP address do?",
    options: {
      a: "Identifies a device on a network",
      b: "Controls the monitor's brightness",
      c: "Stores user passwords",
      d: "The speed of the processor",
    },
    answer: "a",
  },
  {
    question:
      "Which device connects multiple computers together in a local network?",
    options: { a: "Modem", b: "Switch", c: "Projector", d: "Scanner" },
    answer: "b",
  },
  {
    question: "What is 'Open Source' software?",
    options: {
      a: "Software that is very expensive",
      b: "Software with source code available for modification",
      c: "Software that has not been finished",
      d: "Software that can only be used online",
    },
    answer: "b",
  },
  {
    question: "Which of the following is NOT a web browser?",
    options: { a: "Chrome", b: "Firefox", c: "Safari", d: "Adobe Photoshop" },
    answer: "d",
  },
  {
    question: "What does PSU stand for?",
    options: {
      a: "Program Storage Unit",
      b: "Primary System Utility",
      c: "Power Supply Unit",
      d: "Peripheral Speed Utility",
    },
    answer: "c",
  },
  {
    question: "In the context of computing, what is a 'bug'?",
    options: {
      a: "A feature that is working as intended",
      b: "An error or flaw in a computer program",
      c: "A small monitoring device",
      d: "A type of computer virus",
    },
    answer: "b",
  },
  {
    question:
      "Which of the following is a solid-state drive (SSD) characteristic?",
    options: {
      a: "Has many moving parts",
      b: "Is generally slower than an HDD",
      c: "Is less durable than an HDD",
      d: "Uses flash memory to store data",
    },
    answer: "d",
  },
  {
    question: "Who is considered one of the fathers of the World Wide Web?",
    options: {
      a: "Bill Gates",
      b: "Steve Jobs",
      c: "Tim Berners-Lee",
      d: "Charles Babbage",
    },
    answer: "c",
  },
  {
    question: "What does the 'S' in HTTPS stand for?",
    options: { a: "System", b: "Secure", c: "Service", d: "Speed" },
    answer: "b",
  },
  {
    question: "What is the process of restarting a computer called?",
    options: { a: "Booting", b: "Refreshing", c: "Compiling", d: "Executing" },
    answer: "a",
  },
  {
    question:
      "Which file format is designed for sharing documents and retaining their formatting?",
    options: { a: "MP3", b: "JPG", c: "PDF", d: "WAV" },
    answer: "c",
  },
  {
    question: "What is a 'cookie' in web terminology?",
    options: {
      a: "A small piece of data stored by a website on your computer",
      b: "A type of pop-up advertisement",
      c: "A computer virus",
      d: "A reward for visiting a website",
    },
    answer: "a",
  },
  {
    question: "Which of these is a measure of processor speed?",
    options: {
      a: "Gigabytes (GB)",
      b: "Gigahertz (GHz)",
      c: "Megabits per second (Mbps)",
      d: "Dots per inch (DPI)",
    },
    answer: "b",
  },
  {
    question:
      "What type of malware demands a payment to restore access to your data?",
    options: { a: "Adware", b: "Spyware", c: "Trojan", d: "Ransomware" },
    answer: "d",
  },
  {
    question: "Which key combination is commonly used to copy selected text?",
    options: { a: "Ctrl + X", b: "Ctrl + C", c: "Ctrl + V", d: "Ctrl + P" },
    answer: "b",
  },
  {
    question: "What is the function of a computer's 'cache' memory?",
    options: {
      a: "To store the operating system permanently",
      b: "To store frequently used data for quick access",
      c: "To store backups of all your files",
      d: "To provide power to the motherboard",
    },
    answer: "b",
  },
  {
    question:
      "Which of these represents the physical components of a computer system?",
    options: { a: "Software", b: "Firmware", c: "Hardware", d: "Shareware" },
    answer: "c",
  },
  {
    question: "What does Wi-Fi use to transmit data?",
    options: {
      a: "Light waves",
      b: "Sound waves",
      c: "Radio waves",
      d: "Ethernet cables",
    },
    answer: "c",
  },
  {
    question:
      "In a spreadsheet program, what is a single box where you can enter data called?",
    options: { a: "A field", b: "A record", c: "A cell", d: "A pixel" },
    answer: "c",
  },
  {
    question: "What does 'URL' stand for?",
    options: {
      a: "Universal Resource Link",
      b: "Uniform Resource Locator",
      c: "Universal Record Locator",
      d: "Uniform Record Link",
    },
    answer: "b",
  },
];
const rewards: string[] = [
  "🎉 Great job!",
  "👍 Keep it up!",
  "⭐ You're doing awesome!",
  "🔥 Nice work!",
  "💪 You got this!",
];

const PASS_PERCENTAGE = 70;
const NAME_REGEX = /^[A-Za-z\s_-]+$/;

const TestComponent: React.FC = () => {
  // --- State Hooks with Types ---
  const [username, setUsername] = useState<string>("");
  const [nameError, setNameError] = useState<string>("");
  const [nameEntered, setNameEntered] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortByType>("score");
  const [testStarted, setTestStarted] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, OptionKey>
  >({});
  const [timeLeft, setTimeLeft] = useState<number>(50 * 60);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [rewardMessage, setRewardMessage] = useState<string>("");
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [confettiMessage, setConfettiMessage] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);

  // --- Effects ---
  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem("quiz_selectedAnswers");
      const savedCurrentQ = localStorage.getItem("quiz_currentQuestion");
      const savedTimeLeft = localStorage.getItem("quiz_timeLeft");
      const savedTestStarted = localStorage.getItem("quiz_testStarted");
      const savedNameEntered = localStorage.getItem("quiz_nameEntered");
      const savedUsername = localStorage.getItem("quiz_username");

      if (savedAnswers)
        setSelectedAnswers(
          JSON.parse(savedAnswers) as Record<number, OptionKey>
        );
      if (savedCurrentQ) setCurrentQuestion(Number(savedCurrentQ));
      if (savedTimeLeft) setTimeLeft(Number(savedTimeLeft));
      if (savedTestStarted === "true") setTestStarted(true);
      if (savedNameEntered === "true") setNameEntered(true);
      if (savedUsername) setUsername(savedUsername);
    } catch (error) {
      console.error("Failed to load quiz state from localStorage", error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "quiz_selectedAnswers",
      JSON.stringify(selectedAnswers)
    );
    localStorage.setItem("quiz_currentQuestion", currentQuestion.toString());
    localStorage.setItem("quiz_timeLeft", timeLeft.toString());
    localStorage.setItem("quiz_testStarted", testStarted.toString());
    localStorage.setItem("quiz_nameEntered", nameEntered.toString());
    localStorage.setItem("quiz_username", username);
  }, [
    selectedAnswers,
    currentQuestion,
    timeLeft,
    testStarted,
    nameEntered,
    username,
  ]);

  // --- Functions with Typed Parameters ---
  const validateUsername = (name: string): string => {
    if (name.length > 15) return "Name cannot be longer than 15 characters";
    if (!NAME_REGEX.test(name))
      return "Name can only contain letters, spaces, hyphens, and underscores";
    if (/\d/.test(name)) return "Name cannot contain numbers";
    if (name.trim().length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const handleNameSubmit = (): void => {
    const error = validateUsername(username.trim());
    if (error) {
      setNameError(error);
    } else {
      setNameError("");
      setNameEntered(true);
    }
  };

  const handleStart = (): void => {
    setTestStarted(true);
    setTimeLeft(50 * 60);
    setSelectedAnswers({});
    setCurrentQuestion(0);
    setShowResult(false);
    setScore(0);
    setRewardMessage("");
    setShowConfetti(false);
    setConfettiMessage("");
    removeQuizStorage();
  };

  const saveScoreToLeaderboard = useCallback(
    (finalScore: number): void => {
      let leaderboard: LeaderboardEntry[] = JSON.parse(
        localStorage.getItem("quiz_leaderboard") || "[]"
      ) as LeaderboardEntry[];
      const date = new Date().toLocaleString();

      leaderboard.push({
        username,
        score: finalScore,
        date,
        total: computerQuizQuestions.length,
      });

      leaderboard.sort((a, b) => b.score - a.score);
      leaderboard = leaderboard.slice(0, 10);
      localStorage.setItem("quiz_leaderboard", JSON.stringify(leaderboard));
    },
    [username]
  );

  const handleEnd = useCallback((): void => {
    let correct = 0;
    computerQuizQuestions.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) {
        correct++;
      }
    });
    setScore(correct);
    setTestStarted(false);
    setShowResult(true);

    const percentage = (correct / computerQuizQuestions.length) * 100;
    if (percentage >= PASS_PERCENTAGE) {
      setShowConfetti(true);
      setConfettiMessage(
        `Congratulations ${username}! You passed with flying colors! 🎉`
      );
    }

    saveScoreToLeaderboard(correct);
    setRewardMessage("");
    removeQuizStorage();
  }, [selectedAnswers, username, saveScoreToLeaderboard]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>; // ✅ works in browser and Node

    if (testStarted && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    }

    if (timeLeft === 0 && testStarted) {
      handleEnd();
    }

    return () => clearInterval(timer);
  }, [testStarted, timeLeft, handleEnd]);

  const removeQuizStorage = (): void => {
    localStorage.removeItem("quiz_selectedAnswers");
    localStorage.removeItem("quiz_currentQuestion");
    localStorage.removeItem("quiz_timeLeft");
    localStorage.removeItem("quiz_testStarted");
    localStorage.removeItem("quiz_nameEntered");
    localStorage.removeItem("quiz_username");
  };

  const getLeaderboard = (): LeaderboardEntry[] => {
    const data = localStorage.getItem("quiz_leaderboard");
    const leaderboard: LeaderboardEntry[] = data
      ? (JSON.parse(data) as LeaderboardEntry[])
      : [];

    if (sortBy === "score") {
      leaderboard.sort((a, b) => b.score - a.score);
    } else if (sortBy === "date") {
      leaderboard.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }
    return leaderboard.slice(0, 10);
  };

  const leaderboard = getLeaderboard();

  const handleOptionSelect = (key: OptionKey): void => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: key });

    if (key === computerQuizQuestions[currentQuestion].answer) {
      const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
      setRewardMessage(randomReward);
    } else {
      setRewardMessage("");
    }
  };

  const handleNext = (): void => {
    setRewardMessage("");
    if (currentQuestion < computerQuizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrev = (): void => {
    setRewardMessage("");
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const formatTime = (): string => {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const s = String(timeLeft % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleRetry = (): void => {
    setTestStarted(false);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setTimeLeft(50 * 60);
    setShowResult(false);
    setScore(0);
    setRewardMessage("");
    setShowConfetti(false);
    setConfettiMessage("");
    setNameEntered(false);
    setUsername("");
    removeQuizStorage();
  };

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSortBy(e.target.value as SortByType);
  };

  const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setUsername(e.target.value);
  };

  const handleOptionKeyDown = (
    e: KeyboardEvent<HTMLLIElement>,
    key: OptionKey
  ): void => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleOptionSelect(key);
    }
  };

  const progressPercent =
    ((currentQuestion + 1) / computerQuizQuestions.length) * 100;

  // Primary Button Style (like "Sign In" button)
  const primaryButtonClasses =
    "flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer rounded-lg border-none bg-[var(--color-accent)] px-6 py-3 font-bold tracking-wider text-white shadow-lg shadow-[var(--color-accent)]/40 transition-all duration-200 hover:bg-[var(--color-border-hover)] hover:shadow-xl hover:shadow-[var(--color-border-hover)]/60 focus:bg-[var(--color-border-hover)] focus:outline-none";

  // Secondary Button Style (like "Dashboard" button)
  const secondaryButtonClasses =
    "flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer rounded-lg border-2 border-[var(--color-border-hover)] bg-transparent px-6 py-2.5 font-bold tracking-wider text-[var(--color-text-primary)] shadow-md transition-all duration-200 hover:bg-[var(--color-border-hover)] hover:text-white hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-transparent disabled:text-[var(--color-text-secondary)] disabled:shadow-none";

  return (
    <div
      className="flex min-h-screen w-full flex-col items-center bg-[var(--color-bg)] p-4 pt-8 text-[var(--color-text-primary)] sm:p-6 lg:p-8"
      ref={containerRef}
    >
      <h2 className="mb-6 text-center text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:mb-8 sm:text-4xl">
        Computer Fundamentals Quiz
      </h2>

      {/* --- Name Entry Card --- */}
      {!nameEntered && (
        <div className="w-full max-w-md rounded-xl bg-[var(--color-bg-card)] p-6 shadow-xl sm:p-8">
          <div className="flex flex-col gap-4">
            <label
              htmlFor="username"
              className="text-lg font-semibold text-[var(--color-text-primary)]"
            >
              Enter your name to start:
            </label>
            <input
              id="username"
              type="text"
              value={username}
              maxLength={15}
              onChange={handleUsernameChange}
              onKeyDown={(e) => e.key === "Enter" && handleNameSubmit()}
              placeholder="Your name"
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-interactive)] px-4 py-3 text-base text-[var(--color-text-primary)] transition-all placeholder:text-[var(--color-text-secondary)]/70 focus:border-[var(--color-border-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50"
            />
            <button className={primaryButtonClasses} onClick={handleNameSubmit}>
              Submit Name
            </button>
            {nameError && (
              <p className="mt-2 text-center font-medium text-red-500">
                {nameError}
              </p>
            )}
          </div>
        </div>
      )}

      {/* --- Start Test Button --- */}
      {nameEntered && !testStarted && !showResult && (
        <div className="flex flex-col items-center gap-4">
          <p className="text-xl">
            Welcome,{" "}
            <strong className="text-[var(--color-accent)]">{username}</strong>!
          </p>
          <button className={primaryButtonClasses} onClick={handleStart}>
            Start Test
          </button>
        </div>
      )}

      {/* --- Quiz Interface --- */}
      {testStarted && (
        <div className="w-full max-w-3xl">
          {/* Header: Timer and Progress */}
          <div className="mb-4 flex flex-col sm:flex-row justify-between items-center gap-4 rounded-xl bg-[var(--color-bg-card)] p-4 shadow-lg">
            <div
              aria-live="polite"
              className="font-mono text-2xl font-bold text-[var(--color-accent)]"
            >
              Time Left: {formatTime()}
            </div>
            <div className="w-full sm:w-1/2">
              <div
                className="w-full h-3 rounded-full bg-[var(--color-bg-interactive)] overflow-hidden"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progressPercent)}
              >
                <div
                  className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-300 ease-linear"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Question Card */}
          <div className="rounded-xl bg-[var(--color-bg-card)] p-6 shadow-xl sm:p-8">
            <h3 className="mb-1 font-semibold text-[var(--color-text-secondary)]">
              Question {currentQuestion + 1} of {computerQuizQuestions.length}
            </h3>
            <p className="mb-6 text-xl font-bold leading-tight text-[var(--color-text-primary)]">
              {computerQuizQuestions[currentQuestion].question}
            </p>
            <ul className="flex flex-col gap-3">
              {Object.entries(
                computerQuizQuestions[currentQuestion].options
              ).map(([key, value]) => (
                <li
                  key={key}
                  className={`flex cursor-pointer items-center gap-4 rounded-lg border-2 p-4 text-left font-medium transition-all duration-200 ${
                    selectedAnswers[currentQuestion] === key
                      ? "border-[var(--color-accent)] bg-[var(--color-bg-interactive)] ring-2 ring-[var(--color-accent)]/50"
                      : "border-[var(--color-border)] bg-transparent hover:border-[var(--color-accent)] hover:bg-[var(--color-bg-interactive)]"
                  }`}
                  onClick={() => handleOptionSelect(key as OptionKey)}
                  onKeyDown={(e) => handleOptionKeyDown(e, key as OptionKey)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={selectedAnswers[currentQuestion] === key}
                >
                  <strong className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-[var(--color-bg-interactive)] text-[var(--color-accent)]">
                    {key.toUpperCase()}
                  </strong>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
            {rewardMessage && (
              <div
                className="mt-4 rounded-lg bg-green-500/10 p-3 text-center font-semibold text-green-400"
                aria-live="polite"
              >
                {rewardMessage}
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="mt-6 flex justify-between">
            <button
              className={secondaryButtonClasses}
              onClick={handlePrev}
              disabled={currentQuestion === 0}
            >
              <FaArrowLeft /> Previous
            </button>
            {currentQuestion < computerQuizQuestions.length - 1 ? (
              <button className={primaryButtonClasses} onClick={handleNext}>
                Next <FaArrowRight />
              </button>
            ) : (
              <button
                className={`${primaryButtonClasses} bg-green-600 shadow-green-600/40 hover:bg-green-700`}
                onClick={handleEnd}
              >
                End Test <FiCheckCircle />
              </button>
            )}
          </div>
        </div>
      )}

      {/* --- Results Display --- */}
      {showResult && (
        <div className="w-full max-w-4xl rounded-xl bg-[var(--color-bg-card)] p-6 shadow-2xl sm:p-8">
          {showConfetti && (
            <Confetti
              width={window.innerWidth}
              height={window.innerHeight}
              recycle={false}
              numberOfPieces={400}
              gravity={0.15}
            />
          )}
          <div className="text-center">
            <h3 className="text-3xl font-bold text-[var(--color-text-primary)]">
              Test Completed!
            </h3>
            <p className="my-3 text-lg text-[var(--color-text-secondary)]">
              {confettiMessage}
            </p>
            <p className="text-5xl font-extrabold text-[var(--color-accent)]">
              {score}{" "}
              <span className="text-3xl font-bold text-[var(--color-text-secondary)]">
                / {computerQuizQuestions.length}
              </span>
            </p>
          </div>

          <div className="my-8 h-px w-full bg-[var(--color-border)]"></div>

          {/* Review and Leaderboard Tabs can be added here in the future if desired */}

          {/* Answer Review Section */}
          <div className="mb-8">
            <h4 className="mb-4 text-2xl font-bold text-center">
              Answer Review
            </h4>
            <div className="space-y-6">
              {computerQuizQuestions.map((q, index) => {
                const userAnswer = selectedAnswers[index];
                const correctAnswer = q.answer;
                const isCorrectUserAnswer = userAnswer === correctAnswer;

                if (isCorrectUserAnswer) {
                  console.log("Correct answer!");
                } else {
                  console.log("Wrong answer!");
                }
                return (
                  <div
                    key={index}
                    className="rounded-lg bg-[var(--color-bg-interactive)] p-4"
                  >
                    <p className="font-semibold text-[var(--color-text-primary)]">
                      <strong>Q{index + 1}:</strong> {q.question}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {Object.entries(q.options).map(([optKey, optValue]) => {
                        const isCorrectOption = optKey === correctAnswer;
                        const isSelectedOption = optKey === userAnswer;
                        return (
                          <li
                            key={optKey}
                            className={`flex items-center gap-3 rounded-md p-2 text-sm ${
                              isCorrectOption
                                ? "bg-green-500/10 text-green-300"
                                : isSelectedOption
                                ? "bg-red-500/10 text-red-400"
                                : "text-[var(--color-text-secondary)]"
                            }`}
                          >
                            {isCorrectOption ? (
                              <FiCheckCircle className="text-green-400" />
                            ) : isSelectedOption ? (
                              <FiXCircle className="text-red-400" />
                            ) : (
                              <span className="w-4 h-4"></span>
                            )}
                            <strong>{optKey.toUpperCase()}.</strong> {optValue}
                          </li>
                        );
                      })}
                    </ul>
                    {!userAnswer && (
                      <p className="mt-2 text-sm text-yellow-400">
                        You did not answer this question.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Leaderboard Section */}
          <div>
            <h4 className="mb-4 text-2xl font-bold text-center flex items-center justify-center gap-2">
              <FaTrophy /> Leaderboard (Top 10)
            </h4>
            <div className="mb-4 flex justify-end">
              <select
                id="sortBy"
                value={sortBy}
                onChange={handleSortChange}
                aria-label="Sort leaderboard"
                className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-interactive)] py-1 px-2 text-sm focus:border-[var(--color-border-hover)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)]/50"
              >
                <option value="score">Sort by Score</option>
                <option value="date">Sort by Date</option>
              </select>
            </div>
            {leaderboard.length === 0 ? (
              <p className="text-center text-[var(--color-text-secondary)]">
                No scores recorded yet. Be the first!
              </p>
            ) : (
              <ol className="space-y-2">
                {leaderboard.map(
                  ({ username: user, score: s, date, total }, i) => (
                    <li
                      key={i}
                      className={`flex items-center justify-between rounded-lg p-3 ${
                        i === 0
                          ? "bg-yellow-400/20 border-2 border-yellow-400/50"
                          : "bg-[var(--color-bg-interactive)]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-lg w-6 text-center">
                          {i + 1}
                        </span>
                        <span className="font-semibold">{user}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-lg text-[var(--color-accent)]">
                          {s} / {total}
                        </span>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                          {date}
                        </p>
                      </div>
                    </li>
                  )
                )}
              </ol>
            )}
          </div>

          <div className="mt-8 flex justify-center">
            <button className={primaryButtonClasses} onClick={handleRetry}>
              <FaRedo /> Retry Test
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestComponent;
