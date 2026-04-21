# Empty State Components - Redesigned

Modern, elegant empty state components for permission restrictions and feature unavailability scenarios.

## Components

### 1. PermissionNotAvailable
**Location:** `/components/PermissionNotAvailable.tsx`

A beautiful empty state for when users don't have permission to access a feature.

#### Features:
- ✨ Smooth Motion animations with spring physics
- 🎨 Animated glow effects on the icon
- 🌙 Full dark mode support via CSS variables
- 📱 Fully responsive design
- 🔴 Destructive color scheme to indicate restriction
- 💡 Contextual help section with explanation
- 🔘 Dual CTAs: "Go Back" and "Contact Support"

#### Usage:
```tsx
import PermissionNotAvailable from "./components/PermissionNotAvailable";

// Basic usage
<PermissionNotAvailable />

// With custom props
<PermissionNotAvailable
  feature="Conversation Analytics"
  onBack={() => navigate("/dashboard")}
  onContactSupport={() => openSupportDialog()}
/>
```

#### Props:
- `feature?: string` - Name of the feature (default: "this feature")
- `onBack?: () => void` - Callback for the "Go Back" button
- `onContactSupport?: () => void` - Callback for the "Contact Support" button

---

### 2. ChatHistoryNotEnabled
**Location:** `/components/ChatHistoryNotEnabled.tsx`

An engaging empty state for when the conversation history feature isn't enabled, encouraging users to contact sales.

#### Features:
- ✨ Smooth Motion animations throughout
- 🎯 Feature benefits grid with 4 value propositions
- 🏷️ Attention-grabbing "Feature Activation Required" badge
- ⏱️ Response time indicator to set expectations
- 📧 Direct mailto link or custom callback
- 📱 Mobile-responsive layout
- 🎨 Uses brand colors (#006489 primary)

#### Usage:
```tsx
import ChatHistoryNotEnabled from "./components/ChatHistoryNotEnabled";

// Basic usage
<ChatHistoryNotEnabled />

// With custom props
<ChatHistoryNotEnabled
  salesAdminEmail="sales@company.com"
  onContactSales={() => openContactDialog()}
/>
```

#### Props:
- `salesAdminEmail?: string` - Email address for sales team (default: from env variable)
- `onContactSales?: () => void` - Callback for the "Contact Sales" button

---

## Design Principles

### PermissionNotAvailable
1. **Clear visual hierarchy** - Shield icon immediately conveys restriction
2. **Destructive color scheme** - Red/destructive colors indicate permission denial
3. **Contextual help** - Info card explains why users are seeing this message
4. **Action-oriented** - Two clear CTAs for next steps

### ChatHistoryNotEnabled
1. **Page header** - Maintains navigation context within the app
2. **Value proposition** - 4-grid feature benefits show what users are missing
3. **Sales conversion** - Prominent CTA drives users to contact sales
4. **Expectation setting** - Response time indicator builds trust

---

## Showcase

### Access the Showcase
The components are available in the main Components Showcase:

1. Navigate to the Components page in the app
2. Select the **"Empty States"** tab
3. Toggle between the two components
4. Switch between "Preview" and "Usage" tabs

Or run the standalone demo:
```tsx
import EmptyStatesDemo from "./pages/empty-states-demo";
```

### Showcase Features:
- 👀 Live preview of both components
- 💻 Copy-paste ready code examples
- 🔄 Switch between components easily
- 🎨 See components in your current theme (light/dark)
- 📋 Feature highlights and design principles

---

## Technical Details

### Dependencies:
- `motion/react` - For animations
- `lucide-react` - For icons
- Tailwind CSS v4 - For styling
- CSS variables - For theming

### Animations:
All animations use Motion's spring physics for natural, bouncy effects:
- Initial fade in with upward slide
- Icon scale animation with spring bounce
- Glow pulse animation (infinite loop)
- Icon rotation animation (subtle, infinite)
- Hover interactions on buttons

### Color System:
Uses the app's comprehensive CSS variable system:
- `--brand-primary` (#006489 in light mode, cyan in dark mode)
- `--brand-accent` (green accent color)
- `--destructive` (red for errors/restrictions)
- `--muted-foreground` (secondary text)
- All colors automatically adapt to dark mode

### Responsive Breakpoints:
- Mobile: Single column layouts
- Tablet: 2-column grids where appropriate
- Desktop: Maximum width containers for optimal reading

---

## Migration from Old Components

### Old Permission Component
**Before:**
```tsx
<div className="flex justify-center items-center h-dvh">
  <div className="text-center">
    <Image src={iconPaths.loadingLogo} alt="Persona" />
    <h4>Permission Not Available For User.</h4>
    <p>You do not have the required permissions...</p>
  </div>
</div>
```

**After:**
```tsx
<PermissionNotAvailable
  feature="this feature"
  onBack={() => navigate(-1)}
  onContactSupport={() => openSupport()}
/>
```

### Old Chat History Component
**Before:**
```tsx
<div className="h-screen flex flex-col">
  <div className="p-6">
    <h2>Conversations</h2>
    <p>Stay informed with all your chat interactions...</p>
  </div>
  <div className="flex justify-center items-center">
    <a href={`mailto:${salesAdminEmail}`}>
      <button>Contact</button>
    </a>
  </div>
</div>
```

**After:**
```tsx
<ChatHistoryNotEnabled
  salesAdminEmail="sales@company.com"
/>
```

---

## Future Enhancements

Potential improvements for future versions:
- [ ] Add optional illustration/image support
- [ ] Support for custom action buttons beyond the default ones
- [ ] Analytics integration to track conversion rates
- [ ] A/B testing variants for CTA text
- [ ] Animated character illustrations
- [ ] Video explainer integration option

---

## Questions or Issues?

If you have questions about these components or want to request modifications:
1. Check the showcase for live examples
2. Review the props documentation above
3. Look at the source code for implementation details
4. Contact the development team

---

Built with ❤️ following modern UX principles and the 60-30-10 color rule.
