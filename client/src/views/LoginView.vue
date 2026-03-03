<template>
  <div>
    <h1>Login Page</h1>
    <LoginForm @submit="onSubmit" />
    <div v-if="result">{{ result }}</div>
    <div v-if="error">{{ error }}</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useRouter } from 'vue-router';
import { API } from '../services/api';
import type LoginForm from '../components/LoginForm/LoginForm.vue';
import type { LoginFormData } from '../components/LoginForm/LoginFormData';

export default defineComponent({
  name: 'LoginView',
  components: {
    LoginForm,
  },
  setup() {
    const router = useRouter();
    const result = ref('');
    const error = ref('');

    const onSubmit = async (data: LoginFormData) => {
      result.value = '';
      error.value = '';
      try {
        await API.auth.login(data);
        result.value = 'Пользователь успешно вошел!';
        setTimeout(() => {
          router.push('/');
        }, 1000);
      } catch (e) {
        if (e instanceof Error) {
          error.value = e.message;
        }
      }
    };

    return {
      result,
      error,
      onSubmit,
    };
  },
});
</script>