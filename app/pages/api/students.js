import axios from 'axios';

const API_URL = 'https://course.summitglobal.id/students';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const response = await axios.get(API_URL);
      res.status(200).json(response.data);
    } else if (req.method === 'POST') {
      const response = await axios.post(API_URL, req.body);
      res.status(201).json(response.data);
    } else {
      res.status(405).json({ message: 'Method Not Allowed' });
    }
  } catch (error) {
    console.error('Proxy API error:', error.message);
    res.status(500).json({ message: 'Proxy error', error: error.message });
  }
}
