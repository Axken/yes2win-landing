import { useRoute, useLocation } from "wouter";
import { useTranslation } from "@/hooks/useTranslation";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import { useEffect } from "react";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:slug");
  const { t, language } = useTranslation();
  const [, setLocation] = useLocation();

  const slug = params?.slug;
  const post = slug ? (t.blog.posts as any)[slug] : null;

  // Dynamic SEO for Blog Post
  useEffect(() => {
    if (post) {
      document.title = `${post.title} - YES2WIN`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", post.excerpt);
      }
      
      // Update Canonical URL
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `https://yes2win.group/blog/${slug}`);
    }
  }, [post, slug, language]);

  if (!match || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
          <Button onClick={() => setLocation("/blog")}>Back to Blog</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <article className="container mx-auto px-4 max-w-3xl">
        <Button 
          variant="ghost" 
          className="mb-8 hover:text-primary pl-0"
          onClick={() => setLocation("/blog")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t.blog.back_to_list}
        </Button>

        <ScrollAnimation animation="fade-up">
          <header className="mb-10">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-foreground">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground border-b border-border/50 pb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                <span>{post.author}</span>
              </div>
              <Button variant="outline" size="sm" className="ml-auto gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          </header>
        </ScrollAnimation>

        <ScrollAnimation animation="fade-up" delay={200}>
          <div 
            className="prose prose-lg dark:prose-invert max-w-none 
              prose-headings:text-foreground prose-headings:font-bold 
              prose-p:text-muted-foreground prose-p:leading-relaxed
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground prose-li:text-muted-foreground"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </ScrollAnimation>

        <ScrollAnimation animation="zoom-in" delay={400}>
          <div className="mt-12 pt-8 border-t border-border/50">
            <div className="bg-primary/5 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">{t.cta_section.title}</h3>
              <p className="text-muted-foreground mb-6">{t.cta_section.description}</p>
              <Button size="lg" className="w-full md:w-auto text-lg px-8">
                {t.cta_section.button}
              </Button>
            </div>
          </div>
        </ScrollAnimation>
      </article>
    </div>
  );
}
