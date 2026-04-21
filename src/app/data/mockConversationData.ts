import { ChatConversationsByConsumer, ChatMessage, ChatMessageSession } from "@/layouts/Conversations";

// Mock conversation data with all message variants for PDF testing
export const mockConversationForPDF: ChatConversationsByConsumer = {
  consumerId: "MOCK_USER_12345",
  read: true,
  currentSession: {
    enterprise_id: "ENT001",
    consumer_id: "MOCK_USER_12345",
    message_sessionId: "SESSION_001",
    persona_id: "PERSONA_001",
    role: "user",
    content: "Hello, I need help with my order",
    created_on: new Date("2025-11-13T10:00:00Z"),
    total_messages: "15",
    first_name: "John",
    mobile_number: "+1234567890",
    label_ids: ["urgent"],
    last_chat_type: "text",
    last_chat_channel: "whatsapp",
    session_status: "active",
    content_type: "TEXT"
  } as ChatMessage,
  history: [
    {
      messages: [
        // 1. User text message
        {
          messageId: "msg_001",
          external_message_id: "ext_msg_001",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "user",
          content: "Hi! I'm interested in your premium subscription plan. Can you tell me more about it?",
          content_type: "TEXT",
          created_on: new Date("2025-10-13T23:33:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        // 2. Bot/Assistant response
        {
          messageId: "msg_002",
          external_message_id: "ext_msg_002",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "assistant",
          content: "Hello! I'd be happy to help you with our premium subscription plan.\n\nOur premium plan includes:\n- Unlimited access to all features\n- Priority customer support\n- Advanced analytics dashboard\n- Custom integrations\n\nWould you like to know more about any specific feature?",
          content_type: "TEXT",
          created_on: new Date("2025-10-13T23:34:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        // 3. User follow-up
        {
          messageId: "msg_003",
          external_message_id: "ext_msg_003",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "user",
          content: "Yes, what about the pricing? And do you offer any trial period?",
          content_type: "TEXT",
          created_on: new Date("2025-10-13T23:35:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        // 4. Agent takes over the conversation
        {
          messageId: "msg_004",
          external_message_id: "ext_msg_004",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "agent",
          content: "Hi! I'm taking over from the bot. Let me give you detailed pricing information.\n\nOur premium plan is $99/month, and yes, we offer a 14-day free trial with full access to all features. No credit card required to start the trial!",
          content_type: "TEXT",
          created_on: new Date("2025-10-13T23:36:00Z"),
          persona_name: "SupportBot",
          session_status: "active",
          agent_id: "dasun.r@hsenidmobile.com",
          agent_display_name: "Dasun Rathnayake"
        } as ChatMessageSession,

        // 5. Reply message - User replies to agent's pricing info
        {
          messageId: "msg_005",
          external_message_id: "ext_msg_005",
          replied_to_external_message_id: "ext_msg_004",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "user",
          content: "That sounds great! How do I start the free trial?",
          content_type: "TEXT",
          created_on: new Date("2025-10-13T23:37:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        // 6. Agent reply with external link
        {
          messageId: "msg_006",
          external_message_id: "ext_msg_006",
          replied_to_external_message_id: "ext_msg_005",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "agent",
          content: "You can start your trial here: https://example.com/premium-trial\n\nJust click the link and follow the simple signup process. It takes less than 2 minutes!",
          content_type: "TEXT",
          created_on: new Date("2025-10-13T23:38:00Z"),
          persona_name: "SupportBot",
          session_status: "active",
          agent_id: "sarah.m@hsenidmobile.com",
          agent_display_name: "Sarah Mitchell"
        } as ChatMessageSession,

        // 7. Template Message
        {
          messageId: "msg_007",
          external_message_id: "ext_msg_007",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "assistant",
          content: JSON.stringify({
            header: {
              type: "TEXT",
              text: "Special Offer for You!"
            },
            body: "As a valued customer, we're offering you an exclusive 20% discount on your first month of premium subscription. This offer is valid for the next 48 hours only!",
            footer: "Terms and conditions apply",
            buttons: [
              {
                type: "URL",
                text: "Claim Discount",
                url: "https://example.com/claim-discount"
              },
              {
                type: "PHONE_NUMBER",
                text: "Call Support",
                phoneNumber: "+1-800-SUPPORT"
              },
              {
                type: "QUICK_REPLY",
                text: "Maybe Later"
              }
            ]
          }),
          content_type: "TEMPLATE_MESSAGE",
          created_on: new Date("2025-10-13T23:40:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        // 8. Image Media Message
        {
          messageId: "msg_008",
          external_message_id: "ext_msg_008",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "agent",
          content: JSON.stringify([{
            type: "RICH_CONTENT",
            image: "uploads/product-dashboard-screenshot.png",
            caption: "Here's what the premium dashboard looks like!"
          }]),
          content_type: "JSON",
          created_on: new Date("2025-10-13T23:42:00Z"),
          persona_name: "SupportBot",
          session_status: "active",
          agent_id: "john.d@hsenidmobile.com",
          agent_display_name: "John Davis"
        } as ChatMessageSession,

        // 9. Video Media Message
        {
          messageId: "msg_009",
          external_message_id: "ext_msg_009",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "agent",
          content: JSON.stringify([{
            type: "RICH_CONTENT",
            video: "uploads/premium-features-demo.mp4",
            caption: "Quick 2-minute overview of premium features"
          }]),
          content_type: "JSON",
          created_on: new Date("2025-10-13T23:45:00Z"),
          persona_name: "SupportBot",
          session_status: "active",
          agent_id: "john.d@hsenidmobile.com",
          agent_display_name: "John Davis"
        } as ChatMessageSession,

        // 10. Document Media Message
        {
          messageId: "msg_010",
          external_message_id: "ext_msg_010",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "agent",
          content: JSON.stringify([{
            type: "RICH_CONTENT",
            document: "uploads/premium-plan-details.pdf",
            caption: "Detailed premium plan documentation"
          }]),
          content_type: "JSON",
          created_on: new Date("2025-10-13T23:47:00Z"),
          persona_name: "SupportBot",
          session_status: "active",
          agent_id: "sarah.m@hsenidmobile.com",
          agent_display_name: "Sarah Mitchell"
        } as ChatMessageSession,

        // 11. Audio Media Message
        {
          messageId: "msg_011",
          external_message_id: "ext_msg_011",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "user",
          content: JSON.stringify([{
            type: "RICH_CONTENT",
            audio: "uploads/voice-message-001.ogg"
          }]),
          content_type: "JSON",
          created_on: new Date("2025-10-13T23:50:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        // 12. Location Message
        {
          messageId: "msg_012",
          external_message_id: "ext_msg_012",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "user",
          content: "[6.9271, 79.8612]",
          content_type: "TEXT",
          created_on: new Date("2025-10-13T23:52:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        // 13. Long multi-paragraph message
        {
          messageId: "msg_013",
          external_message_id: "ext_msg_013",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_001",
          persona_id: "PERSONA_001",
          role: "assistant",
          content: "Thank you for your interest in our premium subscription!\n\nLet me provide you with a comprehensive overview of what you'll get:\n\n**Feature Set:**\nOur premium plan includes over 50+ advanced features designed to help you scale your business. You'll have access to real-time analytics, custom reporting tools, API integrations with popular platforms, and much more.\n\n**Support:**\nPremium subscribers get priority support with guaranteed response times. Our dedicated support team is available 24/7 via chat, email, and phone. You'll also get a dedicated account manager for personalized assistance.\n\n**Training & Resources:**\nWe provide comprehensive onboarding, video tutorials, live webinars, and access to our exclusive knowledge base with best practices and case studies.\n\n**Scalability:**\nAs your business grows, our platform grows with you. Premium plans include unlimited users, projects, and storage. No hidden fees or usage caps.\n\n**Security:**\nEnterprise-grade security with SOC 2 compliance, data encryption at rest and in transit, regular security audits, and advanced access controls.\n\nWould you like me to schedule a personalized demo to show you these features in action?",
          content_type: "TEXT",
          created_on: new Date("2025-10-13T23:55:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession
      ]
    },
    // Second session
    {
      messages: [
        {
          messageId: "msg_014",
          external_message_id: "ext_msg_014",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_002",
          persona_id: "PERSONA_001",
          role: "user",
          content: "I'm back! I've signed up for the trial and loving it so far!",
          content_type: "TEXT",
          created_on: new Date("2025-11-01T14:20:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        {
          messageId: "msg_015",
          external_message_id: "ext_msg_015",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_002",
          persona_id: "PERSONA_001",
          role: "assistant",
          content: "That's wonderful to hear! I'm so glad you're enjoying the premium features. Is there anything specific you'd like help with or any questions about the platform?",
          content_type: "TEXT",
          created_on: new Date("2025-11-01T14:21:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        {
          messageId: "msg_016",
          external_message_id: "ext_msg_016",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_002",
          persona_id: "PERSONA_001",
          role: "user",
          content: "Yes, I'm trying to set up custom integrations but not sure where to start.",
          content_type: "TEXT",
          created_on: new Date("2025-11-01T14:22:00Z"),
          persona_name: "SupportBot",
          session_status: "active"
        } as ChatMessageSession,

        // Agent helps with integration
        {
          messageId: "msg_017",
          external_message_id: "ext_msg_017",
          replied_to_external_message_id: "ext_msg_016",
          enterprise_id: "ENT001",
          consumer_id: "MOCK_USER_12345",
          session_id: "SESSION_HISTORY_002",
          persona_id: "PERSONA_001",
          role: "agent",
          content: "I can help you with that! Let me guide you through the integration setup.\n\nFirst, go to Settings > Integrations in your dashboard. From there, you can connect to over 100+ popular services. What platform are you looking to integrate with?",
          content_type: "TEXT",
          created_on: new Date("2025-11-01T14:23:00Z"),
          persona_name: "SupportBot",
          session_status: "active",
          agent_id: "tech.support@hsenidmobile.com",
          agent_display_name: "Technical Support Team"
        } as ChatMessageSession
      ]
    }
  ],
  currentMessages: [
    // Current active session
    {
      messageId: "msg_018",
      external_message_id: "ext_msg_018",
      enterprise_id: "ENT001",
      consumer_id: "MOCK_USER_12345",
      session_id: "SESSION_CURRENT",
      persona_id: "PERSONA_001",
      role: "user",
      content: "Hello, I need help with my order #12345",
      content_type: "TEXT",
      created_on: new Date("2025-11-13T15:30:00Z"),
      persona_name: "SupportBot",
      session_status: "active"
    } as ChatMessageSession,

    {
      messageId: "msg_019",
      external_message_id: "ext_msg_019",
      enterprise_id: "ENT001",
      consumer_id: "MOCK_USER_12345",
      session_id: "SESSION_CURRENT",
      persona_id: "PERSONA_001",
      role: "assistant",
      content: "Hello! I'd be happy to help you with your order. Let me pull up the details for order #12345.",
      content_type: "TEXT",
      created_on: new Date("2025-11-13T15:31:00Z"),
      persona_name: "SupportBot",
      session_status: "active"
    } as ChatMessageSession,

    {
      messageId: "msg_020",
      external_message_id: "ext_msg_020",
      enterprise_id: "ENT001",
      consumer_id: "MOCK_USER_12345",
      session_id: "SESSION_CURRENT",
      persona_id: "PERSONA_001",
      role: "agent",
      content: "I've reviewed your order. It's currently being processed and will ship within 24 hours. You'll receive a tracking number via email once it ships.",
      content_type: "TEXT",
      created_on: new Date("2025-11-13T15:32:00Z"),
      persona_name: "SupportBot",
      session_status: "active",
      agent_id: "orders.team@hsenidmobile.com",
      agent_display_name: "Orders Department"
    } as ChatMessageSession,

    // Reply to agent's message
    {
      messageId: "msg_021",
      external_message_id: "ext_msg_021",
      replied_to_external_message_id: "ext_msg_020",
      enterprise_id: "ENT001",
      consumer_id: "MOCK_USER_12345",
      session_id: "SESSION_CURRENT",
      persona_id: "PERSONA_001",
      role: "user",
      content: "Perfect! Thank you so much for the quick response!",
      content_type: "TEXT",
      created_on: new Date("2025-11-13T15:33:00Z"),
      persona_name: "SupportBot",
      session_status: "active"
    } as ChatMessageSession
  ]
};
