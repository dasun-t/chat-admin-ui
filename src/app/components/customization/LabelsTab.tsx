import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Plus, X, Edit3, Check, Tag, Palette } from 'lucide-react';
import SimpleColorPicker from './SimpleColorPicker';

interface ChatLabel {
  id: string;
  name: string;
  color: string;
  description: string;
}

export default function LabelsTab() {
  const [labels, setLabels] = useState<ChatLabel[]>([
    { id: '1', name: 'Important', color: '#ef4444', description: 'Urgent issues requiring immediate attention' },
    { id: '2', name: 'Follow Up', color: '#f59e0b', description: 'Conversations needing follow-up action' },
    { id: '3', name: 'New Client', color: '#10b981', description: 'First-time customers and prospects' },
    { id: '4', name: 'Lead', color: '#06b6d4', description: 'Potential sales opportunities' },
    { id: '5', name: 'Paid', color: '#22c55e', description: 'Completed transactions and paid customers' },
  ]);

  const [newLabel, setNewLabel] = useState({
    name: '',
    color: '#006489',
    description: ''
  });

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [editingLabel, setEditingLabel] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<{ name: string; description: string }>({ name: '', description: '' });

  const addLabel = () => {
    if (!newLabel.name.trim()) return;

    const label: ChatLabel = {
      id: Date.now().toString(),
      name: newLabel.name,
      color: newLabel.color,
      description: newLabel.description
    };

    setLabels([...labels, label]);
    setNewLabel({ name: '', color: '#006489', description: '' });
  };

  const removeLabel = (labelId: string) => {
    setLabels(labels.filter(label => label.id !== labelId));
  };

  const startEditing = (label: ChatLabel) => {
    setEditingLabel(label.id);
    setEditingData({ name: label.name, description: label.description });
  };

  const saveEditing = () => {
    if (!editingLabel) return;
    
    setLabels(labels.map(label => 
      label.id === editingLabel 
        ? { ...label, name: editingData.name, description: editingData.description }
        : label
    ));
    setEditingLabel(null);
    setEditingData({ name: '', description: '' });
  };

  const cancelEditing = () => {
    setEditingLabel(null);
    setEditingData({ name: '', description: '' });
  };

  // Helper function to get lighter color variant
  const getLighterColor = (color: string, opacity: number = 0.3) => {
    // Convert hex to rgb and apply opacity
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center pb-4">
        <h3 className="text-xl font-semibold text-brand-neutral-dark mb-2">
          Label Customization
        </h3>
        <p className="text-brand-neutral">
          Create and manage labels to organize your conversations
        </p>
      </div>

      {/* Labels Table */}
      <Card className="border-border/50">
        <CardContent className="p-0">
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-brand-secondary border-b border-border">
                  <TableHead className="font-medium text-brand-neutral-dark">Label</TableHead>
                  <TableHead className="font-medium text-brand-neutral-dark">Description</TableHead>
                  <TableHead className="w-24 font-medium text-brand-neutral-dark">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {labels.map((label) => (
                  <TableRow key={label.id} className="hover:bg-brand-secondary/30 border-b border-border/50">
                    <TableCell className="py-4">
                      {editingLabel === label.id ? (
                        <Input
                          value={editingData.name}
                          onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
                          className="w-48 border-border"
                          placeholder="Label name"
                        />
                      ) : (
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-full border border-white/20"
                            style={{ backgroundColor: label.color }}
                          />
                          <span className="font-medium text-brand-neutral-dark">
                            {label.name}
                          </span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="py-4">
                      {editingLabel === label.id ? (
                        <Input
                          value={editingData.description}
                          onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                          className="border-border"
                          placeholder="Label description"
                        />
                      ) : (
                        <span className="text-sm text-brand-neutral">
                          {label.description}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-1">
                        {editingLabel === label.id ? (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={saveEditing}
                              className="h-8 w-8 p-0 text-green-600 hover:bg-green-50"
                            >
                              <Check className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={cancelEditing}
                              className="h-8 w-8 p-0 text-gray-600 hover:bg-gray-50"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => startEditing(label)}
                              className="h-8 w-8 p-0 text-brand-primary hover:bg-brand-primary/10"
                            >
                              <Edit3 className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeLabel(label.id)}
                              className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                
                {/* New Label Input Row */}
                <TableRow className="bg-brand-secondary/20 border-b border-border">
                  <TableCell colSpan={3} className="py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full border border-border"
                        style={{ backgroundColor: '#64748b' }}
                      />
                      <span className="text-brand-neutral italic">New Label</span>
                      <div className="ml-auto">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-brand-primary/30 text-brand-primary hover:bg-brand-primary/10"
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Add Label
                        </Button>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add New Label */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg text-brand-neutral-dark flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <div>Create New Label</div>
              <p className="text-sm text-brand-neutral mt-1 font-normal">
                Add a new label to categorize your conversations
              </p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Label Name</Label>
              <Input
                value={newLabel.name}
                onChange={(e) => setNewLabel({ ...newLabel, name: e.target.value })}
                placeholder="Enter label name..."
                className="border-border"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Label Color</Label>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-lg border-2 border-border cursor-pointer hover:scale-105 transition-transform shadow-sm"
                  style={{ backgroundColor: newLabel.color }}
                  onClick={() => setShowColorPicker(!showColorPicker)}
                />
                <Button
                  variant="outline"
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  className="border-border"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Pick Color
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-brand-neutral-dark">Description</Label>
            <Input
              value={newLabel.description}
              onChange={(e) => setNewLabel({ ...newLabel, description: e.target.value })}
              placeholder="Describe what this label is used for..."
              className="border-border"
            />
          </div>

          {showColorPicker && (
            <div className="mt-4">
              <SimpleColorPicker
                color={newLabel.color}
                onChange={(color) => setNewLabel({ ...newLabel, color })}
                onClose={() => setShowColorPicker(false)}
              />
            </div>
          )}

          {/* Preview Section */}
          <div className="space-y-3">
            <Label className="text-brand-neutral-dark">Preview</Label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-brand-neutral">Label Preview:</span>
              <div
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border"
                style={{
                  color: newLabel.color,
                  backgroundColor: getLighterColor(newLabel.color, 0.15),
                  borderColor: newLabel.color
                }}
              >
                {newLabel.name || 'Label Name'}
              </div>
            </div>
            <p className="text-xs text-brand-neutral">
              This is how your label will appear when applied to conversations
            </p>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={addLabel}
              disabled={!newLabel.name.trim()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white px-6"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Label
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage Guide */}
      <Card className="border-border/50 bg-gradient-to-br from-brand-secondary to-white">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <h3 className="font-medium text-brand-neutral-dark">🏷️ Label Usage Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-brand-neutral">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Click the <Edit3 className="w-3 h-3 inline mx-1" /> icon to edit label names and descriptions</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Use colors that match your brand or workflow system</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Keep label names short and descriptive for better readability</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Labels help organize conversations and improve response times</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
