"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Eye, Lock, UserCheck, Database, Globe } from "lucide-react";
import GlobalNavbar from "@/components/GlobalNavbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  const lastUpdated = "January 31, 2024";

  const sections = [
    {
      icon: Eye,
      title: "Information We Collect",
      content: [
        "Account information (name, email address) when you create an account",
        "Work descriptions you input for AI generation",
        "Generated content and usage patterns",
        "Payment information (processed securely through Stripe)",
        "Technical data (IP address, browser type, device information)",
        "Usage analytics to improve our service"
      ]
    },
    {
      icon: Database,
      title: "How We Use Your Information",
      content: [
        "Provide and improve our AI generation services",
        "Process payments and manage subscriptions",
        "Send important service updates and notifications",
        "Analyze usage patterns to enhance user experience",
        "Provide customer support when requested",
        "Comply with legal obligations and prevent fraud"
      ]
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        "All data is encrypted in transit using 256-bit SSL encryption",
        "Data at rest is encrypted using industry-standard methods",
        "We are SOC 2 Type II compliant",
        "Regular security audits and penetration testing",
        "Access controls and authentication for all systems",
        "Secure data centers with 24/7 monitoring"
      ]
    },
    {
      icon: UserCheck,
      title: "Your Rights",
      content: [
        "Access your personal data at any time",
        "Request correction of inaccurate information",
        "Delete your account and associated data",
        "Export your data in a portable format",
        "Opt out of non-essential communications",
        "Withdraw consent for data processing"
      ]
    },
    {
      icon: Globe,
      title: "Data Sharing",
      content: [
        "We do not sell your personal information to third parties",
        "AI processing is done through secure, privacy-compliant services",
        "Payment processing through Stripe (PCI DSS compliant)",
        "Analytics through privacy-focused tools only",
        "Legal compliance when required by law",
        "Service providers under strict confidentiality agreements"
      ]
    }
  ];

  return (
    <>
      <GlobalNavbar />
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"></div>
          <div className="max-w-4xl mx-auto px-4 py-20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-6">
                <Shield className="h-4 w-4 mr-2" />
                Privacy Policy
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Your Privacy
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Matters
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
                We're committed to protecting your privacy and being transparent about how we handle your data.
              </p>
              <p className="text-sm text-muted-foreground">
                Last updated: {lastUpdated}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-20">
          {/* Introduction */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At Deskribe AI, we respect your privacy and are committed to protecting your personal information. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you 
                use our AI-powered invoice generation service.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By using our service, you agree to the collection and use of information in accordance with this policy. 
                We will not use or share your information with anyone except as described in this Privacy Policy.
              </p>
            </CardContent>
          </Card>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.content.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Data Retention */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Database className="h-5 w-5 text-primary" />
                </div>
                Data Retention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We retain your personal information only for as long as necessary to provide our services and fulfill 
                the purposes outlined in this Privacy Policy. Specifically:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Account information: Until you delete your account</li>
                <li>• Generation history: For Premium users, until account deletion or manual deletion</li>
                <li>• Payment information: As required by financial regulations (typically 7 years)</li>
                <li>• Usage analytics: Aggregated and anonymized data may be retained indefinitely</li>
              </ul>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mt-8">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-semibold mb-4">Questions About Privacy?</h3>
              <p className="text-muted-foreground mb-6">
                If you have any questions about this Privacy Policy or our data practices, please contact us.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Email: privacy@deskribe.ai</p>
                <p>Address: [Your Business Address]</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </>
  );
}
