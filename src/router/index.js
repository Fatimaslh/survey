import { createRouter, createWebHashHistory } from 'vue-router';
import ROUTES_MAP from './constants/routes.constant.js';
import Middlewares from './middlewares';

const routes = Object.values(ROUTES_MAP).map((routeConfig) => routeConfig);

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
});

Middlewares.apply(router);

export default router;
