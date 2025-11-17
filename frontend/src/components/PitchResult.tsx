type PitchResultProps = {
  pitchData: string | null;
};

const PitchResult = ({ pitchData }: PitchResultProps) => {
  return (
    <div>
      <h2>Pitch Result</h2>
      {pitchData ? (
        <p>{pitchData}</p>
      ) : (
        <p>Record a pitch to see a breakdown of pacing, keywords, and clarity.</p>
      )}
    </div>
  );
};

export default PitchResult;
