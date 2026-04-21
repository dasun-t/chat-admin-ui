import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { motion } from "motion/react";
import { 
  Building2, 
  Calendar, 
  Users, 
  Activity,
  TrendingUp,
  AlertTriangle,
  BarChart3,
  Target,
  Lightbulb,
  Filter,
  Globe,
  Zap,
  CheckCircle2,
  Star,
  Shield,
  Award,
  TrendingDown,
  AlertCircle,
  Clock,
  Eye
} from "lucide-react";

export default function UmbrellaAnalyticsTab() {
  const [timeRange, setTimeRange] = useState("7days");
  const [selectedEnterprise, setSelectedEnterprise] = useState("all");
  const [selectedPersona, setSelectedPersona] = useState("all");

  // Mock data for umbrella organization analytics
  const mockData = {
    organization: {
      name: "TechCorp Holdings",
      totalEnterprises: 23,
      activePersonas: 45,
      systemHealth: 98.2,
      totalUsers: 342,
      totalConversations: 15487,
      averageResponseTime: 2.1
    },
    enterprises: [
      { 
        name: "Mamaearth Customer Care", 
        conversations: 4247, 
        percentage: 85,
        trend: "+12%",
        status: "healthy",
        users: 45,
        personas: 8
      },
      { 
        name: "TechCorp Solutions", 
        conversations: 3892, 
        percentage: 78,
        trend: "+8%",
        status: "healthy", 
        users: 32,
        personas: 6
      },
      { 
        name: "HealthFirst Medical", 
        conversations: 3756, 
        percentage: 72,
        trend: "+15%",
        status: "healthy",
        users: 28,
        personas: 5
      },
      { 
        name: "EduTech Academy", 
        conversations: 3623, 
        percentage: 68,
        trend: "-5%",
        status: "warning",
        users: 25,
        personas: 4
      },
      { 
        name: "GreenEnergy Corp", 
        conversations: 2890, 
        percentage: 62,
        trend: "+3%", 
        status: "healthy",
        users: 22,
        personas: 3
      }
    ],
    alerts: [
      {
        id: 1,
        type: "warning",
        title: "EduTech Academy: Low conversation volume (-40%)",
        description: "Significant drop in customer engagement over the past week",
        severity: "medium",
        enterprise: "EduTech Academy"
      },
      {
        id: 2,
        type: "error", 
        title: "Persona 'Support Bot': High failure rate (15%)",
        description: "Above threshold failure rate across multiple enterprises",
        severity: "high",
        enterprise: "Multiple"
      },
      {
        id: 3,
        type: "info",
        title: "System load: Approaching capacity (85%)",
        description: "Consider scaling resources during peak hours",
        severity: "low",
        enterprise: "System-wide"
      }
    ],
    insights: [
      "Customer satisfaction increased by 12% across all enterprises",
      "Mamaearth Customer Care leading with highest engagement rates",
      "Peak usage hours: 10 AM - 2 PM across all time zones", 
      "WhatsApp remains the preferred channel (68% of all conversations)",
      "Average response time improved by 18% compared to last month",
      "Mobile usage increased by 35% organization-wide"
    ],
    recommendations: [
      "Investigate EduTech Academy's declining performance metrics",
      "Scale infrastructure to handle increasing mobile traffic",
      "Implement advanced chatbot training for Support Bot persona",
      "Consider expanding WhatsApp integration features",
      "Optimize response times during peak hours (10 AM - 2 PM)",
      "Deploy predictive analytics for proactive issue detection"
    ]
  };

  const getOverviewCards = () => [
    {
      title: "Total Enterprises",
      value: mockData.organization.totalEnterprises.toString(),
      icon: Building2,
      borderColor: "#e1f5fe",
      shadowColors: ["rgba(0,100,137,0.15)", "rgba(0,100,137,0.08)"],
      gradientColors: ["var(--brand-primary)", "var(--brand-primary-dark)"],
      subtitle: "+2 this quarter",
      trend: "+2"
    },
    {
      title: "Active Personas", 
      value: mockData.organization.activePersonas.toString(),
      icon: Users,
      borderColor: "#d1fae5",
      shadowColors: ["rgba(16,185,129,0.15)", "rgba(16,185,129,0.08)"],
      gradientColors: ["var(--brand-accent)", "#059669"],
      subtitle: "+8 this month",
      trend: "+8"
    },
    {
      title: "System Health",
      value: `${mockData.organization.systemHealth}%`,
      icon: Activity,
      borderColor: "#dcfce7",
      shadowColors: ["rgba(34,197,94,0.15)", "rgba(34,197,94,0.08)"],
      gradientColors: ["#22c55e", "#16a34a"],
      subtitle: "All systems operational",
      trend: "stable"
    }
  ];

  const OverviewCard = ({ data, index }) => {
    const IconComponent = data.icon;
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="relative bg-background rounded-2xl border-2 hover:shadow-xl transition-all duration-300 p-6 group overflow-hidden"
        style={{
          borderColor: data.borderColor,
          boxShadow: `0px 4px 16px 0px ${data.shadowColors[0]}, 0px 1px 4px 0px ${data.shadowColors[1]}`,
        }}
      >
        {/* Icon with gradient background - Top Right */}
        <div className="absolute top-6 right-6 w-15 h-15 rounded-2xl flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 rounded-2xl"
            style={{
              background: `linear-gradient(to bottom right, ${data.gradientColors[0]}, ${data.gradientColors[1]})`,
            }}
          />
          <div className="rounded p-1 flex items-center justify-center relative z-10">
            <IconComponent
              size={30}
              style={{ color: data.gradientColors[0] }}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-brand-neutral-dark font-medium text-sm tracking-wide mb-3">
            {data.title}
          </h3>
          <div className="mb-2">
            <div className="text-3xl font-bold text-brand-neutral-dark leading-none mb-1 group-hover:scale-105 transition-transform duration-300">
              {data.value}
            </div>
            <p className="text-xs text-brand-neutral">{data.subtitle}</p>
          </div>
        </div>
      </motion.div>
    );
  };

  const FilterSection = () => (
    <Card className="mb-8 border-brand-primary/20 bg-gradient-to-r from-brand-secondary/50 to-background">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-brand-primary" />
            <h3 className="font-semibold text-brand-neutral-dark">Organization Filters</h3>
          </div>
          <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary text-xs">
            System-wide Analytics
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-neutral-dark">Time Range</label>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select time range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24 Hours</SelectItem>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-neutral-dark">Enterprise</label>
            <Select value={selectedEnterprise} onValueChange={setSelectedEnterprise}>
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select enterprise" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Enterprises</SelectItem>
                <SelectItem value="mamaearth">Mamaearth Customer Care</SelectItem>
                <SelectItem value="techcorp">TechCorp Solutions</SelectItem>
                <SelectItem value="healthfirst">HealthFirst Medical</SelectItem>
                <SelectItem value="edutech">EduTech Academy</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 sm:col-span-2 lg:col-span-1">
            <label className="text-sm font-medium text-brand-neutral-dark">Persona Type</label>
            <Select value={selectedPersona} onValueChange={setSelectedPersona}>
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select persona" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Personas</SelectItem>
                <SelectItem value="support">Support Bots</SelectItem>
                <SelectItem value="sales">Sales Assistants</SelectItem>
                <SelectItem value="service">Customer Service</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const SystemOverview = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <Globe className="w-6 h-6 text-brand-primary" />
          <h2 className="text-2xl font-bold text-brand-neutral-dark">System Overview</h2>
        </div>
        <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent">
          Real-time Data
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {getOverviewCards().map((card, index) => (
          <OverviewCard key={index} data={card} index={index} />
        ))}
      </div>
    </motion.div>
  );

  const EnterprisePerformance = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mb-8"
    >
      <Card className="border-0 shadow-lg bg-gradient-to-br from-background to-brand-secondary/30">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-brand-primary" />
              <CardTitle className="text-brand-neutral-dark">Enterprise Performance</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary">
              Top performing enterprises by conversation volume
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {mockData.enterprises.map((enterprise, index) => {
              const maxConversations = Math.max(...mockData.enterprises.map(e => e.conversations));
              const progressPercentage = (enterprise.conversations / maxConversations) * 100;
              const isWarning = enterprise.status === 'warning';
              const trendUp = enterprise.trend.includes('+');
              
              return (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (index * 0.1) }}
                  className={`bg-background rounded-xl p-6 border transition-all duration-300 group hover:shadow-md ${
                    isWarning ? 'border-amber-200 hover:border-amber-300' : 'border-border/50 hover:border-brand-primary/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        isWarning ? 'bg-amber-500' : 'bg-green-500'
                      }`} />
                      <h4 className="font-semibold text-brand-neutral-dark">{enterprise.name}</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        trendUp 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' 
                          : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {trendUp ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {enterprise.trend}
                      </div>
                      <span className="text-2xl font-bold text-brand-neutral-dark">
                        {enterprise.conversations.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <Progress 
                      value={progressPercentage} 
                      className="h-3 bg-muted"
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <p className="text-muted-foreground">Users</p>
                      <p className="font-semibold text-brand-neutral-dark">{enterprise.users}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-muted-foreground">Personas</p>
                      <p className="font-semibold text-brand-neutral-dark">{enterprise.personas}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-muted-foreground">Performance</p>
                      <p className="font-semibold text-brand-neutral-dark">{enterprise.percentage}%</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const SystemAlerts = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mb-8"
    >
      <Card className="border-0 shadow-lg bg-gradient-to-br from-background to-red-50/30 dark:to-red-900/10">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              <CardTitle className="text-brand-neutral-dark">System Alerts</CardTitle>
            </div>
            <Badge variant="destructive" className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
              {mockData.alerts.length} items need attention
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockData.alerts.map((alert, index) => {
              const getSeverityColor = (severity) => {
                switch (severity) {
                  case 'high': return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20';
                  case 'medium': return 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20';
                  case 'low': return 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20';
                  default: return 'border-border bg-background';
                }
              };

              const getSeverityIcon = (type, severity) => {
                if (severity === 'high') return AlertCircle;
                if (severity === 'medium') return AlertTriangle;
                return Eye;
              };

              const SeverityIcon = getSeverityIcon(alert.type, alert.severity);

              return (
                <motion.div 
                  key={alert.id} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (index * 0.1) }}
                  className={`p-4 rounded-xl border transition-all duration-300 hover:shadow-md ${getSeverityColor(alert.severity)}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <SeverityIcon className={`w-5 h-5 ${
                        alert.severity === 'high' ? 'text-red-600' :
                        alert.severity === 'medium' ? 'text-amber-600' :
                        'text-blue-600'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-brand-neutral-dark mb-1">
                        {alert.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {alert.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {alert.enterprise}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          • {alert.severity} priority
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const OrganizationInsights = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-brand-accent to-emerald-600 p-2 rounded-xl">
            <Star className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-brand-neutral-dark">Organization Insights</h2>
        </div>
        <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent">
          AI Powered
        </Badge>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7 }}
        className="bg-background rounded-xl p-6 border border-border/50 hover:shadow-md transition-all duration-300 group hover:border-brand-primary/20 relative overflow-hidden"
      >
        {/* Subtle colored left border */}
        <div className="absolute left-0 top-0 w-1 h-full rounded-l-xl bg-gradient-to-b from-brand-accent to-emerald-600" />
        
        {/* Subtle background accent */}
        <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-5 bg-brand-accent -translate-y-10 translate-x-10" />
        
        <div className="relative z-10">
          {/* Icon and title */}
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-brand-accent/10 to-emerald-600/10 text-brand-accent rounded-xl p-2 border border-brand-accent/20 group-hover:scale-105 transition-transform duration-300">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-brand-neutral-dark">Key Insights</h4>
            <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent text-xs ml-auto">
              {mockData.insights.length} Items
            </Badge>
          </div>
          
          {/* Dynamic list content */}
          <ul className="space-y-3">
            {mockData.insights.map((insight, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + (index * 0.1) }}
                className="flex items-start gap-3 text-brand-neutral-dark"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2.5 flex-shrink-0" />
                <span className="leading-relaxed">{insight}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );

  const RecommendationsSection = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-xl">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-brand-neutral-dark">AI Recommendations</h2>
        </div>
        <Badge variant="secondary" className="bg-gradient-to-r from-amber-500/10 to-orange-600/10 text-amber-600 border border-amber-500/20">
          AI Powered
        </Badge>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className="bg-background rounded-xl p-6 border border-border/50 hover:shadow-md transition-all duration-300 group hover:border-brand-primary/20 relative overflow-hidden"
      >
        {/* Subtle colored left border */}
        <div className="absolute left-0 top-0 w-1 h-full rounded-l-xl bg-gradient-to-b from-amber-500 to-orange-600" />
        
        {/* Subtle background accent */}
        <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-5 bg-amber-500 -translate-y-10 translate-x-10" />
        
        <div className="relative z-10">
          {/* Icon and title */}
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-amber-500/10 to-orange-600/10 text-amber-600 rounded-xl p-2 border border-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <Target className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-brand-neutral-dark">Recommended Actions</h4>
            <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 text-xs ml-auto">
              {mockData.recommendations.length} Items
            </Badge>
          </div>
          
          {/* Dynamic list content with dots */}
          <ul className="space-y-3">
            {mockData.recommendations.map((recommendation, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0 + (index * 0.1) }}
                className="flex items-start gap-3 text-brand-neutral-dark"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2.5 flex-shrink-0" />
                <span className="leading-relaxed">{recommendation}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-brand-neutral-dark mb-2">
              System Admin Dashboard
            </h1>
            <p className="text-brand-neutral">
              Organization-wide analytics and performance metrics across all enterprises
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-accent" />
            <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent">
              Live Data
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <FilterSection />

      {/* System Overview */}
      <SystemOverview />

      {/* Enterprise Performance */}
      <EnterprisePerformance />

      {/* System Alerts */}
      <SystemAlerts />

      {/* Organization Insights */}
      <OrganizationInsights />

      {/* Recommendations */}
      <RecommendationsSection />
    </div>
  );
}