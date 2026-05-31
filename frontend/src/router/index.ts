import { createRouter, createWebHistory } from "vue-router";

import LandingView from "../views/LandingView.vue";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import DashboardView from "../views/DashboardView.vue";
import AccountsView from "../views/AccountsView.vue";
import TransactionsView from "../views/TransactionsView.vue";
import TransfersView from "../views/TransfersView.vue";
import ForgetPassword from "../views/ForgetPassword.vue";
import ResetPassword from "../views/ResetPassword.vue";

// NEW PAGES (Landing menu sections)
import PersonalView from "../views/PersonalView.vue";
import BusinessView from "../views/BusinessView.vue";
import LoansView from "../views/LoansView.vue";
import InvestmentsView from "../views/InvestmentsView.vue";
import AboutView from "../views/AboutView.vue";
import HelpView from "../views/HelpView.vue";

const routes = [
  { path: "/", component: LandingView },

  { path: "/login", component: LoginView },
  { path: "/register", component: RegisterView },

  { path: "/dashboard", component: DashboardView },

  { path: "/forgot-password", component: ForgetPassword },
  { path: "/reset-password", component: ResetPassword },

  { path: "/accounts", component: AccountsView },
  { path: "/transactions", component: TransactionsView },
  { path: "/transfers", component: TransfersView },

  // ✅ NEW MENU ROUTES
  { path: "/personal", component: PersonalView },
  { path: "/business", component: BusinessView },
  { path: "/loans", component: LoansView },
  { path: "/investments", component: InvestmentsView },
  { path: "/about", component: AboutView },
  { path: "/help", component: HelpView },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
