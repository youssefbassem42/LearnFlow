import { Express, Router } from 'express';
import { healthRoutes } from '../modules/health/health.routes';
import { authRoutes } from '../modules/auth/auth.routes';
import { tenantRoutes } from '../modules/tenants/tenants.routes';
import { usersRoutes } from '../modules/users/users.routes';
import { coursesRoutes } from '../modules/courses/courses.routes';
import { sectionsRoutes } from '../modules/sections/sections.routes';
import { lessonsRoutes } from '../modules/lessons/lessons.routes';
import { quizzesRoutes } from '../modules/quizzes/quizzes.routes';
import { enrollmentsRoutes } from '../modules/enrollments/enrollments.routes';
import { progressRoutes } from '../modules/progress/progress.routes';
import { assignmentsRoutes } from '../modules/assignments/assignments.routes';
import { billingRoutes } from '../modules/billing/billing.routes';
import { notificationsRoutes } from '../modules/notifications/notifications.routes';
import { superAdminRoutes } from '../modules/super-admin/super-admin.routes';

export const setupRoutes = (app: Express) => {
  const v1 = Router();

  v1.use('/health', healthRoutes);
  v1.use('/auth', authRoutes);
  v1.use('/tenants', tenantRoutes);
  v1.use('/users', usersRoutes);
  v1.use('/courses', coursesRoutes);
  v1.use('/sections', sectionsRoutes);
  v1.use('/lessons', lessonsRoutes);
  v1.use('/quizzes', quizzesRoutes);
  v1.use('/enrollments', enrollmentsRoutes);
  v1.use('/progress', progressRoutes);
  v1.use('/assignments', assignmentsRoutes);
  v1.use('/billing', billingRoutes);
  v1.use('/notifications', notificationsRoutes);
  v1.use('/super-admin', superAdminRoutes);

  app.use('/api/v1', v1);
};
