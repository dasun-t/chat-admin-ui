import React, { createContext, useContext, useState, ReactNode } from "react";

// Demo personas for now
export const DEMO_PERSONAS = [
  {
    id: "default",
    name: "Default Assistant",
    description: "A helpful AI assistant",
    personality: "friendly",
    responseStyle: "professional"
  },
  {
    id: "casual",
    name: "Casual Helper",
    description: "A relaxed and friendly assistant",
    personality: "casual",
    responseStyle: "conversational"
  },
  {
    id: "professional",
    name: "Professional Support",
    description: "A formal business assistant",
    personality: "professional",
    responseStyle: "formal"
  }
];

// Demo conversation translations
export const DEMO_CONVERSATIONS = {
  en: [
    { type: "bot", message: "Hello! How can I help you today?" },
    { type: "user", message: "I need help with my order" },
    { type: "bot", message: "I'd be happy to help you with your order. Could you please provide your order number?" }
  ],
  es: [
    { type: "bot", message: "¡Hola! ¿Cómo puedo ayudarte hoy?" },
    { type: "user", message: "Necesito ayuda con mi pedido" },
    { type: "bot", message: "Estaré encantado de ayudarte con tu pedido. ¿Podrías proporcionarme el número de tu pedido?" }
  ],
  fr: [
    { type: "bot", message: "Bonjour! Comment puis-je vous aider aujourd'hui?" },
    { type: "user", message: "J'ai besoin d'aide avec ma commande" },
    { type: "bot", message: "Je serais ravi de vous aider avec votre commande. Pourriez-vous me fournir votre numéro de commande?" }
  ],
  de: [
    { type: "bot", message: "Hallo! Wie kann ich Ihnen heute helfen?" },
    { type: "user", message: "Ich brauche Hilfe bei meiner Bestellung" },
    { type: "bot", message: "Gerne helfe ich Ihnen bei Ihrer Bestellung. Könnten Sie mir bitte Ihre Bestellnummer nennen?" }
  ]
};

// Form field types
export interface FormField {
  id: string;
  type: "text" | "email" | "phone" | "select" | "textarea";
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

// Chat view settings
export interface ChatViewSettings {
  welcomeMessage: string;
  placeholderText: string;
  primaryColor: string;
  secondaryColor: string;
  botTextColor: string;
  botBgColor: string;
  userTextColor: string;
  userBgColor: string;
  fontFamily: string;
  fontSize: string;
  borderRadius: string;
  showAvatar: boolean;
  avatarUrl?: string;
  selectedPersona: string;
  selectedLanguage: string;
}

// Chat window settings
export interface ChatWindowSettings {
  windowTitle: string;
  headerColor: string;
  headerTextColor: string;
  position: "bottom-right" | "bottom-left" | "center";
  size: "small" | "medium" | "large";
  showCloseButton: boolean;
  showMinimizeButton: boolean;
  autoOpen: boolean;
  openDelay: number;
}

// Form settings
export interface FormSettings {
  formTitle: string;
  formDescription: string;
  submitButtonText: string;
  successMessage: string;
  formFields: FormField[];
  formStyle: "card" | "inline" | "modal";
  showProgressBar: boolean;
  allowSkipFields: boolean;
}

// General settings
export interface GeneralSettings {
  chatbotName: string;
  businessHours: {
    enabled: boolean;
    timezone: string;
    schedule: {
      [key: string]: { start: string; end: string; enabled: boolean };
    };
  };
  offlineMessage: string;
  enableTypingIndicator: boolean;
  enableReadReceipts: boolean;
  maxSessionDuration: number;
  enableFileUploads: boolean;
  allowedFileTypes: string[];
  maxFileSize: number;
}

// Complete settings interface
export interface ChatbotSettings {
  chatView: ChatViewSettings;
  chatWindow: ChatWindowSettings;
  form: FormSettings;
  general: GeneralSettings;
}

// Default settings
const DEFAULT_SETTINGS: ChatbotSettings = {
  chatView: {
    welcomeMessage: "Hello! How can I help you today?",
    placeholderText: "Type your message...",
    primaryColor: "#006489",
    secondaryColor: "#f8fafc",
    botTextColor: "#ffffff",
    botBgColor: "#006489",
    userTextColor: "#ffffff",
    userBgColor: "#22c55e",
    fontFamily: "Inter",
    fontSize: "14px",
    borderRadius: "12px",
    showAvatar: true,
    avatarUrl: "",
    selectedPersona: "default",
    selectedLanguage: "en"
  },
  chatWindow: {
    windowTitle: "Chat Support",
    headerColor: "#006489",
    headerTextColor: "#ffffff",
    position: "bottom-right",
    size: "medium",
    showCloseButton: true,
    showMinimizeButton: true,
    autoOpen: false,
    openDelay: 3000
  },
  form: {
    formTitle: "Contact Information",
    formDescription: "Please provide your details so we can assist you better.",
    submitButtonText: "Submit",
    successMessage: "Thank you! We'll get back to you soon.",
    formFields: [
      {
        id: "name",
        type: "text",
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true
      },
      {
        id: "email",
        type: "email",
        label: "Email Address",
        placeholder: "Enter your email",
        required: true
      },
      {
        id: "phone",
        type: "phone",
        label: "Phone Number",
        placeholder: "Enter your phone number",
        required: false
      },
      {
        id: "inquiry",
        type: "select",
        label: "Inquiry Type",
        placeholder: "Select inquiry type",
        required: true,
        options: ["General Question", "Technical Support", "Billing", "Feature Request"]
      },
      {
        id: "message",
        type: "textarea",
        label: "Message",
        placeholder: "Describe your inquiry...",
        required: true
      }
    ],
    formStyle: "card",
    showProgressBar: true,
    allowSkipFields: false
  },
  general: {
    chatbotName: "Support Assistant",
    businessHours: {
      enabled: true,
      timezone: "America/New_York",
      schedule: {
        monday: { start: "09:00", end: "17:00", enabled: true },
        tuesday: { start: "09:00", end: "17:00", enabled: true },
        wednesday: { start: "09:00", end: "17:00", enabled: true },
        thursday: { start: "09:00", end: "17:00", enabled: true },
        friday: { start: "09:00", end: "17:00", enabled: true },
        saturday: { start: "10:00", end: "14:00", enabled: false },
        sunday: { start: "10:00", end: "14:00", enabled: false }
      }
    },
    offlineMessage: "We're currently offline. Please leave a message and we'll get back to you soon.",
    enableTypingIndicator: true,
    enableReadReceipts: true,
    maxSessionDuration: 30,
    enableFileUploads: true,
    allowedFileTypes: ["image/jpeg", "image/png", "application/pdf", "text/plain"],
    maxFileSize: 5
  }
};

// Context interface
interface ChatbotCustomizationContextType {
  settings: ChatbotSettings;
  updateChatViewSettings: (updates: Partial<ChatViewSettings>) => void;
  updateChatWindowSettings: (updates: Partial<ChatWindowSettings>) => void;
  updateFormSettings: (updates: Partial<FormSettings>) => void;
  updateGeneralSettings: (updates: Partial<GeneralSettings>) => void;
  addFormField: (field: FormField) => void;
  updateFormField: (id: string, updates: Partial<FormField>) => void;
  removeFormField: (id: string) => void;
  reorderFormFields: (startIndex: number, endIndex: number) => void;
  saveAllSettings: () => void;
  resetToDefaults: () => void;
  hasUnsavedChanges: boolean;
}

// Create context
const ChatbotCustomizationContext = createContext<ChatbotCustomizationContextType | undefined>(
  undefined
);

// Provider component
export function ChatbotCustomizationProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ChatbotSettings>(() => {
    // Try to load from localStorage
    const saved = localStorage.getItem("chatbot-customization-settings");
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });
  
  const [lastSavedSettings, setLastSavedSettings] = useState<ChatbotSettings>(settings);
  
  // Check if there are unsaved changes
  const hasUnsavedChanges = JSON.stringify(settings) !== JSON.stringify(lastSavedSettings);

  const updateChatViewSettings = (updates: Partial<ChatViewSettings>) => {
    setSettings(prev => ({
      ...prev,
      chatView: { ...prev.chatView, ...updates }
    }));
  };

  const updateChatWindowSettings = (updates: Partial<ChatWindowSettings>) => {
    setSettings(prev => ({
      ...prev,
      chatWindow: { ...prev.chatWindow, ...updates }
    }));
  };

  const updateFormSettings = (updates: Partial<FormSettings>) => {
    setSettings(prev => ({
      ...prev,
      form: { ...prev.form, ...updates }
    }));
  };

  const updateGeneralSettings = (updates: Partial<GeneralSettings>) => {
    setSettings(prev => ({
      ...prev,
      general: { ...prev.general, ...updates }
    }));
  };

  const addFormField = (field: FormField) => {
    setSettings(prev => ({
      ...prev,
      form: {
        ...prev.form,
        formFields: [...prev.form.formFields, field]
      }
    }));
  };

  const updateFormField = (id: string, updates: Partial<FormField>) => {
    setSettings(prev => ({
      ...prev,
      form: {
        ...prev.form,
        formFields: prev.form.formFields.map(field =>
          field.id === id ? { ...field, ...updates } : field
        )
      }
    }));
  };

  const removeFormField = (id: string) => {
    setSettings(prev => ({
      ...prev,
      form: {
        ...prev.form,
        formFields: prev.form.formFields.filter(field => field.id !== id)
      }
    }));
  };

  const reorderFormFields = (startIndex: number, endIndex: number) => {
    setSettings(prev => {
      const newFields = [...prev.form.formFields];
      const [removed] = newFields.splice(startIndex, 1);
      newFields.splice(endIndex, 0, removed);
      
      return {
        ...prev,
        form: {
          ...prev.form,
          formFields: newFields
        }
      };
    });
  };

  const saveAllSettings = () => {
    localStorage.setItem("chatbot-customization-settings", JSON.stringify(settings));
    setLastSavedSettings(settings);
    console.log("All chatbot settings saved:", settings);
  };

  const resetToDefaults = () => {
    setSettings(DEFAULT_SETTINGS);
    localStorage.removeItem("chatbot-customization-settings");
    setLastSavedSettings(DEFAULT_SETTINGS);
  };

  const value: ChatbotCustomizationContextType = {
    settings,
    updateChatViewSettings,
    updateChatWindowSettings,
    updateFormSettings,
    updateGeneralSettings,
    addFormField,
    updateFormField,
    removeFormField,
    reorderFormFields,
    saveAllSettings,
    resetToDefaults,
    hasUnsavedChanges
  };

  return (
    <ChatbotCustomizationContext.Provider value={value}>
      {children}
    </ChatbotCustomizationContext.Provider>
  );
}

// Hook to use the context
export function useChatbotCustomization() {
  const context = useContext(ChatbotCustomizationContext);
  if (context === undefined) {
    throw new Error(
      "useChatbotCustomization must be used within a ChatbotCustomizationProvider"
    );
  }
  return context;
}
