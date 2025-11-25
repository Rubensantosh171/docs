import React, { useState } from 'react';
import './FeedbackWidget.css';

type FeedbackType = 'positive' | 'negative' | null;

interface FeedbackOption {
  label: string;
  description: string;
}

const positiveOptions: FeedbackOption[] = [
  { label: 'Accurate', description: 'Accurately describes the product or feature.' },
  { label: 'Solved my problem.', description: 'Helped me resolve an issue.' },
  { label: 'Easy to understand', description: 'Easy to follow and comprehend.' },
  { label: 'Helped me decide to use the product', description: 'Convinced me to adopt the product or feature.' },
  { label: 'Another reason', description: '' }
];

const negativeOptions: FeedbackOption[] = [
  { label: 'Inaccurate', description: "Doesn't accurately describe the product or feature." },
  { label: "Couldn't find what I was looking for", description: 'Missing important information.' },
  { label: 'Hard to understand', description: 'Too complicated or unclear.' },
  { label: 'Code sample errors', description: 'One or more code samples are incorrect.' },
  { label: 'Another reason', description: '' }
];

export default function FeedbackWidget() {
  const [feedbackType, setFeedbackType] = useState<FeedbackType>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [additionalFeedback, setAdditionalFeedback] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleThumbsUp = () => {
    setFeedbackType('positive');
    setSelectedOption(null);
    setAdditionalFeedback('');
    setIsSubmitted(false);
  };

  const handleThumbsDown = () => {
    setFeedbackType('negative');
    setSelectedOption(null);
    setAdditionalFeedback('');
    setIsSubmitted(false);
  };

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would typically send the feedback to your backend
    const feedbackData = {
      type: feedbackType,
      option: selectedOption,
      additionalFeedback: additionalFeedback,
      page: window.location.pathname,
      timestamp: new Date().toISOString()
    };
    
    console.log('Feedback submitted:', feedbackData);
    
    // You can integrate with your analytics or feedback collection system here
    // Example: fetch('/api/feedback', { method: 'POST', body: JSON.stringify(feedbackData) });
    
    setIsSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setFeedbackType(null);
      setSelectedOption(null);
      setAdditionalFeedback('');
      setIsSubmitted(false);
    }, 3000);
  };

  const options = feedbackType === 'positive' ? positiveOptions : negativeOptions;

  return (
    <div className="feedback-widget">
      {!feedbackType && !isSubmitted && (
        <div className="feedback-initial">
          <p className="feedback-question">Was this page helpful?</p>
          <div className="feedback-buttons">
            <button 
              onClick={handleThumbsUp} 
              className="feedback-button thumbs-up"
              aria-label="Yes, this page was helpful"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
              </svg>
            </button>
            <button 
              onClick={handleThumbsDown} 
              className="feedback-button thumbs-down"
              aria-label="No, this page was not helpful"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"></path>
              </svg>
            </button>
          </div>
        </div>
      )}

      {feedbackType && !isSubmitted && (
        <div className="feedback-form-container">
          <h3 className="feedback-form-title">
            {feedbackType === 'positive' ? 'What did you like?' : 'What went wrong?'}
          </h3>
          <form onSubmit={handleSubmit} className="feedback-form">
            <div className="feedback-options">
              {options.map((option, index) => (
                <label key={index} className="feedback-option">
                  <input
                    type="radio"
                    name="feedback-option"
                    value={option.label}
                    checked={selectedOption === option.label}
                    onChange={() => handleOptionSelect(option.label)}
                    className="feedback-radio"
                  />
                  <div className="feedback-option-content">
                    <div className="feedback-option-label">{option.label}</div>
                    {option.description && (
                      <div className="feedback-option-description">{option.description}</div>
                    )}
                  </div>
                </label>
              ))}
            </div>

            {selectedOption === 'Another reason' && feedbackType === 'negative' && (
              <textarea
                className="feedback-textarea"
                placeholder="(Optional) Try to be as specific and detailed as possible!"
                value={additionalFeedback}
                onChange={(e) => setAdditionalFeedback(e.target.value)}
                rows={4}
              />
            )}

            <button 
              type="submit" 
              className="feedback-submit-button"
              disabled={!selectedOption}
            >
              Submit
            </button>
          </form>
        </div>
      )}

      {isSubmitted && (
        <div className="feedback-success">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <p>Thank you for your feedback!</p>
        </div>
      )}
    </div>
  );
}
