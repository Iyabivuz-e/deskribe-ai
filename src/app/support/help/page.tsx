"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  BookOpen, 
  MessageCircle, 
  Zap, 
  CreditCard, 
  Settings, 
  HelpCircle,
  ChevronRight,
  Clock,
  CheckCircle
} from "lucide-react";
import GlobalNavbar from "@/components/GlobalNavbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    {
      icon: Zap,
      title: "Getting Started",
      description: "Learn the basics of Deskribe AI",
      articles: [
        "How to create your first invoice line item",
        "Understanding industry categories",
        "Tips for better AI results",
        "Setting up your account"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: CreditCard,
      title: "Billing & Subscriptions",
      description: "Manage your subscription and billing",
      articles: [
        "Upgrading to Premium",
        "Understanding usage limits",
        "Managing your subscription",
        "Billing and payment issues"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      icon: Settings,
      title: "Features & Tools",
      description: "Make the most of premium features",
      articles: [
        "Using bulk generation",
        "Exporting your content",
        "Generation history and templates",
        "Advanced industry optimization"
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: HelpCircle,
      title: "Troubleshooting",
      description: "Solve common issues quickly",
      articles: [
        "AI generation not working",
        "Login and account issues",
        "Export problems",
        "Browser compatibility"
      ],
      color: "from-orange-500 to-orange-600"
    }
  ];

  const popularArticles = [
    {
      title: "How to write better input descriptions",
      readTime: "3 min read",
      category: "Getting Started"
    },
    {
      title: "What makes a good invoice line item?",
      readTime: "5 min read",
      category: "Best Practices"
    },
    {
      title: "Upgrading to Premium: What you get",
      readTime: "2 min read",
      category: "Billing"
    },
    {
      title: "Using industry-specific optimization",
      readTime: "4 min read",
      category: "Features"
    }
  ];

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
                <BookOpen className="h-4 w-4 mr-2" />
                Help Center
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  How can we
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  help you?
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Find answers to common questions, learn best practices, and get the most out of Deskribe AI.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search for help articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-4 text-lg bg-background/80 backdrop-blur-sm border-border/50 rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="max-w-6xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {category.articles.map((article, idx) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                          <ChevronRight className="h-3 w-3 mr-2" />
                          {article}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Popular Articles */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">Popular Articles</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {popularArticles.map((article, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {article.category}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Support */}
          <div className="text-center">
            <Card className="max-w-2xl mx-auto bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-8">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">Still need help?</h3>
                <p className="text-muted-foreground mb-6">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
                <Link
                  href="/support/contact"
                  className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Contact Support
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
