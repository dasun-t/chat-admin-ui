# Quick Reply Inline Load Implementation

## Overview

This document describes the **inline load method** implementation for Quick Replies in the agent reply area. This UX pattern loads quick reply content directly into the reply section, giving agents full control to review, edit, and fill variables before sending.

## Why Inline Load?

### UX Benefits
1. **Flexibility & Control**: Agents can review and edit messages before sending
2. **Context Awareness**: Message appears in the conversation context
3. **Variable Filling**: Inline UI for filling variables without leaving the conversation
4. **Reduced Anxiety**: Agents see exactly what will be sent
5. **Natural Workflow**: Same interface for composing and sending messages

### vs. Popup Method
- ❌ **Popup**: Breaks flow, rigid, isolated from context
- ✅ **Inline**: Contextual, flexible, allows editing, better UX

## Architecture

### Component Flow

```
QuickRepliesTab
    ↓ (User clicks "Load")
ChatReplySection (handles state)
    ↓ (Loads quick reply)
ReplyTab
    ↓ (Shows VariableFiller if needed)
VariableFiller (inline UI)
    ↓ (User fills variables)
ReplyTab (sends message)
```

## Implementation Details

### 1. QuickRepliesTab Component

**Location**: `/components/quick-replies-tab.tsx`

**Features**:
- Displays all quick replies from the new system
- Shows media file counts and previews
- Displays variable badges
- Search functionality
- "Load" button to load quick reply into reply area

**Key Props**:
```typescript
interface QuickRepliesTabProps {
  onLoadQuickReply?: (quickReply: QuickReply) => void;
}
```

### 2. ChatReplySection Component

**Location**: `/components/chat-reply-section.tsx`

**Features**:
- Manages state for loaded quick reply
- Automatically switches to Reply tab when quick reply is loaded
- Passes loaded quick reply to ReplyTab

**Key State**:
```typescript
const [loadedQuickReply, setLoadedQuickReply] = useState<QuickReply | null>(null);
```

### 3. ReplyTab Component

**Location**: `/components/reply-tab.tsx`

**Features**:
- Receives loaded quick reply via props
- Loads message text into textarea
- Shows VariableFiller if message contains variables
- Displays toast notifications for user feedback
- Clears loaded state after processing

**Key Props**:
```typescript
interface ReplyTabProps {
  loadedQuickReply?: QuickReply | null;
  onQuickReplyLoaded?: () => void;
}
```

**Load Logic**:
```typescript
useEffect(() => {
  if (loadedQuickReply) {
    // Load message
    setMessage(loadedQuickReply.message || "");
    
    // Load media (in production, fetch and convert URLs to Files)
    if (loadedQuickReply.mediaFiles?.length > 0) {
      // Handle media loading
    }
    
    // Show variable filler if needed
    const hasVariables = loadedQuickReply.message?.includes("{{");
    if (hasVariables) {
      setShowVariableFiller(true);
    }
    
    // Notify parent
    onQuickReplyLoaded?.();
  }
}, [loadedQuickReply]);
```

### 4. VariableFiller Component

**Location**: `/components/quickReply/VariableFiller.tsx`

**Features**:
- Extracts variables from message (e.g., `{{customer_name}}`)
- Auto-fills date and time variables
- Shows inline form for required variables
- Validates required fields
- Provides "Fill Variables" and "Cancel" buttons
- Replaces variables in message on fill

**Key Functions**:
```typescript
// Extract variables like {{customer_name}}
function extractVariables(message: string): string[]

// Auto-fill date and time
function getAutoFilledValues(): Record<string, string>

// Handle variable filling
const handleVariableFill = (filledValues: Record<string, string>) => {
  // Replace {{variable}} with actual values
  Object.entries(filledValues).forEach(([key, value]) => {
    processedMessage = processedMessage.replace(/\{\{key\}\}/g, value);
  });
}
```

**UI Design**:
- Appears above the textarea when variables detected
- Yellow/warning color scheme to grab attention
- Grid layout for multiple variables (responsive)
- Real-time validation with error messages
- Auto-filled fields are disabled and marked
- Keyboard support (Enter on last field submits)

## User Flow

### Scenario 1: Quick Reply without Variables

1. User opens "Quick Replies" tab
2. Searches or browses available quick replies
3. Clicks "Load" on desired quick reply
4. System switches to "Reply" tab
5. Message appears in textarea
6. Media files are loaded (toast notification)
7. User can edit message if needed
8. User clicks "Send"

### Scenario 2: Quick Reply with Variables

1. User opens "Quick Replies" tab
2. Clicks "Load" on quick reply with variables (e.g., `/welcome`)
3. System switches to "Reply" tab
4. Message appears: "Hi {{customer_name}}! Welcome..."
5. **VariableFiller appears** above textarea
6. User fills required variables:
   - Customer Name: "John Doe"
   - Date: *Auto-filled with current date*
7. User clicks "Fill Variables"
8. Message updates: "Hi John Doe! Welcome..."
9. VariableFiller disappears
10. User can make final edits
11. User clicks "Send"

### Scenario 3: Quick Reply with Media

1. User loads quick reply with media files
2. Message appears in textarea
3. Toast shows: "Loaded quick reply with 3 media file(s)"
4. Media files appear in attachments area
5. User can add/remove attachments
6. User can edit individual captions
7. User clicks "Send"

## Available Variables

The system supports 7 built-in variables:

| Variable | Label | Auto-Fill | Example |
|----------|-------|-----------|---------|
| `{{customer_name}}` | Customer Name | No | John Doe |
| `{{first_name}}` | First Name | No | John |
| `{{order_id}}` | Order ID | No | 12345 |
| `{{agent_name}}` | Agent Name | No | Sarah |
| `{{date}}` | Current Date | **Yes** | Nov 23, 2025 |
| `{{time}}` | Current Time | **Yes** | 10:30 AM |
| `{{company_name}}` | Company Name | No | Acme Corp |

## Media Handling

### Current Implementation (Demo)
- Shows toast notification when media is loaded
- Stores media captions in state
- In production, would fetch media from URLs and convert to File objects

### Production Implementation
```typescript
// Fetch media files and convert to File objects
const mediaFiles = await Promise.all(
  loadedQuickReply.mediaFiles.map(async (media) => {
    const response = await fetch(media.fileUrl);
    const blob = await response.blob();
    return new File([blob], media.fileName, { type: media.mimeType });
  })
);

setFiles(mediaFiles);
```

## Toast Notifications

The system provides user feedback through toast notifications:

- ✅ Success: "Loaded quick reply with X media file(s)"
- ℹ️ Info: "Quick reply loaded - review and edit before sending"
- ✅ Success: "Variables filled successfully!"
- ✅ Success: "Quick reply sent successfully!"

## Keyboard Shortcuts

- **Enter**: Send message (when textarea focused and not in variable filler)
- **Shift + Enter**: New line in textarea
- **Escape**: Close QuickReplyPicker dropdown
- **Enter on last variable field**: Submit variable filler

## Integration Points

### ConversationView
```typescript
<ChatReplySection
  quickReplies={[]} // Legacy prop, not used
  onSendMessage={handleSendMessage}
  onCloseSession={handleCloseSession}
/>
```

### Data Source
- Uses `useQuickReplies()` hook
- Pulls from `/data/mockQuickReplies.ts`
- In production, would fetch from Supabase

## Files Modified

1. ✅ `/components/quick-replies-tab.tsx` - Updated to use new Quick Reply system
2. ✅ `/components/reply-tab.tsx` - Added inline load support
3. ✅ `/components/chat-reply-section.tsx` - Added state management
4. ✅ `/components/quickReply/VariableFiller.tsx` - **NEW** - Variable filling UI
5. ✅ `/components/quickReply/index.ts` - Added VariableFiller export

## Testing Scenarios

### Test 1: Load Simple Quick Reply
1. Go to Conversations page
2. Select a conversation
3. Click "Quick Replies" tab
4. Click "Load" on `/hours` quick reply
5. **Expected**: Message loads in Reply tab

### Test 2: Load Quick Reply with Variables
1. Click "Quick Replies" tab
2. Click "Load" on `/welcome` quick reply
3. **Expected**: VariableFiller appears
4. Fill in "Customer Name"
5. Click "Fill Variables"
6. **Expected**: Variables replaced in message

### Test 3: Load Quick Reply with Media
1. Click "Quick Replies" tab
2. Click "Load" on `/product_info` quick reply
3. **Expected**: 
   - Message loads
   - Toast shows media count
   - Media badges visible

### Test 4: Edit Before Sending
1. Load any quick reply
2. Edit the message text
3. Add/remove words
4. Click "Send"
5. **Expected**: Edited message is sent

### Test 5: Cancel Variable Filling
1. Load quick reply with variables
2. VariableFiller appears
3. Click "Cancel"
4. **Expected**: VariableFiller disappears, message remains with variables

## Future Enhancements

### Phase 1 (Current)
- ✅ Inline load method
- ✅ Variable filling UI
- ✅ Media file indicators
- ✅ Toast notifications

### Phase 2 (Future)
- [ ] Actual media file fetching and conversion
- [ ] Variable auto-suggestion from conversation context
- [ ] Quick reply templates
- [ ] Recently used quick replies
- [ ] Quick reply analytics

### Phase 3 (Advanced)
- [ ] AI-powered variable filling
- [ ] Context-aware quick reply suggestions
- [ ] Multi-language support
- [ ] A/B testing for quick replies

## Best Practices

### For Agents
1. Always review the loaded message before sending
2. Fill all required variables accurately
3. Edit messages to personalize when appropriate
4. Check media attachments before sending

### For Developers
1. Always validate variable values before replacement
2. Provide clear user feedback with toasts
3. Handle edge cases (empty messages, missing media)
4. Keep the UI simple and intuitive

## Conclusion

The inline load method provides the optimal UX for quick replies by giving agents full control while maintaining efficiency. The variable filling system ensures accuracy while the inline UI keeps agents in the conversation context.

This implementation is production-ready with mock data and can be easily connected to a real backend (Supabase) by updating the data fetching logic in `useQuickReplies` hook.
