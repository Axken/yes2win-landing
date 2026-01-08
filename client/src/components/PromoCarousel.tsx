import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";

const banners = [
  {
    id: 1,
    image: "/images/banners/banner1.jpg",
    image_en: "/images/banners/banner1_en.jpg",
    image_ms: "/images/banners/banner1_ms.jpg",
    alt: "Joker Baccarat Win Streak Event",
  },
  {
    id: 2,
    image: "/images/banners/banner2.jpg",
    image_en: "/images/banners/banner2_en.jpg",
    image_ms: "/images/banners/banner2_ms.jpg",
    alt: "Joker Lighting Challenge",
  },
  {
    id: 3,
    image: "/images/banners/banner3.jpg",
    image_en: "/images/banners/banner3_en.jpg",
    image_ms: "/images/banners/banner3_ms.jpg",
    alt: "New Member Lucky Spin",
  },
];

export function PromoCarousel() {
  const { language } = useTranslation();
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="w-full relative group px-4 md:px-6 mt-4">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full max-w-[1920px] mx-auto overflow-hidden rounded-2xl md:rounded-3xl shadow-lg transform-gpu"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          align: "start",
          loop: true,
          duration: 20,
        }}
      >
        <CarouselContent className="-ml-0 touch-pan-y">
          {banners.map((banner) => (
            <CarouselItem key={banner.id} className="pl-0 basis-full">
              <div className="relative w-full flex justify-center bg-transparent">
                <img
                  src={
                    language === 'en' && banner.image_en ? banner.image_en :
                    language === 'ms' && banner.image_ms ? banner.image_ms :
                    banner.image
                  }
                  alt={banner.alt}
                  className="w-full h-auto max-h-[600px] object-contain"
                  style={{ minHeight: '200px' }}
                  loading="eager"
                  decoding="async"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Custom Indicators - Floating at bottom */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 shadow-sm backdrop-blur-sm",
                current === index 
                  ? "w-8 bg-green-500" 
                  : "w-2 bg-white/50 hover:bg-white/80"
              )}
              onClick={() => api?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}
