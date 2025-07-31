"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Zap, Crown, Plus, Trash2, Loader2 } from "lucide-react";
import { useUserProfile } from "@/hooks/useUserProfile";

interface BulkItem {
  id: string;
  input: string;
  generated?: string;
}

interface BulkGeneratorProps {
  onUpgrade?: () => void;
}

const industries = [
  { value: "technology", label: "Technology" },
  { value: "design", label: "Design & Creative" },
  { value: "marketing", label: "Marketing & Advertising" },
  { value: "consulting", label: "Consulting" },
  { value: "finance", label: "Finance & Accounting" },
  { value: "legal", label: "Legal Services" },
  { value: "healthcare", label: "Healthcare" },
  { value: "education", label: "Education" },
  { value: "retail", label: "Retail & E-commerce" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "real-estate", label: "Real Estate" },
  { value: "general", label: "General Business" },
];

export default function BulkGenerator({ onUpgrade }: BulkGeneratorProps) {
  const [items, setItems] = useState<BulkItem[]>([
    { id: '1', input: '' },
    { id: '2', input: '' },
  ]);
  const [industry, setIndustry] = useState("technology");
  const [isGenerating, setIsGenerating] = useState(false);
  const { userProfile } = useUserProfile();
  const isPremium = userProfile?.subscription_status === 'premium';

  const addItem = () => {
    if (items.length >= 10) return;
    setItems([...items, { id: Date.now().toString(), input: '' }]);
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, input: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, input } : item
    ));
  };

  const generateBulk = async () => {
    if (!isPremium) {
      onUpgrade?.();
      return;
    }

    const validItems = items.filter(item => item.input.trim());
    if (validItems.length === 0) return;

    setIsGenerating(true);
    try {
      // Process items sequentially to avoid overwhelming the API
      const updatedItems = [...items];
      
      for (const item of validItems) {
        if (!item.input.trim()) continue;
        
        const response = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            input: item.input,
            industry: industry
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const itemIndex = updatedItems.findIndex(i => i.id === item.id);
          if (itemIndex !== -1) {
            updatedItems[itemIndex].generated = data.description;
          }
        }
        
        // Small delay between requests
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      
      setItems(updatedItems);
    } catch (error) {
      console.error('Bulk generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const exportBulkResults = () => {
    const results = items
      .filter(item => item.generated)
      .map(item => `Input: ${item.input}\nGenerated: ${item.generated}`)
      .join('\n\n---\n\n');

    const blob = new Blob([results], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bulk-invoice-items-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5" />
          Bulk Generation
          {!isPremium && (
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full flex items-center gap-1">
              <Crown className="h-3 w-3" />
              Premium Feature
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="text-sm font-medium">Industry</label>
            <Select value={industry} onValueChange={setIndustry} disabled={!isPremium}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {industries.map((ind) => (
                  <SelectItem key={ind.value} value={ind.value}>
                    {ind.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={item.id} className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium w-16">Item {index + 1}:</span>
                {items.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(item.id)}
                    disabled={!isPremium}
                    className="h-6 w-6 p-0"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                )}
              </div>
              <Textarea
                placeholder="Enter work description..."
                value={item.input}
                onChange={(e) => updateItem(item.id, e.target.value)}
                disabled={!isPremium}
                className={`min-h-[60px] ${!isPremium ? 'opacity-60' : ''}`}
              />
              {item.generated && (
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-green-700 mb-1">Generated:</p>
                  <p className="text-sm">{item.generated}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={addItem}
            disabled={!isPremium || items.length >= 10}
            className="flex items-center gap-1"
          >
            <Plus className="h-3 w-3" />
            Add Item ({items.length}/10)
          </Button>
          
          {items.some(item => item.generated) && (
            <Button
              variant="outline"
              size="sm"
              onClick={exportBulkResults}
              disabled={!isPremium}
            >
              Export Results
            </Button>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            onClick={generateBulk}
            disabled={!isPremium || isGenerating || !items.some(item => item.input.trim())}
            className="flex-1"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4 mr-2" />
                Generate All Items
              </>
            )}
          </Button>
        </div>

        {!isPremium && (
          <div className="p-4 bg-muted/50 rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Generate up to 10 invoice items at once with Premium
            </p>
            <Button onClick={onUpgrade} size="sm" className="w-full">
              Upgrade to Premium
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
