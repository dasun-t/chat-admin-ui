import React from 'react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Palette } from 'lucide-react';
import SimpleColorPicker from './SimpleColorPicker';
import { Card, CardContent } from '../ui/card';

interface ColorControlProps {
  label: string;
  description: string;
  color: string;
  onChange: (color: string) => void;
  showPicker: boolean;
  setShowPicker: (show: boolean) => void;
  icon?: React.ReactNode;
}

export default function ColorControl({
  label,
  description,
  color,
  onChange,
  showPicker,
  setShowPicker,
  icon
}: ColorControlProps) {
  return (
    <Card className="border-border/70 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1 flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-secondary rounded-lg flex items-center justify-center">
              {icon}
            </div>
            <div>
              <Label className="text-brand-neutral-dark text-base">{label}</Label>
              <p className="text-sm text-brand-neutral mt-1">{description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-lg border-2 border-border cursor-pointer hover:scale-105 transition-transform shadow-sm"
              style={{ backgroundColor: color }}
              onClick={() => setShowPicker(!showPicker)}
            />
            <Button
              variant="outline"
              onClick={() => setShowPicker(!showPicker)}
              className="flex items-center gap-2 border-border"
            >
              <Palette className="w-4 h-4" />
              Pick Color
            </Button>
          </div>
        </div>
        
        {showPicker && (
          <div className="mt-6 flex justify-end">
            <SimpleColorPicker
              color={color}
              onChange={onChange}
              onClose={() => setShowPicker(false)}
            />
          </div>
        )}
      </CardContent>
    </Card>

  );
}
