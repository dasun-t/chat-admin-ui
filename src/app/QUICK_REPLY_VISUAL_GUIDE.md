# Quick Reply System - Visual Guide

## 🎨 UI Components Preview

### **1. Quick Reply Manager (Main Page)**

```
┌─────────────────────────────────────────────────────────────────┐
│  Quick Replies                                  [+ Create Quick Reply] │
│  Create and manage quick reply templates for faster responses   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🔍 Search by shortcut, title, or message...                    │
│                                                                  │
│  [All 8] [Text 3] [Images 2] [Videos 1] [Documents 1] [Audio 1] │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │ /welcome        │  │ /shipping       │  │ /track_order    │ │
│  │ Welcome Message │  │ Shipping Policy │  │ Order Tracking  │ │
│  │                 │  │                 │  │   Guide         │ │
│  │ "Hi {{customer..│  │ "*Shipping In...│  │ [Image Preview] │ │
│  │ Text Only       │  │ Text Only       │  │ Image + Text    │ │
│  │ Updated 2 days..│  │ Updated 1 week..│  │ Updated 3 days..│ │
│  │       ✏️ 📋 🗑️  │  │       ✏️ 📋 🗑️  │  │       ✏️ 📋 🗑️  │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│                                                                  │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │ /refund         │  │ /product_info   │  │ /video_demo     │ │
│  │ Refund Process  │  │ Product Info    │  │ Product Demo    │ │
│  │                 │  │                 │  │                 │ │
│  │ "Our refund...  │  │ [🖼️ 🖼️ 📄]      │  │ [🎥]            │ │
│  │ Text Only       │  │ 3 Files + Text  │  │ Video + Text    │ │
│  │ Updated 5 days..│  │ Updated 1 day...│  │ Updated today   │ │
│  │       ✏️ 📋 🗑️  │  │       ✏️ 📋 🗑️  │  │       ✏️ 📋 🗑️  │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

### **2. Create/Edit Quick Reply Modal**

```
┌────────────────────────────────────────────────────────────┐
│  Create Quick Reply                                    ✖   │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Shortcut *                                                 │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ /shipping                                             │ │
│  └───────────────────────────────────────────────────────┘ │
│  Must start with "/" and contain only letters, numbers...  │
│                                                             │
│  Title (Optional)                                           │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Shipping Policy                                       │ │
│  └───────────────────────────────────────────────────────┘ │
│  Helps you organize and find quick replies                 │
│                                                             │
│  Message (Optional if files attached)     [👁️ Preview]     │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ *Shipping Information:*                               │ │
│  │                                                       │ │
│  │ We offer free shipping on orders over $50.          │ │
│  │ Standard delivery takes 3-5 business days.           │ │
│  │                                                       │ │
│  │ Let me know if you have any questions!               │ │
│  └───────────────────────────────────────────────────────┘ │
│  256 / 4096 characters       Supports WhatsApp formatting  │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ✨ Insert Variables                                  │   │
│  │                                                      │   │
│  │ [{{customer_name}}] [{{first_name}}] [{{order_id}}] │   │
│  │ [{{agent_name}}] [{{date}}] [{{time}}]              │   │
│  │ [{{company_name}}]                                   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Media Files (Optional)                                     │
│  Upload up to 5 files (images, videos, documents, audio)   │
│  ┌───────────────────────────────────────────────────────┐ │
│  │          📤 Drag & drop files here                    │ │
│  │             or click to browse                        │ │
│  │                                                       │ │
│  │   Images (5MB) • Videos (20MB) • Documents (10MB)    │ │
│  │   Audio (5MB)                                        │ │
│  │                                                       │ │
│  │   0 / 5 files uploaded                               │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│                                      [Cancel]  [Create]     │
└────────────────────────────────────────────────────────────┘
```

---

### **3. Quick Reply with Media Files**

```
┌────────────────────────────────────────────────────────────┐
│  Create Quick Reply                                    ✖   │
├────────────────────────────────────────────────────────────┤
│  ...                                                        │
│                                                             │
│  Uploaded Files (3)                                         │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ [         Product Front Image Preview         ]    │   │
│  │                                                     │   │
│  │ 📷 Image                              2.1 MB    ✖  │   │
│  │ product-front.jpg                                   │   │
│  │                                                     │   │
│  │ Caption (optional)                                  │   │
│  │ ┌─────────────────────────────────────────────┐    │   │
│  │ │ Front view of the product                   │    │   │
│  │ └─────────────────────────────────────────────┘    │   │
│  │ 25 / 1024                                           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ [         Product Side Image Preview          ]    │   │
│  │                                                     │   │
│  │ 📷 Image                              1.9 MB    ✖  │   │
│  │ product-side.jpg                                    │   │
│  │                                                     │   │
│  │ Caption (optional)                                  │   │
│  │ ┌─────────────────────────────────────────────┐    │   │
│  │ │ Side view showing features                  │    │   │
│  │ └─────────────────────────────────────────────┘    │   │
│  │ 28 / 1024                                           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │          📄                                         │   │
│  │                                                     │   │
│  │ 📄 Document                           456 KB    ✖  │   │
│  │ product-specs.pdf                                   │   │
│  │                                                     │   │
│  │ Caption (optional)                                  │   │
│  │ ┌─────────────────────────────────────────────┐    │   │
│  │ │ Complete technical specifications           │    │   │
│  │ └─────────────────────────────────────────────┘    │   │
│  │ 38 / 1024                                           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│                                      [Cancel]  [Create]     │
└────────────────────────────────────────────────────────────┘
```

---

### **4. Quick Reply Picker (Autocomplete)**

**Agent types in chat:**
```
┌────────────────────────────────────────────────┐
│ Type your message...                           │
│                                                │
│ /sh█                                           │
│                                                │
└────────────────────────────────────────────────┘
       ↓
┌────────────────────────────────────────────────┐
│ 💬 /shipping - Shipping Policy                 │
│    "*Shipping Information:*..."                │
│    Text Only                                   │
├────────────────────────────────────────────────┤
│ 📦 /shoe_guide - Shoe Size Guide               │
│    "Here's our comprehensive..."               │
│    Image + Text                                │
└────────────────────────────────────────────────┘
│ Use ↑↓ to navigate, Enter to select           │
└────────────────────────────────────────────────┘
```

---

### **5. Quick Reply Send Modal (with Variables)**

```
┌────────────────────────────────────────────────────────────┐
│  Send Quick Reply                                      ✖   │
│  /order_status  Order Status Update                        │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Fill in Variables                                          │
│  Complete the following fields to personalize your message │
│                                                             │
│  Customer Name *                                            │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ John Doe                                              │ │
│  └───────────────────────────────────────────────────────┘ │
│  Example: John Doe                                          │
│                                                             │
│  Order ID *                                                 │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ 12345                                                 │ │
│  └───────────────────────────────────────────────────────┘ │
│  Example: 12345                                             │
│                                                             │
│  Current Date                                               │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Nov 23, 2025                    [Auto-filled]         │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  Preview                                                    │
│  This is how your message will appear in the chat          │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ ┌───────────────────────────────────────────────────┐ │ │
│  │ │ 🖼️  tracking-guide.jpg                         │ │ │
│  │ │     Image                                         │ │ │
│  │ │                                                   │ │ │
│  │ │     Step-by-step tracking instructions           │ │ │
│  │ └───────────────────────────────────────────────────┘ │ │
│  │                                                       │ │
│  │ ┌───────────────────────────────────────────────────┐ │ │
│  │ │ Hi John Doe, your order #12345 is ready for     │ │ │
│  │ │ pickup! You can collect it today, Nov 23, 2025.  │ │ │
│  │ │                                                   │ │ │
│  │ │ Please bring your ID for verification.           │ │ │
│  │ └───────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│                                [Cancel]  [📤 Send Message]  │
└────────────────────────────────────────────────────────────┘
```

---

### **6. Filter & Search**

```
Active Filter: Images

┌─────────────────────────────────────────────────────────────┐
│  [All 8] [Text 3] [Images 2] ← Selected [Videos 1] [Docs 1]│
└─────────────────────────────────────────────────────────────┘

Results:
┌─────────────────┐  ┌─────────────────┐
│ /track_order    │  │ /product_info   │
│ 🖼️ Image        │  │ 🖼️🖼️📄 3 Files │
└─────────────────┘  └─────────────────┘
```

---

## 📱 Mobile Responsive View

```
Mobile (< 768px):

┌─────────────────────┐
│  Quick Replies      │
│  [+ Create]         │
├─────────────────────┤
│ 🔍 Search...        │
├─────────────────────┤
│ [All 8] [Text 3]    │
│ [Images 2] [Vids 1] │
├─────────────────────┤
│ ┌─────────────────┐ │
│ │ /welcome        │ │
│ │ Welcome Message │ │
│ │ Text Only       │ │
│ │      ✏️ 📋 🗑️   │ │
│ └─────────────────┘ │
│                     │
│ ┌─────────────────┐ │
│ │ /shipping       │ │
│ │ Shipping Policy │ │
│ │ Text Only       │ │
│ │      ✏️ 📋 🗑️   │ │
│ └─────────────────┘ │
│                     │
│ ┌─────────────────┐ │
│ │ /track_order    │ │
│ │ [Image Preview] │ │
│ │ Image + Text    │ │
│ │      ✏️ 📋 🗑️   │ │
│ └─────────────────┘ │
└─────────────────────┘
```

---

## 🎨 Color Scheme

All components use your design system tokens:

- **Primary**: `bg-brand-primary` (#006489)
- **Card**: `bg-card`, `text-card-foreground`
- **Muted**: `bg-muted`, `text-muted-foreground`
- **Border**: `border-border`
- **Destructive**: `text-destructive` (for delete)

---

## ⌨️ Keyboard Shortcuts

### **In Quick Reply Picker:**
- `↑` / `↓` - Navigate suggestions
- `Enter` - Select highlighted quick reply
- `Esc` - Close picker

### **In Forms:**
- `Tab` - Move between fields
- `Shift + Enter` - New line in textarea
- `Enter` - Submit (when focused on buttons)

---

## 🎯 States

### **Empty States:**

**No Quick Replies:**
```
┌─────────────────────────────────┐
│       💬                         │
│   No quick replies yet           │
│                                  │
│   Create your first quick reply  │
│   to save time responding to     │
│   common questions               │
│                                  │
│   [+ Create Quick Reply]         │
└─────────────────────────────────┘
```

**No Search Results:**
```
┌─────────────────────────────────┐
│       💬                         │
│   No quick replies found         │
│                                  │
│   Try adjusting your search or   │
│   filters                        │
│                                  │
│   [Clear Filters]                │
└─────────────────────────────────┘
```

### **Loading State:**
```
┌─────────────────────────────────┐
│                                  │
│         ⏳ (spinning)            │
│                                  │
└─────────────────────────────────┘
```

---

## 🔔 Notifications (Toast)

```
Success:
┌─────────────────────────────────┐
│ ✅ Quick reply created          │
└─────────────────────────────────┘

Error:
┌─────────────────────────────────┐
│ ❌ Failed to save quick reply   │
└─────────────────────────────────┘

Info:
┌─────────────────────────────────┐
│ ℹ️  Quick reply duplicated as    │
│    "/shipping_copy"              │
└─────────────────────────────────┘
```

---

## 📊 Media Type Icons & Colors

- **Image**: 🖼️ `text-blue-600`
- **Video**: 🎥 `text-purple-600`
- **Document**: 📄 `text-green-600`
- **Audio**: 🎵 `text-orange-600`
- **Text**: 💬 `text-muted-foreground`

---

## ✅ Validation States

### **Error:**
```
Shortcut *
┌─────────────────────────────────┐
│ shipping  ← (missing /)         │ ← Red border
└─────────────────────────────────┘
⚠️ Shortcut must start with "/"
```

### **Success:**
```
Shortcut *
┌─────────────────────────────────┐
│ /shipping  ✓                    │ ← Normal border
└─────────────────────────────────┘
```

### **Warning (Character Limit):**
```
Message
┌─────────────────────────────────┐
│ Long message...                 │
└─────────────────────────────────┘
⚠️ 3700 / 4096 characters (approaching limit)
```

---

This visual guide shows all the UI components and states in the Quick Reply system!
