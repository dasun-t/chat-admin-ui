import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { MessageCircle, User } from 'lucide-react';
import ColorControl from './ColorControl';
import { useChatbotCustomization } from './ChatbotCustomizationContext';

export default function ChatWindowTab() {
  const { settings, updateChatViewSettings } = useChatbotCustomization();
  
  const [showBotTextPicker, setShowBotTextPicker] = useState(false);
  const [showBotBgPicker, setShowBotBgPicker] = useState(false);
  const [showUserTextPicker, setShowUserTextPicker] = useState(false);
  const [showUserBgPicker, setShowUserBgPicker] = useState(false);

  // Get current values with fallbacks
  const botTextColor = settings.chatView.botTextColor || '#ffffff';
  const botBgColor = settings.chatView.botBgColor || '#006489';
  const userTextColor = settings.chatView.userTextColor || '#ffffff';
  const userBgColor = settings.chatView.userBgColor || '#22c55e';

  const setBotTextColor = (color: string) => {
    updateChatViewSettings({ botTextColor: color });
  };

  const setBotBgColor = (color: string) => {
    updateChatViewSettings({ botBgColor: color });
  };

  const setUserTextColor = (color: string) => {
    updateChatViewSettings({ userTextColor: color });
  };

  const setUserBgColor = (color: string) => {
    updateChatViewSettings({ userBgColor: color });
  };

  return (
    <div className="space-y-8">
      {/* Bot Message Colors */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-brand-primary rounded"></div>
            <h4 className="font-medium text-brand-neutral-dark">Chatbot Messages</h4>
          </div>
          
          <ColorControl
            label="Message Text Color"
            description="Color of the text in chatbot messages"
            color={botTextColor}
            onChange={setBotTextColor}
            showPicker={showBotTextPicker}
            setShowPicker={setShowBotTextPicker}
            icon={<MessageCircle className="w-5 h-5 text-brand-primary" />}
          />
          
          <ColorControl
            label="Message Background Color"
            description="Background color of chatbot message bubbles"
            color={botBgColor}
            onChange={setBotBgColor}
            showPicker={showBotBgPicker}
            setShowPicker={setShowBotBgPicker}
            icon={<MessageCircle className="w-5 h-5 text-brand-primary" />}
          />
        </div>

        {/* User Message Colors */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-brand-accent rounded"></div>
            <h4 className="font-medium text-brand-neutral-dark">User Messages</h4>
          </div>
          
          <ColorControl
            label="Message Text Color"
            description="Color of the text in user messages"
            color={userTextColor}
            onChange={setUserTextColor}
            showPicker={showUserTextPicker}
            setShowPicker={setShowUserTextPicker}
            icon={<User className="w-5 h-5 text-brand-accent" />}
          />
          
          <ColorControl
            label="Message Background Color"
            description="Background color of user message bubbles"
            color={userBgColor}
            onChange={setUserBgColor}
            showPicker={showUserBgPicker}
            setShowPicker={setShowUserBgPicker}
            icon={<User className="w-5 h-5 text-brand-accent" />}
          />
        </div>

    </div>
  );
}
