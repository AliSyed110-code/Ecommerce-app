import type { ClientSession, Types } from "mongoose";
import Order, { type IOrder } from "../models/Order.js";
import { BaseRepository } from "./base.repository.js";

export type CreateOrderInput = {
  userId: string;
  items: { productId: Types.ObjectId; quantity: number; price: number }[];
  totalAmount: number;
  address: {
    fullName?: string;
    phoneNumber?: string;
    addressLine?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  paymentMethod: string;
};

export class OrderRepository extends BaseRepository<IOrder> {
  constructor() {
    super(Order);
  }

  async createOrder(data: CreateOrderInput, session?: ClientSession) {
    const order = new Order(data);
    await order.save({ session });
    return order;
  }
}

export const orderRepository = new OrderRepository();
