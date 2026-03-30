import { Model } from "mongoose";

export class BaseRepository<T extends { isDeleted?: boolean }> {
  constructor(protected readonly model: Model<T>) { }

  findAll(filter: Record<string, any> = {}) {
    return this.model.find({
      ...filter,
      isDeleted: false,
    });
  }

  findById(id: string) {
    return this.model.findOne({
      _id: id,
      isDeleted: false,
    });
  }

  update(id: string, data: Partial<T>) {
    return this.model.findByIdAndUpdate(id, data, { new: true });
  }

  async softDelete(id: string) {
    return this.model.findByIdAndUpdate(id, {
      isDeleted: true,
      deletedAt: new Date(),
    });
  }

  async restore(id: string) {
    return this.model.findByIdAndUpdate(id, {
      isDeleted: false,
      deletedAt: null,
    });
  }
}