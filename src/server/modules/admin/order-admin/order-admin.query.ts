import { Prisma } from "@prisma/client";

export class OrderAdminQueries {
  public static selectFields = () =>
    Prisma.validator<Prisma.OrderSelect>()({
      id: true,
      createdAt: true,
      paymentStatus: true,
      paymentIntentId: true,
      totalPrice: true,
      deliveryPrice: true,
      orderItems: {
        select: {
          productName: true,
          size: true,
          quantity: true,
          slug: true,
          product: {
            select: {
              collection: {
                select: {
                  slug: true,
                },
              },
            },
          },
        },
      },
      address: {
        select: {
          city: true,
          postCode: true,
          street: true,
        },
      },
      deliveryDetails: {
        select: {
          name: true,
          phone: true,
          flowerMessage: true,
          deliveryDate: true,
          deliveryTime: true,
          description: true,
          method: true,
        },
      },
      contactInfo: {
        select: {
          email: true,
          phone: true,
          name: true,
        },
      },
    });
}
