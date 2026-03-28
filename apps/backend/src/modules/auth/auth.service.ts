export class AuthService {
  async login(email: string, password: string, tenantId?: string) {
    // In a real app, query DB
    if (email === 'student@example.com' && password === 'password') {
      return {
        token: 'mock-jwt-token',
        user: { id: 'user-123', email, role: 'student', tenantId }
      };
    }
    throw Object.assign(new Error('Invalid credentials'), { status: 401, code: 'UNAUTHORIZED' });
  }
}
