'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function OrderConfirmationPage() {
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    // Generate order number on client to avoid hydration mismatch
    setOrderNumber(`SW-${Math.floor(100000 + Math.random() * 900000)}`);
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
        <Card className="text-center p-8 lg:p-12 shadow-lg">
            <CardContent className="flex flex-col items-center space-y-6">
                <CheckCircle2 className="h-20 w-20 text-accent animate-pulse" />
                <div className="space-y-2">
                    <h1 className="text-3xl md:text-4xl font-headline font-bold">Thank You for Your Order!</h1>
                    <p className="text-lg text-muted-foreground">Your order has been placed successfully.</p>
                </div>
                {orderNumber && (
                    <div className="w-full bg-muted p-4 rounded-lg">
                        <p className="text-muted-foreground">Your Order Number is:</p>
                        <p className="font-mono font-semibold text-lg text-foreground tracking-wider">{orderNumber}</p>
                    </div>
                )}
                <p className="text-sm text-muted-foreground">A confirmation email with your order details is on its way to you.</p>
                <Button asChild size="lg">
                    <Link href="/">Continue Shopping</Link>
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
