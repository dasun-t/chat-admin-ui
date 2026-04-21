import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Upload, Image, Palette } from 'lucide-react';
import SimpleColorPicker from './SimpleColorPicker';
import ModernFileUpload from '../ModernFileUpload';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useChatbotCustomization } from './ChatbotCustomizationContext';

export default function ChatBubbleTab() {
  const { settings, updateChatWindowSettings, updateChatViewSettings } = useChatbotCustomization();
  const [logo, setLogo] = useState<File | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const animationOptions = [
    { value: 'zoom', label: 'Zoom Effect' },
    { value: 'pulse', label: 'Pulse' },
    { value: 'pulse2', label: 'Pulse 2' },
    { value: 'vibrate', label: 'Vibrate' },
    { value: 'spin', label: 'Spin' },
    { value: 'bounce', label: 'Bounce' },
    { value: 'none', label: 'No Animation' }
  ];

  const handleLogoUpload = (file: File) => {
    setLogo(file);
  };

  const handleColorChange = (color: string) => {
    updateChatViewSettings({ primaryColor: color });
  };

  return (
    <div className="space-y-1">
      {/* Enable Chat Pop Up */}
      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label className="text-brand-neutral-dark text-base">Enable Chat Pop Up</Label>
              <p className="text-sm text-brand-neutral mt-1">
                Show or hide the chat bubble on your website
              </p>
            </div>
            <Switch
              checked={settings.chatWindow.autoOpen}
              onCheckedChange={(checked) => updateChatWindowSettings({ autoOpen: checked })}
              className="data-[state=checked]:bg-brand-primary"
            />
          </div>
        </CardContent>
      </Card>

      {/* Chat Bot Position */}
      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label className="text-brand-neutral-dark text-base">Chat Bot Position</Label>
              <p className="text-sm text-brand-neutral mt-1">
                Choose where the chat bubble appears on your website
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={settings.chatWindow.position === 'bottom-left' ? 'default' : 'outline'}
                size="sm"
                onClick={() => updateChatWindowSettings({ position: 'bottom-left' })}
                className={settings.chatWindow.position === 'bottom-left' ? 'bg-brand-primary text-white' : 'border-border'}
              >
                Left
              </Button>
              <Button
                variant={settings.chatWindow.position === 'bottom-right' ? 'default' : 'outline'}
                size="sm"
                onClick={() => updateChatWindowSettings({ position: 'bottom-right' })}
                className={settings.chatWindow.position === 'bottom-right' ? 'bg-brand-primary text-white' : 'border-border'}
              >
                Right
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chat Bot Logo */}
      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <Label className="text-brand-neutral-dark text-base">Chat Bot Logo</Label>
              <p className="text-sm text-brand-neutral mt-1">
                Upload a custom logo for your chat bubble (PNG, JPG, SVG)
              </p>
              {/* Default Logo Preview */}
              {!logo && !settings.chatView.avatarUrl && (
                <div className="mt-4 flex items-center gap-3 p-3 bg-brand-secondary/30 rounded-lg border border-border/50">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1684369175833-4b445ad6bfb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGF0Ym90JTIwcm9ib3QlMjBhdmF0YXIlMjBsb2dvfGVufDF8fHx8MTc1ODQ1NjU4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Default Chatbot Logo"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-brand-neutral-dark">Default Logo</p>
                    <p className="text-xs text-brand-neutral">Currently using system default</p>
                  </div>
                </div>
              )}
            </div>
            <div className="w-80">
              <ModernFileUpload
                onFileSelect={handleLogoUpload}
                acceptedTypes={['image/png', 'image/jpeg', 'image/svg+xml']}
                maxSize={5}
                currentFile={logo}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chat Bubble Theme Color */}
      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label className="text-brand-neutral-dark text-base">Chat Bubble Theme Color</Label>
              <p className="text-sm text-brand-neutral mt-1">
                Choose the main color for your chat bubble
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-lg border-2 border-border cursor-pointer hover:scale-105 transition-transform shadow-sm"
                style={{ backgroundColor: settings.chatView.primaryColor }}
                onClick={() => setShowColorPicker(!showColorPicker)}
              />
              <Button
                variant="outline"
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="flex items-center gap-2 border-border"
              >
                <Palette className="w-4 h-4" />
                Pick Color
              </Button>
            </div>
          </div>
          
          {showColorPicker && (
            <div className="mt-6 flex justify-end">
              <SimpleColorPicker
                color={settings.chatView.primaryColor}
                onChange={handleColorChange}
                onClose={() => setShowColorPicker(false)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Show/Hide Avatar */}
      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label className="text-brand-neutral-dark text-base">Show Avatar</Label>
              <p className="text-sm text-brand-neutral mt-1">
                Display avatar in chat interface
              </p>
            </div>
            <Switch
              checked={settings.chatView.showAvatar}
              onCheckedChange={(checked) => updateChatViewSettings({ showAvatar: checked })}
              className="data-[state=checked]:bg-brand-primary"
            />
          </div>
        </CardContent>
      </Card>

      {/* Window Size */}
      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label className="text-brand-neutral-dark text-base">Chat Window Size</Label>
              <p className="text-sm text-brand-neutral mt-1">
                Choose the size of the chat window
              </p>
            </div>
            <div className="w-64">
              <Select 
                value={settings.chatWindow.size} 
                onValueChange={(value: "small" | "medium" | "large") => updateChatWindowSettings({ size: value })}
              >
                <SelectTrigger className="border-border">
                  <SelectValue placeholder="Select Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
