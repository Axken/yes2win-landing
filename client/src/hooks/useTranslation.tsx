import { useState, useEffect, createContext, useContext, ReactNode } from "react";

type Language = "zh" | "en" | "ms";

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: any;
  loading: boolean;
}

const TranslationContext = createContext<TranslationContextType | null>(null);

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("zh");
  const [translations, setTranslations] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/translations.json")
      .then((res) => res.json())
      .then((data) => {
        setTranslations(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load translations:", err);
        setLoading(false);
      });
  }, []);

  const value = {
    language,
    setLanguage,
    t: translations ? translations[language] : {},
    loading
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
}
