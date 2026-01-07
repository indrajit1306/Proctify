import React, { useState, useEffect } from 'react';
import { User, Clock, AlertCircle, Camera, CheckCircle, ArrowLeft, ArrowRight, Flag } from 'lucide-react';
import './Exam.css';

const Exam = () => {
    const [currentQuestion, setCurrentQuestion] = useState(1);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [timeRemaining, setTimeRemaining] = useState(45 * 60); // 45 minutes in seconds
    const [questionStatus, setQuestionStatus] = useState({
        1: 'current',
        2: 'not-visited',
        3: 'not-visited',
        4: 'not-visited',
        5: 'not-visited'
    });

    // Timer countdown
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeRemaining(prev => {
                if (prev <= 0) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Format time as HH:MM:SS
    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    const questions = [
        {
            id: 1,
            question: "Which of the following is strictly a supervised learning algorithm used for classification problems?",
            points: 2,
            options: [
                { id: 'A', text: 'K-Means Clustering' },
                { id: 'B', text: 'Support Vector Machine (SVM)' },
                { id: 'C', text: 'Principal Component Analysis (PCA)' },
                { id: 'D', text: 'Apriori Algorithm' }
            ]
        },
        // Add more questions here
    ];

    const currentQuestionData = questions[currentQuestion - 1];

    const handleAnswerSelect = (optionId) => {
        setSelectedAnswer(optionId);
    };

    const handleNext = () => {
        if (currentQuestion < 5) {
            setQuestionStatus(prev => ({
                ...prev,
                [currentQuestion]: selectedAnswer ? 'answered' : 'not-visited',
                [currentQuestion + 1]: 'current'
            }));
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 1) {
            setQuestionStatus(prev => ({
                ...prev,
                [currentQuestion]: selectedAnswer ? 'answered' : 'not-visited',
                [currentQuestion - 1]: 'current'
            }));
            setCurrentQuestion(currentQuestion - 1);
            setSelectedAnswer(null);
        }
    };

    const handleMarkForReview = () => {
        setQuestionStatus(prev => ({
            ...prev,
            [currentQuestion]: 'review'
        }));
    };

    const handleQuestionClick = (qNum) => {
        setQuestionStatus(prev => ({
            ...prev,
            [currentQuestion]: selectedAnswer ? 'answered' : 'not-visited',
            [qNum]: 'current'
        }));
        setCurrentQuestion(qNum);
        setSelectedAnswer(null);
    };

    return (
        <div className="exam-container">
            {/* Header */}
            <header className="exam-header">
                <div className="exam-logo">
                    <div className="exam-logo-icon">
                        <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <linearGradient id="examLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
                                    <stop offset="50%" style={{ stopColor: '#7c3aed', stopOpacity: 1 }} />
                                    <stop offset="100%" style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
                                </linearGradient>
                            </defs>
                            <rect width="48" height="48" rx="12" fill="url(#examLogoGradient)" />
                            <path d="M18 14 H28 C32 14 34 16 34 20 C34 24 32 26 28 26 H22 V34 H18 V14 Z M22 18 V22 H27 C29 22 30 21.5 30 20 C30 18.5 29 18 27 18 H22 Z" fill="white" />
                            <circle cx="30" cy="30" r="3" fill="white" opacity="0.8" />
                        </svg>
                    </div>
                    <span className="exam-logo-text">AI Exam Portal</span>
                </div>
                <div className="exam-info">
                    <h1>Demo Exam: Introduction to Machine Learning</h1>
                    <p>Section 1: Basic Concepts</p>
                </div>
                <div className="exam-timer">
                    <Clock size={20} />
                    <span>{formatTime(timeRemaining)}</span>
                </div>
            </header>

            <div className="exam-content">
                {/* Left Sidebar */}
                <aside className="exam-sidebar-left">
                    <div className="exam-user-info">
                        <div className="user-avatar">
                            <User size={24} />
                        </div>
                        <div className="user-details">
                            <h3>Alex Morgan</h3>
                            <p>Student ID: 49201</p>
                        </div>
                    </div>

                    <div className="question-palette">
                        <h3>QUESTION PALETTE</h3>
                        <div className="palette-grid">
                            {[1, 2, 3, 4, 5].map(num => (
                                <button
                                    key={num}
                                    className={`palette-btn ${questionStatus[num]}`}
                                    onClick={() => handleQuestionClick(num)}
                                >
                                    {num}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="palette-legend">
                        <h4>LEGEND</h4>
                        <div className="legend-item">
                            <div className="legend-indicator current"></div>
                            <span>Current</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-indicator answered"></div>
                            <span>Answered</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-indicator review"></div>
                            <span>Marked for Review</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-indicator not-visited"></div>
                            <span>Not Visited</span>
                        </div>
                    </div>

                    <button className="exit-tutorial-btn">
                        <ArrowLeft size={16} />
                        Exit Tutorial
                    </button>
                </aside>

                {/* Main Question Area */}
                <main className="exam-main">
                    <div className="tutorial-notice">
                        <div className="notice-icon">
                            <AlertCircle size={20} />
                        </div>
                        <div className="notice-content">
                            <h3>Tutorial Mode Active</h3>
                            <p>This is a simulated exam environment. Your answers here are for practice only. Notice the proctoring status indicator on the right panel.</p>
                        </div>
                    </div>

                    <div className="question-container">
                        <div className="question-header">
                            <span className="question-number">QUESTION {currentQuestion} OF 5</span>
                            <span className="question-points">{currentQuestionData.points} Points</span>
                        </div>

                        <h2 className="question-text">{currentQuestionData.question}</h2>
                        <p className="question-instruction">Select the best answer from the options below.</p>

                        <div className="options-container">
                            {currentQuestionData.options.map(option => (
                                <label
                                    key={option.id}
                                    className={`option ${selectedAnswer === option.id ? 'selected' : ''}`}
                                >
                                    <input
                                        type="radio"
                                        name="answer"
                                        value={option.id}
                                        checked={selectedAnswer === option.id}
                                        onChange={() => handleAnswerSelect(option.id)}
                                    />
                                    <span className="option-text">{option.id}. {option.text}</span>
                                </label>
                            ))}
                        </div>

                        <div className="question-navigation">
                            <button
                                className="btn-secondary"
                                onClick={handlePrevious}
                                disabled={currentQuestion === 1}
                            >
                                Previous
                            </button>
                            <button className="btn-review" onClick={handleMarkForReview}>
                                <Flag size={18} />
                                Mark for Review
                            </button>
                            <button
                                className="btn-primary"
                                onClick={handleNext}
                                disabled={currentQuestion === 5}
                            >
                                Next Question
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </main>

                {/* Right Sidebar */}
                <aside className="exam-sidebar-right">
                    <div className="proctoring-status">
                        <div className="status-header">
                            <h3>Proctoring Status</h3>
                            <span className="status-live">
                                <span className="live-dot"></span>
                                LIVE
                            </span>
                        </div>
                        <div className="proctoring-image">
                            <img src="https://i.pravatar.cc/300?img=12" alt="Student" />
                            <div className="verification-badge">
                                <CheckCircle size={16} />
                                Face Detected & Verified
                            </div>
                        </div>
                    </div>

                    <div className="exam-controls">
                        <h3>Exam Controls</h3>

                        <div className="control-item">
                            <div className="control-icon">
                                <AlertCircle size={18} />
                            </div>
                            <div className="control-info">
                                <h4>Interactive Demo</h4>
                                <p>Explore the buttons. Your progress is not saved in this mode.</p>
                            </div>
                        </div>

                        <div className="control-item">
                            <div className="control-icon">
                                <Camera size={18} />
                            </div>
                            <div className="control-info">
                                <h4>Check Camera</h4>
                                <p>Ensure you stay within the frame shown above.</p>
                            </div>
                        </div>

                        <button className="btn-start-exam">Start Demo Exam</button>
                        <button className="btn-skip">Skip Tutorial</button>

                        <p className="report-issue">
                            <AlertCircle size={14} />
                            Report an issue with the exam interface
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Exam;
