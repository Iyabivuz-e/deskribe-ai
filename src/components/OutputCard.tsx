"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, RefreshCw, Edit2, Check } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface OutputCardProps {
  generatedText: string;
  onRegenerate?: () => void;
  onSave?: (editedText: string) => void;
}

const OutputCard = ({
  generatedText = "This is a sample professional invoice line item that demonstrates how your work description will be transformed into a client-ready format.",
  onRegenerate = () => {},
  onSave = () => {},
}: OutputCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(generatedText);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(editedText);
    setIsCopied(true);
    toast({
      title: "Copied to clipboard",
      description: "The invoice line item has been copied to your clipboard.",
    });
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleEdit = () => {
    if (isEditing) {
      onSave(editedText);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleRegenerate = () => {
    onRegenerate();
  };

  return (
    <Card className="w-full bg-background border shadow-md">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="text-lg font-medium mb-2">
            Generated Invoice Line Item
          </div>

          {isEditing ? (
            <Textarea
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              className="min-h-[100px] w-full p-3 text-base"
              placeholder="Edit your invoice line item..."
            />
          ) : (
            <div className="bg-muted/30 rounded-md p-4 text-base">
              {editedText}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1"
              onClick={handleCopy}
            >
              {isCopied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {isCopied ? "Copied" : "Copy"}
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1"
              onClick={handleRegenerate}
            >
              <RefreshCw className="h-4 w-4" />
              Regenerate
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1"
              onClick={handleEdit}
            >
              {isEditing ? (
                <>
                  <Check className="h-4 w-4" />
                  Save
                </>
              ) : (
                <>
                  <Edit2 className="h-4 w-4" />
                  Edit
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OutputCard;
