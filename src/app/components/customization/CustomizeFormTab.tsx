import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Checkbox } from '../ui/checkbox';
import { Switch } from '../ui/switch';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { GripVertical, Plus, X, FormInput, List, CheckSquare, CircleDot, MoreVertical, Edit2, Copy, Trash2 } from 'lucide-react';
import { useChatbotCustomization, FormField } from './ChatbotCustomizationContext';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from '../ui/dropdown-menu';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  ContextMenuSeparator
} from '../ui/context-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { enqueueSnackbar } from 'notistack';
import CustomSnackbar from '../CustomSnackbar';

interface FormField {
  id: string;
  name: string;
  type: string;
  enabled: boolean;
  required: boolean;
  options?: string[];
}

interface CustomField {
  name: string;
  type: string;
  options: string[];
}

export default function CustomizeFormTab() {
  const [formFields, setFormFields] = useState<FormField[]>([
    { id: '1', name: 'Name', type: 'text', enabled: true, required: true },
    { id: '2', name: 'Phone Number', type: 'tel', enabled: true, required: false },
    { id: '3', name: 'Age', type: 'number', enabled: true, required: false },
    { id: '4', name: 'Nutrition', type: 'text', enabled: true, required: false },
    { id: '5', name: 'Email', type: 'email', enabled: false, required: false },
  ]);

  const [customField, setCustomField] = useState<CustomField>({
    name: '',
    type: 'text',
    options: ['']
  });

  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  
  // Dialog states
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedField, setSelectedField] = useState<FormField | null>(null);
  
  // Edit form state
  const [editFieldName, setEditFieldName] = useState('');
  const [editFieldOptions, setEditFieldOptions] = useState<string[]>([]);

  const fieldTypes = [
    { value: 'text', label: 'Text', icon: FormInput },
    { value: 'number', label: 'Number', icon: FormInput },
    { value: 'radio', label: 'Radio', icon: CircleDot },
    { value: 'checkbox', label: 'Checkbox', icon: CheckSquare },
    { value: 'dropdown', label: 'Dropdown', icon: List },
  ];

  const getFieldIcon = (type: string) => {
    const fieldType = fieldTypes.find(ft => ft.value === type);
    return fieldType?.icon || FormInput;
  };

  const handleFieldToggle = (fieldId: string, enabled: boolean) => {
    setFormFields(fields => 
      fields.map(field => 
        field.id === fieldId ? { ...field, enabled } : field
      )
    );
  };

  const handleRequiredToggle = (fieldId: string, required: boolean) => {
    setFormFields(fields => 
      fields.map(field => 
        field.id === fieldId ? { ...field, required } : field
      )
    );
  };

  const handleDragStart = (e: React.DragEvent, fieldId: string) => {
    setDraggedItem(fieldId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetFieldId: string) => {
    e.preventDefault();
    
    if (!draggedItem || draggedItem === targetFieldId) return;

    const draggedIndex = formFields.findIndex(field => field.id === draggedItem);
    const targetIndex = formFields.findIndex(field => field.id === targetFieldId);

    const newFields = [...formFields];
    const [draggedField] = newFields.splice(draggedIndex, 1);
    newFields.splice(targetIndex, 0, draggedField);

    setFormFields(newFields);
    setDraggedItem(null);
  };

  const addOption = () => {
    setCustomField({
      ...customField,
      options: [...customField.options, '']
    });
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...customField.options];
    newOptions[index] = value;
    setCustomField({
      ...customField,
      options: newOptions
    });
  };

  const removeOption = (index: number) => {
    if (customField.options.length > 1) {
      const newOptions = customField.options.filter((_, i) => i !== index);
      setCustomField({
        ...customField,
        options: newOptions
      });
    }
  };

  const addCustomField = () => {
    if (!customField.name.trim()) return;

    const newField: FormField = {
      id: Date.now().toString(),
      name: customField.name,
      type: customField.type,
      enabled: true,
      required: false,
      options: ['radio', 'dropdown'].includes(customField.type) ? customField.options.filter(opt => opt.trim()) : undefined
    };

    setFormFields([...formFields, newField]);
    setCustomField({ name: '', type: 'text', options: [''] });
  };

  const needsOptions = ['radio', 'dropdown'].includes(customField.type);

  // Field action handlers
  const handleDuplicate = (field: FormField) => {
    const duplicatedField: FormField = {
      ...field,
      id: Date.now().toString(),
      name: `${field.name} (Copy)`,
    };
    
    // Insert the duplicated field right after the original
    const fieldIndex = formFields.findIndex(f => f.id === field.id);
    const newFields = [...formFields];
    newFields.splice(fieldIndex + 1, 0, duplicatedField);
    setFormFields(newFields);

    // Show success notification
    enqueueSnackbar({
      message: `"${field.name}" duplicated successfully`,
      variant: 'success',
      CustomSnackbar,
    });
  };

  const handleDeleteClick = (field: FormField) => {
    setSelectedField(field);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedField) return;

    setFormFields(formFields.filter(f => f.id !== selectedField.id));
    setDeleteDialogOpen(false);

    // Show success notification
    enqueueSnackbar({
      message: `"${selectedField.name}" field deleted`,
      variant: 'deleted',
      CustomSnackbar,
    });

    setSelectedField(null);
  };

  const handleEditClick = (field: FormField) => {
    setSelectedField(field);
    setEditFieldName(field.name);
    setEditFieldOptions(field.options || []);
    setEditDialogOpen(true);
  };

  const handleEditSave = () => {
    if (!selectedField || !editFieldName.trim()) return;

    setFormFields(formFields.map(f => 
      f.id === selectedField.id 
        ? { 
            ...f, 
            name: editFieldName,
            options: ['radio', 'dropdown'].includes(f.type) 
              ? editFieldOptions.filter(opt => opt.trim()) 
              : f.options
          }
        : f
    ));

    setEditDialogOpen(false);

    // Show success notification
    enqueueSnackbar({
      message: `"${editFieldName}" field updated successfully`,
      variant: 'updated',
      CustomSnackbar,
    });

    setSelectedField(null);
    setEditFieldName('');
    setEditFieldOptions([]);
  };

  const handleEditOptionChange = (index: number, value: string) => {
    const newOptions = [...editFieldOptions];
    newOptions[index] = value;
    setEditFieldOptions(newOptions);
  };

  const addEditOption = () => {
    setEditFieldOptions([...editFieldOptions, '']);
  };

  const removeEditOption = (index: number) => {
    if (editFieldOptions.length > 1) {
      setEditFieldOptions(editFieldOptions.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="space-y-8">
        {/* Form Fields Table */}
        <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-brand-neutral-dark flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <FormInput className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <div>Form Fields Management</div>
              <p className="text-sm text-brand-neutral mt-1 font-normal">
                Configure which fields appear in your chatbot form and their settings
              </p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-brand-secondary">
                  <TableHead className="w-12"></TableHead>
                  <TableHead className="w-16">Enable</TableHead>
                  <TableHead>Field Name</TableHead>
                  <TableHead className="w-32">Type</TableHead>
                  <TableHead className="w-24">Required</TableHead>
                  <TableHead className="w-16">Order</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formFields.map((field) => {
                  const IconComponent = getFieldIcon(field.type);
                  
                  // Menu content component for reusability
                  const MenuContent = ({ inContextMenu = false }: { inContextMenu?: boolean }) => (
                    <>
                      {inContextMenu ? (
                        <>
                          <ContextMenuItem
                            onClick={() => handleEditClick(field)}
                            className="cursor-pointer"
                          >
                            <Edit2 className="w-4 h-4 mr-2" />
                            Edit Field
                          </ContextMenuItem>
                          <ContextMenuItem
                            onClick={() => handleDuplicate(field)}
                            className="cursor-pointer"
                          >
                            <Copy className="w-4 h-4 mr-2" />
                            Duplicate Field
                          </ContextMenuItem>
                          <ContextMenuSeparator />
                          <ContextMenuItem
                            onClick={() => handleDeleteClick(field)}
                            className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/30"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Field
                          </ContextMenuItem>
                        </>
                      ) : (
                        <>
                          <DropdownMenuItem
                            onClick={() => handleEditClick(field)}
                            className="cursor-pointer"
                          >
                            <Edit2 className="w-4 h-4 mr-2" />
                            Edit Field
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDuplicate(field)}
                            className="cursor-pointer"
                          >
                            <Copy className="w-4 h-4 mr-2" />
                            Duplicate Field
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => handleDeleteClick(field)}
                            className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/30"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Field
                          </DropdownMenuItem>
                        </>
                      )}
                    </>
                  );

                  return (
                    <ContextMenu key={field.id}>
                      <ContextMenuTrigger asChild>
                        <TableRow
                          className={`${field.enabled ? '' : 'opacity-50'} hover:bg-brand-secondary/30 transition-colors group`}
                          draggable
                          onDragStart={(e) => handleDragStart(e, field.id)}
                          onDragOver={handleDragOver}
                          onDrop={(e) => handleDrop(e, field.id)}
                        >
                          <TableCell>
                            <div className="w-6 h-6 bg-brand-secondary rounded flex items-center justify-center">
                              <IconComponent className="w-4 h-4 text-brand-neutral" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Checkbox
                              checked={field.enabled}
                              onCheckedChange={(checked) => handleFieldToggle(field.id, checked as boolean)}
                            />
                          </TableCell>
                          <TableCell>
                            <div className="font-medium text-brand-neutral-dark">
                              {field.name}
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-brand-neutral capitalize">
                              {field.type}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Switch
                              checked={field.required}
                              onCheckedChange={(checked) => handleRequiredToggle(field.id, checked)}
                              disabled={!field.enabled}
                              className="data-[state=checked]:bg-brand-primary"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="cursor-grab hover:cursor-grabbing">
                              <GripVertical className="w-4 h-4 text-brand-neutral" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <MoreVertical className="w-4 h-4 text-brand-neutral" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-48">
                                <MenuContent />
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      </ContextMenuTrigger>
                      <ContextMenuContent className="w-48">
                        <MenuContent inContextMenu />
                      </ContextMenuContent>
                    </ContextMenu>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          
          <div className="mt-4 p-4 bg-brand-secondary/30 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-brand-neutral">
              <GripVertical className="w-4 h-4" />
              <span>Drag rows to reorder form fields. Disabled fields won't appear in the form.</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Custom Field */}
      <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-brand-neutral-dark flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <div>Add Custom Field</div>
              <p className="text-sm text-brand-neutral mt-1 font-normal">
                Create additional form fields to collect specific information
              </p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Field Name and Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Field Name</Label>
              <Input
                value={customField.name}
                onChange={(e) => setCustomField({ ...customField, name: e.target.value })}
                placeholder="Enter field name..."
                className="border-border"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Field Type</Label>
              <Select 
                value={customField.type} 
                onValueChange={(value) => setCustomField({ ...customField, type: value, options: [''] })}
              >
                <SelectTrigger className="border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {fieldTypes.map((type) => {
                    const IconComponent = type.icon;
                    return (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4" />
                          {type.label}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Options for Radio/Dropdown */}
          {needsOptions && (
            <Card className="border-border/30 bg-brand-secondary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-brand-neutral-dark">
                  Field Options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {customField.options.map((option, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-1">
                      <Input
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                        className="border-border"
                      />
                    </div>
                    {customField.options.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeOption(index)}
                        className="text-red-600 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addOption}
                  className="w-full border-dashed border-brand-primary/30 text-brand-primary hover:bg-brand-primary/5"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Option
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Checkbox Configuration */}
          {customField.type === 'checkbox' && (
            <Card className="border-border/30 bg-brand-secondary/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Checkbox id="checkbox-config" />
                  <Label htmlFor="checkbox-config" className="text-brand-neutral-dark">
                    Use for user categorization
                  </Label>
                </div>
                <p className="text-sm text-brand-neutral mt-2 ml-6">
                  This checkbox can be used to categorize users based on their selection
                </p>
              </CardContent>
            </Card>
          )}

          {/* Add Field Button */}
          <div className="flex justify-end">
            <Button
              onClick={addCustomField}
              disabled={!customField.name.trim()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white px-6"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Custom Field
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{selectedField?.name}" field?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove this field from your form.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedField(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Field Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Field</DialogTitle>
            <DialogDescription>
              Update the field name and options. Field type cannot be changed.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Field Name */}
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Field Name</Label>
              <Input
                value={editFieldName}
                onChange={(e) => setEditFieldName(e.target.value)}
                placeholder="Enter field name..."
                className="border-border"
              />
            </div>

            {/* Field Type (Read-only) */}
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Field Type</Label>
              <div className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg bg-brand-secondary/30">
                {selectedField && (() => {
                  const IconComponent = getFieldIcon(selectedField.type);
                  return (
                    <>
                      <IconComponent className="w-4 h-4 text-brand-neutral" />
                      <span className="text-sm text-brand-neutral capitalize">
                        {selectedField.type}
                      </span>
                    </>
                  );
                })()}
              </div>
              <p className="text-xs text-brand-neutral">
                Field type cannot be changed after creation
              </p>
            </div>

            {/* Options for Radio/Dropdown */}
            {selectedField && ['radio', 'dropdown'].includes(selectedField.type) && (
              <div className="space-y-2">
                <Label className="text-brand-neutral-dark">Field Options</Label>
                <Card className="border-border/30 bg-brand-secondary/20">
                  <CardContent className="pt-4 space-y-3">
                    {editFieldOptions.map((option, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="flex-1">
                          <Input
                            value={option}
                            onChange={(e) => handleEditOptionChange(index, e.target.value)}
                            placeholder={`Option ${index + 1}`}
                            className="border-border"
                          />
                        </div>
                        {editFieldOptions.length > 1 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeEditOption(index)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={addEditOption}
                      className="w-full border-dashed border-brand-primary/30 text-brand-primary hover:bg-brand-primary/5"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Option
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setEditDialogOpen(false);
                setSelectedField(null);
                setEditFieldName('');
                setEditFieldOptions([]);
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleEditSave}
              disabled={!editFieldName.trim()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
