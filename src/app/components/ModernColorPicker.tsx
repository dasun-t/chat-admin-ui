import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { X } from 'lucide-react';

interface ModernColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  onClose: () => void;
}

export default function ModernColorPicker({ color, onChange, onClose }: ModernColorPickerProps) {
  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(100);
  const [lightness, setLightness] = useState(50);
  const [hexValue, setHexValue] = useState(color);

  // Convert hex to HSL
  const hexToHsl = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
  };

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

  // Initialize HSL values from hex
  useEffect(() => {
    if (color && color.startsWith('#') && color.length === 7) {
      const [h, s, l] = hexToHsl(color);
      setHue(h);
      setSaturation(s);
      setLightness(l);
      setHexValue(color);
    }
  }, [color]);

  // Update hex when HSL changes
  useEffect(() => {
    const newHex = hslToHex(hue, saturation, lightness);
    setHexValue(newHex);
    onChange(newHex);
  }, [hue, saturation, lightness, onChange]);

  const handleHexChange = (value: string) => {
    setHexValue(value);
    if (value.startsWith('#') && value.length === 7) {
      const [h, s, l] = hexToHsl(value);
      setHue(h);
      setSaturation(s);
      setLightness(l);
      onChange(value);
    }
  };

  const presetColors = [
    '#006489', '#0080aa', '#004d6b', '#10b981', '#f59e0b',
    '#ef4444', '#8b5cf6', '#ec4899', '#6b7280', '#1f2937'
  ];

  return (
    <Card className="w-80 shadow-lg border-border">
      <CardContent className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-brand-neutral-dark">Color Picker</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Color Preview */}
        <div className="space-y-3">
          <div
            className="w-full h-20 rounded-lg border-2 border-border"
            style={{ backgroundColor: hexValue }}
          />
          
          {/* Hex Input */}
          <div className="space-y-2">
            <label className="text-sm text-brand-neutral-dark">Hex Color</label>
            <Input
              value={hexValue}
              onChange={(e) => handleHexChange(e.target.value)}
              className="font-mono"
              placeholder="#006489"
            />
          </div>
        </div>

        {/* HSL Sliders */}
        <div className="space-y-4">
          {/* Hue */}
          <div className="space-y-2">
            <label className="text-sm text-brand-neutral-dark">Hue: {hue}°</label>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="360"
                value={hue}
                onChange={(e) => setHue(parseInt(e.target.value))}
                className="w-full h-4 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, 
                    hsl(0, 100%, 50%), hsl(60, 100%, 50%), hsl(120, 100%, 50%), 
                    hsl(180, 100%, 50%), hsl(240, 100%, 50%), hsl(300, 100%, 50%), 
                    hsl(360, 100%, 50%))`
                }}
              />
            </div>
          </div>

          {/* Saturation */}
          <div className="space-y-2">
            <label className="text-sm text-brand-neutral-dark">Saturation: {saturation}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={saturation}
              onChange={(e) => setSaturation(parseInt(e.target.value))}
              className="w-full h-4 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, 
                  hsl(${hue}, 0%, ${lightness}%), 
                  hsl(${hue}, 100%, ${lightness}%))`
              }}
            />
          </div>

          {/* Lightness */}
          <div className="space-y-2">
            <label className="text-sm text-brand-neutral-dark">Lightness: {lightness}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={lightness}
              onChange={(e) => setLightness(parseInt(e.target.value))}
              className="w-full h-4 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, 
                  hsl(${hue}, ${saturation}%, 0%), 
                  hsl(${hue}, ${saturation}%, 50%), 
                  hsl(${hue}, ${saturation}%, 100%))`
              }}
            />
          </div>
        </div>

        {/* Preset Colors */}
        <div className="space-y-2">
          <label className="text-sm text-brand-neutral-dark">Preset Colors</label>
          <div className="grid grid-cols-5 gap-2">
            {presetColors.map((presetColor) => (
              <button
                key={presetColor}
                className="w-10 h-10 rounded-lg border-2 border-border hover:scale-110 transition-transform"
                style={{ backgroundColor: presetColor }}
                onClick={() => handleHexChange(presetColor)}
              />
            ))}
          </div>
        </div>

        {/* RGB Values */}
        <div className="text-xs text-brand-neutral space-y-1">
          <div>RGB: {Math.round(parseInt(hexValue.slice(1, 3), 16))}, {Math.round(parseInt(hexValue.slice(3, 5), 16))}, {Math.round(parseInt(hexValue.slice(5, 7), 16))}</div>
          <div>HSL: {hue}°, {saturation}%, {lightness}%</div>
        </div>
      </CardContent>
    </Card>
  );
}