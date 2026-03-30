export class BaseService<T> {
  constructor(protected readonly repository: any) { }

  create(data: Partial<T>) {
    return this.repository.create(data);
  }

  findAll(filter: Record<string, any> = {}) {
    return this.repository.findAll(filter);
  }

  findById(id: string) {
    return this.repository.findById(id);
  }

  update(id: string, data: Partial<T>) {
    return this.repository.update(id, data);
  }

  delete(id: string) {
    return this.repository.softDelete(id);
  }
}