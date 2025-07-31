"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, CreditCard, Shield, AlertTriangle, Scale } from "lucide-react";
import GlobalNavbar from "@/components/GlobalNavbar";
import Footer from "@/components/Footer";

export default function TermsOfService() {
  const lastUpdated = "January 31, 2024";

  const sections = [
    {
      icon: Users,
      title: "Acceptance of Terms",
      content: [
        "By accessing and using Deskribe AI, you accept and agree to be bound by these Terms of Service",
        "If you do not agree to these terms, you may not use our service",
        "We may update these terms at any time, and continued use constitutes acceptance",
        "You must be at least 18 years old to use our service",
        "You represent that you have the authority to enter into this agreement"
      ]
    },
    {
      icon: FileText,
      title: "Service Description",
      content: [
        "Deskribe AI provides AI-powered invoice line item generation services",
        "We offer both free and premium subscription tiers",
        "Free users receive 5 AI generations per month",
        "Premium users receive unlimited generations and additional features",
        "Service availability may vary and is not guaranteed 100% uptime"
      ]
    },
    {
      icon: CreditCard,
      title: "Payment and Billing",
      content: [
        "Premium subscriptions are billed monthly ($15) or annually ($119)",
        "All payments are processed securely through Stripe",
        "Subscriptions automatically renew unless cancelled",
        "Refunds are provided within 30 days of initial purchase",
        "Price changes will be communicated 30 days in advance"
      ]
    },
    {
      icon: Shield,
      title: "User Responsibilities",
      content: [
        "You are responsible for maintaining the security of your account",
        "You must provide accurate and complete information",
        "You may not use the service for illegal or unauthorized purposes",
        "You retain ownership of content you input into our service",
        "You grant us license to process your content to provide our service"
      ]
    },
    {
      icon: AlertTriangle,
      title: "Prohibited Uses",
      content: [
        "Generating content that is illegal, harmful, or violates third-party rights",
        "Attempting to reverse engineer or copy our AI technology",
        "Using the service to spam or send unsolicited communications",
        "Sharing account credentials with unauthorized users",
        "Attempting to circumvent usage limits or security measures"
      ]
    },
    {
      icon: Scale,
      title: "Limitation of Liability",
      content: [
        "Our service is provided 'as is' without warranties of any kind",
        "We are not liable for any indirect, incidental, or consequential damages",
        "Our total liability is limited to the amount paid for our service",
        "You agree to indemnify us against claims arising from your use of the service",
        "Some jurisdictions may not allow these limitations"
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
                <FileText className="h-4 w-4 mr-2" />
                Terms of Service
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Terms of
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Service
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
                Please read these terms carefully before using Deskribe AI.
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
              <h2 className="text-2xl font-bold mb-4">Agreement Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                These Terms of Service ("Terms") govern your use of Deskribe AI's website and services. 
                By using our service, you agree to these terms in full. If you disagree with any part of these terms, 
                you may not use our service.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon 
                posting to our website. Your continued use of the service after changes constitutes acceptance of the new terms.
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

          {/* Termination */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-primary" />
                </div>
                Termination
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Either party may terminate this agreement at any time:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• You may cancel your account at any time from your dashboard</li>
                <li>• We may suspend or terminate accounts that violate these terms</li>
                <li>• Upon termination, your access to the service will cease immediately</li>
                <li>• We may retain certain information as required by law or for legitimate business purposes</li>
                <li>• Premium subscriptions will remain active until the end of the billing period</li>
              </ul>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Scale className="h-5 w-5 text-primary" />
                </div>
                Governing Law
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                These Terms are governed by and construed in accordance with the laws of [Your Jurisdiction]. 
                Any disputes arising from these terms or your use of the service will be resolved through binding arbitration 
                in [Your Jurisdiction], except where prohibited by law.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mt-8">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-semibold mb-4">Questions About These Terms?</h3>
              <p className="text-muted-foreground mb-6">
                If you have any questions about these Terms of Service, please contact us.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Email: legal@deskribe.ai</p>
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
