# Custom Feedback Widget

A custom feedback collection component for Mintlify documentation that provides detailed feedback options after users click thumbs up or thumbs down.

## Features

- ✅ **Dual Feedback Modes**: Separate forms for positive and negative feedback
- ✅ **Multiple Choice Options**: Pre-defined options based on feedback type
- ✅ **Optional Text Input**: Additional feedback field for "Another reason"
- ✅ **Dark Mode Support**: Seamlessly adapts to light and dark themes
- ✅ **Responsive Design**: Works perfectly on mobile and desktop
- ✅ **Smooth Animations**: Polished transitions and success states
- ✅ **Accessible**: Includes ARIA labels and keyboard navigation
- ✅ **Analytics Ready**: Easy integration with analytics platforms

## Feedback Options

### Positive Feedback
- Accurate - Accurately describes the product or feature
- Solved my problem - Helped me resolve an issue
- Easy to understand - Easy to follow and comprehend
- Helped me decide to use the product - Convinced me to adopt the product or feature
- Another reason

### Negative Feedback
- Inaccurate - Doesn't accurately describe the product or feature
- Couldn't find what I was looking for - Missing important information
- Hard to understand - Too complicated or unclear
- Code sample errors - One or more code samples are incorrect
- Another reason - With optional text field for detailed feedback

## Usage

### Option 1: Use the Snippet (Recommended)

Add to any MDX page:

```mdx
<Snippet file="feedback-widget.mdx" />
```

### Option 2: Direct Import

Import directly in your MDX file:

```mdx
import FeedbackWidget from '/components/FeedbackWidget.tsx';

<FeedbackWidget />
```

## Integration with Analytics

To send feedback data to your analytics platform, modify the `handleSubmit` function in `FeedbackWidget.tsx`:

```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  
  const feedbackData = {
    type: feedbackType,
    option: selectedOption,
    additionalFeedback: additionalFeedback,
    page: window.location.pathname,
    timestamp: new Date().toISOString()
  };
  
  // Example: Send to your backend
  fetch('/api/feedback', { 
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(feedbackData) 
  });
  
  // Example: Send to Google Analytics
  if (window.gtag) {
    window.gtag('event', 'feedback_submitted', {
      feedback_type: feedbackData.type,
      feedback_option: feedbackData.option,
      page_path: feedbackData.page
    });
  }
  
  setIsSubmitted(true);
};
```

## Files

- **FeedbackWidget.tsx** - Main React component with feedback logic
- **FeedbackWidget.css** - Styling for the component (light/dark mode)
- **snippets/feedback-widget.mdx** - Reusable snippet for easy integration

## Customization

### Colors

Edit `FeedbackWidget.css` to customize colors:

```css
/* Primary button color */
.feedback-submit-button {
  background-color: #3b82f6; /* Change to your brand color */
}

/* Thumbs up hover color */
.feedback-button.thumbs-up:hover {
  border-color: #16A34A; /* Change to your preferred color */
}
```

### Feedback Options

Edit the `positiveOptions` and `negativeOptions` arrays in `FeedbackWidget.tsx` to customize the feedback options.

### Auto-reset Time

Change the reset timeout in the `handleSubmit` function (default is 3000ms):

```typescript
setTimeout(() => {
  // Reset logic
}, 3000); // Change to desired milliseconds
```

## Demo

Visit the [Feedback Demo](/feedback-demo) page to see the widget in action and test both positive and negative feedback flows.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This component is part of your Mintlify documentation and follows the same license as your project.
