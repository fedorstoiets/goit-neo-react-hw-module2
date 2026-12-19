import css from './Feedback.module.css';

export default function Feedback({ good, neutral, bad, totalFeedback, positiveFeedback }) {
  return (
    <dl className={css.feedback}>
      <div className={css.row}>
        <dt>Good:</dt>
        <dd className={css.good}>{good}</dd>
      </div>
      <div className={css.row}>
        <dt>Neutral:</dt>
        <dd>{neutral}</dd>
      </div>
      <div className={css.row}>
        <dt>Bad:</dt>
        <dd className={css.bad}>{bad}</dd>
      </div>
      <div className={css.total}>
        <dt>Total:</dt>
        <dd>{totalFeedback}</dd>
      </div>
      <div className={css.positive}>
        <dt>Positive:</dt>
        <dd>{positiveFeedback}%</dd>
      </div>
    </dl>
  );
}
