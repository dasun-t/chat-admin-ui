# Internal Persona Configuration - Visual Guide

## Component Structure

```
┌─────────────────────────────────────────────────────────────┐
│                    MASTER TOGGLE                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Make this an Internal Persona          [ON/OFF ⚪]   │  │
│  │ Enable internal consultation access...                │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                          ↓ (expands when ON)
┌─────────────────────────────────────────────────────────────┐
│                  AVAILABILITY SCOPE                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ┌──────────────────┐  ┌──────────────────┐          │  │
│  │  │ 🏢 This Enterprise│  │ 🏢🏢 All Enterprises│       │  │
│  │  └──────────────────┘  └──────────────────┘          │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                          ↓ (only if "All Enterprises")
┌─────────────────────────────────────────────────────────────┐
│                 ENTERPRISE SELECTION                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ ☑ All Enterprises                    (6 enterprises) │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 🔍 Search enterprises... ▼                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Selected Pills:                                            │
│  ┌─────────────────┐ ┌─────────────────┐                  │
│  │ Acme Corp    [×]│ │ TechStart   [×]│                  │
│  └─────────────────┘ └─────────────────┘                  │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                    ACCESS CONTROL                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ┌────────┐    ┌────────┐    ┌────────┐             │  │
│  │  │🛡️ Admins│    │✓ Agents│    │👥 All  │            │  │
│  │  │  (12)  │    │  (45)  │    │  (57)  │             │  │
│  │  └────────┘    └────────┘    └────────┘             │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                     USER SELECTION                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Selected:                                            │  │
│  │ ┌──────────┐ ┌──────────┐ ┌──────────┐              │  │
│  │ │👤 John [×]│ │👤 Jane[×]│ │👤 Bob [×]│            │  │
│  │ └──────────┘ └──────────┘ └──────────┘              │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 🔍 Search users...                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ ADMINS                                          (12) │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │ ☑ 👤 John Anderson      john@acme.com    [ADMIN]   │  │
│  │ ☐ 👤 Sarah Chen         sarah@acme.com   [ADMIN]   │  │
│  │                                                      │  │
│  │ AGENTS                                          (45) │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │ ☐ 👤 David Kim          david@acme.com   [AGENT]   │  │
│  │ ☑ 👤 Lisa Thompson      lisa@acme.com    [AGENT]   │  │
│  │ ...                                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌────────────────────┐  ┌────────────────────┐           │
│  │ Select All Visible │  │  Clear Selection   │           │
│  └────────────────────┘  └────────────────────┘           │
└─────────────────────────────────────────────────────────────┘
```

## User Flow Examples

### Example 1: Current Enterprise, All Users
```
1. Toggle ON → All sections expand
2. Scope: "This Enterprise Only" (default)
3. Access: "All" (default)
4. Select users from combined list
   ✓ Result: { enterprises: ["CURRENT"], user_groups: ["ADMIN", "AGENT"], users: [...] }
```

### Example 2: All Enterprises, Admins Only
```
1. Toggle ON
2. Scope: Click "All Enterprises"
   → Enterprise selection appears
3. Select "All Enterprises" checkbox (default)
4. Access: Click "Admins"
   → User list filters to admins only
5. Select specific admin users
   ✓ Result: { enterprises: ["ALL"], user_groups: ["ADMIN"], users: [...] }
```

### Example 3: Specific Enterprises, Agents Only
```
1. Toggle ON
2. Scope: Click "All Enterprises"
3. Uncheck "All Enterprises"
   → Dropdown appears
4. Search and select specific enterprises
   → Pills appear for each selected
5. Access: Click "Agents"
   → User list filters to agents only
6. Search for users and select
   ✓ Result: { enterprises: ["ent_001", "ent_003"], user_groups: ["AGENT"], users: [...] }
```

## Interaction States

### Master Toggle
- **OFF**: Only toggle visible, all sections hidden
- **ON**: All sections expand with staggered animation

### Availability Scope
- **This Enterprise**: Enterprise selection hidden
- **All Enterprises**: Enterprise selection slides down

### Enterprise Selection
- **All Checkbox ON**: Dropdown hidden, returns ["ALL"]
- **All Checkbox OFF**: Dropdown visible, multi-select enabled

### Access Control
- **Admins**: Shows only admin users
- **Agents**: Shows only agent users
- **All**: Shows grouped list (Admins section + Agents section)

### User Selection
- **Hover**: Row highlights with brand color tint
- **Click**: Checkbox toggles, pill appears/disappears
- **Search**: Real-time filtering, instant results

## Animations Timeline

```
Toggle ON:
  0ms   → Master section starts expanding
  100ms → Availability Scope fades in (from top)
  150ms → Access Control fades in (from top)
  200ms → User Selection fades in (from top)

Scope Change to "All Enterprises":
  0ms   → Enterprise Selection slides down
  150ms → Fully visible

User Selection:
  0ms   → Click user row
  50ms  → Checkbox animates
  100ms → Pill scales in at top
  150ms → Animation complete

User Deselection:
  0ms   → Click pill's X button
  50ms  → Pill scales out
  100ms → Pill removed from DOM
  150ms → Animation complete
```

## Color Scheme

### Light Mode
- **Brand Primary**: `#006489`
- **Selected State**: `bg-brand-primary/10` with `text-brand-primary`
- **Hover State**: `bg-brand-secondary/50`
- **Pills Background**: `bg-brand-primary/10` with `border-brand-primary/30`

### Dark Mode
- **Brand Primary**: `#006489` (unchanged)
- **Background**: `bg-slate-800/50`
- **Selected State**: `bg-brand-primary/10` with `text-brand-primary`
- **Pills Background**: `bg-slate-700` with `border-brand-primary/30`

## Responsive Behavior

### Desktop (≥1024px)
- Full width sections
- 3-column role selector
- Comfortable spacing

### Tablet (768px - 1023px)
- Slightly reduced padding
- 3-column role selector (stacks better)
- Dropdown at comfortable size

### Mobile (<768px)
- Single column layout
- Role selector becomes scrollable if needed
- Pills wrap to multiple rows
- Dropdown becomes full-width
- Touch-friendly target sizes (min 44px)

## Accessibility

### Keyboard Navigation
- **Tab**: Move between sections
- **Space**: Toggle switches and checkboxes
- **Enter**: Activate buttons and rows
- **Arrow Keys**: Navigate within dropdowns
- **Escape**: Close dropdowns

### Screen Reader
- All sections have proper ARIA labels
- Toggle state announced
- Selected count announced
- Role badges announced
- Error states (if any) announced

### Focus States
- Visible focus rings on all interactive elements
- Brand color focus indicators
- Logical tab order

## Component Showcase Location

Navigate to: **Components Showcase → Internal → Persona Configuration**

### Showcase Tabs
1. **Live Demo**: Interactive component with real-time updates
2. **Usage**: Code examples and integration guide
3. **Output**: Current configuration display and documentation
4. **Features**: Detailed feature breakdown and design philosophy

## Quick Reference: Return Values

| Configuration | Return Object |
|--------------|---------------|
| Disabled | `null` |
| This Enterprise, All, 3 users | `{ enterprises: ["CURRENT"], user_groups: ["ADMIN", "AGENT"], users: ["id1", "id2", "id3"] }` |
| All Enterprises (all), Admins, 2 users | `{ enterprises: ["ALL"], user_groups: ["ADMIN"], users: ["id1", "id2"] }` |
| All Enterprises (specific), Agents, 4 users | `{ enterprises: ["ent1", "ent2"], user_groups: ["AGENT"], users: ["id1", "id2", "id3", "id4"] }` |

## Testing Checklist

- [ ] Toggle switches properly
- [ ] Sections expand/collapse smoothly
- [ ] Scope selector works
- [ ] Enterprise dropdown opens/closes
- [ ] Enterprise search filters correctly
- [ ] Enterprise pills appear/disappear
- [ ] Role selector updates user list
- [ ] User search works in real-time
- [ ] User selection adds pills
- [ ] User deselection removes pills
- [ ] "Select All" works for current filter
- [ ] "Clear All" removes all selections
- [ ] Grouped display shows when "All" selected
- [ ] Dark mode renders correctly
- [ ] Mobile layout is usable
- [ ] Keyboard navigation works
- [ ] Return object is correct for all scenarios
