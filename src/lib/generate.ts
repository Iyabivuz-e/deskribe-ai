
// import { useState } from "react";
// import { toast } from "sonner";
//   const [hasGenerated, setHasGenerated] = useState(false);
// const [showUpgradeModal, setShowUpgradeModal] = useState(false);
// const [isGenerating, setIsGenerating] = useState(false);
// const [error, setError] = useState<string | null>(null);
// const [generatedOutput, setGeneratedOutput] = useState<{
//   original: string;
//   generated: string;
//   remaining: number;
// } | null>(null);

// export const handleGenerateWithRetry = async (
//     description: string,
//     industry: string,
//     retryCount = 0
//   ) => {
//     const MAX_RETRIES = 2;
    
//     if (!description.trim()) {
//       toast.error('Please enter a work description');
//       return;
//     }

//     setIsGenerating(true);
//     if (retryCount === 0) setError(null);

//     try {
//       const response = await fetch('/api/generate', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           input: description.trim(),
//           industry: industry || 'General',
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         if (response.status === 401) {
//           toast.error('Please sign in to continue');
//           return;
//         }
        
//         if (response.status === 403 && data.needsUpgrade) {
//           toast.error('Free limit reached! Upgrade for unlimited generations');
//           setShowUpgradeModal(true);
//           return;
//         }
        
//         if (response.status >= 500 && retryCount < MAX_RETRIES) {
//           toast.info(`Server error, retrying... (${retryCount + 1}/${MAX_RETRIES})`);
//           setTimeout(() => {
//             handleGenerateWithRetry(description, industry, retryCount + 1);
//           }, 1000 * (retryCount + 1));
//           return;
//         }
        
//         throw new Error(data.error || `Server error: ${response.status}`);
//       }

//       // Set the generated output with the API response
//       setGeneratedOutput({
//         original: description,
//         generated: data.description,
//         remaining: data.remaining,
//       });
      
//       setHasGenerated(true);
//       toast.success('Professional description generated! ✨');

//     } catch (error) {
//       console.error('Generation error:', error);
      
//       if (retryCount < MAX_RETRIES && error instanceof TypeError) {
//         toast.info(`Network error, retrying... (${retryCount + 1}/${MAX_RETRIES})`);
//         setTimeout(() => {
//           handleGenerateWithRetry(description, industry, retryCount + 1);
//         }, 1000 * (retryCount + 1));
//         return;
//       }
      
//       const errorMessage = error instanceof Error
//         ? error.message
//         : 'Failed to generate description. Please try again.';
      
//       setError(errorMessage);
//       toast.error(errorMessage);
//     } finally {
//       setIsGenerating(false);
//     }
//   };

//   export const handleGenerate = async (description: string, industry: string) => {
//     await handleGenerateWithRetry(description, industry);
//   };

//   export const handleRegenerate = async () => {
//     if (generatedOutput) {
//       await handleGenerateWithRetry(generatedOutput.original, 'General');
//     }
//   };

//   export const copyToClipboard = async (text: string) => {
//     try {
//       await navigator.clipboard.writeText(text);
//       toast.success('Copied to clipboard! 📋');
//     } catch (err) {
//       toast.error('Failed to copy');
//     }
//   };
