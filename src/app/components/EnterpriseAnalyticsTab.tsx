import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building2, 
  Calendar, 
  MessageCircle, 
  ThumbsUp, 
  CheckCircle2,
  TrendingUp,
  Bot,
  Star,
  BarChart3,
  Target,
  Lightbulb,
  Activity,
  Filter,
  Globe,
  Instagram,
  MessageSquare,
  Sparkles,
  X,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  FileText
} from "lucide-react";

interface EnterpriseAnalyticsTabProps {
  enterpriseId: string;
  enterpriseName: string;
  isCurrentEnterprise?: boolean;
}

interface AnalyticsOverview {
  enterpriseName: string;
  totalConversations: number;
  positiveRate: number;
  successRate: number;
  activePersonas: number;
  averageResponseTime: number;
}

interface PersonaChannel {
  whatsapp: boolean;
  web: boolean;
  messenger: boolean;
  instagram: boolean;
}

interface PersonaMetrics {
  conversations: number;
  sentiment: number; // 0-100
  resolutionRate: number; // 0-100
  averageResponseTime: number; // in seconds
}

interface PersonaAnalytics {
  insights?: {
    topPerformingChannel?: string;
    mostCommonTopic?: string;
  };
}

interface Persona {
  id: string;
  name: string;
  percentage: number;
  conversations: number;
  color: string;
  trend: string;
  image?: string;
  channels: PersonaChannel;
  metrics: PersonaMetrics;
  analytics?: PersonaAnalytics;
  channelNames: string[]; // For display
}

interface PersonaInsight {
  personaId: string;
  personaName: string;
  insights: string[];
  recommendations: string[];
  summary: string[];  // Changed to array for list format
}

export default function EnterpriseAnalyticsTab({ 
  enterpriseId, 
  enterpriseName, 
  isCurrentEnterprise = false 
}: EnterpriseAnalyticsTabProps) {
  const [timeRange, setTimeRange] = useState("7days");
  const [selectedChannel, setSelectedChannel] = useState("all");
  const [showAllPersonas, setShowAllPersonas] = useState(false);
  
  // API data states
  const [analyticsOverview, setAnalyticsOverview] = useState<AnalyticsOverview | null>(null);
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [loadingOverview, setLoadingOverview] = useState(true);
  const [loadingPersonas, setLoadingPersonas] = useState(true);
  
  // Modal state
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null);
  const [personaInsights, setPersonaInsights] = useState<PersonaInsight | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedSummary, setExpandedSummary] = useState(false);
  const [expandedInsights, setExpandedInsights] = useState(false);
  const [expandedRecommendations, setExpandedRecommendations] = useState(false);

  // Fetch analytics overview
  useEffect(() => {
    const fetchAnalyticsOverview = async () => {
      setLoadingOverview(true);
      try {
        // Simulating API call with timeout
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mock API response - replace with actual API call
        // const response = await fetch(`/api/enterprises/${enterpriseId}/analytics/overview?timeRange=${timeRange}`);
        // const data = await response.json();
        
        const mockData: AnalyticsOverview = {
          enterpriseName,
          totalConversations: 1247,
          positiveRate: 85,
          successRate: 98.2,
          activePersonas: 10,
          averageResponseTime: 2.3
        };
        
        setAnalyticsOverview(mockData);
      } catch (error) {
        console.error("Error fetching analytics overview:", error);
      } finally {
        setLoadingOverview(false);
      }
    };

    fetchAnalyticsOverview();
  }, [enterpriseId, timeRange, enterpriseName]);

  // Fetch personas list
  useEffect(() => {
    const fetchPersonas = async () => {
      setLoadingPersonas(true);
      try {
        // Simulating API call with timeout
        await new Promise(resolve => setTimeout(resolve, 1800));
        
        // Mock API response - replace with actual API call
        // const response = await fetch(`/api/enterprises/${enterpriseId}/personas?timeRange=${timeRange}`);
        // const data = await response.json();
        
        const mockPersonas: Persona[] = [
          { 
            id: "persona-1",
            name: "Bakery Bot", 
            percentage: 85, 
            conversations: 561, 
            color: "#006489", 
            trend: "+12%",
            image: "https://images.unsplash.com/photo-1615843423179-bea071facf96?w=400",
            channels: { whatsapp: true, web: true, messenger: true, instagram: false },
            channelNames: ["WhatsApp", "Web", "Messenger"],
            metrics: {
              conversations: 561,
              sentiment: 85,
              resolutionRate: 92,
              averageResponseTime: 25
            },
            analytics: {
              insights: {
                topPerformingChannel: "WhatsApp",
                mostCommonTopic: "Order customization"
              }
            }
          },
          { 
            id: "persona-2",
            name: "Customer Service", 
            percentage: 72, 
            conversations: 437, 
            color: "#10b981", 
            trend: "+8%",
            image: "https://images.unsplash.com/photo-1593377202145-c5e97fd065f4?w=400",
            channels: { whatsapp: true, web: false, messenger: true, instagram: true },
            channelNames: ["WhatsApp", "Messenger", "Instagram"],
            metrics: {
              conversations: 437,
              sentiment: 78,
              resolutionRate: 88,
              averageResponseTime: 35
            },
            analytics: {
              insights: {
                topPerformingChannel: "Instagram",
                mostCommonTopic: "Product inquiries"
              }
            }
          },
          { 
            id: "persona-3",
            name: "Sales Assistant", 
            percentage: 68, 
            conversations: 249, 
            color: "#f59e0b", 
            trend: "+5%",
            image: "https://images.unsplash.com/photo-1751448582395-27fc57293f1a?w=400",
            channels: { whatsapp: false, web: true, messenger: false, instagram: true },
            channelNames: ["Web", "Instagram"],
            metrics: {
              conversations: 249,
              sentiment: 90,
              resolutionRate: 95,
              averageResponseTime: 18
            },
            analytics: {
              insights: {
                topPerformingChannel: "Web",
                mostCommonTopic: "Pricing questions"
              }
            }
          },
          { 
            id: "persona-4",
            name: "Support Bot", 
            percentage: 78, 
            conversations: 382, 
            color: "#8b5cf6", 
            trend: "+15%",
            channels: { whatsapp: true, web: true, messenger: false, instagram: false },
            channelNames: ["WhatsApp", "Web"],
            metrics: {
              conversations: 382,
              sentiment: 65,
              resolutionRate: 75,
              averageResponseTime: 42
            },
            analytics: {
              insights: {
                topPerformingChannel: "WhatsApp",
                mostCommonTopic: "Technical issues"
              }
            }
          },
          { 
            id: "persona-5",
            name: "Order Tracking", 
            percentage: 91, 
            conversations: 524, 
            color: "#ec4899", 
            trend: "+22%",
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
            channels: { whatsapp: true, web: true, messenger: true, instagram: true },
            channelNames: ["WhatsApp", "Web", "Messenger", "Instagram"],
            metrics: {
              conversations: 524,
              sentiment: 82,
              resolutionRate: 98,
              averageResponseTime: 15
            },
            analytics: {
              insights: {
                topPerformingChannel: "Messenger",
                mostCommonTopic: "Delivery status"
              }
            }
          },
          { 
            id: "persona-6",
            name: "FAQ Assistant", 
            percentage: 64, 
            conversations: 198, 
            color: "#06b6d4", 
            trend: "+3%",
            channels: { whatsapp: false, web: true, messenger: true, instagram: false },
            channelNames: ["Web", "Messenger"],
            metrics: {
              conversations: 198,
              sentiment: 88,
              resolutionRate: 91,
              averageResponseTime: 22
            },
            analytics: {
              insights: {
                topPerformingChannel: "Web",
                mostCommonTopic: "Account questions"
              }
            }
          },
          { 
            id: "persona-7",
            name: "Product Advisor", 
            percentage: 82, 
            conversations: 412, 
            color: "#14b8a6", 
            trend: "+18%",
            image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=400",
            channels: { whatsapp: true, web: true, messenger: false, instagram: true },
            channelNames: ["WhatsApp", "Web", "Instagram"],
            metrics: {
              conversations: 412,
              sentiment: 93,
              resolutionRate: 89,
              averageResponseTime: 28
            },
            analytics: {
              insights: {
                topPerformingChannel: "Instagram",
                mostCommonTopic: "Product recommendations"
              }
            }
          },
          { 
            id: "persona-8",
            name: "Booking Assistant", 
            percentage: 76, 
            conversations: 328, 
            color: "#f97316", 
            trend: "+9%",
            channels: { whatsapp: true, web: false, messenger: true, instagram: false },
            channelNames: ["WhatsApp", "Messenger"],
            metrics: {
              conversations: 328,
              sentiment: 87,
              resolutionRate: 94,
              averageResponseTime: 20
            },
            analytics: {
              insights: {
                topPerformingChannel: "WhatsApp",
                mostCommonTopic: "Appointment scheduling"
              }
            }
          },
          { 
            id: "persona-9",
            name: "Feedback Collector", 
            percentage: 58, 
            conversations: 156, 
            color: "#84cc16", 
            trend: "+6%",
            image: "https://images.unsplash.com/photo-1563207153-f403bf289096?w=400",
            channels: { whatsapp: false, web: true, messenger: false, instagram: true },
            channelNames: ["Web", "Instagram"],
            metrics: {
              conversations: 156,
              sentiment: 72,
              resolutionRate: 80,
              averageResponseTime: 38
            },
            analytics: {
              insights: {
                topPerformingChannel: "Web",
                mostCommonTopic: "Survey responses"
              }
            }
          },
          { 
            id: "persona-10",
            name: "Technical Support", 
            percentage: 88, 
            conversations: 467, 
            color: "#6366f1", 
            trend: "+25%",
            channels: { whatsapp: true, web: true, messenger: true, instagram: false },
            channelNames: ["WhatsApp", "Web", "Messenger"],
            metrics: {
              conversations: 467,
              sentiment: 76,
              resolutionRate: 85,
              averageResponseTime: 45
            },
            analytics: {
              insights: {
                topPerformingChannel: "Web",
                mostCommonTopic: "Software troubleshooting"
              }
            }
          }
        ];
        
        setPersonas(mockPersonas);
      } catch (error) {
        console.error("Error fetching personas:", error);
      } finally {
        setLoadingPersonas(false);
      }
    };

    fetchPersonas();
  }, [enterpriseId, timeRange]);

  // Fetch persona insights when a persona is selected
  const fetchPersonaInsights = useCallback(async (persona: Persona) => {
    setLoadingInsights(true);
    try {
      // Simulating API call with timeout
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock API response - replace with actual API call
      // const response = await fetch(`/api/personas/${persona.id}/insights?timeRange=${timeRange}`);
      // const data = await response.json();
      
      const mockInsights: PersonaInsight = {
        personaId: persona.id,
        personaName: persona.name,
        summary: [
          `${persona.name} has been performing exceptionally well with ${persona.conversations} conversations`,
          `The persona shows a ${persona.trend} trend compared to the previous period`,
          "Indicating strong customer engagement and satisfaction",
          "Overall performance metrics exceed industry benchmarks",
          "Customer retention rate has improved significantly",
          "Response quality scores are consistently high"
        ],
        insights: [
          "Special orders trending +40% this week",
          "WhatsApp is preferred channel (65% of conversations)",
          "Customer satisfaction up 5% vs last week",
          "Peak hours: 2-4 PM daily",
          "Mobile app usage increased by 25%",
          "Average response time decreased to 2.3 minutes",
          "Resolution rate improved by 8%",
          "Customer retention up by 12%"
        ],
        recommendations: [
          "Promote special order services more",
          "Expand custom design options", 
          "Optimize WhatsApp experience",
          "Add more staff during peak hours",
          "Implement automated responses for common queries",
          "Consider offering loyalty rewards program",
          "Enhance mobile app features",
          "Add multilingual support"
        ]
      };
      
      setPersonaInsights(mockInsights);
    } catch (error) {
      console.error("Error fetching persona insights:", error);
    } finally {
      setLoadingInsights(false);
    }
  }, [timeRange]);

  // Handle persona card click
  const handlePersonaClick = useCallback((persona: Persona) => {
    setSelectedPersona(persona);
    setIsModalOpen(true);
    setExpandedSummary(false);
    setExpandedInsights(false);
    setExpandedRecommendations(false);
    fetchPersonaInsights(persona);
  }, [fetchPersonaInsights]);

  // Handle modal close
  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    // Clear insights after animation completes
    setTimeout(() => {
      setSelectedPersona(null);
      setPersonaInsights(null);
      setExpandedSummary(false);
      setExpandedInsights(false);
      setExpandedRecommendations(false);
    }, 300);
  }, []);

  // Channel icon mapping
  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'whatsapp': return MessageCircle;
      case 'web': return Globe;
      case 'messenger': return MessageSquare;
      case 'instagram': return Instagram;
      default: return Globe;
    }
  };

  // Channel color mapping with CSS variables
  const getChannelColor = (channel: string) => {
    switch (channel) {
      case 'whatsapp': return 'bg-[#25d366]';
      case 'web': return 'bg-brand-primary';
      case 'messenger': return 'bg-[#0084ff]';
      case 'instagram': return 'bg-[#e1306c]';
      default: return 'bg-brand-neutral';
    }
  };

  // Simple Circular Progress Component
  const CircularProgress = ({ percentage, size = 60, strokeWidth = 6, color = "#006489" }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative inline-flex items-center justify-center">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-border"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold text-brand-neutral-dark">
            {percentage}%
          </span>
        </div>
      </div>
    );
  };

  // Persona Image with Fallback
  const PersonaImage = ({ persona, className }: { persona: Persona; className?: string }) => {
    const [imageError, setImageError] = useState(false);

    if (!persona.image || imageError) {
      return (
        <div className={`${className} bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 flex items-center justify-center`}>
          <Bot className="w-6 h-6 text-brand-primary" />
        </div>
      );
    }

    return (
      <img 
        src={persona.image} 
        alt={persona.name}
        className={`${className} object-cover`}
        onError={() => setImageError(true)}
      />
    );
  };

  // Memoize overview cards to prevent re-renders
  const overviewCards = useMemo(() => {
    if (!analyticsOverview) return [];
    
    return [
      {
        title: "Enterprise",
        value: analyticsOverview.enterpriseName,
        icon: Building2,
        borderColor: "rgba(0, 100, 137, 0.2)",
        shadowColors: ["rgba(0,100,137,0.15)", "rgba(0,100,137,0.08)"],
        gradientColors: ["#006489", "#004d6b"],
        subtitle: isCurrentEnterprise ? "Current Enterprise" : "Enterprise Account"
      },
      {
        title: "Conversations",
        value: analyticsOverview.totalConversations.toLocaleString(),
        icon: MessageCircle,
        borderColor: "rgba(16, 185, 129, 0.2)",
        shadowColors: ["rgba(16,185,129,0.15)", "rgba(16,185,129,0.08)"],
        gradientColors: ["#10b981", "#059669"],
        subtitle: timeRange === "7days" ? "Last 7 Days" : "Last 30 Days"
      },
      {
        title: "Active Personas",
        value: analyticsOverview.activePersonas.toString(),
        icon: Bot,
        borderColor: "rgba(139, 92, 246, 0.2)",
        shadowColors: ["rgba(139,92,246,0.15)", "rgba(139,92,246,0.08)"],
        gradientColors: ["#8b5cf6", "#7c3aed"],
        subtitle: "AI Assistants"
      },
      {
        title: "Period",
        value: timeRange === "7days" ? "Last 7 Days" : "Last 30 Days",
        icon: Calendar,
        borderColor: "rgba(245, 158, 11, 0.2)",
        shadowColors: ["rgba(245,158,11,0.15)", "rgba(245,158,11,0.08)"],
        gradientColors: ["#f59e0b", "#d97706"],
        subtitle: "Analysis Period"
      },
      {
        title: "Sentiment",
        value: `${analyticsOverview.positiveRate}% Positive`,
        icon: ThumbsUp,
        borderColor: "rgba(34, 197, 94, 0.2)",
        shadowColors: ["rgba(34,197,94,0.15)", "rgba(34,197,94,0.08)"],
        gradientColors: ["#22c55e", "#16a34a"],
        subtitle: "Customer Feedback"
      },
      {
        title: "Success Rate",
        value: `${analyticsOverview.successRate}%`,
        icon: CheckCircle2,
        borderColor: "rgba(236, 72, 153, 0.2)",
        shadowColors: ["rgba(236,72,153,0.15)", "rgba(236,72,153,0.08)"],
        gradientColors: ["#ec4899", "#db2777"],
        subtitle: "Resolution Rate"
      }
    ];
  }, [analyticsOverview, timeRange, isCurrentEnterprise]);

  const OverviewCard = React.memo(({ data, index }: { data: any; index: number }) => {
    const IconComponent = data.icon;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08, duration: 0.4 }}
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
  });

  const FilterSection = () => (
    <Card className="mb-8 border-brand-primary/20 bg-gradient-to-r from-brand-secondary/50 to-background">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-brand-primary" />
            <h3 className="font-semibold text-brand-neutral-dark">Analytics Filters</h3>
          </div>
          <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary text-xs">
            Active on Overview & Performance
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
            <label className="text-sm font-medium text-brand-neutral-dark">Channel</label>
            <Select value={selectedChannel} onValueChange={setSelectedChannel}>
              <SelectTrigger className="bg-background border-border/50 hover:border-brand-primary/30 h-11 w-full transition-colors duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                <SelectValue placeholder="Select channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Channels</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                <SelectItem value="sms">SMS</SelectItem>
                <SelectItem value="webchat">Web Chat</SelectItem>
                <SelectItem value="phone">Phone</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const EnterpriseOverview = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <Building2 className="w-6 h-6 text-brand-primary" />
          <h2 className="text-2xl font-bold text-brand-neutral-dark">Enterprise Overview</h2>
        </div>
        <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent">
          Real-time Data
        </Badge>
      </div>
      
      {loadingOverview ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <Card key={index} className="p-6">
              <Skeleton className="h-4 w-24 mb-3" />
              <Skeleton className="h-10 w-32 mb-2" />
              <Skeleton className="h-3 w-20" />
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {overviewCards.map((card, index) => (
            <OverviewCard key={index} data={card} index={index} />
          ))}
        </div>
      )}
    </motion.div>
  );

  const PersonaCard = React.memo(({ persona, index }: { persona: Persona; index: number }) => {
    const metrics = persona.metrics;
    
    // Determine sentiment display and color
    const getSentimentDisplay = (sentiment: number, hasData: boolean) => {
      if (!hasData || metrics.conversations === 0) {
        return { display: 'No Data', color: 'text-brand-neutral' };
      }
      if (sentiment >= 80) return { display: `${sentiment}% Positive`, color: 'text-brand-accent' };
      if (sentiment >= 60) return { display: `${sentiment}% Neutral`, color: 'text-brand-primary' };
      return { display: `${sentiment}% Negative`, color: 'text-destructive' };
    };

    const sentimentDisplay = getSentimentDisplay(metrics.sentiment, metrics.conversations > 0);

    // Get channel icon and colors
    const getChannelIconAndColors = (channelName: string) => {
      const lowerChannel = channelName.toLowerCase();
      switch (lowerChannel) {
        case 'whatsapp': 
          return { 
            icon: MessageCircle, 
            color: '#25d366',
            bgStyle: { backgroundColor: 'rgba(37, 211, 102, 0.1)' }
          };
        case 'web': 
          return { 
            icon: Globe, 
            color: '#006489',
            bgStyle: { backgroundColor: 'rgba(0, 100, 137, 0.1)' }
          };
        case 'messenger': 
          return { 
            icon: MessageSquare, 
            color: '#0084ff',
            bgStyle: { backgroundColor: 'rgba(0, 132, 255, 0.1)' }
          };
        case 'instagram': 
          return { 
            icon: Instagram, 
            color: '#e1306c',
            bgStyle: { backgroundColor: 'rgba(225, 48, 108, 0.1)' }
          };
        default: 
          return { 
            icon: Globe, 
            color: '#64748b',
            bgStyle: { backgroundColor: 'rgba(100, 116, 139, 0.1)' }
          };
      }
    };

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 + (index * 0.08), duration: 0.4 }}
        onClick={() => handlePersonaClick(persona)}
        className="bg-background rounded-xl p-6 border border-border/50 hover:shadow-lg transition-all duration-300 group hover:border-brand-primary/30 relative cursor-pointer"
      >
        {/* Persona Image - Top Left */}
        <div className="absolute top-4 left-4 w-12 h-12 rounded-full overflow-hidden border-2 border-background shadow-sm">
          <PersonaImage 
            persona={persona}
            className="w-full h-full group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        {/* Trend Badge - Top Right */}
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-brand-accent/10 px-2 py-1 rounded-full">
          <TrendingUp className="w-3 h-3 text-brand-accent" />
          <span className="text-xs font-medium text-brand-accent">{persona.trend}</span>
        </div>

        {/* Main Content - Centered */}
        <div className="flex flex-col items-center pt-8 pb-4">
          {/* Circular Progress - Center */}
          <div className="mb-4">
            <CircularProgress 
              percentage={persona.percentage}
              size={100}
              strokeWidth={8}
              color={persona.color}
            />
          </div>

          {/* Persona Details */}
          <div className="text-center mb-4">
            <h4 className="font-semibold text-brand-neutral-dark mb-1">{persona.name}</h4>
            <p className="text-sm text-brand-neutral">{persona.conversations} conversations</p>
          </div>

          {/* Analytics Metrics */}
          <div className="space-y-2 mb-4 w-full">
            <div className="flex justify-between items-center text-sm">
              <span className="text-brand-neutral">Conversations</span>
              <span className={`font-semibold ${
                metrics.conversations === 0 ? 'text-brand-neutral' : 'text-brand-neutral-dark'
              }`}>
                {metrics.conversations === 0 ? 'No Data' : metrics.conversations}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-brand-neutral">Sentiment</span>
              <span className={`font-semibold ${sentimentDisplay.color}`}>
                {sentimentDisplay.display}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-brand-neutral">Resolution</span>
              <span className={`font-semibold ${
                metrics.conversations === 0 ? 'text-brand-neutral' :
                metrics.resolutionRate === 0 ? 'text-destructive' :
                metrics.resolutionRate >= 80 ? 'text-brand-accent' :
                metrics.resolutionRate >= 60 ? 'text-brand-primary' : 'text-chart-3'
              }`}>
                {metrics.conversations === 0 ? 'No Data' : `${metrics.resolutionRate}%`}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-brand-neutral">Avg Response</span>
              <span className={`font-semibold ${
                metrics.conversations === 0 ? 'text-brand-neutral' :
                metrics.averageResponseTime === 0 ? 'text-brand-neutral' :
                metrics.averageResponseTime <= 30 ? 'text-brand-accent' :
                metrics.averageResponseTime <= 60 ? 'text-brand-primary' : 'text-chart-3'
              }`}>
                {metrics.conversations === 0 ? 'No Data' : 
                 metrics.averageResponseTime === 0 ? 'N/A' : `${metrics.averageResponseTime}s`}
              </span>
            </div>
          </div>
          
          {/* Channel Indicators */}
          <div className="flex justify-center space-x-2 mb-3">
            {persona.channelNames.slice(0, 4).map((channel, idx) => {
              const { icon: ChannelIcon, color, bgStyle } = getChannelIconAndColors(channel);
              return (
                <motion.div
                  key={channel}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + (index * 0.08) + (idx * 0.05) }}
                  className="p-1.5 rounded-lg transition-all duration-200 group-hover:scale-110"
                  style={bgStyle}
                  title={channel}
                >
                  <ChannelIcon className="w-3.5 h-3.5" style={{ color }} />
                </motion.div>
              );
            })}
          </div>
          
          {/* Insights Preview */}
          {persona.analytics?.insights && (
            <div className="mb-3 w-full">
              <div className="text-xs text-brand-neutral mb-1">Key Insight:</div>
              <div className="text-xs text-brand-neutral-dark bg-muted rounded p-2">
                {persona.analytics.insights.topPerformingChannel && `Top Channel: ${persona.analytics.insights.topPerformingChannel}`}
                <br />
                {persona.analytics.insights.mostCommonTopic && `Most Common: ${persona.analytics.insights.mostCommonTopic}`}
              </div>
            </div>
          )}

          {/* Click to view insights indicator */}
          <div className="flex items-center gap-1 text-xs text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Sparkles className="w-3 h-3" />
            <span>View AI Insights</span>
          </div>
        </div>
      </motion.div>
    );
  });

  // Get visible personas (first 6 or all)
  const visiblePersonas = showAllPersonas ? personas : personas.slice(0, 6);
  const remainingPersonasCount = personas.length - 6;

  const PersonaPerformance = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mb-8"
    >
      <Card className="border-0 shadow-lg bg-gradient-to-br from-background to-brand-secondary/30">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-brand-primary" />
              <CardTitle className="text-brand-neutral-dark">Persona Performance</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary">
              {loadingPersonas ? "Loading..." : `${personas.length} Active`}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {loadingPersonas ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <Card key={index} className="p-6">
                  <div className="flex flex-col items-center">
                    <Skeleton className="w-24 h-24 rounded-full mb-4" />
                    <Skeleton className="h-5 w-32 mb-2" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                  {visiblePersonas.map((persona, index) => (
                    <PersonaCard key={persona.id} persona={persona} index={index} />
                  ))}
                </AnimatePresence>
              </div>
              
              {/* View More / View Less Button */}
              {personas.length > 6 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 flex justify-center"
                >
                  <Button
                    variant="outline"
                    onClick={() => setShowAllPersonas(!showAllPersonas)}
                    className="border-brand-primary/30 text-brand-primary hover:bg-brand-primary/5 hover:border-brand-primary transition-all duration-300"
                  >
                    {showAllPersonas ? (
                      <>
                        <ChevronUp className="w-4 h-4 mr-2" />
                        View Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4 mr-2" />
                        View {remainingPersonasCount} More Personas
                      </>
                    )}
                  </Button>
                </motion.div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  // Persona Insights Modal
  const PersonaInsightsModal = () => (
    <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
      <DialogContent className="max-w-3xl max-h-[85vh] p-0">
        <DialogHeader className="p-6 pb-4 border-b border-border">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              {selectedPersona && (
                <>
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border shadow-sm">
                    <PersonaImage 
                      persona={selectedPersona}
                      className="w-full h-full"
                    />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-brand-neutral-dark mb-1">
                      {selectedPersona.name}
                    </DialogTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary">
                        {selectedPersona.conversations} conversations
                      </Badge>
                      <div className="flex items-center gap-1 bg-brand-accent/10 px-2 py-1 rounded-full">
                        <TrendingUp className="w-3 h-3 text-brand-accent" />
                        <span className="text-xs font-medium text-brand-accent">{selectedPersona.trend}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(85vh-120px)]">
          <div className="p-6 space-y-6">
            {loadingInsights ? (
              <div className="space-y-6">
                <div>
                  <Skeleton className="h-5 w-24 mb-3" />
                  <Skeleton className="h-20 w-full" />
                </div>
                <div>
                  <Skeleton className="h-5 w-32 mb-3" />
                  <div className="space-y-2">
                    {[...Array(4)].map((_, i) => (
                      <Skeleton key={i} className="h-4 w-full" />
                    ))}
                  </div>
                </div>
              </div>
            ) : personaInsights ? (
              <>
                {/* Summary Section */}
                {personaInsights.summary && personaInsights.summary.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-background rounded-xl p-5 border border-border/50 relative overflow-hidden"
                  >
                    {/* Subtle colored left border */}
                    <div className="absolute left-0 top-0 w-1 h-full rounded-l-xl bg-gradient-to-b from-brand-primary to-brand-primary-dark" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-gradient-to-br from-brand-primary/10 to-brand-primary-dark/10 text-brand-primary rounded-xl p-2 border border-brand-primary/20">
                          <FileText className="w-5 h-5" />
                        </div>
                        <h3 className="font-semibold text-brand-neutral-dark">Summary</h3>
                        <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary text-xs ml-auto">
                          {personaInsights.summary.length} Items
                        </Badge>
                      </div>
                      
                      <ul className="space-y-3">
                        {(expandedSummary ? personaInsights.summary : personaInsights.summary.slice(0, 4)).map((item, index) => (
                          <motion.li 
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + (index * 0.05) }}
                            className="flex items-start gap-3 text-brand-neutral-dark"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2.5 flex-shrink-0" />
                            <span className="leading-relaxed">{item}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {personaInsights.summary.length > 4 && (
                        <motion.button
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          onClick={() => setExpandedSummary(!expandedSummary)}
                          className="flex items-center gap-2 text-brand-primary hover:text-brand-primary-dark text-sm mt-4 transition-colors"
                        >
                          {expandedSummary ? (
                            <>
                              <ChevronUp className="w-4 h-4" />
                              <span>Show less</span>
                            </>
                          ) : (
                            <>
                              <span>View {personaInsights.summary.length - 4} more items</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Customer Insights Section */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-background rounded-xl p-5 border border-border/50 relative overflow-hidden"
                >
                  {/* Subtle colored left border */}
                  <div className="absolute left-0 top-0 w-1 h-full rounded-l-xl bg-gradient-to-b from-brand-accent to-[#059669]" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-gradient-to-br from-brand-accent/10 to-[#059669]/10 text-brand-accent rounded-xl p-2 border border-brand-accent/20">
                        <BarChart3 className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold text-brand-neutral-dark">Key Insights</h3>
                      <Badge variant="secondary" className="bg-brand-accent/10 text-brand-accent text-xs ml-auto">
                        {personaInsights.insights.length} Items
                      </Badge>
                    </div>
                    
                    <ul className="space-y-3">
                      {(expandedInsights ? personaInsights.insights : personaInsights.insights.slice(0, 4)).map((insight, index) => (
                        <motion.li 
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + (index * 0.05) }}
                          className="flex items-start gap-3 text-brand-neutral-dark"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2.5 flex-shrink-0" />
                          <span className="leading-relaxed">{insight}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {personaInsights.insights.length > 4 && (
                      <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        onClick={() => setExpandedInsights(!expandedInsights)}
                        className="flex items-center gap-2 text-brand-primary hover:text-brand-primary-dark text-sm mt-4 transition-colors"
                      >
                        {expandedInsights ? (
                          <>
                            <ChevronUp className="w-4 h-4" />
                            <span>Show less</span>
                          </>
                        ) : (
                          <>
                            <span>View {personaInsights.insights.length - 4} more insights</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    )}
                  </div>
                </motion.div>

                {/* Recommendations Section */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-background rounded-xl p-5 border border-border/50 relative overflow-hidden"
                >
                  {/* Subtle colored left border */}
                  <div className="absolute left-0 top-0 w-1 h-full rounded-l-xl bg-gradient-to-b from-chart-3 to-[#d97706]" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-gradient-to-br from-chart-3/10 to-[#d97706]/10 text-chart-3 rounded-xl p-2 border border-chart-3/20">
                        <Target className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold text-brand-neutral-dark">Recommended Actions</h3>
                      <Badge variant="secondary" className="bg-chart-3/10 text-chart-3 text-xs ml-auto">
                        {personaInsights.recommendations.length} Items
                      </Badge>
                    </div>
                    
                    <ul className="space-y-3">
                      {(expandedRecommendations ? personaInsights.recommendations : personaInsights.recommendations.slice(0, 4)).map((recommendation, index) => (
                        <motion.li 
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + (index * 0.05) }}
                          className="flex items-start gap-3 text-brand-neutral-dark"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-chart-3 mt-2.5 flex-shrink-0" />
                          <span className="leading-relaxed">{recommendation}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {personaInsights.recommendations.length > 4 && (
                      <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        onClick={() => setExpandedRecommendations(!expandedRecommendations)}
                        className="flex items-center gap-2 text-chart-3 hover:text-[#d97706] text-sm mt-4 transition-colors"
                      >
                        {expandedRecommendations ? (
                          <>
                            <ChevronUp className="w-4 h-4" />
                            <span>Show less</span>
                          </>
                        ) : (
                          <>
                            <span>View {personaInsights.recommendations.length - 4} more recommendations</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              </>
            ) : null}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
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
              {isCurrentEnterprise ? "Enterprise Analytics" : `${enterpriseName} Analytics`}
            </h1>
            <p className="text-brand-neutral">
              {isCurrentEnterprise 
                ? "Current enterprise insights and performance metrics from OpenAI analytics"
                : `Detailed analytics and insights for ${enterpriseName}`
              }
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

      {/* Enterprise Overview */}
      <EnterpriseOverview />

      {/* Persona Performance */}
      <PersonaPerformance />

      {/* Persona Insights Modal */}
      <PersonaInsightsModal />
    </div>
  );
}
