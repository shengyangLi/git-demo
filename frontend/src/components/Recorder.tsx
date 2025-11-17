import { useState } from 'react';
import { uploadRecording, fetchCoachFeedback } from '../api';

type RecorderProps = {
  onRecordingComplete: (result: string | null) => void;
  onFeedbackReceived: (feedback: string | null) => void;
};

const Recorder = ({ onRecordingComplete, onFeedbackReceived }: RecorderProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState('Ready to record (placeholder).');

  const handleMockUpload = async () => {
    setIsUploading(true);
    setStatus('Uploading sample audio...');

    try {
      const mockFile = new File([''], 'sample.wav');
      const uploadResponse = await uploadRecording(mockFile);
      onRecordingComplete(uploadResponse.summary ?? 'Upload successful');
      setStatus('Audio uploaded. Fetching feedback...');

      const feedback = await fetchCoachFeedback({ transcript: uploadResponse.transcript ?? '' });
      onFeedbackReceived(feedback.notes ?? 'Coach feedback ready');
      setStatus('Feedback received.');
    } catch (error) {
      console.error(error);
      setStatus('Something went wrong while contacting the API.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <h2>Recorder</h2>
      <p>
        This is a placeholder for the audio recorder. Click the button below to simulate uploading audio and requesting
        coach feedback from the API.
      </p>
      <button type="button" onClick={handleMockUpload} disabled={isUploading}>
        {isUploading ? 'Contacting API…' : 'Simulate Recording'}
      </button>
      <p style={{ marginTop: '0.5rem', fontStyle: 'italic' }}>{status}</p>
    </div>
  );
};

export default Recorder;
