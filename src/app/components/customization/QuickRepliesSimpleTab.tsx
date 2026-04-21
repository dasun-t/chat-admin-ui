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
import { MoreVertical } from 'lucide-react';
import { enqueueSnackbar } from 'notistack';
import CustomSnackbar from '../CustomSnackbar';

interface QuickReply {
  id: string;
  shortcut: string;
  message: string;
}

export default function QuickRepliesSimpleTab() {
  const [quickReplies, setQuickReplies] = useState<QuickReply[]>([
    {
      id: '1',
      shortcut: '/hello',
      message: 'Hi there! Welcome to our support chat. How can I help you today?'
    },
    {
      id: '2',
      shortcut: '/thanks',
      message: 'Thank you for contacting us! We appreciate your business.'
    },
    {
      id: '3',
      shortcut: '/support',
      message: 'I understand you\'re experiencing a technical issue. Let me help you troubleshoot this step by step.'
    },
    {
      id: '4',
      shortcut: '/pricing',
      message: 'I\'d be happy to share our pricing information with you. Let me get our latest pricing guide.'
    },
    {
      id: '5',
      shortcut: '/followup',
      message: 'I\'ll need to follow up on this with our team. You can expect to hear back from us within 24 hours.'
    }
  ]);

  // Dialog states
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedReply, setSelectedReply] = useState<QuickReply | null>(null);

  // Form states
  const [editShortcut, setEditShortcut] = useState('');
  const [editMessage, setEditMessage] = useState('');
  const [newShortcut, setNewShortcut] = useState('');
  const [newMessage, setNewMessage] = useState('');

  // Handlers
  const handleView = (reply: QuickReply) => {
    setSelectedReply(reply);
    setViewDialogOpen(true);
  };

  const handleEdit = (reply: QuickReply) => {
    setSelectedReply(reply);
    setEditShortcut(reply.shortcut);
    setEditMessage(reply.message);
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
      message: `Quick reply "${selectedReply.shortcut}" has been deleted`,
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
    if (!selectedReply || !editShortcut.trim() || !editMessage.trim()) return;

    // Ensure shortcut starts with /
    const formattedShortcut = editShortcut.startsWith('/') ? editShortcut : `/${editShortcut}`;

    setQuickReplies(quickReplies.map(r =>
      r.id === selectedReply.id
        ? { ...r, shortcut: formattedShortcut, message: editMessage }
        : r
    ));

    setEditDialogOpen(false);
    setSelectedReply(null);
    setEditShortcut('');
    setEditMessage('');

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

  const handleCreate = () => {
    if (!newShortcut.trim() || !newMessage.trim()) return;

    // Ensure shortcut starts with /
    const formattedShortcut = newShortcut.startsWith('/') ? newShortcut : `/${newShortcut}`;

    const newReply: QuickReply = {
      id: Date.now().toString(),
      shortcut: formattedShortcut,
      message: newMessage
    };

    setQuickReplies([...quickReplies, newReply]);
    setCreateDialogOpen(false);
    setNewShortcut('');
    setNewMessage('');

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

  const truncateMessage = (message: string, maxLength: number = 60) => {
    return message.length > maxLength ? `${message.substring(0, maxLength)}...` : message;
  };

  // Menu Items Component (reusable for both dropdown and context menu)
  const ActionMenuItems = ({ reply }: { reply: QuickReply }) => (
    <>
      <DropdownMenuItem
        onClick={() => handleView(reply)}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Eye className="w-4 h-4" />
        View Full Message
      </DropdownMenuItem>
      <DropdownMenuItem
        onClick={() => handleEdit(reply)}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Edit2 className="w-4 h-4" />
        Edit Quick Reply
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        onClick={() => handleDelete(reply)}
        className="flex items-center gap-2 cursor-pointer text-red-600 focus:text-red-600"
      >
        <Trash2 className="w-4 h-4" />
        Delete Quick Reply
      </DropdownMenuItem>
    </>
  );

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
      <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-brand-neutral-dark flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <div>Quick Replies Management</div>
                <p className="text-sm text-brand-neutral mt-1 font-normal">
                  Manage your quick reply shortcuts for faster responses
                </p>
              </div>
            </CardTitle>
            <Button
              onClick={() => setCreateDialogOpen(true)}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Quick Reply
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-brand-secondary">
                  <TableHead className="w-[200px]">Shortcut</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead className="w-[120px] text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {quickReplies.map((reply) => (
                  <ContextMenu key={reply.id}>
                    <ContextMenuTrigger asChild>
                      <TableRow
                        className="hover:bg-brand-secondary/30 transition-colors group"
                      >
                        <TableCell>
                          <code className="px-2 py-1 bg-brand-secondary rounded text-brand-primary text-sm font-mono">
                            {reply.shortcut}
                          </code>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm text-brand-neutral">
                            {truncateMessage(reply.message)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleView(reply)}
                              className="h-8 w-8 p-0 text-brand-primary hover:bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                              title="View full message"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(reply)}
                              className="h-8 w-8 p-0 text-brand-primary hover:bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                              title="Edit"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(reply)}
                              className="h-8 w-8 p-0 text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 text-brand-neutral hover:bg-brand-secondary opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <ActionMenuItems reply={reply} />
                              </DropdownMenuContent>
                            </DropdownMenu>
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

      {/* Quick Reply Tips */}
      <Card className="border-border/70 shadow-sm bg-gradient-to-br from-brand-secondary to-white dark:from-brand-secondary/20 dark:to-transparent">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <h3 className="font-medium text-brand-neutral-dark">💬 Quick Reply Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-brand-neutral">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Use shortcuts like /hello to quickly insert predefined messages</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Shortcuts must start with a forward slash (/)</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Keep shortcuts short and memorable for quick access</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Click the <Eye className="w-3 h-3 inline mx-1" /> icon to view the full message</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Right-click on any row for quick access to actions</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Create consistent, professional messages for common scenarios</span>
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
                <Label className="text-brand-neutral-dark">Shortcut</Label>
                <div className="px-3 py-2 border border-border rounded-lg bg-brand-secondary/30">
                  <code className="text-brand-primary font-mono">
                    {selectedReply.shortcut}
                  </code>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-brand-neutral-dark">Message</Label>
                <div className="px-3 py-2 border border-border rounded-lg bg-brand-secondary/30 max-h-[300px] overflow-y-auto">
                  <p className="text-sm text-brand-neutral-dark whitespace-pre-wrap">
                    {selectedReply.message}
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
              Update the shortcut and message content
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Shortcut</Label>
              <div className="flex items-center gap-2">
                <span className="text-brand-neutral">/</span>
                <Input
                  value={editShortcut.startsWith('/') ? editShortcut.substring(1) : editShortcut}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\s/g, '');
                    setEditShortcut(value);
                  }}
                  placeholder="hello"
                  className="border-border flex-1"
                />
              </div>
              <p className="text-xs text-brand-neutral">
                No spaces allowed. This will be used as the command trigger.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Message</Label>
              <Textarea
                value={editMessage}
                onChange={(e) => setEditMessage(e.target.value)}
                placeholder="Enter the message content..."
                className="border-border min-h-[120px]"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setEditDialogOpen(false);
                setSelectedReply(null);
                setEditShortcut('');
                setEditMessage('');
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              disabled={!editShortcut.trim() || !editMessage.trim()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create Quick Reply</DialogTitle>
            <DialogDescription>
              Add a new quick reply shortcut for faster responses
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Shortcut</Label>
              <div className="flex items-center gap-2">
                <span className="text-brand-neutral">/</span>
                <Input
                  value={newShortcut.startsWith('/') ? newShortcut.substring(1) : newShortcut}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\s/g, '');
                    setNewShortcut(value);
                  }}
                  placeholder="hello"
                  className="border-border flex-1"
                />
              </div>
              <p className="text-xs text-brand-neutral">
                No spaces allowed. This will be used as the command trigger.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-brand-neutral-dark">Message</Label>
              <Textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Enter the message content..."
                className="border-border min-h-[120px]"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setCreateDialogOpen(false);
                setNewShortcut('');
                setNewMessage('');
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!newShortcut.trim() || !newMessage.trim()}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Quick Reply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{selectedReply?.shortcut}" quick reply?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove this quick reply.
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
