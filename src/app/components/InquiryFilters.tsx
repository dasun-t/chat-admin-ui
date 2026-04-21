import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import ModernDatePicker from './ModernDatePicker';
import { Search, Filter, Download, RefreshCw, Calendar } from 'lucide-react';
import { cn } from './ui/utils';

interface InquiryFiltersProps {
  onFilterChange?: (filters: any) => void;
  onExport?: () => void;
}

export default function InquiryFilters({ onFilterChange, onExport }: InquiryFiltersProps) {
  const [filterType, setFilterType] = useState<'name' | 'channel' | 'form_name' | 'ticket_id' | 'status'>('name');
  const [filterValue, setFilterValue] = useState('');
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const filterOptions = [
    { value: 'name', label: 'Name' },
    { value: 'channel', label: 'Channel' },
    { value: 'form_name', label: 'Form Name' },
    { value: 'ticket_id', label: 'Ticket ID' },
    { value: 'status', label: 'Status' }
  ];

  const channelOptions = [
    { value: 'web', label: 'Web' },
    { value: 'whatsapp', label: 'WhatsApp' },
    { value: 'messenger', label: 'Messenger' },
    { value: 'instagram', label: 'Instagram' }
  ];

  const statusOptions = [
    { value: 'new', label: 'New Inquiry' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' }
  ];

  const handleApplyFilter = () => {
    const filters = {
      type: filterType,
      value: filterValue,
      startDate,
      endDate
    };
    onFilterChange?.(filters);
  };

  const handleClearFilters = () => {
    setFilterValue('');
    setStartDate(undefined);
    setEndDate(undefined);
    onFilterChange?.({});
  };

  const renderFilterInput = () => {
    if (filterType === 'channel') {
      return (
        <Select value={filterValue} onValueChange={setFilterValue}>
          <SelectTrigger className="bg-white border-border">
            <SelectValue placeholder="Select channel..." />
          </SelectTrigger>
          <SelectContent>
            {channelOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    } else if (filterType === 'status') {
      return (
        <Select value={filterValue} onValueChange={setFilterValue}>
          <SelectTrigger className="bg-white border-border">
            <SelectValue placeholder="Select status..." />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    } else {
      return (
        <Input
          placeholder={`Search by ${filterType.replace('_', ' ')}...`}
          value={filterValue}
          onChange={(e) => setFilterValue(e.target.value)}
          className="bg-white border-border"
        />
      );
    }
  };

  return (
    <Card className="p-6 mb-6 shadow-sm border-border">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-brand-primary" />
            <h3 className="font-semibold text-brand-neutral-dark">Filter Inquiries</h3>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={cn(
                "flex items-center gap-2",
                showAdvanced && "bg-brand-primary/10 text-brand-primary border-brand-primary/30"
              )}
            >
              <Calendar className="w-4 h-4" />
              {showAdvanced ? 'Hide Date Filter' : 'Show Date Filter'}
            </Button>
            
            <Button
              variant="outline"
              onClick={onExport}
              className="flex items-center gap-2 text-brand-primary border-brand-primary/30 hover:bg-brand-primary/10"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Main Filter Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-2">
            <Select value={filterType} onValueChange={(value: any) => setFilterType(value)}>
              <SelectTrigger className="bg-white border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-6">
            {renderFilterInput()}
          </div>

          <div className="md:col-span-4 flex gap-2">
            <Button 
              onClick={handleApplyFilter}
              className="flex-1 bg-brand-primary hover:bg-brand-primary-dark text-white"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handleClearFilters}
              className="flex-1 border-border hover:bg-brand-secondary"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>

        {/* Advanced Date Filter */}
        {showAdvanced && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
            <div>
              <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                Start Date
              </label>
              <ModernDatePicker
                value={startDate}
                onChange={setStartDate}
                placeholder="Select start date..."
                className="w-full"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-brand-neutral-dark mb-2">
                End Date
              </label>
              <ModernDatePicker
                value={endDate}
                onChange={setEndDate}
                placeholder="Select end date..."
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}