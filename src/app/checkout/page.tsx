import CheckoutView from "@/components/checkout-view";
import { Suspense } from "react";

export default function CheckoutPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-headline font-bold text-center">Checkout</h1>
            <Suspense fallback={<p>Loading checkout...</p>}>
              <CheckoutView />
            </Suspense>
        </div>
    );
}
