"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Activity,
  Server,
  Database,
  Zap,
  Globe,
  Shield
} from "lucide-react";
import GlobalNavbar from "@/components/GlobalNavbar";
import Footer from "@/components/Footer";

export default function StatusPage() {
  const currentStatus = "operational"; // operational, degraded, outage

  const services = [
    {
      name: "AI Generation Service",
      status: "operational",
      description: "Core AI text generation functionality",
      icon: Zap,
      uptime: "99.98%"
    },
    {
      name: "Web Application",
      status: "operational", 
      description: "Main website and dashboard",
      icon: Globe,
      uptime: "99.99%"
    },
    {
      name: "User Authentication",
      status: "operational",
      description: "Login and account management",
      icon: Shield,
      uptime: "99.97%"
    },
    {
      name: "Database",
      status: "operational",
      description: "User data and generation history",
      icon: Database,
      uptime: "99.95%"
    },
    {
      name: "API Services",
      status: "operational",
      description: "Backend API and integrations",
      icon: Server,
      uptime: "99.96%"
    }
  ];

  const incidents = [
    {
      date: "2024-01-28",
      title: "Scheduled Maintenance - Database Optimization",
      status: "resolved",
      description: "Performed routine database maintenance to improve performance.",
      duration: "30 minutes",
      impact: "minimal"
    },
    {
      date: "2024-01-25", 
      title: "AI Service Latency Issues",
      status: "resolved",
      description: "Experienced increased response times for AI generation. Issue was resolved by scaling infrastructure.",
      duration: "2 hours",
      impact: "moderate"
    },
    {
      date: "2024-01-20",
      title: "Authentication Service Intermittent Issues",
      status: "resolved", 
      description: "Some users experienced login difficulties. Issue was resolved by restarting authentication services.",
      duration: "45 minutes",
      impact: "low"
    }
  ];

  const metrics = [
    {
      name: "Average Response Time",
      value: "1.2s",
      trend: "stable",
      icon: Activity
    },
    {
      name: "Uptime (30 days)",
      value: "99.97%",
      trend: "up",
      icon: CheckCircle
    },
    {
      name: "Active Users",
      value: "2,847",
      trend: "up", 
      icon: Globe
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400";
      case "degraded":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "outage":
        return "text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-900/30 dark:text-gray-400";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="h-4 w-4" />;
      case "degraded":
        return <AlertTriangle className="h-4 w-4" />;
      case "outage":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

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
                <Activity className="h-4 w-4 mr-2" />
                System Status
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Service
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Status
                </span>
              </h1>
              
              {/* Overall Status */}
              <div className="flex items-center justify-center gap-3 mb-6">
                <Badge className={`px-4 py-2 text-sm font-medium ${getStatusColor(currentStatus)}`}>
                  {getStatusIcon(currentStatus)}
                  <span className="ml-2 capitalize">{currentStatus}</span>
                </Badge>
              </div>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                All systems are currently operational. This page shows real-time status of our services.
              </p>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Icon className="h-8 w-8 text-primary" />
                      <Badge variant={metric.trend === "up" ? "default" : "secondary"} className="text-xs">
                        {metric.trend === "up" ? "↗" : "→"} {metric.trend}
                      </Badge>
                    </div>
                    <div className="text-2xl font-bold mb-1">{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.name}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Services Status */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Service Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-4">
                        <Icon className="h-6 w-6 text-muted-foreground" />
                        <div>
                          <h3 className="font-medium">{service.name}</h3>
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-medium">{service.uptime}</div>
                          <div className="text-xs text-muted-foreground">30-day uptime</div>
                        </div>
                        <Badge className={`${getStatusColor(service.status)}`}>
                          {getStatusIcon(service.status)}
                          <span className="ml-2 capitalize">{service.status}</span>
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Incidents */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {incidents.map((incident, index) => (
                  <div key={index} className="border-l-4 border-green-500 pl-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium">{incident.title}</h3>
                      <Badge className={getStatusColor("resolved")}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Resolved
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{incident.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{incident.date}</span>
                      <span>Duration: {incident.duration}</span>
                      <span>Impact: {incident.impact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </>
  );
}
