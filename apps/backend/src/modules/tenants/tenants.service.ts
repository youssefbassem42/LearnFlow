export class TenantsService {
  async list() {
    return [{ id: 'acme', name: 'Acme Corp', domain: 'acme.lvh.me' }];
  }

  async create(data: any) {
    return { id: data.id, name: data.name, domain: `${data.id}.lvh.me` };
  }

  async getById(id: string) {
    return { id, name: `${id.toUpperCase()} Corp`, domain: `${id}.lvh.me` };
  }

  async update(id: string, data: any) {
    return { id, ...data };
  }
}
