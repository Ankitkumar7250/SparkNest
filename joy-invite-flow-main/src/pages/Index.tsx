import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shirt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ProductGrid from '@/components/products/ProductGrid';
import { featuredProducts } from '@/data/products';
import { formatUSDToINR } from '@/lib/utils';

export default function Index() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl" style={{ lineHeight: '1.1' }}>
            Tech meets style,<br />all in one place
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/80 sm:text-lg" style={{ textWrap: 'balance' } as React.CSSProperties}>
            Shop the latest electronics and trending fashion at SparkNest. Free shipping on orders over {formatUSDToINR(99)}.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/electronics">
              <Button size="lg" variant="secondary" className="gap-2">
                Shop Electronics <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/clothing">
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-red-500 hover:bg-primary-foreground/10">
                Shop Clothing <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Shop by Category</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link to="/electronics">
            <Card className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-lg">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Zap className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-semibold">Electronics</h3>
                  <p className="text-sm text-muted-foreground">Mobiles, Laptops & Accessories</p>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </CardContent>
            </Card>
          </Link>
          <Link to="/clothing">
            <Card className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-lg">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Shirt className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-semibold">Clothing</h3>
                  <p className="text-sm text-muted-foreground">Men, Women & Kids</p>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Featured Products</h2>
        </div>
        <div className="mt-6">
          <ProductGrid products={featuredProducts} />
        </div>
      </section>
    </div>
  );
}
