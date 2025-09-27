import CartView from '@/components/cart-view';

export default function CartPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-headline font-bold text-center">Shopping Cart</h1>
      <CartView />
    </div>
  );
}
