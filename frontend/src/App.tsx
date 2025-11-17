import { useState } from 'react';
import Recorder from './components/Recorder';
import PitchResult from './components/PitchResult';
import CoachFeedback from './components/CoachFeedback';

function App() {
  const [pitchData, setPitchData] = useState<string | null>(null);
  const [coachNotes, setCoachNotes] = useState<string | null>(null);

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: '960px', margin: '0 auto' }}>
      <header>
        <h1>Pitch Practice Coach</h1>
        <p>Record a short pitch, analyze the results, and get coaching feedback.</p>
      </header>

      <section>
        <Recorder onRecordingComplete={setPitchData} onFeedbackReceived={setCoachNotes} />
      </section>

      <section>
        <PitchResult pitchData={pitchData} />
      </section>

      <section>
        <CoachFeedback notes={coachNotes} />
      </section>
    </main>
  );
}

export default App;
