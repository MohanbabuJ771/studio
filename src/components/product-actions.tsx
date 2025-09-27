'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import QuantitySelector from './quantity-selector';
import { ShoppingCart, Zap } from 'lucide-react';

type ProductActionsProps = {
  product: Product;
};

export default function ProductActions({ product }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const { dispatch } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });
    toast({
      title: 'Added to cart',
      description: `${quantity} x ${product.name} added to your cart.`,
    });
  };
  
  const handleBuyNow = () => {
    if (isOutOfStock) return;
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });
    router.push('/checkout');
  };

  return (
    <div className="space-y-4 p-4 rounded-lg bg-card border">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Quantity</p>
        <QuantitySelector
          quantity={quantity}
          setQuantity={setQuantity}
          maxQuantity={product.stock}
        />
      </div>
      
      {isOutOfStock ? (
        <Badge variant="destructive" className="w-full justify-center py-2 text-sm">Out of Stock</Badge>
      ) : (
        <Badge variant="secondary" className="w-full justify-center py-2 text-sm">{product.stock} in stock</Badge>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button size="lg" onClick={handleAddToCart} disabled={isOutOfStock}>
          <ShoppingCart className="mr-2 h-5 w-5" />
          Add to Cart
        </Button>
        <Button size="lg" variant="default" onClick={handleBuyNow} disabled={isOutOfStock} className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Zap className="mr-2 h-5 w-5" />
          Buy Now
        </Button>
      </div>
    </div>
  );
}
