export default function StartScreen({ numQuestions, dispatch }) {
  return (
    <div className="start">
      <h2>Welcome to React Quiz!</h2>
      <h3>{numQuestions} to test your react mastery</h3>
      <button
        onClick={() => dispatch({ type: 'START_GAME' })}
        className="btn btn-ui"
      >
        Let's Start
      </button>
    </div>
  );
}
