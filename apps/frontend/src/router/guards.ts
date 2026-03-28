import { Router } from 'vue-router';

// Simple mockup for auth and host resolution
export const setupGuards = (router: Router) => {
  router.beforeEach((to, from, next) => {
    const host = window.location.hostname;
    
    // Determine Host Type
    let currentHostType = 'tenant';
    let tenantId = null;
    
    if (host === 'lvh.me' || host === 'localhost' || host === '127.0.0.1') {
      currentHostType = 'root';
    } else if (host.startsWith('admin.')) {
      currentHostType = 'admin';
    } else {
      tenantId = host.split('.')[0];
    }

    // Enforce Host Constraints
    if (to.meta.hostType && to.meta.hostType !== currentHostType) {
      if (currentHostType === 'root') return next('/');
      if (currentHostType === 'admin') return next('/super/tenants');
      return next('/login');
    }

    // Enforce Auth Constraint
    const isAuthenticated = !!localStorage.getItem('token');
    if (to.meta.requiresAuth && !isAuthenticated) {
      return next('/login');
    }

    // Role Enforcement
    if (to.meta.allowedRoles) {
      const userRole = localStorage.getItem('role') || 'student';
      const allowed = (to.meta.allowedRoles as string[]).includes(userRole);
      if (!allowed) {
        return next('/403');
      }
    }

    next();
  });
};
