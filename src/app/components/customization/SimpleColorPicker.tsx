import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { X } from 'lucide-react';

interface SimpleColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  onClose: () => void;
}

export default function SimpleColorPicker({ color, onChange, onClose }: SimpleColorPickerProps) {
  const [selectedColor, setSelectedColor] = useState(color);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliderRef = useRef<HTMLCanvasElement>(null);
  const [hue, setHue] = useState(200);
  const [saturation, setSaturation] = useState(100);
  const [lightness, setLightness] = useState(40);

  // Preset colors
  const presetColors = [
    '#006489', '#0080aa', '#004d6b', '#10b981', '#f59e0b',
    '#ef4444', '#8b5cf6', '#ec4899', '#6b7280', '#1f2937',
    '#3b82f6', '#06b6d4', '#84cc16', '#eab308', '#f97316',
    '#f43f5e', '#a855f7', '#64748b', '#374151', '#111827'
  ];

  // Convert HSL to hex
  const hslToHex = (h: number, s: number, l: number) => {
    h /= 360;
    s /= 100;
    l /= 100;

    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const r = hue2rgb(p, q, h + 1/3);
    const g = hue2rgb(p, q, h);
    const b = hue2rgb(p, q, h - 1/3);

    const toHex = (c: number) => {
      const hex = Math.round(c * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  // Draw color picker canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Create gradient for saturation and lightness
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        const s = (x / width) * 100;
        const l = ((height - y) / height) * 100;
        const hexColor = hslToHex(hue, s, l);
        
        ctx.fillStyle = hexColor;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }, [hue]);

  // Draw hue slider
  useEffect(() => {
    const canvas = sliderRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Create hue gradient
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    for (let i = 0; i <= 360; i += 30) {
      gradient.addColorStop(i / 360, `hsl(${i}, 100%, 50%)`);
    }

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const s = (x / canvas.width) * 100;
    const l = ((canvas.height - y) / canvas.height) * 100;

    setSaturation(s);
    setLightness(l);
    
    const newColor = hslToHex(hue, s, l);
    setSelectedColor(newColor);
    onChange(newColor);
  };

  const handleSliderClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = sliderRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const newHue = (x / canvas.width) * 360;

    setHue(newHue);
    
    const newColor = hslToHex(newHue, saturation, lightness);
    setSelectedColor(newColor);
    onChange(newColor);
  };

  const handlePresetClick = (presetColor: string) => {
    setSelectedColor(presetColor);
    onChange(presetColor);
  };

  return (
    <Card className="w-80 shadow-lg border-border bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base text-brand-neutral-dark">Choose Color</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Color Preview */}
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-lg border-2 border-border shadow-sm"
            style={{ backgroundColor: selectedColor }}
          />
          <div className="flex-1">
            <div className="text-sm text-brand-neutral-dark font-medium">Selected Color</div>
            <div className="text-xs text-brand-neutral font-mono">{selectedColor}</div>
          </div>
        </div>

        {/* Main Color Picker */}
        <div className="space-y-3">
          <canvas
            ref={canvasRef}
            width={280}
            height={160}
            className="w-full h-40 rounded-lg border border-border cursor-crosshair"
            onClick={handleCanvasClick}
          />
          
          {/* Hue Slider */}
          <canvas
            ref={sliderRef}
            width={280}
            height={20}
            className="w-full h-5 rounded cursor-pointer border border-border"
            onClick={handleSliderClick}
          />
        </div>

        {/* Preset Colors */}
        <div className="space-y-2">
          <div className="text-sm text-brand-neutral-dark font-medium">Quick Colors</div>
          <div className="grid grid-cols-10 gap-2">
            {presetColors.map((presetColor) => (
              <button
                key={presetColor}
                className="w-6 h-6 rounded border border-border hover:scale-110 transition-transform shadow-sm"
                style={{ backgroundColor: presetColor }}
                onClick={() => handlePresetClick(presetColor)}
                title={presetColor}
              />
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" className="bg-brand-primary hover:bg-brand-primary-dark text-white">
            Apply
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
