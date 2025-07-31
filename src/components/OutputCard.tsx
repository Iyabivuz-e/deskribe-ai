"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, RefreshCw, Edit2, Check, Sparkles, FileText, Download } from "lucide-react";

interface OutputCardProps {
  generatedText: string;
  inputText?: string;
  industry?: string;
  onRegenerate?: () => void;
  onSave?: (editedText: string) => void;
  onCopy?: (text: string) => void;
  onUpgrade?: () => void;
}

const OutputCard = ({
  generatedText,
  inputText = "",
  industry = "general",
  onRegenerate = () => {},
  onSave = () => {},
  onCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  },
  onUpgrade = () => {},
}: OutputCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(generatedText);
  const [isCopied, setIsCopied] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  useEffect(() => {
    setEditedText(generatedText);
  }, [generatedText]);

  const handleCopy = async () => {
    try {
      await onCopy(editedText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleEdit = () => {
    if (isEditing) {
      onSave(editedText);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    await onRegenerate();
    setTimeout(() => setIsRegenerating(false), 500);
  };

  const wordCount = editedText?.split(/\s+/).filter(word => word.length > 0).length;

  return (
    <Card className="group relative overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 hover:border-primary/30 transition-all duration-500 shadow-lg hover:shadow-xl">
      {/* Success Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <CardContent className="relative p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-green-500/20 to-primary/20">
              <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-green-700 dark:text-green-300">
                Professional Invoice Line Item
              </h3>
              <p className="text-sm text-muted-foreground">
                {wordCount} words • Ready for client presentation
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-medium text-green-600 dark:text-green-400">
              ✨ AI Generated
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <div className="relative">
            {isEditing ? (
              <div className="space-y-3">
                <Textarea
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="min-h-[120px] w-full p-4 text-base leading-relaxed bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 focus:bg-background/80 transition-all duration-300 resize-none"
                  placeholder="Edit your professional invoice line item..."
                />
                <div className="text-xs text-muted-foreground text-right">
                  {editedText.length} characters
                </div>
              </div>
            ) : (
              <div className="relative bg-gradient-to-br from-muted/30 to-muted/10 backdrop-blur-sm rounded-xl p-6 border border-border/30">
                <div className="text-base leading-relaxed text-foreground/90">
                  {editedText}
                </div>
                
                {/* Subtle decoration */}
                <div className="absolute top-4 right-4 opacity-20">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-border/30">
            <Button
              variant="outline"
              size="sm"
              className="group/btn flex items-center gap-2 px-4 py-2 bg-background/50 backdrop-blur-sm border-border/50 hover:border-green-500/50 hover:bg-green-500/5 rounded-lg transition-all duration-300"
              onClick={handleCopy}
              disabled={!editedText?.trim()}
            >
              {isCopied ? (
                <>
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-green-600 dark:text-green-400 font-medium">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 group-hover/btn:text-green-500 transition-colors" />
                  <span>Copy</span>
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="group/btn flex items-center gap-2 px-4 py-2 bg-background/50 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:bg-primary/5 rounded-lg transition-all duration-300"
              onClick={handleRegenerate}
              disabled={isRegenerating}
            >
              <RefreshCw className={`h-4 w-4 group-hover/btn:text-primary transition-all ${isRegenerating ? 'animate-spin' : ''}`} />
              <span>{isRegenerating ? 'Regenerating...' : 'Regenerate'}</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="group/btn flex items-center gap-2 px-4 py-2 bg-background/50 backdrop-blur-sm border-border/50 hover:border-blue-500/50 hover:bg-blue-500/5 rounded-lg transition-all duration-300"
              onClick={handleEdit}
            >
              {isEditing ? (
                <>
                  <Check className="h-4 w-4 text-blue-500" />
                  <span className="text-blue-600 dark:text-blue-400 font-medium">Save Changes</span>
                </>
              ) : (
                <>
                  <Edit2 className="h-4 w-4 group-hover/btn:text-blue-500 transition-colors" />
                  <span>Edit</span>
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="group/btn flex items-center gap-2 px-4 py-2 bg-background/50 backdrop-blur-sm border-border/50 hover:border-green-500/50 hover:bg-green-500/5 rounded-lg transition-all duration-300"
              onClick={onUpgrade}
            >
              <Download className="h-4 w-4 group-hover/btn:text-green-500 transition-colors" />
              <span>Export</span>
            </Button>
          </div>

          {/* Footer Info */}
          <div className="bg-muted/20 rounded-lg p-4 border border-border/20">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>This professional description is ready to use in your invoices, proposals, or project documentation.</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OutputCard;