# Inquiry Components

This directory contains components related to the inquiry viewing and management functionality.

## Components

### InquiryView
A comprehensive slide-in sheet component for viewing detailed inquiry information. Uses shadcn's Sheet component for smooth animations and transitions.

**Features:**
- 50% width sheet on desktop, full width on mobile
- Card-based sections for better organization
- Status & Channel information with matching badges
- Contact information display
- Form details and responses
- Labels with dynamic colors
- File attachments viewer
- Status history timeline
- Notes section with ability to add new notes
- Integrates with FileViewPopup for attachment previews

**Props:**
- `inquiry`: The inquiry object to display
- `isOpen`: Controls sheet visibility
- `onClose`: Callback when sheet is closed
- `onStatusChange`: Optional callback for status updates

### FileViewPopup
A modernized modal for previewing and downloading file attachments.

**Features:**
- Full-screen overlay with backdrop blur
- Supports multiple file types: image, video, audio, document
- Type-specific rendering and icons
- Download functionality
- Responsive design
- Modern card-based UI

**Props:**
- `file`: Object containing file type and URL
- `onClose`: Callback when popup is closed

## Usage

```tsx
import { InquiryView } from "./components/inquiry/InquiryView";

// In your component
const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
const [isViewOpen, setIsViewOpen] = useState(false);

<InquiryView
  inquiry={selectedInquiry}
  isOpen={isViewOpen}
  onClose={() => setIsViewOpen(false)}
  onStatusChange={handleStatusChange}
/>
```

## Design Principles

- Uses CSS variables for theming
- Supports dark mode
- Follows the app's color system (60-30-10 rule)
- Uses opacity-based colors (e.g., `green-600/10` instead of `green-100`)
- Simple, intuitive UX without complicated interfaces
- Card-based layout for clear visual hierarchy
- Consistent with the rest of the admin application
