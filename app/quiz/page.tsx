"use client"
import { button } from "motion/react-client";
import { use, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function QuizPage() {
    const router = useRouter()
    const questions = [
        {
            "id": 1,
            "question": "What is the capital of France?",
            "options": ["Paris", "Rome", "Berlin", "Madrid"],
            "correctAnswer": "Paris"
        },
        {
            "id": 2,
            "question": "Which language runs in a web browser?",
            "options": ["Java", "C", "Python", "JavaScript"],
            "correctAnswer": "JavaScript"
        },
        {
            "id": 3,
            "question": "Who is known as the father of computers?",
            "options": ["Charles Babbage", "Alan Turing", "Tim Berners-Lee", "John Von Neumann"],
            "correctAnswer": "Charles Babbage"
        },
        {
            "id": 4,
            "question": "Which company developed the React library?",
            "options": ["Google", "Facebook", "Microsoft", "Amazon"],
            "correctAnswer": "Facebook"
        },
        {
            "id": 5,
            "question": "What does CSS stand for?",
            "options": ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
            "correctAnswer": "Cascading Style Sheets"
        },
        {
            "id": 6,
            "question": "Which of the following is NOT a programming language?",
            "options": ["Python", "HTML", "C++", "Java"],
            "correctAnswer": "HTML"
        },
        {
            "id": 7,
            "question": "What is the smallest prime number?",
            "options": ["0", "1", "2", "3"],
            "correctAnswer": "2"
        },
        {
            "id": 8,
            "question": "In which year was Bitcoin launched?",
            "options": ["2008", "2009", "2010", "2011"],
            "correctAnswer": "2009"
        },
        {
            "id": 9,
            "question": "What does HTTP stand for?",
            "options": ["Hyper Text Transfer Protocol", "Hyper Transfer Text Protocol", "High Transfer Text Protocol", "Hyperlink Text Transfer Protocol"],
            "correctAnswer": "Hyper Text Transfer Protocol"
        },
        {
            "id": 10,
            "question": "Which database is a NoSQL database?",
            "options": ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
            "correctAnswer": "MongoDB"
        },
        {
            "id": 11,
            "question": "Which planet is known as the Red Planet?",
            "options": ["Mars", "Venus", "Jupiter", "Saturn"],
            "correctAnswer": "Mars"
        },
        {
            "id": 12,
            "question": "Which organ in the human body purifies blood?",
            "options": ["Heart", "Kidney", "Liver", "Lungs"],
            "correctAnswer": "Kidney"
        },
        {
            "id": 13,
            "question": "Which data structure uses LIFO (Last In First Out)?",
            "options": ["Queue", "Array", "Stack", "Linked List"],
            "correctAnswer": "Stack"
        },
        {
            "id": 14,
            "question": "What is the speed of light?",
            "options": ["3 x 10^8 m/s", "3 x 10^6 m/s", "3 x 10^5 km/s", "300 m/s"],
            "correctAnswer": "3 x 10^8 m/s"
        },
        {
            "id": 15,
            "question": "What does JSON stand for?",
            "options": ["JavaScript Object Notation", "JavaScript Online Notation", "Java Standard Object Naming", "JavaScript Object Name"],
            "correctAnswer": "JavaScript Object Notation"
        },
        {
            "id": 16,
            "question": "Who invented the World Wide Web?",
            "options": ["Charles Babbage", "Tim Berners-Lee", "Bill Gates", "Steve Jobs"],
            "correctAnswer": "Tim Berners-Lee"
        },
        {
            "id": 17,
            "question": "Which is the largest ocean on Earth?",
            "options": ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
            "correctAnswer": "Pacific Ocean"
        },
        {
            "id": 18,
            "question": "What does SQL stand for?",
            "options": ["Structured Query Language", "Standard Query Language", "Simple Query Language", "Sequential Query Language"],
            "correctAnswer": "Structured Query Language"
        },
        {
            "id": 19,
            "question": "In JavaScript, which symbol is used for comments?",
            "options": ["//", "#", "/* */", "<!-- -->"],
            "correctAnswer": "//"
        },
        {
            "id": 20,
            "question": "Which metal is liquid at room temperature?",
            "options": ["Mercury", "Aluminium", "Gold", "Silver"],
            "correctAnswer": "Mercury"
        },
        {
            "id": 21,
            "question": "Which part of the computer is called the brain?",
            "options": ["RAM", "CPU", "Hard Drive", "GPU"],
            "correctAnswer": "CPU"
        },
        {
            "id": 22,
            "question": "Which country is the largest producer of coffee?",
            "options": ["Colombia", "Brazil", "Vietnam", "Ethiopia"],
            "correctAnswer": "Brazil"
        },
        {
            "id": 23,
            "question": "Which HTML tag is used to create a hyperlink?",
            "options": ["<a>", "<link>", "<href>", "<h1>"],
            "correctAnswer": "<a>"
        },
        {
            "id": 24,
            "question": "What is the freezing point of water?",
            "options": ["0°C", "100°C", "32°C", "212°C"],
            "correctAnswer": "0°C"
        },
        {
            "id": 25,
            "question": "Which data structure uses FIFO (First In First Out)?",
            "options": ["Queue", "Array", "Stack", "Heap"],
            "correctAnswer": "Queue"
        },
        {
            "id": 26,
            "question": "Which programming language is known as the language of AI?",
            "options": ["Python", "Java", "C++", "Lisp"],
            "correctAnswer": "Lisp"
        },
        {
            "id": 27,
            "question": "What is the national currency of Japan?",
            "options": ["Yuan", "Yen", "Won", "Dollar"],
            "correctAnswer": "Yen"
        },
        {
            "id": 28,
            "question": "Which HTML element is used to display an image?",
            "options": ["<img>", "<image>", "<picture>", "<src>"],
            "correctAnswer": "<img>"
        },
        {
            "id": 29,
            "question": "What does GPU stand for?",
            "options": ["Graphics Processing Unit", "General Processing Unit", "Graphical Performance Utility", "Graphics Performance Unit"],
            "correctAnswer": "Graphics Processing Unit"
        },
        {
            "id": 30,
            "question": "What is the largest planet in our Solar System?",
            "options": ["Earth", "Saturn", "Jupiter", "Neptune"],
            "correctAnswer": "Jupiter"
        }
    ]
    
    const [randomNum, setRandomNum] = useState<number>(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [choseOption, setChoseOption] = useState(false);
    const [number, setNumber] = useState(0);
    const [numberofquestions, setNumberOfQuestions] = useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [usedQuestions, setUsedQuestions] = useState<number[]>([]);
    const [isQuizComplete, setIsQuizComplete] = useState(false);
    const [availableQuestions, setAvailableQuestions] = useState<number[]>([]);
    
    const searchParams = useSearchParams();

    const checking = (e: any) => {
        const clickedOption = e.target.textContent;
        setSelectedAnswer(clickedOption);
        if(clickedOption === questions[randomNum].correctAnswer) {
            setNumber(number + 1);
        }
        setShowResult(true);
        setChoseOption(true);
    };

    const nextQuestion = () => {
        // Check if quiz is complete
        if (currentQuestionIndex + 1 >= numberofquestions) {
            setIsQuizComplete(true);
            return;
        }

        // Remove current question from available questions
        const remainingQuestions = availableQuestions.filter(q => q !== randomNum);
        
        // Pick next random question from remaining questions
        const nextRandomIndex = Math.floor(Math.random() * remainingQuestions.length);
        const nextQuestionNum = remainingQuestions[nextRandomIndex];
        
        setAvailableQuestions(remainingQuestions);
        setRandomNum(nextQuestionNum);
        setUsedQuestions([...usedQuestions, randomNum]);
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setChoseOption(false);
    };

    const restartQuiz = () => {
        // Reset all states
        setNumber(0);
        setCurrentQuestionIndex(0);
        setUsedQuestions([]);
        setIsQuizComplete(false);
        setSelectedAnswer(null);
        setShowResult(false);
        setChoseOption(false);
        
        // Reset available questions
        const allQuestionIndexes = Array.from({ length: questions.length }, (_, i) => i);
        setAvailableQuestions(allQuestionIndexes);
        
        // Pick first random question
        const firstRandomNum = Math.floor(Math.random() * questions.length);
        setRandomNum(firstRandomNum);
    };

    const getScoreMessage = () => {
        const percentage = (number / numberofquestions) * 100;
        if (percentage >= 80) return "🎉 Excellent! Outstanding performance!";
        if (percentage >= 60) return "👍 Good job! Well done!";
        if (percentage >= 40) return "👌 Not bad! Keep practicing!";
        return "💪 Keep trying! Practice makes perfect!";
    };

    useEffect(() => {
        // Read from query params
        const numQuestions = searchParams.get("numberofquestions");
        if (numQuestions) {
            const questionCount = parseInt(numQuestions);
            setNumberOfQuestions(questionCount);
            
            // Initialize available questions array
            const allQuestionIndexes = Array.from({ length: questions.length }, (_, i) => i);
            setAvailableQuestions(allQuestionIndexes);
            
            // Pick first random question
            const firstRandomNum = Math.floor(Math.random() * questions.length);
            setRandomNum(firstRandomNum);
        }
    }, [searchParams]);

    // Quiz completion screen
    if (isQuizComplete) {
        return (
            <div className="w-full h-screen bg-[linear-gradient(135deg,#6366F1,#F472B6,#10B981)] flex flex-col items-center justify-center text-white">
                <div className="bg-white/10 backdrop-blur-sm border-4 border-white rounded-2xl p-12 text-center max-w-2xl">
                    <h1 className="text-6xl font-bold mb-8">🎊 Quiz Complete!</h1>
                    
                    <div className="mb-8">
                        <div className="text-8xl font-bold mb-4">{number}/{numberofquestions}</div>
                        <div className="text-4xl mb-4">{Math.round((number/numberofquestions) * 100)}%</div>
                        <div className="text-2xl">{getScoreMessage()}</div>
                    </div>

                    <div className="space-y-4">
                        <button
                            onClick={restartQuiz}
                            className="w-80 h-14 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-xl font-bold"
                        >
                            🔄 Restart Quiz
                        </button>
                        
                        <button
                            onClick={() => router.back()}
                            className="w-80 h-14 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-xl font-bold"
                        >
                            ⬅️ Back to Home
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-screen bg-[linear-gradient(135deg,#6366F1,#F472B6,#10B981)] flex flex-col items-center justify-center text-white">
            <div className="h-120 w-110 bg-transparent border-10 border-white rounded-2xl">
                
                {/* Progress indicator */}
                <div className="bg-white/20 h-4 rounded-2xl overflow-hidden m-2">
                    <div 
                        className="h-full bg-pink-500 transition-all duration-300"
                        style={{ width: `${((currentQuestionIndex + 1) / numberofquestions) * 100}%` }}
                    ></div>
                </div>

                <div className="text-black w-full h-20 bg-white rounded-2xl border-white text-center pt-3 font-bold ">
                    <div className="text-sm text-gray-500">
                        Question {currentQuestionIndex + 1} of {numberofquestions}
                    </div>
                    <div>Q - {questions[randomNum]?.question}</div>
                </div>

                <div className="flex flex-col items-center justify-center h-80">
                    {questions[randomNum]?.options.map((option, index) => (
                        <button
                            onClick={checking}
                            key={index}
                            className={`w-80 h-12 text-black rounded-lg mb-4 transition-colors cursor-pointer ${
                                showResult && option === questions[randomNum].correctAnswer
                                    ? "bg-green-500 text-white" // Correct answer is always green
                                    : showResult && option === selectedAnswer && option !== questions[randomNum].correctAnswer
                                        ? "bg-red-500 text-white"   // Selected wrong answer is red
                                        : "bg-gray-200 hover:bg-gray-300"  // Default background for unselected options
                            }`}
                            disabled={showResult} // Prevent multiple clicks
                        >
                            {option}
                        </button>
                    ))}

                    <button
                        onClick={nextQuestion}
                        disabled={!choseOption}
                        className={`w-80 h-12 text-white rounded-lg transition-colors ${
                            choseOption 
                                ? "bg-blue-500 hover:bg-blue-600" 
                                : "bg-gray-400 cursor-not-allowed"
                        }`}
                    >
                        {currentQuestionIndex + 1 >= numberofquestions ? "Finish Quiz" : "Next Question"}
                    </button>
                </div>
            </div>

            <div className="text-center mt-6">
                <div className="text-3xl font-bold">Score: {number}</div>
                <div className="text-xl text-white/80">
                    {currentQuestionIndex > 0 && `${Math.round((number/currentQuestionIndex) * 100)}% accuracy`}
                </div>
            </div>
        </div>
    );
}