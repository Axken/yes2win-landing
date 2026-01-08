import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Banknote,
  ChevronDown,
  ChevronRight,
  Gamepad2,
  Gift,
  Globe,
  HelpCircle,
  Trophy,
  UserPlus,
  Video,
  Wallet
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "@/hooks/useTranslation";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { PromoCarousel } from "@/components/PromoCarousel";

// Define types for our config
interface SocialLinks {
  telegram: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  youtube: string;
}

interface GameImage {
  id: number;
  image: string;
  image_en?: string;
  image_ms?: string;
  url: string;
  title?: string;
}

interface ContactInfo {
  email: string;
  phone: string;
}

interface AppConfig {
  register: string;
  social: SocialLinks;
  games: GameImage[];
  contact: ContactInfo;
}

// Icon mapping
const iconMap: Record<string, any> = {
  "user-plus": UserPlus,
  "wallet": Wallet,
  "banknote": Banknote,
  "gift": Gift,
  "trophy": Trophy,
  "video": Video,
  "gamepad-2": Gamepad2,
  "help-circle": HelpCircle,
};

type Language = "zh" | "en" | "ms";

export default function Home() {
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { t, language, setLanguage, loading } = useTranslation();

  useEffect(() => {
    // Load configuration
    fetch("/links.json")
      .then((res) => res.json())
      .then((data) => setConfig(data))
      .catch((err) => console.error("Failed to load config:", err));

    // Handle scroll effect for header
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update SEO metadata and JSON-LD
  useEffect(() => {
    if (t && t.seo) {
      const seo = t.seo;
      document.title = seo.title;
      
      // Update meta description
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', seo.description);
      } else {
        const newMetaDesc = document.createElement('meta');
        newMetaDesc.name = 'description';
        newMetaDesc.content = seo.description;
        document.head.appendChild(newMetaDesc);
      }

      // Update meta keywords
      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute('content', seo.keywords);
      } else {
        const newMetaKeywords = document.createElement('meta');
        newMetaKeywords.name = 'keywords';
        newMetaKeywords.content = seo.keywords;
        document.head.appendChild(newMetaKeywords);
      }

      // Update Open Graph tags
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', seo.title);
      else {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:title');
        meta.content = seo.title;
        document.head.appendChild(meta);
      }

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', seo.description);
      else {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:description');
        meta.content = seo.description;
        document.head.appendChild(meta);
      }

      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', 'https://yes2win.group');
      else {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:url');
        meta.content = 'https://yes2win.group';
        document.head.appendChild(meta);
      }

      const ogImage = document.querySelector('meta[property="og:image"]');
      if (ogImage) ogImage.setAttribute('content', 'https://yes2win.group/images/logo.png');
      else {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:image');
        meta.content = 'https://yes2win.group/images/logo.png';
        document.head.appendChild(meta);
      }

      // Update Canonical URL
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', 'https://yes2win.group');
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = 'https://yes2win.group';
        document.head.appendChild(link);
      }

      // Update Twitter Card tags
      const twCard = document.querySelector('meta[name="twitter:card"]');
      if (!twCard) {
        const meta = document.createElement('meta');
        meta.name = 'twitter:card';
        meta.content = 'summary_large_image';
        document.head.appendChild(meta);
      }

      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute('content', seo.title);
      else {
        const meta = document.createElement('meta');
        meta.name = 'twitter:title';
        meta.content = seo.title;
        document.head.appendChild(meta);
      }

      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', seo.description);
      else {
        const meta = document.createElement('meta');
        meta.name = 'twitter:description';
        meta.content = seo.description;
        document.head.appendChild(meta);
      }

      const twImage = document.querySelector('meta[name="twitter:image"]');
      if (twImage) twImage.setAttribute('content', 'https://yes2win.group/images/logo.png');
      else {
        const meta = document.createElement('meta');
        meta.name = 'twitter:image';
        meta.content = 'https://yes2win.group/images/logo.png';
        document.head.appendChild(meta);
      }

      // Inject JSON-LD Structured Data
      const scriptId = 'json-ld-data';
      let scriptTag = document.getElementById(scriptId) as HTMLScriptElement;
      
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = scriptId;
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }

      const jsonLdData = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "name": "Yes2win",
            "url": "https://yes2win.group",
            "logo": "https://yes2win.group/images/logo.webp",
            "sameAs": [
              config?.social?.facebook,
              config?.social?.instagram,
              config?.social?.youtube,
              config?.social?.telegram
            ].filter(Boolean)
          },
          {
            "@type": "WebSite",
            "name": "Yes2win",
            "url": "https://yes2win.group",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://yes2win.group/?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          },
          {
            "@type": "FAQPage",
            "mainEntity": t.faq?.items?.map((item: any) => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
              }
            })) || []
          }
        ]
      };

      scriptTag.textContent = JSON.stringify(jsonLdData);
    }
  }, [language, t, config]);

  if (!config || loading) return <div className="min-h-screen flex items-center justify-center bg-background"><div className="animate-pulse text-primary">Loading...</div></div>;

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans overflow-x-hidden selection:bg-primary/20 selection:text-primary-foreground">
      
      {/* Floating Action Button (Mobile) */}
      <a 
        href={config.register} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 md:hidden shadow-lg shadow-primary/30 rounded-full"
      >
        <Button size="lg" className="rounded-full h-14 w-14 bg-gradient-primary border-0 p-0 flex items-center justify-center">
          <UserPlus className="h-6 w-6 text-white" />
        </Button>
      </a>

      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 h-16 flex items-center ${
          scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between h-full">
          <div className="flex items-center gap-2">
            <img src="/images/logo.webp" alt="Yes2Win Malaysia Online Casino Logo" className="h-[38px] w-auto object-contain" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.nav.features}</a>
            <a href="#tutorials" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.nav.tutorials}</a>
            <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.nav.blog}</Link>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.nav.contact}</a>
            
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="rounded-full hover:bg-secondary/50 h-10 w-10 p-0 flex items-center justify-center">
                  <img src="/images/globe-icon.webp" alt="Language" className="h-[28px] w-[28px] object-contain hover:opacity-80 transition-opacity" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40 bg-white/90 backdrop-blur-md border-border/50">
                <DropdownMenuItem onClick={() => setLanguage("zh")} className={language === "zh" ? "text-primary font-medium" : ""}>
                  中文
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("en")} className={language === "en" ? "text-primary font-medium" : ""}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("ms")} className={language === "ms" ? "text-primary font-medium" : ""}>
                  Bahasa Melayu
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button asChild className="rounded-full bg-gradient-primary border-0 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
              <a href={config.register} target="_blank" rel="noopener noreferrer">
                {t.nav.register}
              </a>
            </Button>
          </nav>

          {/* Mobile Language Selector (Replaces Menu) */}
          <div className="flex items-center gap-2 md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="rounded-full hover:bg-secondary/50 h-10 w-10 p-0 flex items-center justify-center">
                  <img src="/images/globe-icon.webp" alt="Language" className="h-[28px] w-[28px] object-contain" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40 bg-white/90 backdrop-blur-md border-border/50">
                <DropdownMenuItem onClick={() => setLanguage("zh")} className={language === "zh" ? "text-primary font-medium" : ""}>
                  中文
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("en")} className={language === "en" ? "text-primary font-medium" : ""}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("ms")} className={language === "ms" ? "text-primary font-medium" : ""}>
                  Bahasa Melayu
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[100dvh] md:h-auto md:min-h-[80vh] flex items-center justify-center pb-0 md:pb-20 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <picture>
              <source media="(min-width: 768px)" srcSet="/images/hero-bg-desktop-v2.webp" />
              <img 
                src="/images/hero-bg-mobile-santa-v2.webp" 
                alt="Background" 
                className="w-full h-full object-cover opacity-100"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20"></div>
          </div>

          <div className="container relative z-10 text-center max-w-4xl mx-auto px-4 h-full flex flex-col justify-end md:justify-center pt-20 pb-8 md:pb-20">
            {/* Restored text content for new abstract background */}
            <div className="block mt-0 md:mt-0 bg-white/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none rounded-2xl p-4 md:p-0 shadow-lg md:shadow-none border border-white/50 md:border-none mx-2 md:mx-0 mb-4 md:mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/40 backdrop-blur-md border border-white/50 mb-2 md:mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-[10px] md:text-xs font-semibold text-foreground/80 uppercase tracking-wider">{t.hero.badge}</span>
              </div>
              
              <h1 className="text-2xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-2 md:mb-6 hero-text-shadow animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                <span className="block text-foreground">{t.hero.title_1}</span>
                <span className="text-gradient">{t.hero.title_2}</span>
              </h1>
              <h2 className="sr-only">Malaysia's Best Online Casino with FPX & Free Bonus</h2>
              
              <p className="text-xs md:text-xl text-black font-medium mb-0 md:mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 drop-shadow-sm px-1 md:px-0">
                {t.hero.description}
              </p>
            </div>
            
            {/* Restored button container position */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 pb-6 md:pb-0 px-2">
              <Button asChild size="lg" className="w-full sm:w-auto rounded-full h-16 px-8 text-xl btn-3d-gold border-0 btn-sweep animate-pulse-strong">
                <a href={config.register} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                  {t.hero.cta_primary}
                  <ChevronRight className="ml-1 h-6 w-6 stroke-[3]" />
                </a>
              </Button>
              
              <div className="flex gap-3 w-full sm:w-auto">
                <Button asChild variant="outline" size="lg" className="flex-1 sm:flex-none rounded-full h-14 btn-glass-strong hover:text-pink-500 hover:border-pink-400">
                  <a href={config.social.instagram} target="_blank" rel="noopener noreferrer">
                    {t.hero.instagram}
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="flex-1 sm:flex-none rounded-full h-14 btn-glass-strong hover:text-blue-400 hover:border-blue-400">
                  <a href={config.social.telegram} target="_blank" rel="noopener noreferrer">
                    {t.hero.telegram}
                  </a>
                </Button>
              </div>
            </div>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-1 left-0 right-0 flex justify-center animate-bounce md:hidden">
              <div className="flex flex-col items-center text-white/80 drop-shadow-md">
                <span className="text-[10px] font-medium mb-0 tracking-widest uppercase opacity-80">{t.hero.scroll_indicator}</span>
                <ChevronDown className="w-6 h-6 -mt-1" />
              </div>
            </div>
          </div>
        </section>

        {/* Social Media Bar Removed */}

        {/* Games Grid Section */}
        <section id="tutorials" className="pb-20 pt-0 bg-secondary/30">
          <ScrollAnimation animation="fade-up">
            <PromoCarousel />
          </ScrollAnimation>
          <div className="container mt-16">
            <ScrollAnimation animation="fade-up">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.tutorials.title}</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  {t.tutorials.description}
                </p>
              </div>
            </ScrollAnimation>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-6">
              {config.games && config.games.map((game, index) => (
                <ScrollAnimation key={game.id} animation="zoom-in" delay={index * 50}>
                  <a 
                    href={game.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-full bg-transparent">
                      <img 
                        src={
                          language === 'en' && game.image_en ? game.image_en :
                          language === 'ms' && game.image_ms ? game.image_ms :
                          game.image
                        } 
                        alt={`${game.title || 'Online Casino Game'} - Yes2Win Malaysia`} 
                        title={game.title}
                        className="w-full h-auto object-contain rounded-xl transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                  </a>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* SEO Content Section */}
        {t.seo_content && (
          <section id="features" className="py-20 bg-background">
            <div className="container max-w-4xl mx-auto">
              <ScrollAnimation animation="fade-up">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.seo_content.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {t.seo_content.intro}
                  </p>
                </div>
              </ScrollAnimation>
              
              <div className="grid gap-8 md:grid-cols-3">
                {t.seo_content.sections.map((section: any, index: number) => (
                  <ScrollAnimation key={index} animation="slide-left" delay={index * 100}>
                    <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow h-full">
                      <CardContent className="pt-6">
                        <h3 className="text-xl font-semibold mb-3 text-primary">{section.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {section.content}
                        </p>
                      </CardContent>
                    </Card>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Section */}
        {t.faq && (
          <section className="py-20 bg-secondary/20">
            <div className="container max-w-3xl mx-auto">
              <ScrollAnimation animation="fade-up">
                <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">{t.faq.title}</h2>
              </ScrollAnimation>
              <div className="space-y-4">
                {t.faq.items.map((item: any, index: number) => (
                  <ScrollAnimation key={index} animation="fade-up" delay={index * 50}>
                    <div className="bg-white rounded-lg p-6 shadow-sm border border-border/50">
                      <h3 className="text-lg font-semibold mb-2 flex items-start gap-2">
                        <HelpCircle className="w-5 h-5 text-primary shrink-0 mt-1" />
                        {item.question}
                      </h3>
                      <p className="text-muted-foreground pl-7">
                        {item.answer}
                      </p>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-black">
          {/* Dark Animated Background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/40 via-black to-black opacity-80"></div>
          <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-5 mix-blend-overlay"></div>
          
          {/* Animated Glow Orbs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>

          <div className="container relative z-10 text-center">
            <ScrollAnimation animation="zoom-in">
              <h2 className="text-4xl md:text-6xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-green-100 to-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                {t.cta_section.title}
              </h2>
              <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light tracking-wide">
                {t.cta_section.description}
              </p>
              
              <div className="relative inline-block group mt-8">
                {/* Bouncing Arrow Indicator */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 animate-bounce-arrow text-green-400">
                  <ChevronDown className="w-10 h-10 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                </div>

                {/* Ripple Effect Rings */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-full border-2 border-green-500/50 animate-ripple"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-full border-2 border-green-500/30 animate-ripple delay-300"></div>
                
                {/* Button Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-200 animate-pulse-strong"></div>
                
                <Button asChild size="lg" className="relative rounded-full h-24 px-16 text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-700 border-2 border-green-400/50 shadow-[0_0_50px_rgba(34,197,94,0.6)] hover:shadow-[0_0_80px_rgba(34,197,94,0.8)] transition-all duration-300 hover:-translate-y-1 overflow-hidden group animate-pulse-strong">
                  <a href={config.register} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                    <span className="relative z-10 drop-shadow-md">{t.cta_section.button}</span>
                    <ChevronRight className="w-10 h-10 relative z-10 group-hover:translate-x-2 transition-transform stroke-[3px]" />
                    
                    {/* Shine Effect */}
                    <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] animate-[shine_3s_infinite]" />
                  </a>
                </Button>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-white border-t border-border/40 pt-16 pb-8">
        <div className="container">
          {/* Footer Details Removed */}
          
          <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>{t.footer.copyright}</p>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full border border-border flex items-center justify-center font-bold">18+</span>
              <span>{t.footer.warning}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
