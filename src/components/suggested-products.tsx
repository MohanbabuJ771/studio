'use client';

import { useCart } from '@/hooks/use-cart';
import { useEffect, useState, useMemo } from 'react';
import { getSuggestions } from '@/actions/ai';
import { Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import type { SuggestedProductsOutput } from '@/ai/flows/ai-suggested-products';
import { Skeleton } from './ui/skeleton';

export default function SuggestedProducts() {
  const { cartItems } = useCart();
  const [suggestions, setSuggestions] = useState<SuggestedProductsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cartItemIds = useMemo(() => cartItems.map(item => item.id).join(','), [cartItems]);

  useEffect(() => {
    if (cartItems.length > 0) {
      setLoading(true);
      setError(null);
      const itemNames = cartItems.map(item => item.name);
      
      getSuggestions({ cartItems: itemNames })
        .then(res => {
          if ('error' in res) {
            setError(res.error);
            setSuggestions(null);
          } else {
            setSuggestions(res);
          }
        })
        .catch(err => {
          console.error(err);
          setError('An unexpected error occurred.');
          setSuggestions(null);
        })
        .finally(() => setLoading(false));
    } else {
        setSuggestions(null);
    }
  }, [cartItemIds]); // Depend on a stable value derived from cartItems

  if (cartItems.length === 0) {
    return null;
  }
  
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="mr-2 h-5 w-5 text-yellow-500" />
            <span>AI Suggestions</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-3/4" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !suggestions || suggestions.suggestedProducts.length === 0) {
    return null; // Don't show the card if there's an error or no suggestions
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <Sparkles className="mr-2 h-5 w-5 text-yellow-500 animate-pulse" />
          <span>You Might Also Like</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2 list-disc list-inside text-sm font-medium">
          {suggestions.suggestedProducts.map((product, index) => (
            <li key={index}>{product}</li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground italic">
          "{suggestions.reasoning}"
        </p>
      </CardContent>
    </Card>
  );
}
