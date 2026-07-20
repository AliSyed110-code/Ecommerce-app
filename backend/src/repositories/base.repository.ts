import mongoose, {
  type Model,
  type UpdateQuery,
  type HydratedDocument,
  type ClientSession,
} from "mongoose";

type Filter<T> = mongoose.QueryFilter<T>;

export class BaseRepository<T> {
  constructor(protected readonly model: Model<T>) {}

  async create(
    data: Partial<T>,
    session?: ClientSession,
  ): Promise<HydratedDocument<T>> {
    const doc = new this.model(data);
    await doc.save({ session });
    return doc;
  }

  findById(id: string, session?: ClientSession) {
    return this.model
      .findById(id)
      .session(session ?? null)
      .exec();
  }

  findOne(filter: Filter<T>, session?: ClientSession) {
    return this.model
      .findOne(filter)
      .session(session ?? null)
      .exec();
  }

  find(filter: Filter<T> = {}, session?: ClientSession) {
    return this.model
      .find(filter)
      .session(session ?? null)
      .exec();
  }

  updateById(id: string, update: UpdateQuery<T>, session?: ClientSession) {
    return this.model
      .findByIdAndUpdate(id, update, { new: true, session })
      .exec();
  }

  deleteById(id: string, session?: ClientSession) {
    return this.model.findByIdAndDelete(id, { session }).exec();
  }
}
