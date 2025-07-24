"use client"

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Copy, Edit2, FileText, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";

type GeneratedOutput = {
  original: string;
  generated: string;
  remaining: number;
};

type OutputCardProps = {
  generatedOutput: GeneratedOutput | null;
  copyToClipboard: (text: string) => void;
  handleRegenerate: () => void;
};
// Enhanced Output Card
export const OutputCard = ({ generatedOutput, copyToClipboard, handleRegenerate }: OutputCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(generatedOutput?.generated || "");

  useEffect(() => {
    setEditedText(generatedOutput?.generated || "");
  }, [generatedOutput]);

  if (!generatedOutput) return null;

  return (
    <Card className="group relative overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 hover:border-primary/30 transition-all duration-500 shadow-lg hover:shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <CardHeader className="relative">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-green-500/20 to-primary/20">
            <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <CardTitle className="text-xl font-semibold text-green-700 dark:text-green-300">
              Generated Result
            </CardTitle>
            <p className="text-sm text-muted-foreground">Ready for professional use</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-6">
        {/* Original Description */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Original Description</h4>
          <div className="p-4 bg-muted/30 rounded-xl border border-border/30">
            <p className="text-sm leading-relaxed">{generatedOutput.original}</p>
          </div>
        </div>

        {/* Generated Result */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Professional Line Item</h4>
          <div className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
            {isEditing ? (
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                className="w-full bg-transparent border-none outline-none resize-none font-medium leading-relaxed"
                rows={4}
              />
            ) : (
              <p className="font-medium leading-relaxed">{editedText}</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-border/30">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-background/50 backdrop-blur-sm hover:bg-green-500/10 hover:border-green-500/50 transition-all duration-300"
            onClick={() => copyToClipboard(editedText)}
          >
            <Copy className="h-4 w-4" />
            Copy
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-background/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
            onClick={handleRegenerate}
          >
            <RefreshCw className="h-4 w-4" />
            Regenerate
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-background/50 backdrop-blur-sm hover:bg-blue-500/10 hover:border-blue-500/50 transition-all duration-300"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit2 className="h-4 w-4" />
            {isEditing ? "Save" : "Edit"}
          </Button>
        </div>

        {/* Usage Info */}
        {generatedOutput.remaining !== undefined && (
          <div className="bg-muted/20 rounded-lg p-3 border border-border/20">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>{generatedOutput.remaining} generations remaining this month</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};