import React, { useState } from 'react';
import { User, Phone, Mail, Calendar, Tag, Globe, MessageCircle, Copy } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface ContactDetailsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  contact: {
    id: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    source: string;
    labels?: string[];
    customFields?: { [key: string]: string };
  } | null;
}

export default function ContactDetailsSheet({ isOpen, onClose, contact }: ContactDetailsSheetProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (!contact) return null;

  const getSourceIcon = (source: string) => {
    switch (source.toLowerCase()) {
      case 'web':
        return <Globe className="w-4 h-4" />;
      case 'instagram':
        return <MessageCircle className="w-4 h-4" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  const getSourceColor = (source: string) => {
    switch (source.toLowerCase()) {
      case 'web':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'instagram':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[40%] sm:max-w-none p-0 overflow-hidden">
        <SheetHeader className="p-6 pb-4 border-b border-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-brand-primary" />
            </div>
            <div>
              <SheetTitle className="text-xl font-semibold text-brand-neutral-dark">
                Contact Details
              </SheetTitle>
              <SheetDescription className="text-brand-neutral mt-1">
                Detailed information for {contact.name}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-auto p-6 space-y-6 h-[calc(100vh-120px)]">
          {/* Basic Information */}
          <Card className="border-border">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-brand-neutral-dark">
                <User className="w-5 h-5 text-brand-primary" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-brand-neutral" />
                    <div>
                      <p className="text-sm text-brand-neutral">Name</p>
                      <p className="font-medium text-brand-neutral-dark">{contact.name}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => copyToClipboard(contact.name, 'name')}
                  >
                    {copiedField === 'name' ? <span className="text-xs text-brand-accent">Copied!</span> : <Copy className="w-3 h-3" />}
                  </Button>
                </div>

                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-brand-neutral" />
                    <div>
                      <p className="text-sm text-brand-neutral">Phone</p>
                      <p className="font-medium text-brand-neutral-dark">{contact.phone}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => copyToClipboard(contact.phone, 'phone')}
                  >
                    {copiedField === 'phone' ? <span className="text-xs text-brand-accent">Copied!</span> : <Copy className="w-3 h-3" />}
                  </Button>
                </div>

                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-brand-neutral" />
                    <div>
                      <p className="text-sm text-brand-neutral">Email</p>
                      <p className="font-medium text-brand-neutral-dark">{contact.email || 'N/A'}</p>
                    </div>
                  </div>
                  {contact.email && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => copyToClipboard(contact.email, 'email')}
                    >
                      {copiedField === 'email' ? <span className="text-xs text-brand-accent">Copied!</span> : <Copy className="w-3 h-3" />}
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-brand-neutral" />
                  <div>
                    <p className="text-sm text-brand-neutral">Date Added</p>
                    <p className="font-medium text-brand-neutral-dark">{contact.date}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Source & Labels */}
          <Card className="border-border">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-brand-neutral-dark">
                <Tag className="w-5 h-5 text-brand-primary" />
                Source & Labels
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  {getSourceIcon(contact.source)}
                  <span className="text-sm text-brand-neutral">Source:</span>
                </div>
                <Badge variant="outline" className={getSourceColor(contact.source)}>
                  {contact.source}
                </Badge>
              </div>

              {contact.labels && contact.labels.length > 0 && (
                <div>
                  <p className="text-sm text-brand-neutral mb-2">Labels:</p>
                  <div className="flex flex-wrap gap-2">
                    {contact.labels.map((label, index) => (
                      <Badge key={index} variant="secondary" className="bg-brand-secondary text-brand-neutral-dark">
                        {label}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Custom Fields */}
          {contact.customFields && Object.keys(contact.customFields).length > 0 && (
            <Card className="border-border">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-brand-neutral-dark">
                  <Tag className="w-5 h-5 text-brand-primary" />
                  Custom Fields
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4">
                {Object.entries(contact.customFields).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between group">
                    <div>
                      <p className="text-sm text-brand-neutral capitalize">{key}:</p>
                      <p className="font-medium text-brand-neutral-dark">{value}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => copyToClipboard(value, key)}
                    >
                      {copiedField === key ? <span className="text-xs text-brand-accent">Copied!</span> : <Copy className="w-3 h-3" />}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
