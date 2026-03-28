import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { setupGuards } from './guards';

const routes: RouteRecordRaw[] = [
  {
    path: '/super',
    component: () => import('@/layouts/SuperAdminLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['super_admin'], hostType: 'admin' },
    children: [
      { path: 'tenants', component: () => import('@/views/super/TenantsView.vue') },
      { path: 'plans', component: () => import('@/views/super/PlansView.vue') },
    ]
  },
  {
    path: '/',
    component: () => import('@/layouts/PublicRootLayout.vue'),
    meta: { hostType: 'root' },
    children: [
      { path: '', component: () => import('@/views/public/HomeView.vue') },
      { path: 'create-workspace', component: () => import('@/views/public/CreateWorkspaceView.vue') }
    ]
  },
  {
    path: '/',
    component: () => import('@/layouts/TenantAuthLayout.vue'),
    meta: { hostType: 'tenant', requiresAuth: false },
    children: [
      { path: 'login', component: () => import('@/views/auth/LoginView.vue') },
      { path: 'signup', component: () => import('@/views/auth/SignupView.vue') },
      { path: 'verify-email', component: () => import('@/views/auth/VerifyEmailView.vue') },
      { path: 'verify-email/confirm', component: () => import('@/views/auth/VerifyEmailConfirmView.vue') },
      { path: 'forgot-password', component: () => import('@/views/auth/ForgotPasswordView.vue') },
      { path: 'reset-password', component: () => import('@/views/auth/ResetPasswordView.vue') },
    ]
  },
  {
    path: '/',
    component: () => import('@/layouts/StudentLayout.vue'),
    meta: { hostType: 'tenant', requiresAuth: true, allowedRoles: ['student', 'instructor', 'tenant_admin'] },
    children: [
      { path: 'catalog', component: () => import('@/views/student/CatalogView.vue') },
      { path: 'my-learning', component: () => import('@/views/student/MyLearningView.vue') },
      { path: 'learn/:courseId', component: () => import('@/views/student/CoursePlayerView.vue') },
      { path: 'learn/:courseId/quizzes/:lessonId/attempt', component: () => import('@/views/student/QuizAttemptView.vue') },
      { path: 'learn/:courseId/quizzes/:lessonId/results', component: () => import('@/views/student/QuizResultsView.vue') },
      { path: 'learn/:courseId/completed', component: () => import('@/views/student/CourseCompletedView.vue') },
      { path: 'me', component: () => import('@/views/shared/ProfileView.vue') },
      { path: 'me/security', component: () => import('@/views/shared/SecurityView.vue') },
      { path: 'notifications', component: () => import('@/views/shared/NotificationsView.vue') }
    ]
  },
  {
    path: '/instructor',
    component: () => import('@/layouts/InstructorLayout.vue'),
    meta: { hostType: 'tenant', requiresAuth: true, allowedRoles: ['instructor', 'tenant_admin'] },
    children: [
      { path: 'courses', component: () => import('@/views/instructor/CoursesView.vue') },
      { path: 'courses/new', component: () => import('@/views/instructor/CourseBuilderView.vue') },
      { path: 'courses/:courseId/settings', component: () => import('@/views/instructor/CourseSettingsView.vue') },
      { path: 'courses/:courseId/builder', component: () => import('@/views/instructor/CourseBuilderView.vue') },
      { path: 'courses/:courseId/lessons/:lessonId', component: () => import('@/views/instructor/LessonEditorView.vue') }
    ]
  },
  {
    path: '/admin',
    component: () => import('@/layouts/TenantAdminLayout.vue'),
    meta: { hostType: 'tenant', requiresAuth: true, allowedRoles: ['tenant_admin'] },
    children: [
      { path: '', component: () => import('@/views/admin/DashboardView.vue') },
      { path: 'users', component: () => import('@/views/admin/UsersView.vue') },
      { path: 'users/invite', component: () => import('@/views/admin/UsersView.vue') },
      { path: 'users/:userId', component: () => import('@/views/admin/UsersView.vue') },
      { path: 'settings', component: () => import('@/views/admin/SettingsView.vue') },
      { path: 'billing', component: () => import('@/views/admin/BillingView.vue') },
      { path: 'billing/limits', component: () => import('@/views/admin/BillingLimitsView.vue') }
    ]
  },
  { path: '/suspended', component: () => import('@/views/error/SuspendedView.vue') },
  { path: '/404', component: () => import('@/views/error/NotFoundView.vue') },
  { path: '/403', component: () => import('@/views/error/ForbiddenView.vue') },
  { path: '/500', component: () => import('@/views/error/ServerErrorView.vue') },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

setupGuards(router);

export default router;
