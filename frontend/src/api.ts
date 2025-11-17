import axios from 'axios';

const client = axios.create({
  baseURL: '/api'
});

export const uploadRecording = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await client.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

  return data as {
    summary?: string;
    transcript?: string;
  };
};

export const fetchCoachFeedback = async (payload: Record<string, unknown>) => {
  const { data } = await client.post('/coach', payload);

  return data as {
    notes?: string;
  };
};
