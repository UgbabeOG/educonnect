import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

  return (
    <section className="container grid lg:grid-cols-2 gap-10 lg:gap-16 py-12 md:py-24">
      <div className="flex flex-col items-start justify-center space-y-4 animate-in fade-in slide-in-from-bottom-12 duration-500">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary">
            Transforming Education in Taraba State
          </h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            EduConnect Taraba empowers students and teachers with powerful tools for academic record management and stunning digital portfolios.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg">
            <Link href="#">
              I'm a Student <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#">
              I'm a Teacher <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
      <div className="flex items-center justify-center animate-in fade-in zoom-in-90 duration-500">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            width={1200}
            height={800}
            className="rounded-xl shadow-2xl"
            data-ai-hint={heroImage.imageHint}
          />
        )}
      </div>
    </section>
  );
}
