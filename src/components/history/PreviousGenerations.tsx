"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { 
  FileText, 
  Copy, 
  Trash2, 
  Edit2, 
  Search, 
  Filter,
  Clock,
  Sparkles,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface History {
  id: string;
  input_text: string;
  output_text: string;
  created_at?: string;
  industry?: string;
}

interface HistoryItemProps {
  hist: History;
  onCopy: (text: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

type Props = {
  history: History[];
  loading: boolean;
  error: string | null;
  handleCopy: (text: string) => void;
  handleDelete: (id: string) => void;
  handleEdit: (item: History) => void;
};

// Loading Skeleton
const HistorySkeleton = () => (
  <div className="space-y-6">
    {[...Array(3)].map((_, i) => (
      <Card key={i} className="animate-pulse bg-card/30 backdrop-blur-xl border border-border/50">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="h-4 w-32 bg-muted/50 rounded"></div>
            <div className="h-20 bg-muted/30 rounded-xl"></div>
            <div className="h-20 bg-muted/30 rounded-xl"></div>
            <div className="flex gap-2">
              <div className="h-8 w-20 bg-muted/30 rounded-lg"></div>
              <div className="h-8 w-16 bg-muted/30 rounded-lg"></div>
              <div className="h-8 w-16 bg-muted/30 rounded-lg"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
);

// Individual History Item Component
const HistoryItem = ({ hist, onCopy, onDelete, onEdit }: HistoryItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(hist.output_text);

  const handleSaveEdit = () => {
    onEdit(hist.id, editedText);
    setIsEditing(false);
  };

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'Recently';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className="group relative overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 hover:border-primary/30 transition-all duration-500 shadow-lg hover:shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <CardContent className="relative p-6 space-y-6">
        {/* Header with timestamp */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{formatDate(hist.created_at)}</span>
            {hist.industry && (
              <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                {hist.industry}
              </span>
            )}
          </div>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
        </div>

        {/* Original Description */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-muted/50 to-muted/30">
              <FileText className="h-4 w-4 text-muted-foreground" />
            </div>
            <h4 className="text-sm font-medium text-muted-foreground">
              Original Description
            </h4>
          </div>
          <div className="p-4 bg-muted/30 backdrop-blur-sm rounded-xl border border-border/30">
            <p className="text-sm leading-relaxed">{hist.input_text}</p>
          </div>
        </div>

        {/* Generated Result */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <h4 className="text-sm font-medium text-muted-foreground">
              Professional Line Item
            </h4>
          </div>
          <div className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
            {isEditing ? (
              <div className="space-y-3">
                <textarea
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="w-full bg-transparent border-none outline-none resize-none font-medium leading-relaxed text-sm"
                  rows={4}
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleSaveEdit}
                    className="bg-green-500 hover:bg-green-600 text-white"
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setIsEditing(false);
                      setEditedText(hist.output_text);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <p className="font-medium leading-relaxed text-sm">{editedText}</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border/30">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-background/50 backdrop-blur-sm hover:bg-green-500/10 hover:border-green-500/50 transition-all duration-300"
            onClick={() => onCopy(editedText)}
          >
            <Copy className="h-3 w-3" />
            Copy
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-background/50 backdrop-blur-sm hover:bg-blue-500/10 hover:border-blue-500/50 transition-all duration-300"
            onClick={() => setIsEditing(!isEditing)}
            disabled={isEditing}
          >
            <Edit2 className="h-3 w-3" />
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-background/50 backdrop-blur-sm hover:bg-red-500/10 hover:border-red-500/50 text-red-500 hover:text-red-600 transition-all duration-300"
            onClick={() => onDelete(hist.id)}
          >
            <Trash2 className="h-3 w-3" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default function PreviousGenerations(): History {
  const [history, setHistory] = useState<History[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch('/api/history');
        if (!res.ok) throw new Error('Failed to fetch history');
        const data = await res.json();
        setHistory(data);
      } catch (err: any) {
        setError(err.message);
        toast.error('Failed to load history');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard! 📋');
    } catch {
      toast.error('Failed to copy');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/history/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      
      setHistory(prev => prev.filter(item => item.id !== id));
      toast.success('Generation deleted');
    } catch {
      toast.error('Failed to delete generation');
    }
  };

  const handleEdit = async (id: string, newText: string) => {
    try {
      const res = await fetch(`/api/history/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ output_text: newText })
      });
      
      if (!res.ok) throw new Error('Failed to update');
      
      setHistory(prev => prev.map(item => 
        item.id === id ? { ...item, output_text: newText } : item
      ));
      toast.success('Generation updated');
    } catch {
      toast.error('Failed to update generation');
    }
  };

    const getTime = (dateStr?: string) => dateStr ? new Date(dateStr).getTime() : 0;

  // Filter and sort history
  const filteredHistory = history
    .filter((item) =>
      item.input_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.output_text.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return getTime(a.created_at) - getTime(b.created_at);
        case "newest":
        default:
          return getTime(b.created_at) - getTime(a.created_at);
      }
    });

  if (loading) return <HistorySkeleton />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="relative overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
        <CardHeader className="relative">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl font-semibold">
                  Generation History ({filteredHistory.length})
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Your previous AI-generated invoice line items
                </p>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="flex gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search generations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50"
                />
              </div>
              <Select value={sortBy} onValueChange={(val: "newest" | "oldest") => setSortBy(val)}>
                <SelectTrigger className="w-32 bg-background/50 backdrop-blur-sm border-border/50">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="oldest">Oldest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Error State */}
      {error && (
        <Card className="bg-red-500/10 border-red-500/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
              <AlertCircle className="h-5 w-5" />
              <p>Error loading history: {error}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* No Results or Empty State */}
      {filteredHistory.length === 0 ? (
        <Card className="bg-card/30 backdrop-blur-xl border border-border/50">
          <CardContent className="p-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-muted/30 rounded-2xl flex items-center justify-center">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-muted-foreground">
                  {searchTerm ? "No matching generations" : "No generations yet"}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {searchTerm
                    ? "Try adjusting your search terms"
                    : "Start generating professional line items to see them here"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredHistory.map((hist) => (
            <HistoryItem
              key={hist.id}
              hist={hist}
              onCopy={handleCopy}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}
