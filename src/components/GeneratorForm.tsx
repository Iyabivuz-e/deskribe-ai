"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Card, CardContent } from "./ui/card";
import { Loader2, Sparkles } from "lucide-react";

interface GeneratorFormProps {
  onGenerate?: (description: string, industry: string) => Promise<void>;
  isLoading?: boolean;
  disabled?: boolean;
}

const industries = [
  { value: "technology", label: "Technology" },
  { value: "design", label: "Design & Creative" },
  { value: "marketing", label: "Marketing" },
  { value: "consulting", label: "Consulting" },
  { value: "legal", label: "Legal" },
  { value: "finance", label: "Finance" },
  { value: "healthcare", label: "Healthcare" },
  { value: "education", label: "Education" },
  { value: "construction", label: "Construction" },
  { value: "other", label: "Other" },
];

export default function GeneratorForm({
  onGenerate = async () => { },
  isLoading = false,
  disabled = false,
}: GeneratorFormProps) {
  const [description, setDescription] = useState("");
  const [industry, setIndustry] = useState("technology");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length === 0) return;

    // Pass the form data to the parent component
    await onGenerate(description, industry);
  };

  return (
    <Card className="w-full bg-background border shadow-sm">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Textarea
              placeholder="Enter your work description here..."
              className="min-h-[120px] resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isLoading || disabled}
            />
            <div className="text-xs text-muted-foreground">
              Example: "Fixed a bug in the login system and added a new feature
              for user profiles"
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-end justify-between">
            <div className="w-full sm:w-1/3">
              <label
                htmlFor="industry"
                className="text-sm font-medium block mb-2"
              >
                Industry
              </label>
              <Select
                value={industry}
                onValueChange={setIndustry}
                disabled={isLoading || disabled}
              >
                <SelectTrigger id="industry" className="w-full">
                  <SelectValue placeholder="Select industry" />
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

            <Button
              type="submit"
              className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
              disabled={
                isLoading ||
                disabled ||
                description.trim().length === 0
              }

            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Professional Description
                </>
              )}
            </Button>
            <Button
              type="button"
              onClick={() => {
                console.log("SUBMIT button clicked!");
                onGenerate?.(description, industry);
              }}
            >
              Debug Generate
            </Button>

          </div>
        </form>
      </CardContent>
    </Card>
  );
}