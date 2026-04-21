import React, { useState } from "react";
import { ArrowLeft, ExternalLink, CheckCircle, AlertCircle, MessageSquare, Calendar, Clock, Phone, User, Edit3, Save, X, Upload, Palette, Building, Mail, Globe, Camera, Shield, Info, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useWhatsAppIntegration, type WhatsAppIntegrationData } from "./WhatsAppIntegrationContext";
import { toast } from "sonner@2.0.3";
import { WhatsAppCallingCard } from "./WhatsAppCallingCard";
import { EnableCallingModal } from "./EnableCallingModal";
import { ContactSalesModal } from "./ContactSalesModal";
import { ManagementActionsCard } from "./ManagementActionsCard";
import { DeleteConfirmationDialogVariant4 } from "./DeleteConfirmationDialogVariant4";

interface WhatsAppIntegrationDetailsProps {
  onBack: () => void;
  mode: "admin" | "broadcaster";
}

interface WhatsAppProfileData {
  verifiedName: string;
  displayPhoneNumber: string;
  status: 'connected' | 'pending' | 'error';
  createdOn: string;
  lastUpdateOn: string;
  about?: string;
  address?: string;
  description?: string;
  email?: string;
  websites: {
    primary?: string;
    secondary?: string;
  };
  profilePicture?: {
    url: string;
    filename: string;
    size: number;
  };
}

export default function WhatsAppIntegrationDetails({
  onBack,
  mode,
}: WhatsAppIntegrationDetailsProps) {
  const title = mode === "admin" ? "Sprout | AI Agent" : "Sprout | Promotion Center";
  const { isWhatsAppIntegrated, setWhatsAppIntegrated, integrationData, setIntegrationData } = useWhatsAppIntegration();
  const [isConnecting, setIsConnecting] = useState(false);

  // Profile management state
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // WhatsApp Calling state
  const [isCallingEnabled, setIsCallingEnabled] = useState(false);
  const [hasWhatsAppCallsPermission, setHasWhatsAppCallsPermission] = useState(true); // Mock - change based on actual permission
  const [callingOperatingHours, setCallingOperatingHours] = useState<string>('');
  const [isEnableCallingModalOpen, setIsEnableCallingModalOpen] = useState(false);
  const [isContactSalesModalOpen, setIsContactSalesModalOpen] = useState(false);
  const [isEnablingCalling, setIsEnablingCalling] = useState(false);
  const [isDisablingCalling, setIsDisablingCalling] = useState(false);

  // Delete Integration state
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // WhatsApp Profile Data
  const [profileData, setProfileData] = useState<WhatsAppProfileData>({
    verifiedName: "Test Number",
    displayPhoneNumber: "+1 555 175 4752",
    status: "connected",
    createdOn: "21/02/2025 11:48",
    lastUpdateOn: "21/02/2025 11:48",
    about: "Your trusted business partner for all your needs. We provide excellent service and support.",
    address: "123 Business Street, City, State 12345",
    description: "A comprehensive business solution provider offering various services to help you grow.",
    email: "contact@yourbusiness.com",
    websites: {
      primary: "https://www.yourbusiness.com",
      secondary: "https://support.yourbusiness.com"
    },
    profilePicture: {
      url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      filename: "profile-picture.jpg",
      size: 2048576
    }
  });

  const [editingData, setEditingData] = useState<Partial<WhatsAppProfileData>>({});

  const handleConnect = async () => {
    setIsConnecting(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockIntegrationData: WhatsAppIntegrationData = {
        phoneNumber: "+1 (555) 123-4567",
        businessName: "Your Business",
        apiKey: "wa_api_key_***************",
        webhookUrl: "https://api.yourapp.com/webhook/whatsapp",
        connectedAt: new Date().toISOString(),
        status: "active",
        messagesSent: 0,
        messagesReceived: 0,
        phoneNumberQuality: "high",
        businessManagerMessagingLimit: 1000
      };
      
      setIntegrationData(mockIntegrationData);
      setWhatsAppIntegrated(true);
      setIsConnecting(false);
      toast.success("WhatsApp integration connected successfully!");
    }, 2000);
  };

  const handleDisconnect = () => {
    setWhatsAppIntegrated(false);
    setIntegrationData(null);
    toast.success("WhatsApp integration disconnected successfully!");
  };

  const handleRefreshDetails = async () => {
    setIsRefreshing(true);
    
    // Simulate API call to refresh integration details
    setTimeout(() => {
      // In real implementation, this would fetch updated data from the API
      toast.success("Integration details refreshed successfully!");
      setIsRefreshing(false);
    }, 1500);
  };

  // Profile management handlers
  const startEditing = () => {
    setIsEditing(true);
    setEditingData({ ...profileData });
    setHasUnsavedChanges(false);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setEditingData({});
    setHasUnsavedChanges(false);
  };

  const handleInputChange = (field: keyof WhatsAppProfileData, value: string) => {
    setEditingData(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  const handleWebsiteChange = (field: 'primary' | 'secondary', value: string) => {
    setEditingData(prev => ({
      ...prev,
      websites: {
        ...prev.websites,
        [field]: value
      }
    }));
    setHasUnsavedChanges(true);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      toast.error("Please select a valid image file");
      return;
    }

    setUploadingImage(true);

    // Simulate upload
    setTimeout(() => {
      const imageUrl = URL.createObjectURL(file);
      setEditingData(prev => ({
        ...prev,
        profilePicture: {
          url: imageUrl,
          filename: file.name,
          size: file.size
        }
      }));
      setUploadingImage(false);
      setHasUnsavedChanges(true);
      toast.success("Image uploaded successfully!");
    }, 1500);
  };

  const saveProfile = async () => {
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setProfileData({ ...profileData, ...editingData });
      setIsEditing(false);
      setEditingData({});
      setHasUnsavedChanges(false);
      setIsSaving(false);
      toast.success("WhatsApp profile updated successfully!");
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-brand-accent/10 text-brand-accent border-brand-accent/30';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'error':
        return 'bg-destructive/10 text-destructive border-destructive/30';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getQualityColor = (quality: 'low' | 'medium' | 'high') => {
    switch (quality) {
      case 'high':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // WhatsApp Calling handlers
  const handleEnableCalling = () => {
    if (!hasWhatsAppCallsPermission) {
      setIsContactSalesModalOpen(true);
      return;
    }
    setIsEnableCallingModalOpen(true);
  };

  const handleDisableCalling = async () => {
    setIsDisablingCalling(true);
    
    // Simulate API call to disable calling
    setTimeout(() => {
      setIsCallingEnabled(false);
      setCallingOperatingHours('');
      setIsDisablingCalling(false);
      toast.success('WhatsApp Calling disabled successfully!');
    }, 1500);
  };

  const handleConfirmEnableCalling = async (data: {
    timezoneId: string;
    enableCallbackPermission: boolean;
    weeklyOperatingHours: Array<{ dayOfWeek: string; openTime: string; closeTime: string }>;
  }) => {
    setIsEnablingCalling(true);

    // Simulate API call to enable calling
    setTimeout(() => {
      setIsCallingEnabled(true);
      
      // Format operating hours for display
      const dayNames: Record<string, string> = {
        MONDAY: 'Mon',
        TUESDAY: 'Tue',
        WEDNESDAY: 'Wed',
        THURSDAY: 'Thu',
        FRIDAY: 'Fri',
        SATURDAY: 'Sat',
        SUNDAY: 'Sun'
      };
      
      if (data.weeklyOperatingHours.length > 0) {
        const firstDay = data.weeklyOperatingHours[0];
        const timezone = data.timezoneId.split('/')[1] || 'Local';
        setCallingOperatingHours(
          `${dayNames[firstDay.dayOfWeek]}-${dayNames[data.weeklyOperatingHours[data.weeklyOperatingHours.length - 1].dayOfWeek]}, ` +
          `${firstDay.openTime} - ${firstDay.closeTime} ${timezone}`
        );
      }
      
      setIsEnablingCalling(false);
      setIsEnableCallingModalOpen(false);
      toast.success('WhatsApp Calling enabled successfully!');
    }, 2000);
  };

  // Delete Integration handlers
  const handleDeleteIntegration = () => {
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);

    // Simulate API call to delete integration
    setTimeout(() => {
      handleDisconnect();
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      toast.success('WhatsApp integration deleted successfully!');
    }, 2000);
  };

  return (
    <div className="flex-1 w-full h-full relative">
      <div className="w-full relative z-10 h-full p-4 sm:p-6 lg:p-8">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={onBack}
            className="text-brand-primary hover:text-brand-primary-dark hover:bg-brand-primary/10 p-0"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-2xl text-brand-neutral-dark">
              WhatsApp Integration
            </h1>
            {isWhatsAppIntegrated && (
              <Badge className="bg-brand-accent/10 text-brand-accent border border-brand-accent/30">
                <CheckCircle className="w-4 h-4 mr-1" />
                Connected
              </Badge>
            )}
          </div>
          <p className="text-brand-neutral">
            {isWhatsAppIntegrated 
              ? `Integrate Sprout with WhatsApp to manage your conversations directly from your dashboard.`
              : `Integrate Sprout with WhatsApp to manage your conversations directly from your dashboard.`
            }
          </p>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - QR Code & Testing */}
          <div className="space-y-6">
            {/* Your AI Agent on WhatsApp Section */}
            <Card className="p-6">
              <div className="mb-6">
                <h2 className="text-brand-primary mb-2">Your AI Agent on WhatsApp</h2>
                <p className="text-brand-neutral text-sm">
                  Scan to chat with your {mode === "admin" ? "dasun bot" : "broadcaster"} in WhatsApp
                </p>
              </div>

              <div className="flex flex-col items-center space-y-6">
                {/* QR Code */}
                <div className="bg-white p-6 rounded-xl border-2 border-border shadow-sm">
                  <div className="w-48 h-48 bg-white">
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                      {/* Corner finder patterns */}
                      {/* Top-left */}
                      <rect x="0" y="0" width="56" height="8" fill="black"/>
                      <rect x="0" y="0" width="8" height="56" fill="black"/>
                      <rect x="48" y="0" width="8" height="56" fill="black"/>
                      <rect x="0" y="48" width="56" height="8" fill="black"/>
                      <rect x="16" y="16" width="24" height="24" fill="black"/>
                      
                      {/* Top-right */}
                      <rect x="144" y="0" width="56" height="8" fill="black"/>
                      <rect x="144" y="0" width="8" height="56" fill="black"/>
                      <rect x="192" y="0" width="8" height="56" fill="black"/>
                      <rect x="144" y="48" width="56" height="8" fill="black"/>
                      <rect x="160" y="16" width="24" height="24" fill="black"/>
                      
                      {/* Bottom-left */}
                      <rect x="0" y="144" width="56" height="8" fill="black"/>
                      <rect x="0" y="144" width="8" height="56" fill="black"/>
                      <rect x="48" y="144" width="8" height="56" fill="black"/>
                      <rect x="0" y="192" width="56" height="8" fill="black"/>
                      <rect x="16" y="160" width="24" height="24" fill="black"/>
                      
                      {/* Timing patterns */}
                      <rect x="0" y="48" width="200" height="8" fill="black"/>
                      <rect x="48" y="0" width="8" height="200" fill="black"/>
                      
                      {/* Data modules - random pattern */}
                      <rect x="64" y="16" width="8" height="8" fill="black"/>
                      <rect x="80" y="16" width="8" height="8" fill="black"/>
                      <rect x="96" y="24" width="8" height="8" fill="black"/>
                      <rect x="72" y="32" width="8" height="8" fill="black"/>
                      <rect x="88" y="40" width="8" height="8" fill="black"/>
                      <rect x="104" y="16" width="8" height="8" fill="black"/>
                      <rect x="120" y="24" width="8" height="8" fill="black"/>
                      <rect x="136" y="32" width="8" height="8" fill="black"/>
                      
                      <rect x="64" y="64" width="8" height="8" fill="black"/>
                      <rect x="72" y="72" width="8" height="8" fill="black"/>
                      <rect x="88" y="64" width="8" height="8" fill="black"/>
                      <rect x="96" y="80" width="8" height="8" fill="black"/>
                      <rect x="104" y="72" width="8" height="8" fill="black"/>
                      <rect x="112" y="88" width="8" height="8" fill="black"/>
                      <rect x="128" y="64" width="8" height="8" fill="black"/>
                      <rect x="136" y="80" width="8" height="8" fill="black"/>
                      
                      <rect x="64" y="96" width="8" height="8" fill="black"/>
                      <rect x="80" y="104" width="8" height="8" fill="black"/>
                      <rect x="96" y="112" width="8" height="8" fill="black"/>
                      <rect x="72" y="120" width="8" height="8" fill="black"/>
                      <rect x="88" y="128" width="8" height="8" fill="black"/>
                      <rect x="104" y="136" width="8" height="8" fill="black"/>
                      <rect x="120" y="96" width="8" height="8" fill="black"/>
                      <rect x="136" y="112" width="8" height="8" fill="black"/>
                      
                      <rect x="160" y="64" width="8" height="8" fill="black"/>
                      <rect x="168" y="72" width="8" height="8" fill="black"/>
                      <rect x="176" y="80" width="8" height="8" fill="black"/>
                      <rect x="184" y="88" width="8" height="8" fill="black"/>
                      <rect x="192" y="96" width="8" height="8" fill="black"/>
                      <rect x="160" y="104" width="8" height="8" fill="black"/>
                      <rect x="176" y="112" width="8" height="8" fill="black"/>
                      <rect x="184" y="120" width="8" height="8" fill="black"/>
                      
                      <rect x="64" y="160" width="8" height="8" fill="black"/>
                      <rect x="72" y="168" width="8" height="8" fill="black"/>
                      <rect x="88" y="176" width="8" height="8" fill="black"/>
                      <rect x="96" y="184" width="8" height="8" fill="black"/>
                      <rect x="104" y="192" width="8" height="8" fill="black"/>
                      <rect x="112" y="160" width="8" height="8" fill="black"/>
                      <rect x="128" y="168" width="8" height="8" fill="black"/>
                      <rect x="136" y="176" width="8" height="8" fill="black"/>
                    </svg>
                  </div>
                </div>

                {/* OR Divider */}
                <div className="flex items-center w-full">
                  <div className="flex-1 h-px bg-border"></div>
                  <span className="px-3 text-brand-neutral">OR</span>
                  <div className="flex-1 h-px bg-border"></div>
                </div>

                {/* Open in WhatsApp Button */}
                <Button className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Open in WhatsApp
                </Button>
              </div>
            </Card>

            {!isWhatsAppIntegrated && (
              <Card className="p-6">
                <div className="mb-6">
                  <h2 className="text-brand-primary mb-2">Integrate to your WhatsApp Number</h2>
                  <p className="text-brand-neutral text-sm">
                    Connect your Meta Business Account
                  </p>
                </div>

                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={handleConnect}
                  disabled={isConnecting}
                >
                  {isConnecting ? "Connecting..." : "Login With Facebook"}
                </Button>

                {/* Note */}
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800 text-sm">
                    <span>Note:</span> An existing WhatsApp number cannot be connected to {title}. Only a new number 
                    can be linked. The linked WhatsApp number from here can only be used by {title}.
                  </p>
                </div>
              </Card>
            )}
          </div>

          {/* Right Column - Integration Details */}
          <div className="space-y-6">
            {isWhatsAppIntegrated && integrationData ? (
              <>
                {/* Integration Status Card */}
                <Card className="border-border/50">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <CardTitle className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-brand-primary" />
                        </div>
                        <div>
                          <div className="text-lg text-brand-neutral-dark">WhatsApp Integration Details</div>
                          <p className="text-sm text-brand-neutral font-normal mt-1">
                            Your connection status and information
                          </p>
                        </div>
                      </CardTitle>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRefreshDetails}
                        disabled={isRefreshing}
                        className="border-brand-primary/30 text-brand-primary hover:bg-brand-primary/10 hover:text-brand-primary flex-shrink-0"
                      >
                        <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                        {isRefreshing ? 'Checking...' : 'Check Now'}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {!isEditing ? (
                      <>
                        {/* Connection Information */}
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 gap-4">
                            <div className="flex items-center justify-between py-3 px-4 bg-brand-secondary/50 rounded-lg">
                              <div className="flex items-center gap-3">
                                <User className="w-4 h-4 text-brand-neutral" />
                                <span className="text-brand-neutral font-medium">Verified Name</span>
                              </div>
                              <span className="text-brand-primary font-medium">{profileData.verifiedName}</span>
                            </div>
                            
                            <div className="flex items-center justify-between py-3 px-4 bg-brand-secondary/50 rounded-lg">
                              <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-brand-neutral" />
                                <span className="text-brand-neutral font-medium">Display Phone Number</span>
                              </div>
                              <span className="text-brand-neutral-dark font-medium">{profileData.displayPhoneNumber}</span>
                            </div>
                            
                            <div className="flex items-center justify-between py-3 px-4 bg-brand-secondary/50 rounded-lg">
                              <div className="flex items-center gap-3">
                                <CheckCircle className="w-4 h-4 text-brand-neutral" />
                                <span className="text-brand-neutral font-medium">Status</span>
                              </div>
                              <Badge className={getStatusColor(profileData.status)}>
                                {profileData.status.toUpperCase()}
                              </Badge>
                            </div>
                            
                            {/* Phone Number Quality */}
                            <div className="flex items-center justify-between py-3 px-4 bg-brand-secondary/50 rounded-lg">
                              <div className="flex items-center gap-3">
                                <Shield className="w-4 h-4 text-brand-neutral" />
                                <span className="text-brand-neutral font-medium">Phone Number Quality</span>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <button className="inline-flex" onClick={(e) => e.preventDefault()}>
                                      <Info className="w-4 h-4 text-brand-neutral hover:text-brand-primary cursor-help transition-colors" />
                                    </button>
                                  </TooltipTrigger>
                                  <TooltipContent side="top" className="max-w-xs">
                                    <p className="text-xs">
                                      Phone number quality rating affects your messaging limits and WhatsApp features. 
                                      High quality indicates good sender reputation and user engagement.
                                    </p>
                                  </TooltipContent>
                                </Tooltip>
                              </div>
                              <Badge className={getQualityColor(integrationData.phoneNumberQuality)}>
                                {integrationData.phoneNumberQuality.toUpperCase()}
                              </Badge>
                            </div>
                            
                            {/* Daily Message Limit */}
                            <div className="flex items-center justify-between py-3 px-4 bg-brand-secondary/50 rounded-lg">
                              <div className="flex items-center gap-3">
                                <MessageSquare className="w-4 h-4 text-brand-neutral" />
                                <span className="text-brand-neutral font-medium">Daily Message Limit</span>
                              </div>
                              <span className="text-brand-neutral-dark font-medium">
                                {integrationData.businessManagerMessagingLimit.toLocaleString()} messages
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Timestamps */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex items-center gap-3 py-3 px-4 bg-brand-secondary/30 rounded-lg">
                            <Calendar className="w-4 h-4 text-brand-neutral" />
                            <div>
                              <p className="text-xs text-brand-neutral">Created On</p>
                              <p className="text-sm text-brand-neutral-dark font-medium">{profileData.createdOn}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 py-3 px-4 bg-brand-secondary/30 rounded-lg">
                            <Clock className="w-4 h-4 text-brand-neutral" />
                            <div>
                              <p className="text-xs text-brand-neutral">Last Updated On</p>
                              <p className="text-sm text-brand-neutral-dark font-medium">{profileData.lastUpdateOn}</p>
                            </div>
                          </div>
                        </div>

                        {/* Update Profile Button */}
                        <div className="pt-4">
                          <Button
                            onClick={startEditing}
                            className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white"
                          >
                            <Edit3 className="w-4 h-4 mr-2" />
                            Update WhatsApp Profile
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Editing Mode - Full Profile Management */}
                        <div className="space-y-6">
                          {/* Profile Picture Section */}
                          <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                              <Camera className="w-4 h-4 text-brand-neutral" />
                              <span className="font-medium text-brand-neutral-dark">Profile Picture</span>
                            </div>
                            
                            <div className="flex items-center gap-4">
                              <Avatar className="w-16 h-16 border-2 border-border">
                                <AvatarImage 
                                  src={editingData.profilePicture?.url || profileData.profilePicture?.url} 
                                  alt="Profile"
                                />
                                <AvatarFallback className="bg-brand-primary/10 text-brand-primary">
                                  {profileData.verifiedName.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              
                              <div className="flex-1 space-y-2">
                                <Label htmlFor="profile-picture" className="cursor-pointer">
                                  <div className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-brand-secondary/50 transition-colors">
                                    <Upload className="w-4 h-4" />
                                    <span className="text-sm">
                                      {uploadingImage ? "Uploading..." : "Change Picture"}
                                    </span>
                                  </div>
                                </Label>
                                <input
                                  id="profile-picture"
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  className="hidden"
                                  disabled={uploadingImage}
                                />
                                {profileData.profilePicture && (
                                  <p className="text-xs text-brand-neutral">
                                    Current: {formatFileSize(profileData.profilePicture.size)} • Max: 5MB
                                  </p>
                                )}
                                {uploadingImage && (
                                  <Progress value={65} className="h-2" />
                                )}
                              </div>
                            </div>
                          </div>

                          <Separator />

                          {/* Business Information */}
                          <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                              <Building className="w-4 h-4 text-brand-neutral" />
                              <span className="font-medium text-brand-neutral-dark">Business Information</span>
                            </div>
                            
                            <div className="grid grid-cols-1 gap-4">
                              {/* About */}
                              <div className="space-y-2">
                                <Label className="text-brand-neutral-dark">About</Label>
                                <Textarea
                                  value={editingData.about || profileData.about || ''}
                                  onChange={(e) => handleInputChange('about', e.target.value)}
                                  placeholder="Tell customers about your business..."
                                  className="border-border min-h-[80px]"
                                  maxLength={139}
                                />
                                <p className="text-xs text-brand-neutral">
                                  {(editingData.about || profileData.about || '').length}/139 characters
                                </p>
                              </div>

                              {/* Address */}
                              <div className="space-y-2">
                                <Label className="text-brand-neutral-dark">Address</Label>
                                <Input
                                  value={editingData.address || profileData.address || ''}
                                  onChange={(e) => handleInputChange('address', e.target.value)}
                                  placeholder="Business address..."
                                  className="border-border"
                                />
                              </div>

                              {/* Description */}
                              <div className="space-y-2">
                                <Label className="text-brand-neutral-dark">Description</Label>
                                <Textarea
                                  value={editingData.description || profileData.description || ''}
                                  onChange={(e) => handleInputChange('description', e.target.value)}
                                  placeholder="Detailed business description..."
                                  className="border-border min-h-[60px]"
                                />
                              </div>

                              {/* Email */}
                              <div className="space-y-2">
                                <Label className="text-brand-neutral-dark">Email</Label>
                                <Input
                                  type="email"
                                  value={editingData.email || profileData.email || ''}
                                  onChange={(e) => handleInputChange('email', e.target.value)}
                                  placeholder="contact@business.com"
                                  className="border-border"
                                />
                              </div>
                            </div>
                          </div>

                          <Separator />

                          {/* Website Links */}
                          <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                              <Globe className="w-4 h-4 text-brand-neutral" />
                              <span className="font-medium text-brand-neutral-dark">Website Links</span>
                            </div>
                            
                            <div className="grid grid-cols-1 gap-4">
                              <div className="space-y-2">
                                <Label className="text-brand-neutral-dark">Primary Website</Label>
                                <Input
                                  value={editingData.websites?.primary || profileData.websites.primary || ''}
                                  onChange={(e) => handleWebsiteChange('primary', e.target.value)}
                                  placeholder="https://www.yourwebsite.com"
                                  className="border-border"
                                />
                              </div>

                              <div className="space-y-2">
                                <Label className="text-brand-neutral-dark">Secondary Website</Label>
                                <Input
                                  value={editingData.websites?.secondary || profileData.websites.secondary || ''}
                                  onChange={(e) => handleWebsiteChange('secondary', e.target.value)}
                                  placeholder="https://support.yourwebsite.com"
                                  className="border-border"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-4">
                            <div className="flex gap-3">
                              <Button
                                onClick={saveProfile}
                                disabled={isSaving || !hasUnsavedChanges}
                                className="flex-1 bg-brand-primary hover:bg-brand-primary-dark text-white"
                              >
                                <Save className="w-4 h-4 mr-2" />
                                {isSaving ? "Saving..." : "Save Changes"}
                              </Button>
                              <Button
                                variant="outline"
                                onClick={cancelEditing}
                                disabled={isSaving}
                                className="border-border"
                              >
                                <X className="w-4 h-4 mr-2" />
                                Cancel
                              </Button>
                            </div>
                            
                            {hasUnsavedChanges && (
                              <p className="text-sm text-amber-600 mt-2 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                You have unsaved changes
                              </p>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                {/* WhatsApp Actions & Management - Combined Card */}
                <Card className="border-border/50">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-brand-primary" />
                      </div>
                      <div>
                        <div className="text-lg text-brand-neutral-dark">Actions & Management</div>
                        <p className="text-sm text-brand-neutral font-normal mt-1">
                          Configure calling features and manage your integration
                        </p>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* WhatsApp Calling Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <Phone className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-brand-neutral-dark">WhatsApp Calling</h3>
                            <p className="text-sm text-brand-neutral">
                              {isCallingEnabled ? 'Voice calling is enabled' : 'Enable voice calling features'}
                            </p>
                          </div>
                        </div>
                        <Badge className={isCallingEnabled 
                          ? "bg-green-100 text-green-800 border-green-300" 
                          : "bg-gray-100 text-gray-600 border-gray-300"
                        }>
                          {isCallingEnabled ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>

                      {isCallingEnabled && callingOperatingHours && (
                        <div className="flex items-center gap-2 py-2 px-3 bg-brand-secondary/30 rounded-lg">
                          <Clock className="w-4 h-4 text-brand-neutral" />
                          <span className="text-sm text-brand-neutral-dark">{callingOperatingHours}</span>
                        </div>
                      )}

                      <div className="flex gap-3">
                        {!isCallingEnabled ? (
                          <Button
                            onClick={handleEnableCalling}
                            disabled={isEnablingCalling}
                            className="flex-1 bg-brand-primary hover:bg-brand-primary-dark text-white"
                          >
                            {isEnablingCalling ? 'Enabling...' : 'Enable Calling'}
                          </Button>
                        ) : (
                          <Button
                            onClick={handleDisableCalling}
                            disabled={isDisablingCalling}
                            variant="outline"
                            className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                          >
                            {isDisablingCalling ? 'Disabling...' : 'Disable Calling'}
                          </Button>
                        )}
                      </div>

                      {!hasWhatsAppCallsPermission && !isCallingEnabled && (
                        <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                          <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-amber-800">
                            WhatsApp Calling permission required. Contact sales to enable this feature.
                          </p>
                        </div>
                      )}
                    </div>

                    <Separator />

                    {/* Delete Integration Section */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <AlertCircle className="w-4 h-4 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-brand-neutral-dark">Delete Integration</h3>
                          <p className="text-sm text-brand-neutral">
                            Permanently remove this WhatsApp integration
                          </p>
                        </div>
                      </div>

                      <Button
                        onClick={handleDeleteIntegration}
                        disabled={isDeleting}
                        variant="outline"
                        className="w-full border-red-300 text-red-600 hover:bg-red-50"
                      >
                        {isDeleting ? 'Deleting...' : 'Delete Integration'}
                      </Button>

                      <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-800">
                          This action cannot be undone. All integration data will be permanently removed.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <>
              {/* Getting Started Guide */}
              <Card className="p-6">
                <h2 className="text-brand-primary mb-4">Getting Started with WhatsApp</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-brand-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-brand-primary">1</span>
                    </div>
                    <div>
                      <p className="text-brand-neutral-dark mb-1">Scan the QR code</p>
                      <p className="text-brand-neutral text-sm">Use your phone's camera to scan the QR code above</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-brand-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-brand-primary">2</span>
                    </div>
                    <div>
                      <p className="text-brand-neutral-dark mb-1">Test your bot</p>
                      <p className="text-brand-neutral text-sm">Send a message to test your AI agent's responses</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-brand-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-brand-primary">3</span>
                    </div>
                    <div>
                      <p className="text-brand-neutral-dark mb-1">Connect your number</p>
                      <p className="text-brand-neutral text-sm">Link your WhatsApp Business account for full integration</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Benefits Card */}
              <Card className="p-6 bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 border border-brand-primary/20">
                <h2 className="text-brand-primary mb-4">Why Connect WhatsApp?</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-accent flex-shrink-0" />
                    <span className="text-brand-neutral-dark">24/7 automated customer support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-accent flex-shrink-0" />
                    <span className="text-brand-neutral-dark">Instant response to customer inquiries</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-accent flex-shrink-0" />
                    <span className="text-brand-neutral-dark">Seamless conversation management</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-accent flex-shrink-0" />
                    <span className="text-brand-neutral-dark">Detailed analytics and reporting</span>
                  </div>
                </div>
              </Card>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-center text-sm text-brand-neutral">
            Copyright © 2025. Hybrid Mobile Solutions. All Rights Reserved.
          </p>
        </div>

        {/* Modals */}
        <EnableCallingModal
          isOpen={isEnableCallingModalOpen}
          onOpenChange={setIsEnableCallingModalOpen}
          onConfirm={handleConfirmEnableCalling}
          isSubmitting={isEnablingCalling}
        />

        <ContactSalesModal
          isOpen={isContactSalesModalOpen}
          onOpenChange={setIsContactSalesModalOpen}
        />

        <DeleteConfirmationDialogVariant4
          isOpen={isDeleteDialogOpen}
          onOpenChange={setIsDeleteDialogOpen}
          onConfirm={handleConfirmDelete}
          isDeleting={isDeleting}
        />
      </div>
    </div>
  );
}