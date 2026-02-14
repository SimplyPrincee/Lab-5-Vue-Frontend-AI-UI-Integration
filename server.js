const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());           
app.use(express.json());   


app.post('/mood', async (req, res) => {
  const { full_name, mood_text } = req.body;

  console.log('Received mood:', full_name, mood_text);

  try {
    
    const ai_message = `Hello ${full_name}, I understand you are feeling "${mood_text}". Keep up the positive vibes!`;

    res.json({ ai_message });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI failed to respond' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
