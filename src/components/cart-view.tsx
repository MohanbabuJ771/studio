'use client';

import { useCart } from '@/hooks/use-cart';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';
import QuantitySelector from './quantity-selector';
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import SuggestedProducts from './suggested-products';

export default function CartView() {
  const { cartItems, totalPrice, dispatch } = useCart();

  const handleUpdateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const handleRemoveItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16 border-2 border-dashed rounded-lg">
        <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
        <h2 className="mt-6 text-2xl font-semibold">Your cart is empty</h2>
        <p className="mt-2 text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
        <Button asChild className="mt-6">
          <Link href="/">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-4">
        {cartItems.map((item) => (
          <Card key={item.id} className="flex items-center p-4">
            <Image
              src={item.image}
              alt={item.name}
              width={100}
              height={100}
              className="rounded-md object-cover mr-4"
              data-ai-hint="product photo"
            />
            <div className="flex-grow space-y-1">
              <Link href={`/products/${item.id}`} className="font-semibold hover:text-primary">{item.name}</Link>
              <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
              <QuantitySelector
                quantity={item.quantity}
                setQuantity={(q) => handleUpdateQuantity(item.id, q)}
              />
            </div>
            <div className="flex flex-col items-end space-y-2">
                <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                    <Trash2 className="h-5 w-5 text-muted-foreground" />
                    <span className="sr-only">Remove item</span>
                </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="lg:col-span-1 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button size="lg" className="w-full" asChild>
              <Link href="/checkout">
                Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <SuggestedProducts />
      </div>
    </div>
  );
}
