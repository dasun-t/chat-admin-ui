import { Template } from "./CreateCampaignPage";

export const templates: Template[] = [
  {
    id: "welcome_template",
    name: "Welcome Message",
    category: "marketing",
    type: "text",
    language: "English",
    preview:
      "Welcome to {{company_name}}! We're excited to have you join us. Get started with {{offer_details}}.",
    parameters: ["company_name", "offer_details"],
    header: {
      type: "text",
      content: "Welcome! 🎉",
    },
    body: "Welcome to {{company_name}}! We're excited to have you join us. Get started with {{offer_details}}.",
    footer: "Thank you for choosing us!",
    buttons: [
      {
        type: "url",
        text: "Get Started",
        url: "https://example.com/start",
      },
      {
        type: "phone",
        text: "Call Us",
        phone: "+1234567890",
      },
      { type: "quick_reply", text: "Learn More" },
    ],
  },
  {
    id: "promotion_template",
    name: "Summer Sale",
    category: "marketing",
    type: "image",
    language: "English",
    preview:
      "🌞 Summer Sale Alert! Get {{discount}}% off on all products. Valid until {{expiry_date}}. Shop now!",
    parameters: ["discount", "expiry_date"],
    header: {
      type: "image",
    },
    body: "🌞 Summer Sale Alert! Get {{discount}}% off on all products. Valid until {{expiry_date}}. Shop now!",
    footer: "Limited time offer",
    buttons: [
      {
        type: "url",
        text: "Shop Now",
        url: "https://example.com/shop",
      },
      {
        type: "url",
        text: "View Catalog",
        url: "https://example.com/catalog",
      },
      { type: "quick_reply", text: "Remind Me Later" },
      { type: "quick_reply", text: "Not Interested" },
      {
        type: "phone",
        text: "Call Support",
        phone: "+1234567890",
      },
    ],
  },
  {
    id: "reminder_template",
    name: "Cart Reminder",
    category: "transactional",
    type: "text",
    language: "English",
    preview:
      "Hi {{customer_name}}, you left {{item_count}} items in your cart. Complete your purchase now and save {{discount}}%!",
    parameters: ["customer_name", "item_count", "discount"],
    body: "Hi {{customer_name}}, you left {{item_count}} items in your cart. Complete your purchase now and save {{discount}}%!",
    buttons: [
      {
        type: "url",
        text: "Complete Purchase",
        url: "https://example.com/cart",
      },
      { type: "quick_reply", text: "Save for Later" },
    ],
  },
  {
    id: "video_template",
    name: "Product Demo",
    category: "marketing",
    type: "video",
    language: "English",
    preview:
      "Check out our latest {{product_name}} in action! Watch the demo and get {{discount}}% off your first purchase.",
    parameters: ["product_name", "discount"],
    header: {
      type: "video",
    },
    body: "Check out our latest {{product_name}} in action! Watch the demo and get {{discount}}% off your first purchase.",
    buttons: [
      {
        type: "url",
        text: "Buy Now",
        url: "https://example.com/buy",
      },
      {
        type: "url",
        text: "Learn More",
        url: "https://example.com/learn",
      },
      { type: "quick_reply", text: "Show Similar Products" },
    ],
  },
  {
    id: "support_template",
    name: "Customer Support",
    category: "support",
    type: "text",
    language: "Spanish",
    preview:
      "Hola {{customer_name}}, hemos recibido tu consulta. Te responderemos en {{response_time}}.",
    parameters: ["customer_name", "response_time"],
    body: "Hola {{customer_name}}, hemos recibido tu consulta. Te responderemos en {{response_time}}.",
    buttons: [
      { type: "quick_reply", text: "Hablar con Agente" },
      {
        type: "phone",
        text: "Llamar Ahora",
        phone: "+1234567890",
      },
    ],
  },
  {
    id: "notification_template",
    name: "Order Update",
    category: "notification",
    type: "text",
    language: "English",
    preview:
      "Your order {{order_id}} has been {{status}}. Track your package: {{tracking_link}}",
    parameters: ["order_id", "status", "tracking_link"],
    body: "Your order {{order_id}} has been {{status}}. Track your package: {{tracking_link}}",
    buttons: [
      {
        type: "url",
        text: "Track Package",
        url: "{{tracking_link}}",
      },
      { type: "quick_reply", text: "Contact Support" },
    ],
  },
];