import { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: { name: 'dashboard' },
    component: () => import('layouts/AuthenticatedLayout.vue'),
    children: [
      { path: 'dashboard', name: 'dashboard', component: () => import('src/pages/MemberPages/DashboardPage.vue') },
      { path: 'deposit', name: 'deposit', component: () => import('src/pages/MemberPages/DepositPage.vue') },
      { path: 'guarantee', name: 'guarantee', component: () => import('src/pages/MemberPages/GuaranteePage.vue') },
      { path: 'loan', name: 'loan', component: () => import('src/pages/MemberPages/LoanPage.vue') },
      { path: 'notification', name: 'notification', component: () => import('src/pages/MemberPages/NotificationPage.vue') },
      { path: 'services', name: 'services', component: () => import('src/pages/MemberPages/ServicesPage.vue') },
      {
        path: 'services/loan-calculator',
        name: 'loan-calculator',
        component: () => import('src/pages/MemberPages/ServicesPages/PageLoanCalculator.vue')
      },
      {
        path: 'services/deposit-calculator',
        name: 'deposit-calculator',
        component: () => import('src/pages/MemberPages/ServicesPages/PageDepositCalculator.vue')
      },
      {
        path: 'services/references',
        name: 'references',
        component: () => import('src/pages/MemberPages/ServicesPages/PageReferences.vue')
      },
      {
        path: 'services/appeals',
        name: 'appeals',
        component: () => import('src/pages/MemberPages/ServicesPages/PageAppeals.vue')
      }
    ],
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    component: () => import('layouts/BlankLayout.vue'),
    children: [{ path: '', name: 'login',  component: () => import('pages/LoginPage.vue') }],
  },
  {
    path: '/agreement',
    component: () => import('layouts/BlankLayout.vue'),
    children: [{
      path: '',
      name: 'agreement',
      component: () => import('pages/AgreementPage.vue')
    }]
  },
  {
    path: '/:catchAll(.*)*',
    redirect: { path: 'notFound' },
    component: () => import('layouts/BlankLayout.vue'),
    children: [{ path: 'notFound', component: () => import('pages/ErrorNotFound.vue') }],
  },
];

export default routes;
