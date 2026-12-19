import { useEffect, useState } from 'react';
import Description from '../Description/Description.jsx';
import Options from '../Options/Options.jsx';
import Feedback from '../Feedback/Feedback.jsx';
import Notification from '../Notification/Notification.jsx';
import css from './App.module.css';

const INITIAL_FEEDBACK = { good: 0, neutral: 0, bad: 0 };
const STORAGE_KEY = 'sip-happens-feedback';

function getInitialFeedback() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (
      saved &&
      Object.keys(INITIAL_FEEDBACK).every(
        (key) => Number.isSafeInteger(saved[key]) && saved[key] >= 0,
      )
    ) {
      return { good: saved.good, neutral: saved.neutral, bad: saved.bad };
    }
  } catch {
    // Missing, unavailable, or invalid storage must not prevent feedback.
  }

  return { ...INITIAL_FEEDBACK };
}

export default function App() {
  const [feedback, setFeedback] = useState(getInitialFeedback);

  const { good, neutral, bad } = feedback;
  const totalFeedback = good + neutral + bad;
  const positiveFeedback = totalFeedback > 0 ? Math.round((good / totalFeedback) * 100) : 0;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(feedback));
    } catch {
      // Feedback still works for the session if storage is unavailable.
    }
  }, [feedback]);

  function updateFeedback(feedbackType) {
    setFeedback((previousFeedback) => ({
      ...previousFeedback,
      [feedbackType]: previousFeedback[feedbackType] + 1,
    }));
  }

  function resetFeedback() {
    setFeedback({ ...INITIAL_FEEDBACK });
  }

  return (
    <main className={css.page}>
      <section className={css.card} aria-label="Café feedback">
        <Description />
        <Options
          updateFeedback={updateFeedback}
          resetFeedback={resetFeedback}
          totalFeedback={totalFeedback}
        />
        <div className={css.results} aria-live="polite" aria-atomic="true">
          {totalFeedback > 0 ? (
            <Feedback
              good={good}
              neutral={neutral}
              bad={bad}
              totalFeedback={totalFeedback}
              positiveFeedback={positiveFeedback}
            />
          ) : (
            <Notification />
          )}
        </div>
      </section>
    </main>
  );
}
