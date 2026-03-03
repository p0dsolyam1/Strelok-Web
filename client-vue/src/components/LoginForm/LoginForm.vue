pm<template>
  <div>
    <h3>Логин</h3>
    <form @submit.prevent="handleSubmit">
      <div>
        <label>Логин:
          <input v-model="login" @input="clearError('login')" />
        </label>
        <div v-if="loginError" class="error">
          {{ loginError }}
        </div>
      </div>
      <div>
        <label>Пароль:
          <input type="password" v-model="password" @input="clearError('password')" />
        </label>
        <div v-if="passwordError" class="error">
          {{ passwordError }}
        </div>
      </div>
      <button type="submit">Войти</button>
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import type { LoginFormData } from './LoginFormData';
// import styles from './LoginForm.module.css'; // Будет перенесен CSS-модуль

export default defineComponent({
  name: 'LoginForm',
  emits: ['submit'],
  setup(props, { emit }) {
    const login = ref('');
    const loginError = ref('');
    const password = ref('');
    const passwordError = ref('');

    const clearError = (field: 'login' | 'password') => {
      if (field === 'login') {
        loginError.value = '';
      } else {
        passwordError.value = '';
      }
    };

    const isValid = (): boolean => {
      let result = true;

      // очищаем ошибки
      loginError.value = '';

      if (!/^([a-z0-9]{6,20})$/.test(login.value)) {
        loginError.value = 'Логин должен содержать от 6 до 20 символов латинского алфавита и цифры.';
        result = false;
      }

      if (login.value.length === 0) {
        loginError.value = 'Логин не может быть пустым.';
        result = false;
      }

      passwordError.value = '';

      if (password.value.length === 0) {
        passwordError.value = 'Пароль не может быть пустым.';
        result = false;
      }

      return result;
    };

    const handleSubmit = () => {
      if (isValid()) {
        emit('submit', {
          login: login.value,
          password: password.value,
        } as LoginFormData);
      }
    };

    return {
      login,
      loginError,
      password,
      passwordError,
      handleSubmit,
      clearError,
    };
  },
});
</script>

<style scoped>
/* Стили из LoginForm.module.css будут здесь */
.error {
  color: red;
  font-size: 0.8em;
}
</style>

