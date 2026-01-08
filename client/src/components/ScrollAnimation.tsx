import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ScrollAnimationProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-in" | "slide-left" | "slide-right" | "zoom-in";
  delay?: number;
  duration?: number;
  threshold?: number;
}

export function ScrollAnimation({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.1,
}: ScrollAnimationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Update state based on intersection status
        // This allows the animation to replay every time the element enters the viewport
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px", // Trigger slightly before element is fully in view
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  const getAnimationClass = () => {
    switch (animation) {
      case "fade-up":
        return "translate-y-10 opacity-0";
      case "fade-in":
        return "opacity-0";
      case "slide-left":
        return "-translate-x-10 opacity-0";
      case "slide-right":
        return "translate-x-10 opacity-0";
      case "zoom-in":
        return "scale-95 opacity-0";
      default:
        return "translate-y-10 opacity-0";
    }
  };

  const getVisibleClass = () => {
    switch (animation) {
      case "fade-up":
        return "translate-y-0 opacity-100";
      case "fade-in":
        return "opacity-100";
      case "slide-left":
        return "translate-x-0 opacity-100";
      case "slide-right":
        return "translate-x-0 opacity-100";
      case "zoom-in":
        return "scale-100 opacity-100";
      default:
        return "translate-y-0 opacity-100";
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out will-change-transform",
        isVisible ? getVisibleClass() : getAnimationClass(),
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
