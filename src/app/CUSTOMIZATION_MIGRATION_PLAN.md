# Customization Components Migration Plan

## Overview
Moving all customization-related components from `/components/` to `/components/customization/`

## Files to Migrate

### ✅ Already Created in `/components/customization/`:
1. ChatBubbleTab.tsx - DONE
2. ChatWindowTab.tsx - DONE
3. ColorControl.tsx - DONE
4. SimpleColorPicker.tsx - DONE
5. CustomizePage.tsx - DONE
6. README.md - DONE

### ⏳ Still Need to Create:
7. ChatbotCustomizationContext.tsx
8. ChatbotPreview.tsx
9. CustomizeFormTab.tsx
10. GeneralTab.tsx
11. LabelsTab.tsx
12. QuickRepliesTab.tsx

## Import Path Changes

### Within Customization Components
Change all UI component imports from:
```typescript
import { Component } from './ui/component'
```
To:
```typescript
import { Component } from '../ui/component'
```

Change all shared component imports from:
```typescript
import Component from './Component'
```
To:
```typescript
import Component from '../Component'
```

### In App.tsx
Change:
```typescript
import CustomizePage from "./components/CustomizePage";
```
To:
```typescript
import CustomizePage from "./components/customization/CustomizePage";
```

## Files to Delete After Migration
Once all components are working from the new location:
- /components/ChatBubbleTab.tsx
- /components/ChatWindowTab.tsx
- /components/ColorControl.tsx
- /components/SimpleColorPicker.tsx
- /components/CustomizeFormTab.tsx
- /components/GeneralTab.tsx
- /components/ChatbotCustomizationContext.tsx
- /components/ChatbotPreview.tsx
- /components/LabelsTab.tsx
- /components/QuickRepliesTab.tsx
- /components/CustomizePage.tsx

## Next Steps
1. Create remaining 6 component files in /components/customization/
2. Update App.tsx import
3. Test that customization page loads correctly
4. Delete old files from /components/
