<template>
  <div>
    <h1>Registration Page</h1>
    <RegistrationForm @submit="onSubmit" />
    <div v-if="result">{{ result }}</div>
    <div v-if="error">{{ error }}</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useRouter } from 'vue-router';
import { API } from '../services/api';
import type RegistrationForm from '../components/RegistrationForm/RegistrationForm.vue';
import type { RegistrationFormData } from '../components/RegistrationForm/RegistrationFormData';

export default defineComponent({
  name: 'RegistrationView',
  components: {
    RegistrationForm,
  },
  setup() {
    const router = useRouter();
    const result = ref('');
    const error = ref('');

    const onSubmit = async (data: RegistrationFormData) => {
      result.value = '';
      error.value = '';
      try {
        await API.user.register(data);
        result.value = 'Пользователь успешно создан!';
        setTimeout(() => {
          router.push('/login');
        }, 2000);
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