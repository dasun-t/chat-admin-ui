/*
 * (C) Copyright 2010-2026 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

"use client";
import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DeleteConfirmationDialog } from './DeleteConfirmationDialog';
import { DeleteConfirmationDialogEnhanced } from './DeleteConfirmationDialogEnhanced';
import { DeleteConfirmationDialogVariant2 } from './DeleteConfirmationDialogVariant2';
import { DeleteConfirmationDialogVariant3 } from './DeleteConfirmationDialogVariant3';
import { DeleteConfirmationDialogVariant4 } from './DeleteConfirmationDialogVariant4';
import { Trash2, CheckCircle2, Sparkles, Flame, Zap, Target } from 'lucide-react';
import { useSnackbar } from 'notistack@3.0.2';

export default function DeleteConfirmationDialogShowcase() {
  const [isOpenOriginal, setIsOpenOriginal] = useState(false);
  const [isOpenEnhanced, setIsOpenEnhanced] = useState(false);
  const [isOpenVariant2, setIsOpenVariant2] = useState(false);
  const [isOpenVariant3, setIsOpenVariant3] = useState(false);
  const [isOpenVariant4, setIsOpenVariant4] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const handleDelete = async () => {
    setIsDeleting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsDeleting(false);
    setIsOpenOriginal(false);
    setIsOpenEnhanced(false);
    setIsOpenVariant2(false);
    setIsOpenVariant3(false);
    setIsOpenVariant4(false);
    
    enqueueSnackbar('WhatsApp integration deleted successfully', {
      variant: 'success',
      autoHideDuration: 3000,
    });
  };

  return (
    <Card className="p-8">
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/10">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                Delete Confirmation Dialog Variants
              </h3>
              <p className="text-sm text-brand-neutral">
                Destructive action dialogs with progressive enhancement levels
              </p>
            </div>
          </div>
        </div>

        {/* Variants Tabs */}
        <Tabs defaultValue="variant4" className="w-full">
          <TabsList className="grid w-full grid-cols-5 h-auto">
            <TabsTrigger value="original" className="flex flex-col gap-1 py-3">
              <span className="text-xs">Original</span>
              <span className="text-[10px] text-muted-foreground">Current</span>
            </TabsTrigger>
            <TabsTrigger value="enhanced" className="flex flex-col gap-1 py-3">
              <div className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span className="text-xs">Enhanced</span>
              </div>
              <span className="text-[10px] text-muted-foreground">+ Checkbox</span>
            </TabsTrigger>
            <TabsTrigger value="variant2" className="flex flex-col gap-1 py-3">
              <div className="flex items-center gap-1">
                <Flame className="w-3 h-3" />
                <span className="text-xs">Variant 2</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Steps Flow</span>
            </TabsTrigger>
            <TabsTrigger value="variant3" className="flex flex-col gap-1 py-3">
              <div className="flex items-center gap-1">
                <Zap className="w-3 h-3" />
                <span className="text-xs">Variant 3</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Compact</span>
            </TabsTrigger>
            <TabsTrigger value="variant4" className="flex flex-col gap-1 py-3">
              <div className="flex items-center gap-1">
                <Target className="w-3 h-3" />
                <span className="text-xs">Variant 4</span>
              </div>
              <span className="text-[10px] text-muted-foreground">UX Enhanced</span>
            </TabsTrigger>
          </TabsList>

          {/* Original Variant */}
          <TabsContent value="original" className="space-y-4 mt-6">
            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg">
              <h4 className="font-semibold text-sm text-blue-900 dark:text-blue-100 mb-2">Original Version</h4>
              <p className="text-sm text-blue-800 dark:text-blue-200">
                The current implementation with type-to-confirm, animated warning icon, and consequences list.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-sm text-foreground">Features:</h5>
              <ul className="space-y-1.5 text-sm text-brand-neutral">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span>Type "DELETE" to confirm</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span>Animated warning icon</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span>3-item consequences list</span>
                </li>
              </ul>
            </div>

            <WhatsAppCardDemo onDelete={() => setIsOpenOriginal(true)} />
          </TabsContent>

          {/* Enhanced Variant */}
          <TabsContent value="enhanced" className="space-y-4 mt-6">
            <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-lg">
              <h4 className="font-semibold text-sm text-red-900 dark:text-red-100 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Enhanced Version - Professional Serious
              </h4>
              <p className="text-sm text-red-800 dark:text-red-200">
                Red-themed design with checkbox requirement, comprehensive consequences, and permanent warning notices. Type "DELETE INTEGRATION" to confirm.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-sm text-foreground">Additional Features:</h5>
              <ul className="space-y-1.5 text-sm text-brand-neutral">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Red theme throughout</strong> - Border, shadow, and gradient header</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Mandatory checkbox</strong> - "I understand this action is permanent"</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>6-item consequences list</strong> - Comprehensive data loss warning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>"No Recovery Possible" notice</strong> - With lock icon</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Pulsing warning icon</strong> - Subtle breathing animation</span>
                </li>
              </ul>
            </div>

            <WhatsAppCardDemo onDelete={() => setIsOpenEnhanced(true)} />
          </TabsContent>

          {/* Variant 2 */}
          <TabsContent value="variant2" className="space-y-4 mt-6">
            <div className="p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-lg">
              <h4 className="font-semibold text-sm text-orange-900 dark:text-orange-100 mb-2 flex items-center gap-2">
                <Flame className="w-4 h-4" />
                Variant 2 - Step-by-Step Flow
              </h4>
              <p className="text-sm text-orange-800 dark:text-orange-200">
                Red gradient header with numbered steps. Visual progress through confirmation process with checkmarks. Type "DELETE INTEGRATION" to confirm.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-sm text-foreground">Key Differences:</h5>
              <ul className="space-y-1.5 text-sm text-brand-neutral">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Red gradient header</strong> - Full-width danger banner</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Numbered steps</strong> - Step 1 (Checkbox) → Step 2 (Type to confirm)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Progress indicators</strong> - Steps turn green with checkmark when complete</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Grid layout for consequences</strong> - Individual cards for each item</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Badge-style permanence indicator</strong> - "PERMANENT • IRREVERSIBLE"</span>
                </li>
              </ul>
            </div>

            <WhatsAppCardDemo onDelete={() => setIsOpenVariant2(true)} />
          </TabsContent>

          {/* Variant 3 */}
          <TabsContent value="variant3" className="space-y-4 mt-6">
            <div className="p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900 rounded-lg">
              <h4 className="font-semibold text-sm text-purple-900 dark:text-purple-100 mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Variant 3 - Compact & Intense
              </h4>
              <p className="text-sm text-purple-800 dark:text-purple-200">
                Maximum impact in minimal space. Large circular warning icon, bold typography, and compact grid. Type "DELETE INTEGRATION" to confirm.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-sm text-foreground">Key Differences:</h5>
              <ul className="space-y-1.5 text-sm text-brand-neutral">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Large circular icon</strong> - 96px pulsing warning with glow effect</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Ultra-prominent warning banner</strong> - Red gradient with centered text</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>2-column grid for consequences</strong> - Space-efficient layout</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Compact all-in-one confirmation box</strong> - Checkbox and input together</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Bold centered input</strong> - Larger text for emphasis</span>
                </li>
              </ul>
            </div>

            <WhatsAppCardDemo onDelete={() => setIsOpenVariant3(true)} />
          </TabsContent>

          {/* Variant 4 */}
          <TabsContent value="variant4" className="space-y-4 mt-6">
            <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-lg">
              <h4 className="text-base font-bold text-foreground">
                Variant 4 - UX Enhanced (Recommended)
              </h4>
              <p className="text-sm text-green-800 dark:text-green-200">
                Streamlined design with all 4 consequences in one section, specific icons, and red-bold keywords for maximum impact. Type "DELETE INTEGRATION" to confirm.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-sm text-foreground">UX Improvements:</h5>
              <ul className="space-y-1.5 text-sm text-brand-neutral">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Single combined section</strong> - All 4 consequences listed together</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Specific icons per impact</strong> - MessageSquare, Zap, Building2, FileText</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Red bold keywords</strong> - "immediately", "instantly", "permanently deleted", "scratch"</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>User-focused language</strong> - "No warning to customers", "Must recreate from scratch"</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Streamlined layout</strong> - Prevents overflow with cleaner information hierarchy</span>
                </li>
              </ul>
            </div>

            <WhatsAppCardDemo onDelete={() => setIsOpenVariant4(true)} />
          </TabsContent>
        </Tabs>

        {/* Comparison Note */}
        <div className="mt-8 p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-200 dark:border-amber-900 rounded-lg">
          <p className="text-sm text-amber-900 dark:text-amber-100">
            <strong>💡 Tip:</strong> Try each variant to see the different approaches to conveying the severity of the deletion action. All variants include the same core safety features with different visual treatments.
          </p>
        </div>
      </div>

      {/* Dialog Components */}
      <DeleteConfirmationDialog
        isOpen={isOpenOriginal}
        onOpenChange={setIsOpenOriginal}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
      <DeleteConfirmationDialogEnhanced
        isOpen={isOpenEnhanced}
        onOpenChange={setIsOpenEnhanced}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
      <DeleteConfirmationDialogVariant2
        isOpen={isOpenVariant2}
        onOpenChange={setIsOpenVariant2}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
      <DeleteConfirmationDialogVariant3
        isOpen={isOpenVariant3}
        onOpenChange={setIsOpenVariant3}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
      <DeleteConfirmationDialogVariant4
        isOpen={isOpenVariant4}
        onOpenChange={setIsOpenVariant4}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
    </Card>
  );
}

// Reusable WhatsApp Card Component
function WhatsAppCardDemo({ onDelete }: { onDelete: () => void }) {
  return (
    <>
      <div className="p-4 border border-border rounded-lg bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-500/10">
              <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </div>
            <div>
              <h5 className="font-semibold text-foreground">WhatsApp Business</h5>
              <p className="text-sm text-brand-neutral">+1 (555) 123-4567</p>
              <p className="text-xs text-brand-neutral mt-1">Connected • 12 templates active</p>
            </div>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={onDelete}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-lg">
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Try it:</strong> Click the "Delete" button above to see this variant in action.
        </p>
      </div>
    </>
  );
}