import css from './Options.module.css';

export default function Options({ updateFeedback, resetFeedback, totalFeedback }) {
  return (
    <div className={css.options} role="group" aria-label="Feedback options">
      <button type="button" className={css.good} onClick={() => updateFeedback('good')}>
        Good
      </button>
      <button type="button" className={css.neutral} onClick={() => updateFeedback('neutral')}>
        Neutral
      </button>
      <button type="button" className={css.bad} onClick={() => updateFeedback('bad')}>
        Bad
      </button>
      {totalFeedback > 0 && (
        <button type="button" className={css.reset} onClick={resetFeedback}>
          Reset
        </button>
      )}
    </div>
  );
}
