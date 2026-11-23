import { Badge } from "@/components/ui/badge";
import {
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  CalendarIcon,
  ClipboardList,
  ExternalLinkIcon,
  Package,
  ShoppingBag,
  User,
} from "lucide-react";
import { format } from "date-fns";
import { formatPrice } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { Link as IntelLink } from "@/i18n/routing";
import { env } from "@/env";
import type { OrderAdminDTO } from "@/server/modules/admin/order-admin/order-admin.types";

type OrderInfoProps = {
  order: OrderAdminDTO;
};

export function OrderInfo({ order }: OrderInfoProps) {
  const isStripeTest = env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.includes("test");
  return (
    <div className="mb-4 flex w-full flex-col gap-2 px-2">
      <div className="flex flex-col-reverse items-start justify-between lg:flex-row lg:items-center">
        <div className="grid gap-2 lg:px-0">
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm font-medium">
              Created on {format(order.createdAt, "PPP")}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
            Payment ID:
            <Link
              className="hover:underline"
              href={`https://dashboard.stripe.com/${isStripeTest ? "test/" : ""}payments/${order.paymentIntentId}`}
              target="_blank"
            >
              {order.paymentIntentId}
            </Link>
          </div>
        </div>
        <div>
          <Badge
            className="mb-2 lg:mb-0"
            variant={
              order.paymentStatus === "SUCCESS"
                ? "success"
                : order.paymentStatus === "PENDING"
                  ? "warning"
                  : order.paymentStatus === "PAID_ON_DELIVERY"
                    ? "info"
                    : "destructive"
            }
          >
            {order.paymentStatus === "PAID_ON_DELIVERY"
              ? "PAID ON PICKUP"
              : order.paymentStatus}
          </Badge>
        </div>
      </div>
      <div className="flex flex-col gap-2 lg:flex-row">
        <div className="space-y-1 rounded-sm bg-card/80 p-3">
          <div className="flex items-center gap-2">
            <Banknote className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm font-medium">Price</p>
          </div>
          <div className="flex items-center gap-2 text-nowrap">
            <p className="text-sm font-medium">
              Order Price: <b>{formatPrice(order.totalPrice)}</b>
            </p>
          </div>
          <div className="flex items-center gap-2 text-nowrap">
            <p className="text-sm font-medium">
              Delivery Price: <b>{formatPrice(order.deliveryPrice)}</b>
            </p>
          </div>
          <div className="flex items-center gap-2 text-nowrap">
            <p className="text-sm font-medium">
              Total Price:{" "}
              <b>{formatPrice(order.totalPrice + order.deliveryPrice)}</b>
            </p>
          </div>
        </div>

        <div className="grid w-full gap-2 rounded-sm bg-card/80">
          <ScrollArea className="max-h-[250px] p-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium">Order Items</p>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead></TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {order.orderItems.map((item, index) => (
                  <TableRow key={index} className="relative">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {item.productName}{" "}
                        <ExternalLinkIcon aria-hidden="true" size={16} />
                      </div>
                    </TableCell>
                    <TableCell>{item.size}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>
                      <IntelLink
                        className="absolute inset-0"
                        href={`/collections/${item.product.collection?.slug}/${item.slug}`}
                        target="_blank"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>
      </div>

      <div className="grid gap-2 lg:grid-cols-2">
        <div className="space-y-2 rounded-sm bg-card/80 p-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              <User className="h-4 w-4 text-muted-foreground" />
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">Orderer Details</p>
          </div>
          <p className="text-sm">
            Name: <b>{order.contactInfo.name}</b>
          </p>
          <p className="text-sm">
            Email: <b>{order.contactInfo.email}</b>
          </p>
          {order.contactInfo.phone && (
            <p className="text-sm">
              Phone: <b>{order.contactInfo.phone}</b>
            </p>
          )}
        </div>

        {order.contactInfo && order.deliveryDetails?.method === "delivery" ? (
          <div className="space-y-1 rounded-sm bg-card/80 p-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <ArrowDownRight className="h-4 w-4 text-muted-foreground" />
                <User className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">Recipient Details</p>
            </div>
            {order.deliveryDetails?.name && (
              <p className="text-sm">
                Name: <b>{order.deliveryDetails.name}</b>
              </p>
            )}
            {order.deliveryDetails?.phone && (
              <p className="text-sm">
                Phone: <b>{order.deliveryDetails.phone}</b>
              </p>
            )}
            {order.deliveryDetails?.flowerMessage && (
              <div className="">
                <p className="text-sm font-medium">Flower message:</p>
                <p className="text-sm">{order.deliveryDetails.flowerMessage}</p>
              </div>
            )}
          </div>
        ) : (
          order.deliveryDetails?.flowerMessage && (
            <div className="space-y-1 rounded-sm bg-card/80 p-3">
              <p className="text-sm font-medium">Flower message:</p>
              <p className="text-sm">{order.deliveryDetails.flowerMessage}</p>
            </div>
          )
        )}
      </div>

      {order.deliveryDetails?.method === "delivery" ? (
        <div className="grid gap-x-2 rounded-sm bg-card/80 lg:grid-cols-3">
          <div className="space-y-2 p-2">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium">Delivery Details</p>
            </div>
            <p className="text-sm">
              Street: <b>{order.address?.street}</b>
            </p>
            <p className="text-sm">
              City:{" "}
              <b>
                {order.address?.city}, {order.address?.postCode}
              </b>
            </p>
            {order.deliveryDetails && (
              <p className="text-sm">
                Date: <b>{format(order.deliveryDetails.deliveryDate, "PPP")}</b>
              </p>
            )}
            <p className="text-sm">
              Time: <b>{order.deliveryDetails?.deliveryTime}</b>
            </p>
          </div>
          {order.deliveryDetails?.description && (
            <div className="col-span-2 p-2">
              <p className="text-sm font-medium">Delivery Instructions:</p>
              <p className="text-sm">{order.deliveryDetails.description}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-x-2 rounded-sm bg-card/80 lg:grid-cols-3">
          <div className="space-y-2 p-3">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium">Pickup Details</p>
            </div>

            {order.deliveryDetails && (
              <p className="text-sm">
                Date: <b>{format(order.deliveryDetails.deliveryDate, "PPP")}</b>
              </p>
            )}
            <p className="text-sm">
              Time: <b>{order.deliveryDetails?.deliveryTime}</b>
            </p>
          </div>
          {order.deliveryDetails?.description && (
            <div className="col-span-2 p-3">
              <p className="text-sm font-medium">Delivery Instructions:</p>
              <p className="text-sm">{order.deliveryDetails.description}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
