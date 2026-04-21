import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import SimpleColorPicker from './SimpleColorPicker';

export default function GeneralTab() {
  const [settings, setSettings] = useState({
    enterpriseName: 'Mamaarth Customer Care',
    contactValidation: '^(\\+\\d{1,4}[\\s]?)?\\d{7,14}$',
    topBarColor: '#ffffff',
    topBarTextColor: '#26738f',
    language: 'english'
  });

  const [showTopBarColorPicker, setShowTopBarColorPicker] = useState(false);
  const [showTopBarTextColorPicker, setShowTopBarTextColorPicker] = useState(false);

  const handleSettingChange = (key: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const languages = [
    { value: 'english', label: 'English', flag: '🇺🇸' },
    { value: 'sinhala', label: 'Sinhala', flag: '🇱🇰' },
    { value: 'hebrew', label: 'Hebrew', flag: '🇮🇱' },
    { value: 'tamil', label: 'Tamil', flag: '🇮🇳' },
  ];

  const validateContactNumber = (regex: string) => {
    try {
      new RegExp(regex);
      return true;
    } catch (e) {
      return false;
    }
  };

  const isValidRegex = validateContactNumber(settings.contactValidation);

  return (
    <div className="space-y-6">
        <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 max-w-xs">
                <Label className="text-brand-neutral-dark">Enterprise Name</Label>
              </div>
              <div className="flex-1 max-w-md">
                <Input
                  value={settings.enterpriseName}
                  onChange={(e) => handleSettingChange('enterpriseName', e.target.value)}
                  className="border-border"
                  placeholder="Enter your enterprise name"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 max-w-xs">
                <Label className="text-brand-neutral-dark">Contact Number Validation</Label>
              </div>
              <div className="flex-1 max-w-md">
                <Input
                  value={settings.contactValidation}
                  onChange={(e) => handleSettingChange('contactValidation', e.target.value)}
                  className={`border-border font-mono ${!isValidRegex ? 'border-red-300 bg-red-50' : ''}`}
                  placeholder="Enter regex pattern"
                />
                {!isValidRegex && (
                  <p className="text-sm text-red-600 mt-1">Invalid regex pattern</p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-xs">
              <Label className="text-brand-neutral-dark">Sprout Chatbot TopBar Color</Label>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-lg border-2 border-border cursor-pointer hover:scale-105 transition-transform shadow-sm"
                  style={{ backgroundColor: settings.topBarColor }}
                  onClick={() => setShowTopBarColorPicker(!showTopBarColorPicker)}
                />
                <div className="w-20">
                  <Input
                    value={settings.topBarColor}
                    onChange={(e) => handleSettingChange('topBarColor', e.target.value)}
                    className="font-mono text-sm border-border"
                    placeholder="#ffffff"
                  />
                </div>
              </div>
            </div>
          </div>

          {showTopBarColorPicker && (
            <div className="flex justify-end">
              <SimpleColorPicker
                color={settings.topBarColor}
                onChange={(color) => handleSettingChange('topBarColor', color)}
                onClose={() => setShowTopBarColorPicker(false)}
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-xs">
              <Label className="text-brand-neutral-dark">Sprout Chatbot TopBar Text Color</Label>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-lg border-2 border-border cursor-pointer hover:scale-105 transition-transform shadow-sm"
                  style={{ backgroundColor: settings.topBarTextColor }}
                  onClick={() => setShowTopBarTextColorPicker(!showTopBarTextColorPicker)}
                />
                <div className="w-20">
                  <Input
                    value={settings.topBarTextColor}
                    onChange={(e) => handleSettingChange('topBarTextColor', e.target.value)}
                    className="font-mono text-sm border-border"
                    placeholder="#26738f"
                  />
                </div>
              </div>
            </div>
          </div>

          {showTopBarTextColorPicker && (
            <div className="flex justify-end">
              <SimpleColorPicker
                color={settings.topBarTextColor}
                onChange={(color) => handleSettingChange('topBarTextColor', color)}
                onClose={() => setShowTopBarTextColorPicker(false)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 max-w-xs">
                <Label className="text-brand-neutral-dark">Language</Label>
              </div>
              <div className="w-64">
                <Select 
                  value={settings.language} 
                  onValueChange={(value) => handleSettingChange('language', value)}
                >
                  <SelectTrigger className="border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{lang.flag}</span>
                          <span>{lang.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
