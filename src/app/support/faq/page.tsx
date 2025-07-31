"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Zap,
  CreditCard,
  Settings,
  Shield
} from "lucide-react";
import GlobalNavbar from "@/components/GlobalNavbar";
import Footer from "@/components/Footer";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Questions", icon: HelpCircle },
    { id: "getting-started", name: "Getting Started", icon: Zap },
    { id: "billing", name: "Billing", icon: CreditCard },
    { id: "features", name: "Features", icon: Settings },
    { id: "security", name: "Security", icon: Shield },
  ];

  const faqs: FAQItem[] = [
    {
      question: "How does Deskribe AI work?",
      answer: "Deskribe AI uses advanced GPT-4 technology to transform your casual work descriptions into professional, client-ready invoice line items. Simply enter your work description, select your industry, and our AI will generate a polished, detailed description that you can use in your invoices.",
      category: "getting-started"
    },
    {
      question: "What's included in the free plan?",
      answer: "The free plan includes 5 AI generations per month, basic invoice line items, copy to clipboard functionality, and email support. It's perfect for trying out Deskribe AI and seeing how it can improve your invoicing workflow.",
      category: "getting-started"
    },
    {
      question: "How do I upgrade to Premium?",
      answer: "You can upgrade to Premium from your dashboard by clicking the 'Upgrade' button. Premium costs $15/month or $119/year (save 33%) and includes unlimited generations, export functionality, bulk generation, generation history, and priority support.",
      category: "billing"
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your Premium subscription at any time. You'll continue to have access to Premium features until the end of your current billing period, after which you'll be moved back to the free plan.",
      category: "billing"
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express) and debit cards through our secure Stripe payment processor. We also support PayPal for annual subscriptions.",
      category: "billing"
    },
    {
      question: "What is bulk generation?",
      answer: "Bulk generation is a Premium feature that allows you to generate up to 10 invoice line items at once. Simply enter multiple work descriptions, select your industry, and our AI will process them all simultaneously, saving you significant time.",
      category: "features"
    },
    {
      question: "Can I export my generated content?",
      answer: "Yes! Premium users can export their generated invoice line items in multiple formats including PDF, CSV, and plain text. This makes it easy to integrate with your existing invoicing software or workflow.",
      category: "features"
    },
    {
      question: "How does generation history work?",
      answer: "Premium users have access to generation history, which saves all your previous AI-generated content. You can search, filter, and reuse previous generations, or save them as templates for future use.",
      category: "features"
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use industry-standard encryption (256-bit SSL) to protect your data in transit and at rest. We're SOC 2 compliant and GDPR ready. Your work descriptions and generated content are never shared with third parties.",
      category: "security"
    },
    {
      question: "Do you store my generated content?",
      answer: "For Premium users, we store generation history to provide the history and templates feature. Free users' content is not stored after generation. You can delete your data at any time from your account settings.",
      category: "security"
    },
    {
      question: "What industries do you support?",
      answer: "We support 20+ industries including Technology, Web Development, Design, Marketing, Consulting, Legal, Finance, Healthcare, and more. Each industry has specialized optimization to ensure the best possible results for your field.",
      category: "features"
    },
    {
      question: "How accurate are the AI generations?",
      answer: "Our AI generates highly accurate, professional descriptions based on your input and industry selection. While the AI is very sophisticated, we recommend reviewing and editing the output to ensure it perfectly matches your specific work and client needs.",
      category: "getting-started"
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <GlobalNavbar />
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"></div>
          <div className="max-w-6xl mx-auto px-4 py-20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-6">
                <HelpCircle className="h-4 w-4 mr-2" />
                Frequently Asked Questions
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Got
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Questions?
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Find quick answers to the most common questions about Deskribe AI.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search FAQ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-4 text-lg bg-background/80 backdrop-blur-sm border-border/50 rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-20">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => {
              const isOpen = openItems.includes(index);
              return (
                <Card key={index} className="overflow-hidden">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full p-6 text-left hover:bg-muted/50 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-4">
                        <Badge variant="secondary" className="text-xs">
                          {categories.find(c => c.id === faq.category)?.name}
                        </Badge>
                        <h3 className="font-semibold text-lg">{faq.question}</h3>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      )}
                    </div>
                  </button>
                  {isOpen && (
                    <CardContent className="px-6 pb-6 pt-0">
                      <p className="text-muted-foreground leading-relaxed ml-20">
                        {faq.answer}
                      </p>
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No questions found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or category filter.
              </p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
