import mongoose, { type Types } from "mongoose";
import {
  orderRepository,
  OrderRepository,
  type CreateOrderInput,
} from "../repositories/order.repository.js";
import {
  cartRepository,
  CartRepository,
} from "../repositories/cart.repository.js";
import {
  productRepository,
  ProductRepository,
} from "../repositories/product.repository.js";
import {
  addressRepository,
  AddressRepository,
} from "../repositories/address.repository.js";
import { HttpError } from "../utils/HttpError.js";

type PlaceOrderInput = {
  userId: string;
  addressId: string;
  paymentMethod?: string;
};

export class OrderService {
  constructor(
    private readonly orders: OrderRepository = orderRepository,
    private readonly carts: CartRepository = cartRepository,
    private readonly products: ProductRepository = productRepository,
    private readonly addresses: AddressRepository = addressRepository,
  ) {}

  async placeOrder({ userId, addressId, paymentMethod }: PlaceOrderInput) {
    const session = await mongoose.startSession();
    try {
      return await session.withTransaction(async () => {
        const cart = await this.carts.findByUserIdPopulated(userId, session);
        if (!cart || cart.items.length === 0) {
          throw new HttpError(400, "Cart is empty");
        }

        const address = await this.addresses.findById(addressId, session);
        if (!address) {
          throw new HttpError(404, "Address not found");
        }

        const orderItems = cart.items.map((item) => ({
          productId: item.productId._id as Types.ObjectId,
          quantity: item.quantity,
          price: item.productId.price,
        }));

        const totalAmount = orderItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0,
        );

        for (const item of orderItems) {
          const updated = await this.products.decrementStock(
            item.productId,
            item.quantity,
            session,
          );
          if (!updated) {
            throw new HttpError(400, "Insufficient stock");
          }
        }

        const orderData: CreateOrderInput = {
          userId,
          items: orderItems,
          totalAmount,
          address: {
            fullName: address.fullName,
            phoneNumber: address.phoneNumber,
            addressLine: address.addressLine,
            city: address.city,
            state: address.state,
            postalCode: address.postalCode,
            country: address.country,
          },
          paymentMethod: paymentMethod ?? "COD",
        };

        const order = await this.orders.createOrder(orderData, session);
        await this.carts.clearItems(userId, session);

        return { orderId: order._id, order };
      });
    } finally {
      await session.endSession();
    }
  }
}

export const orderService = new OrderService();
