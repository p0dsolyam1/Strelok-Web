<template>
  <div>
    <h3>Home</h3>
    Home sweet home
    <div v-if="result">{{ result }}</div>
    <div v-if="error">{{ error }}</div>
    <button v-if="isLogged" @click="handleLogout">Разлогиниться</button>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';

import { API } from '../services/api'; // Импортируем API из нового файла

export default defineComponent({
  name: 'Home',
  setup() {
    const result = ref('');
    const error = ref('');
    const isLogged = ref(false);

    const userRequest = async () => {
      isLogged.value = false;
      result.value = '';
      error.value = '';
      try {
        const user = await API.user.getCurrentUser();
        result.value = `Добро пожаловать, ${user.login}`;
        isLogged.value = true;
      } catch (e) {
        if (e instanceof Error) {
          error.value = e.message;
        }
      }
    };

    onMounted(() => {
      userRequest();
    });

    const handleLogout = async () => {
      try {
        await API.auth.logout();
        isLogged.value = false;
        result.value = '';
      } catch (e) {
        if (e instanceof Error) {
          error.value = e.message;
        }
      }
    };

    return {
      result,
      error,
      isLogged,
      handleLogout,
    };
  },
});
</script>
