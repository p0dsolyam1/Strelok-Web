import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Layout from '../views/Layout.vue';
import LoginView from '../views/LoginView.vue';
import RegistrationView from '../views/RegistrationView.vue';

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: '',
        name: 'Home',
        component: Home,
      },
      {
        path: '/login',
        name: 'Login',
        component: LoginView,
      },
      {
        path: '/registration',
        name: 'Registration',
        component: RegistrationView,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
