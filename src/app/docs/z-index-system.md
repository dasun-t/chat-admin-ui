# Z-Index System Documentation

This document outlines the z-index layering system used throughout the application to ensure consistent stacking behavior.

## Layer Structure (Bottom to Top)

### Base Layer (z-0 to z-10)
- **z-0**: Main content area, page content
- **z-10**: Static elements, default positioned content

### Navigation Layer (z-40 to z-50)
- **z-40**: Mobile sidebar backdrop/overlay
  - Semi-transparent dark overlay when mobile sidebar is open
  - Click to close sidebar
  
- **z-50**: Main sidebar
  - Desktop: always visible, part of normal flow
  - Mobile: fixed positioning, overlays content when open
  
- **z-50**: EnterpriseSidebar
  - Positioned next to main sidebar
  - On mobile: overlays content alongside collapsed main sidebar

- **z-50**: Mobile sidebar pull tab
  - Small handle on left edge for opening sidebar on mobile
  - Only visible on mobile when sidebar is closed

### Modal/Overlay Layer (z-[100+])
- **z-[100]**: Dialogs, Sheets, Modals (ShadCN default)
  - Alert dialogs
  - Confirmation modals
  - Drawer components
  
- **z-[100]**: Dropdown menus, Popovers, Tooltips
  - Context menus
  - Select dropdowns
  - Hover tooltips

### Notification Layer (z-[200+])
- **z-[200]**: Toast notifications (Sonner)
  - Always on top of everything
  - Non-blocking notifications

## Mobile Sidebar Z-Index Flow

When mobile sidebar opens:
1. Main content remains at `z-0`
2. Dark backdrop appears at `z-40` (covers content)
3. Main sidebar slides in at `z-50` (over backdrop)
4. EnterpriseSidebar renders at `z-50` (next to main sidebar)
5. Pull tab disappears (sidebar now has close mechanism)

## Best Practices

1. **Don't use arbitrary z-index values** - stick to the defined layers
2. **Use Tailwind z-index utilities** - `z-0`, `z-10`, `z-40`, `z-50`, `z-[100]`, `z-[200]`
3. **Modals should always be above navigation** - use `z-[100]` or higher
4. **Toasts should always be highest** - use `z-[200]` or higher
5. **When in doubt, check this document** - maintain consistency

## Component-Specific Z-Index

| Component | Z-Index | Notes |
|-----------|---------|-------|
| Main Content | `z-0` | Default layer |
| Mobile Backdrop | `z-40` | Mobile only |
| Sidebar (Desktop) | Normal flow | No z-index needed |
| Sidebar (Mobile) | `z-50` | Fixed positioning |
| EnterpriseSidebar (Mobile) | `z-50` | Same as sidebar |
| Pull Tab | `z-50` | Mobile only, when closed |
| ShadCN Dialogs/Sheets | `z-[100]` | Library default |
| Dropdowns/Popovers | `z-[100]` | Library default |
| Sonner Toasts | `z-[200]` | Library default |

## Debugging Z-Index Issues

If elements are stacking incorrectly:
1. Check if parent has `position: relative/absolute/fixed` (creates new stacking context)
2. Verify z-index values follow this system
3. Use browser DevTools to inspect stacking contexts
4. Ensure you're not creating unintended stacking contexts with `transform`, `opacity`, etc.

---

Last updated: Current implementation
