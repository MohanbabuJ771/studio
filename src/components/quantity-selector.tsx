'use client';

import { Button } from './ui/button';
import { Minus, Plus } from 'lucide-react';

type QuantitySelectorProps = {
  quantity: number;
  setQuantity: (quantity: number) => void;
  maxQuantity?: number;
};

export default function QuantitySelector({ quantity, setQuantity, maxQuantity = 10 }: QuantitySelectorProps) {
  const increment = () => setQuantity(Math.min(quantity + 1, maxQuantity));
  const decrement = () => setQuantity(Math.max(quantity - 1, 1));

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" className="h-8 w-8" onClick={decrement} disabled={quantity <= 1}>
        <Minus className="h-4 w-4" />
      </Button>
      <span className="w-10 text-center font-semibold">{quantity}</span>
      <Button variant="outline" size="icon" className="h-8 w-8" onClick={increment} disabled={quantity >= maxQuantity}>
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
