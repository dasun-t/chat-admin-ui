# WhatsApp Integration Delete Functionality - Implementation Guide

## Step 1: Add Imports

Add these imports to your WhatsApp Integration file (the one with `export default function WhatsappIntegration()`):

```typescript
import { Trash2 } from "lucide-react";
import { DeleteConfirmationDialog } from "@/components/integrations/DeleteConfirmationDialog";
```

## Step 2: Add State Variables

Inside your `WhatsappIntegration` component, add these state variables:

```typescript
const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
const [configToDelete, setConfigToDelete] = useState<EnterpriseWhatsappConfig | null>(null);
const [isDeleting, setIsDeleting] = useState(false);
```

## Step 3: Add Delete Handler Functions

Add these two functions inside your `WhatsappIntegration` component:

```typescript
const handleDeleteClick = (configId: string) => {
    const config = whatsappConfigsData?.configs.find(c => c._id === configId);
    if (config) {
        setConfigToDelete(config);
        setDeleteDialogOpen(true);
    }
};

const handleDeleteConfirm = async () => {
    if (!configToDelete || !enterprise?.id) return;

    setIsDeleting(true);
    try {
        const response = await fetch(
            `/adminv4/api/${enterprise.id}/whatsapp-configs/${configToDelete._id}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.ok) {
            enqueueSnackbar("WhatsApp integration deleted successfully", {
                variant: "success",
            });
            
            // Refresh the configs list
            await mutate(`/adminv4/api/${enterprise.id}/whatsapp-configs`);
            
            // If we're in detail view and deleted the current config, go back to list
            if (viewMode === 'detail' && selectedConfig?._id === configToDelete._id) {
                handleBackToList();
            }
        } else {
            const errorData = await response.json().catch(() => ({}));
            enqueueSnackbar(
                errorData.message || "Failed to delete WhatsApp integration",
                { variant: "error" }
            );
        }
    } catch (error) {
        console.error("Error deleting WhatsApp integration:", error);
        enqueueSnackbar("An error occurred while deleting the integration", {
            variant: "error",
        });
    } finally {
        setIsDeleting(false);
        setDeleteDialogOpen(false);
        setConfigToDelete(null);
    }
};
```

## Step 4: Update WhatsAppConfigsList Component Call

Find where you call `<WhatsAppConfigsList` and add the `onDelete` prop:

```typescript
<WhatsAppConfigsList
    configs={whatsappConfigsData?.configs || []}
    onConfigSelect={handleConfigSelect}
    onAddNew={handleAddNew}
    onDelete={handleDeleteClick}  // ADD THIS LINE
    tryWhatsappConfig={metaConfigData.tryWhatsAppConfig}
    WhatsappQRandLink={WhatsappQRandLink}
    wabaCount={enterpriseData?.waba_count || 0}
/>
```

## Step 5: Update ExistingConfigView Component Call

Find where you call `<ExistingConfigView` and add the `onDelete` prop:

```typescript
<ExistingConfigView
    config={selectedConfig}
    tryWhatsapp={metaConfigData.tryWhatsAppConfig}
    onDelete={() => handleDeleteClick(selectedConfig._id)}  // ADD THIS LINE
/>
```

## Step 6: Add Delete Dialog Component

At the end of your JSX return statement (before the closing `</div>`), add:

```typescript
{/* Delete Confirmation Dialog */}
<DeleteConfirmationDialog
    open={deleteDialogOpen}
    onOpenChange={setDeleteDialogOpen}
    onConfirm={handleDeleteConfirm}
    configName={configToDelete?.name || configToDelete?.verifiedName}
    configPhone={configToDelete?.displayPhoneNumber}
    isDeleting={isDeleting}
/>
```

## Step 7: Update ExistingConfigView Function Signature

Find your `function ExistingConfigView` and update its props:

```typescript
function ExistingConfigView({
    config,
    tryWhatsapp,
    onDelete,  // ADD THIS LINE
}: Readonly<{
    config: EnterpriseWhatsappConfig;
    tryWhatsapp: TryWhatsappConfig;
    onDelete?: () => void;  // ADD THIS LINE
}>) {
```

## Step 8: Add Delete Button in ExistingConfigView

Inside the `ExistingConfigView` component, after the "Update WhatsApp Profile" section, add this delete button:

Find the closing `</div>` of the view mode section (around where you have the "Update WhatsApp Profile" button) and add:

```typescript
{/* Delete Integration Button */}
{onDelete && !isEditing && (
    <div className="mt-6 pt-6 border-t border-border">
        <Button
            variant="outline"
            onClick={onDelete}
            className="w-full border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
        >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Integration
        </Button>
    </div>
)}
```

---

## Files Already Created:

1. ✅ `/components/integrations/DeleteConfirmationDialog.tsx` - The confirmation dialog component
2. ✅ `/components/integrations/WhatsAppConfigsList.tsx` - Updated with delete button in list view

## Summary:

- **List View**: Shows a trash icon button in the top-right corner of each integration card (appears on hover)
- **Detail View**: Shows a full "Delete Integration" button at the bottom
- **Confirmation Dialog**: Shows integration name and phone number before deletion
- **Loading State**: Shows "Deleting..." during the API call
- **Auto-refresh**: Automatically refreshes the list after successful deletion
- **Auto-navigate**: Returns to list view if you delete the currently viewed integration

All the pieces are in place - just apply these changes to your existing WhatsApp integration file!
