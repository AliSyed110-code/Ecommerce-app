import type { IAddress } from "../models/address.js";
import {
  addressRepository,
  AddressRepository,
} from "../repositories/address.repository.js";

export class AddressService {
  constructor(
    private readonly addresses: AddressRepository = addressRepository,
  ) {}

  add(data: Partial<IAddress>) {
    return this.addresses.create(data);
  }

  listForUser(userId: string) {
    return this.addresses.findByUserId(userId);
  }
}

export const addressService = new AddressService();
