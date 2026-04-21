import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Plus, MessageSquare, Eye, Edit2, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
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
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  ContextMenuSeparator
} from '../ui/context-menu';
import { enqueueSnackbar } from 'notistack';
import CustomSnackbar from '../CustomSnackbar';

interface QuickReply {
  id: string;
  title: string;
  content: string;
}

export default function QuickRepliesMinimalTab() {
  const [quickReplies, setQuickReplies] = useState<QuickReply[]>([
    {
      id: '1',
      title: 'Welcome Message',
      content: 'Hi there! Welcome to our support chat. How can I help you today?'
    },
    {
      id: '2',
      title: 'Thank You',
      content: 'Thank you for contacting us! We appreciate your business.'
    },
    {
      id: '3',
      title: 'Technical Support',
      content: 'I understand you\'re experiencing a technical issue. Let me help you troubleshoot this step by step.'
    },
    {
      id: '4',
      title: 'Pricing Information',
      content: 'I\'d be happy to share our pricing information with you. Let me get our latest pricing guide.'
    },
    {
      id: '5',
      title: 'Follow Up Required',
      content: 'I\'ll need to follow up on this with our team. You can expect to hear back from us within 24 hours.'
    }
  ]);

  // Dialog states
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedReply, setSelectedReply] = useState<QuickReply | null>(null);

  // Form states
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [newReply, setNewReply] = useState({
    title: '',
    content: ''
  });

  // Handlers
  const handleView = (reply: QuickReply) => {
    setSelectedReply(reply);
    setViewDialogOpen(true);
  };

  const handleEdit = (reply: QuickReply) => {
    setSelectedReply(reply);
    setEditTitle(reply.title);
    setEditContent(reply.content);
    setEditDialogOpen(true);
  };

  const handleDelete = (reply: QuickReply) => {
    setSelectedReply(reply);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedReply) return;

    setQuickReplies(quickReplies.filter(r => r.id !== selectedReply.id));
    setDeleteDialogOpen(false);
    setSelectedReply(null);

    enqueueSnackbar({
      message: `Quick reply "${selectedReply.title}" has been deleted`,
      variant: 'deleted',
      anchorOrigin: { vertical: 'top', horizontal: 'right' },
      autoHideDuration: 3000,
      content: (key, message) => (
        <CustomSnackbar
          id={key}
          message={message as string}
          variant="deleted"
          title="Quick Reply Deleted"
        />
      ),
    });
  };

  const handleSaveEdit = () => {
    if (!selectedReply || !editTitle.trim() || !editContent.trim()) return;

    setQuickReplies(quickReplies.map(r =>
      r.id === selectedReply.id
        ? { ...r, title: editTitle, content: editContent }
        : r
    ));

    setEditDialogOpen(false);
    setSelectedReply(null);
    setEditTitle('');
    setEditContent('');

    enqueueSnackbar({
      message: 'Quick reply updated successfully',
      variant: 'updated',
      anchorOrigin: { vertical: 'top', horizontal: 'right' },
      autoHideDuration: 3000,
      content: (key, message) => (
        <CustomSnackbar
          id={key}
          message={message as string}
          variant="updated"
          title="Updated"
        />
      ),
    });
  };

  const addQuickReply = () => {
    if (!newReply.title.trim() || !newReply.content.trim()) return;

    const reply: QuickReply = {
      id: Date.now().toString(),
      title: newReply.title,
      content: newReply.content
    };

    setQuickReplies([...quickReplies, reply]);
    setNewReply({ title: '', content: '' });

    enqueueSnackbar({
      message: 'Quick reply created successfully',
      variant: 'success',
      anchorOrigin: { vertical: 'top', horizontal: 'right' },
      autoHideDuration: 3000,
      content: (key, message) => (
        <CustomSnackbar
          id={key}
          message={message as string}
          variant="success"
          title="Created"
        />
      ),
    });
  };

  const truncateContent = (content: string, maxLength: number = 60) => {
    return content.length > maxLength ? `${content.substring(0, maxLength)}...` : content;
  };

  // Context Menu Items Component
  const ContextActionMenuItems = ({ reply }: { reply: QuickReply }) => (
    <>
      <ContextMenuItem
        onClick={() => handleView(reply)}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Eye className="w-4 h-4" />
        View Full Message
      </ContextMenuItem>
      <ContextMenuItem
        onClick={() => handleEdit(reply)}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Edit2 className="w-4 h-4" />
        Edit Quick Reply
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem
        onClick={() => handleDelete(reply)}
        className="flex items-center gap-2 cursor-pointer text-red-600 focus:text-red-600"
      >
        <Trash2 className="w-4 h-4" />
        Delete Quick Reply
      </ContextMenuItem>
    </>
  );

  return (
    <div className="space-y-6">
      {/* Quick Replies Table */}
      <Card className="border-border/50">
        <CardContent className="p-0">
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-brand-secondary border-b border-border">
                  <TableHead className="font-medium text-brand-neutral-dark">Title</TableHead>
                  <TableHead className="font-medium text-brand-neutral-dark">Content</TableHead>
                  <TableHead className="w-32 font-medium text-brand-neutral-dark">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {quickReplies.map((reply) => (
                  <ContextMenu key={reply.id}>
                    <ContextMenuTrigger asChild>
                      <TableRow className="hover:bg-brand-secondary/30 border-b border-border/50">
                        <TableCell className="py-4">
                          <div className="font-medium text-brand-neutral-dark">
                            {reply.title}
                          </div>
                        </TableCell>
                        <TableCell className="py-4 max-w-xs">
                          <div className="text-sm text-brand-neutral line-clamp-2">
                            {truncateContent(reply.content)}
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleView(reply)}
                              className="h-8 w-8 p-0 text-brand-primary hover:bg-brand-primary/10"
                              title="View full message"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(reply)}
                              className="h-8 w-8 p-0 text-brand-primary hover:bg-brand-primary/10"
                              title="Edit"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(reply)}
                              className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextActionMenuItems reply={reply} />
                    </ContextMenuContent>
                  </ContextMenu>
                ))}

                {quickReplies.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3} className="py-8 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <MessageSquare className="w-8 h-8 text-brand-neutral-light" />
                        <p className="text-brand-neutral">
                          No quick replies created yet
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

      {/* Add New Quick Reply - Matching LabelsTab Design */}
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
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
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
                <div className="font-medium text-brand-neutral-dark mb-2">
                  {newReply.title || 'Quick Reply Title'}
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
              disabled={!newReply.title.trim() || !newReply.content.trim()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white px-6"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Quick Reply
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage Guide */}
      <Card className="border-border/50 bg-gradient-to-br from-brand-secondary to-white dark:from-brand-secondary/20 dark:to-transparent">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <h3 className="font-medium text-brand-neutral-dark">💬 Quick Reply Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-brand-neutral">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Use quick replies to respond faster to common questions</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Keep titles short and descriptive for easy identification</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Click the <Eye className="w-3 h-3 inline mx-1" /> icon to view the full message content</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Right-click on any row for quick access to actions</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Create consistent, professional messages for better customer experience</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Preview your message before creating to ensure clarity</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* View Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Quick Reply Details</DialogTitle>
            <DialogDescription>
              View the complete message content
            </DialogDescription>
          </DialogHeader>

          {selectedReply && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-brand-neutral-dark">Title</Label>
                <div className="px-3 py-2 border border-border rounded-lg bg-brand-secondary/30">
                  <p className="text-sm text-brand-neutral-dark font-medium">
                    {selectedReply.title}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-brand-neutral-dark">Message Content</Label>
                <div className="px-3 py-2 border border-border rounded-lg bg-brand-secondary/30 max-h-[300px] overflow-y-auto">
                  <p className="text-sm text-brand-neutral-dark whitespace-pre-wrap">
                    {selectedReply.content}
                  </p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setViewDialogOpen(false);
                setSelectedReply(null);
              }}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Quick Reply</DialogTitle>
            <DialogDescription>
              Update the title and message content
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Title</Label>
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Enter title..."
                className="border-border"
                maxLength={50}
              />
              <p className="text-xs text-brand-neutral">
                {editTitle.length}/50 characters
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Message Content</Label>
              <Textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                placeholder="Enter the message content..."
                className="border-border min-h-[120px]"
                maxLength={500}
              />
              <p className="text-xs text-brand-neutral">
                {editContent.length}/500 characters
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setEditDialogOpen(false);
                setSelectedReply(null);
                setEditTitle('');
                setEditContent('');
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              disabled={!editTitle.trim() || !editContent.trim()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{selectedReply?.title}" quick reply?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove this quick reply from your saved messages.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedReply(null)}>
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
    </div>
  );
}
