# Architecture Overview

## Tenant Resolution
- Tenants are resolved from subdomain.
- A request to `acme.lvh.me` implies `tenantId: 'acme'` 
- Relational tables include `tenant_id`
- MongoDB documents include `tenantId`

## Roles
- `super_admin`: manages plans, system users
- `tenant_admin`: configures specific tenant settings
- `instructor`: builds courses, view students
- `student`: consumes courses

## Services
- Backend: Express (TypeScript)
- Frontend: Vue 3 + Tailwind CSS
