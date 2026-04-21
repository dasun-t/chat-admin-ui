# Customization Components

This directory contains all components related to the chatbot customization page.

## File Structure

### Main Components
- `CustomizePage.tsx` - Main customization page with tab navigation
- `ChatbotPreview.tsx` - Live preview component for chatbot appearance
- `ChatbotCustomizationContext.tsx` - Context provider for customization settings

### Tab Components
#### ChatBot Settings Tabs
- `ChatBubbleTab.tsx` - Configure chat bubble popup settings
- `ChatWindowTab.tsx` - Configure chat window colors and appearance  
- `CustomizeFormTab.tsx` - Manage form fields and customization
- `GeneralTab.tsx` - General settings like enterprise name, language, colors

#### Admin Settings Tabs
- `LabelsTab.tsx` - Manage chat labels for categorization
- `QuickRepliesTab.tsx` - Manage quick reply templates

### Shared Components
- `ColorControl.tsx` - Reusable color picker control component
- `SimpleColorPicker.tsx` - Color picker with HSL canvas and presets

## Import Paths

All components in this directory should use relative imports:
- For UI components: `import { Button } from '../ui/button'`
- For other shared components: `import Component from '../ComponentName'`
- For components within this directory: `import Component from './ComponentName'`
