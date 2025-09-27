import { getProductById } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Star, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import ProductActions from '@/components/product-actions';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <div>
        <Carousel className="w-full">
          <CarouselContent>
            {product.images.map((img, index) => (
              <CarouselItem key={index}>
                <Card className="overflow-hidden">
                  <Image
                    src={img}
                    alt={`${product.name} - view ${index + 1}`}
                    width={600}
                    height={600}
                    className="w-full h-auto object-cover aspect-square"
                    data-ai-hint="product photo"
                  />
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="text-3xl lg:text-4xl font-headline font-bold">{product.name}</h1>
          <div className="flex items-center gap-2 text-muted-foreground">
            {averageRating > 0 && (
              <>
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span>{averageRating.toFixed(1)}</span>
                </div>
                <span>·</span>
              </>
            )}
            <span>{product.reviews.length} reviews</span>
          </div>
        </div>
        
        <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>

        <p className="text-muted-foreground leading-relaxed">{product.description}</p>
        
        <ProductActions product={product} />

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Customer Reviews</h2>
          {product.reviews.length > 0 ? (
            <div className="space-y-4">
              {product.reviews.map((review, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-md">{review.author}</CardTitle>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-muted stroke-muted-foreground'}`} />
                        ))}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{review.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 px-4 border rounded-lg">
                <MessageCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-medium text-foreground">No reviews yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">Be the first to share your thoughts!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
