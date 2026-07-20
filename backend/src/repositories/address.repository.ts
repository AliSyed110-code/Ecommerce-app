import Address, { type IAddress } from "../models/address.js";
import { BaseRepository } from "./base.repository.js";

export class AddressRepository extends BaseRepository<IAddress> {
  constructor() {
    super(Address);
  }

  findByUserId(userId: string) {
    return this.find({ userId });
  }
}

export const addressRepository = new AddressRepository();
