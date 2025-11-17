type CoachFeedbackProps = {
  notes: string | null;
};

const CoachFeedback = ({ notes }: CoachFeedbackProps) => {
  return (
    <div>
      <h2>Coach Feedback</h2>
      {notes ? <p>{notes}</p> : <p>Once the coach analyzes your pitch, advice and suggestions will appear here.</p>}
    </div>
  );
};

export default CoachFeedback;
