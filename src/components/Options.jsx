export default function Options({ question, answer, dispatch }) {
  const hasAnswer = answer !== null;

  function getOptionClass(index) {
    const classes = ['btn', 'btn-option'];

    if (index === answer) classes.push('answer');
    if (hasAnswer)
      classes.push(index === question.correctOption ? 'correct' : 'wrong');

    return classes.join(' ');
  }

  return (
    <div className="options">
      {question.options.map((option, index) => (
        <button
          disabled={hasAnswer}
          className={getOptionClass(index)}
          key={option}
          onClick={() => dispatch({ type: 'NEW_ANSWER', payload: index })}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
