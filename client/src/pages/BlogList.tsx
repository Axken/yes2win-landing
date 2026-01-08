import { useLocation, Link } from "wouter";
import { useTranslation } from "@/hooks/useTranslation";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User } from "lucide-react";
import { useEffect } from "react";

export default function BlogList() {
  const { t, language } = useTranslation();
  const [, setLocation] = useLocation();

  // Dynamic SEO for Blog List
  useEffect(() => {
    document.title = `${t.blog.title} - YES2WIN`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", t.blog.subtitle);
    }
  }, [language, t]);

  const posts = Object.entries(t.blog.posts);

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollAnimation animation="fade-up">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
              {t.blog.title}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t.blog.subtitle}
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(([slug, post]: [string, any], index) => (
            <ScrollAnimation key={slug} animation="fade-up" delay={index * 100}>
              <Card className="group hover:shadow-lg transition-all duration-300 border-primary/10 bg-card/50 backdrop-blur h-full flex flex-col">
                <CardHeader>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <CardDescription className="text-base mb-6 line-clamp-3 flex-1">
                    {post.excerpt}
                  </CardDescription>
                  <Button 
                    onClick={() => setLocation(`/blog/${slug}`)}
                    className="w-full group-hover:bg-primary/90 mt-auto"
                  >
                    {t.blog.read_more}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </div>
  );
}
