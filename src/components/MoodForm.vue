<template>
  <div class="container">
    <h2>🧠 Mood Check-in</h2>

    <input v-model="name" placeholder="Your name" />

    <textarea 
      v-model="mood" 
      placeholder="How are you feeling today?"
    ></textarea>

    <button @click="submitMood" :disabled="loading">
      {{ loading ? "Submitting..." : "Submit" }}
    </button>

    <p v-if="aiMessage" class="ai">
      🤖 AI Advisor: {{ aiMessage }}
    </p>

    <p v-if="error" class="error">
      ❌ {{ error }}
    </p>

    <h3 v-if="history.length">📜 Mood History</h3>
    <ul>
      <li v-for="(item, index) in history" :key="index">
        <strong>{{ item.name }}</strong>: {{ item.mood }}
      </li>
    </ul>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  data() {
    return {
      name: '',
      mood: '',
      aiMessage: '',
      history: [],
      loading: false,
      error: ''
    };
  },
  methods: {
    async submitMood() {
      this.loading = true;
      this.error = '';
      this.aiMessage = '';

      try {
        const res = await api.post('/mood', {
          full_name: this.name,
          mood_text: this.mood
        });

        this.aiMessage = res.data.ai_message;

        this.history.unshift({
          name: this.name,
          mood: this.mood
        });

        this.name = '';
        this.mood = '';
      } catch (err) {
        this.error = "Server error. Make sure backend is running.";
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<style>
.container {
  max-width: 500px;
  margin: auto;
  padding: 20px;
  text-align: center;
}

input, textarea {
  width: 100%;
  margin: 10px 0;
  padding: 8px;
}

button {
  padding: 8px 15px;
  cursor: pointer;
}

.ai {
  margin-top: 15px;
  color: green;
}

.error {
  color: red;
}
</style>
