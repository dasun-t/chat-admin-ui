import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Plus, X, Edit3, Check, MessageSquare, Copy, Zap } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface QuickReply {
  id: string;
  title: string;
  content: string;
  category: string;
  usageCount: number;
  lastUsed?: string;
}

interface QuickReplyCategory {
  id: string;
  name: string;
  color: string;
}

export default function QuickRepliesTab() {
  const [categories] = useState<QuickReplyCategory[]>([
    { id: 'general', name: 'General', color: '#006489' },
    { id: 'support', name: 'Support', color: '#10b981' },
    { id: 'sales', name: 'Sales', color: '#f59e0b' },
    { id: 'greeting', name: 'Greeting', color: '#8b5cf6' }
  ]);

  const [quickReplies, setQuickReplies] = useState<QuickReply[]>([
    {
      id: '1',
      title: 'Welcome Message',
      content: 'Hi there! Welcome to our support chat. How can I help you today?',
      category: 'greeting',
      usageCount: 45,
      lastUsed: '2 hours ago'
    },
    {
      id: '2',
      title: 'Thank You',
      content: 'Thank you for contacting us! We appreciate your business.',
      category: 'general',
      usageCount: 32,
      lastUsed: '1 day ago'
    },
    {
      id: '3',
      title: 'Technical Support',
      content: 'I understand you\'re experiencing a technical issue. Let me help you troubleshoot this step by step.',
      category: 'support',
      usageCount: 28,
      lastUsed: '3 hours ago'
    },
    {
      id: '4',
      title: 'Pricing Information',
      content: 'I\'d be happy to share our pricing information with you. Let me get our latest pricing guide.',
      category: 'sales',
      usageCount: 19,
      lastUsed: '5 hours ago'
    },
    {
      id: '5',
      title: 'Follow Up Required',
      content: 'I\'ll need to follow up on this with our team. You can expect to hear back from us within 24 hours.',
      category: 'general',
      usageCount: 15,
      lastUsed: '1 day ago'
    }
  ]);

  const [newReply, setNewReply] = useState({
    title: '',
    content: '',
    category: 'general'
  });

  const [editingReply, setEditingReply] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<{ title: string; content: string; category: string }>({
    title: '',
    content: '',
    category: 'general'
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Quick reply limits
  const MAX_QUICK_REPLIES = 50;
  const currentCount = quickReplies.length;
  const usagePercentage = (currentCount / MAX_QUICK_REPLIES) * 100;

  const addQuickReply = () => {
    if (!newReply.title.trim() || !newReply.content.trim()) return;

    if (currentCount >= MAX_QUICK_REPLIES) {
      alert(`You've reached the maximum limit of ${MAX_QUICK_REPLIES} quick replies.`);
      return;
    }

    const reply: QuickReply = {
      id: Date.now().toString(),
      title: newReply.title,
      content: newReply.content,
      category: newReply.category,
      usageCount: 0
    };

    setQuickReplies([...quickReplies, reply]);
    setNewReply({ title: '', content: '', category: 'general' });
  };

  const removeQuickReply = (replyId: string) => {
    setQuickReplies(quickReplies.filter(reply => reply.id !== replyId));
  };

  const startEditing = (reply: QuickReply) => {
    setEditingReply(reply.id);
    setEditingData({
      title: reply.title,
      content: reply.content,
      category: reply.category
    });
  };

  const saveEditing = () => {
    if (!editingReply) return;
    
    setQuickReplies(quickReplies.map(reply => 
      reply.id === editingReply 
        ? { 
            ...reply, 
            title: editingData.title, 
            content: editingData.content,
            category: editingData.category
          }
        : reply
    ));
    setEditingReply(null);
    setEditingData({ title: '', content: '', category: 'general' });
  };

  const cancelEditing = () => {
    setEditingReply(null);
    setEditingData({ title: '', content: '', category: 'general' });
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    // You could add a toast notification here
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId)?.name || 'General';
  };

  const getCategoryColor = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId)?.color || '#006489';
  };

  // Filter quick replies
  const filteredReplies = quickReplies.filter(reply => {
    const matchesSearch = reply.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reply.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || reply.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Usage Stats & Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Usage Limit Card */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-brand-accent" />
                  <span className="text-sm font-medium text-brand-neutral-dark">Quick Replies Used</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {currentCount}/{MAX_QUICK_REPLIES}
                </Badge>
              </div>
              <Progress value={usagePercentage} className="h-2" />
              <p className="text-xs text-brand-neutral">
                {MAX_QUICK_REPLIES - currentCount} replies remaining
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-brand-neutral-dark">Search Replies</Label>
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title or content..."
                className="border-border"
              />
            </div>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-brand-neutral-dark">Filter by Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        {category.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Replies Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg text-brand-neutral-dark flex items-center gap-3">
            <MessageSquare className="w-5 h-5 text-brand-primary" />
            Quick Replies ({filteredReplies.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-brand-secondary border-b border-border">
                  <TableHead className="font-medium text-brand-neutral-dark">Title</TableHead>
                  <TableHead className="font-medium text-brand-neutral-dark">Content</TableHead>
                  <TableHead className="font-medium text-brand-neutral-dark">Category</TableHead>
                  <TableHead className="font-medium text-brand-neutral-dark">Usage</TableHead>
                  <TableHead className="w-32 font-medium text-brand-neutral-dark">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReplies.map((reply) => (
                  <TableRow key={reply.id} className="hover:bg-brand-secondary/30 border-b border-border/50">
                    <TableCell className="py-4">
                      {editingReply === reply.id ? (
                        <Input
                          value={editingData.title}
                          onChange={(e) => setEditingData({ ...editingData, title: e.target.value })}
                          className="w-48 border-border"
                          placeholder="Reply title"
                        />
                      ) : (
                        <div className="font-medium text-brand-neutral-dark">
                          {reply.title}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="py-4 max-w-xs">
                      {editingReply === reply.id ? (
                        <Textarea
                          value={editingData.content}
                          onChange={(e) => setEditingData({ ...editingData, content: e.target.value })}
                          className="border-border min-h-[60px]"
                          placeholder="Reply content"
                        />
                      ) : (
                        <div className="text-sm text-brand-neutral line-clamp-2">
                          {reply.content}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="py-4">
                      {editingReply === reply.id ? (
                        <Select
                          value={editingData.category}
                          onValueChange={(value) => setEditingData({ ...editingData, category: value })}
                        >
                          <SelectTrigger className="w-32 border-border">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map(category => (
                              <SelectItem key={category.id} value={category.id}>
                                <div className="flex items-center gap-2">
                                  <div 
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: category.color }}
                                  />
                                  {category.name}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Badge 
                          variant="secondary"
                          className="text-xs"
                          style={{
                            backgroundColor: `${getCategoryColor(reply.category)}15`,
                            color: getCategoryColor(reply.category),
                            borderColor: `${getCategoryColor(reply.category)}30`
                          }}
                        >
                          {getCategoryName(reply.category)}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="text-sm">
                        <div className="font-medium text-brand-neutral-dark">
                          {reply.usageCount} times
                        </div>
                        {reply.lastUsed && (
                          <div className="text-xs text-brand-neutral">
                            {reply.lastUsed}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-1">
                        {editingReply === reply.id ? (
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
                              onClick={() => copyToClipboard(reply.content)}
                              className="h-8 w-8 p-0 text-brand-primary hover:bg-brand-primary/10"
                              title="Copy to clipboard"
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => startEditing(reply)}
                              className="h-8 w-8 p-0 text-brand-primary hover:bg-brand-primary/10"
                            >
                              <Edit3 className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeQuickReply(reply.id)}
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
                
                {filteredReplies.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-8 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <MessageSquare className="w-8 h-8 text-brand-neutral-light" />
                        <p className="text-brand-neutral">
                          {searchTerm || selectedCategory !== 'all' 
                            ? 'No quick replies match your filters'
                            : 'No quick replies created yet'
                          }
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add New Quick Reply */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg text-brand-neutral-dark flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <div>Create New Quick Reply</div>
              <p className="text-sm text-brand-neutral mt-1 font-normal">
                Add a new quick reply to speed up your conversations
              </p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Title</Label>
              <Input
                value={newReply.title}
                onChange={(e) => setNewReply({ ...newReply, title: e.target.value })}
                placeholder="Enter a short title for this reply..."
                className="border-border"
                maxLength={50}
              />
              <p className="text-xs text-brand-neutral">
                {newReply.title.length}/50 characters
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Category</Label>
              <Select
                value={newReply.category}
                onValueChange={(value) => setNewReply({ ...newReply, category: value })}
              >
                <SelectTrigger className="border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        {category.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-brand-neutral-dark">Message Content</Label>
            <Textarea
              value={newReply.content}
              onChange={(e) => setNewReply({ ...newReply, content: e.target.value })}
              placeholder="Enter the message content for this quick reply..."
              className="border-border min-h-[100px]"
              maxLength={500}
            />
            <p className="text-xs text-brand-neutral">
              {newReply.content.length}/500 characters
            </p>
          </div>

          {/* Preview Section */}
          {(newReply.title || newReply.content) && (
            <div className="space-y-3">
              <Label className="text-brand-neutral-dark">Preview</Label>
              <div className="bg-brand-secondary/30 border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge 
                    variant="secondary"
                    className="text-xs"
                    style={{
                      backgroundColor: `${getCategoryColor(newReply.category)}15`,
                      color: getCategoryColor(newReply.category),
                      borderColor: `${getCategoryColor(newReply.category)}30`
                    }}
                  >
                    {getCategoryName(newReply.category)}
                  </Badge>
                  <span className="text-sm font-medium text-brand-neutral-dark">
                    {newReply.title || 'Quick Reply Title'}
                  </span>
                </div>
                <p className="text-sm text-brand-neutral">
                  {newReply.content || 'Your message content will appear here...'}
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <Button
              onClick={addQuickReply}
              disabled={!newReply.title.trim() || !newReply.content.trim() || currentCount >= MAX_QUICK_REPLIES}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white px-6"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Quick Reply
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage Guide */}
      <Card className="border-border/50 bg-gradient-to-br from-brand-secondary to-white">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <h3 className="font-medium text-brand-neutral-dark">💬 Quick Reply Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-brand-neutral">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Use keyboard shortcuts to quickly insert replies during conversations</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Organize replies by category to find them faster</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>You can have up to {MAX_QUICK_REPLIES} quick replies</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Keep messages concise and professional</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Click the <Copy className="w-3 h-3 inline mx-1" /> icon to copy replies to clipboard</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Monitor usage statistics to identify your most helpful replies</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
