// import { Ollama } from "@langchain/ollama";

// export async function generateInvoiceWithOllama(input: string, industry?: string): Promise<string> {
//     const prompt = `<SYSTEM>
// You are an expert billing specialist with 15+ years of experience creating professional invoices across multiple industries. Your task is to transform basic work descriptions into compelling, professional invoice line items that clearly communicate value delivered.
// </SYSTEM>

// <TASK>
// Transform this work description: "${input}"
// Industry context: ${industry || 'General Business'}
// </TASK>

// <REQUIREMENTS>
// 1. LENGTH: 20-75 words (concise yet comprehensive)
// 2. STRUCTURE: [Service Category]: [Detailed deliverables and outcomes achieved]
// 3. LANGUAGE: Professional, action-oriented, value-focused
// 4. INCLUDE: Specific deliverables, methodologies used, tangible outcomes
// 5. AVOID: Vague terms like "worked on," "helped with," "did some"
// 6. TONE: Confident and results-driven
// </REQUIREMENTS>

// <EXAMPLES>
// Input: "logo design"
// Output: Brand Identity Development: Custom logo conceptualization and creation including primary mark, alternative versions, comprehensive color palette, typography system, and delivery of production-ready files in vector and raster formats with brand usage guidelines

// Input: "website maintenance"  
// Output: Website Optimization & Maintenance: Performance diagnostics, security vulnerability patches, plugin updates, database optimization, mobile responsiveness enhancements, and comprehensive site health audit with detailed improvement recommendations

// Input: "social media posts"
// Output: Strategic Social Media Content Creation: Research-driven content development, engaging visual design, platform-optimized copy, hashtag strategy implementation, and scheduled posting across multiple channels with performance tracking setup
// </EXAMPLES>

// <INDUSTRY_CONTEXT>
// ${getIndustryContext(industry)}
// </INDUSTRY_CONTEXT>

// Generate the professional invoice line item now. Respond with ONLY the invoice description, no additional text or formatting.`;

//     const llm = new Ollama({
//         model: "gpt-oss", // or "gpt-oss-120b" for more complex tasks
//         temperature: 0.6, // Lower for consistency
//         maxRetries: 3,
//         numPredict: 100,
//         topK: 15,
//         topP: 0.85,
//         // GPT-OSS specific parameters
//         repeatPenalty: 1.1,
//         seed: -1, // For reproducible results if needed
//     });

//     try {
//         const response = await llm.invoke(prompt);

//         // Clean and validate the response
//         let cleanedResponse = response.trim();

//         // Remove any unwanted prefixes or suffixes that the model might add
//         cleanedResponse = cleanedResponse
//             .replace(/^(Output:|Result:|Invoice Item:|Line Item:)\s*/i, '')
//             .replace(/\n[\s\S]*$/, '') // Remove everything after first line break
//             .trim();

//         // Ensure minimum quality - if response is too short or generic, provide fallback
//         if (cleanedResponse.length < 20 ||
//             cleanedResponse.toLowerCase().includes('worked on') ||
//             cleanedResponse.toLowerCase().includes('did some')) {

//             // Fallback professional description
//             const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
//             cleanedResponse = `Professional ${capitalizedInput} Services: Comprehensive ${input.toLowerCase()} including planning, execution, and delivery of high-quality results tailored to client specifications and industry standards`;
//         }

//         // Ensure proper length (15-80 words)
//         const wordCount = cleanedResponse.split(/\s+/).length;
//         if (wordCount > 80) {
//             // Truncate at sentence boundary if too long
//             const sentences = cleanedResponse.split(/[.!?]/);
//             cleanedResponse = sentences[0] + (sentences[0].endsWith('.') ? '' : '.');
//         }

//         return cleanedResponse;

//     } catch (error) {
//         console.error('Error generating invoice item:', error);

//         // Fallback response in case of API failure
//         const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
//         return `Professional ${capitalizedInput} Services: Comprehensive ${input.toLowerCase()} services delivered according to agreed specifications and industry best practices`;
//     }
// }

// function getIndustryContext(industry?: string): string {
//     const contexts = {
//         'Design': 'Focus on creative process, design thinking methodology, brand strategy, and visual communication outcomes',
//         'Development': 'Emphasize technical implementation, coding standards, testing procedures, deployment processes, and system architecture',
//         'Marketing': 'Highlight strategic planning, market research, campaign optimization, ROI measurement, and audience targeting',
//         'Consulting': 'Stress analytical approach, strategic recommendations, implementation support, and measurable business impact',
//         'Writing': 'Emphasize research depth, editorial process, SEO optimization, brand voice consistency, and content strategy',
//         'Legal': 'Focus on legal research, document preparation, compliance requirements, and risk mitigation',
//         'Accounting': 'Highlight financial analysis, compliance procedures, reporting accuracy, and business insights',
//         'Photography': 'Emphasize creative direction, technical expertise, post-processing, and final deliverable formats',
//         'Video': 'Focus on production planning, filming techniques, post-production workflow, and final output specifications'
//     };

//     return contexts[industry as keyof typeof contexts] || 'Focus on professional methodology, quality deliverables, and measurable client value';
// }

// // Alternative function with industry-specific templates for even better results
// export async function generateInvoiceWithIndustryTemplate(input: string, industry?: string): Promise<string> {
//     const industryTemplates = {
//         'Design': 'Creative design services including conceptualization, iteration, and final delivery',
//         'Development': 'Software development services including coding, testing, and deployment',
//         'Marketing': 'Strategic marketing services including research, planning, and execution',
//         'Consulting': 'Professional consulting services including analysis, recommendations, and implementation support',
//         'Writing': 'Professional writing services including research, drafting, and editing',
//         'Photography': 'Professional photography services including shoot planning, image capture, and post-processing',
//         'Video': 'Video production services including planning, filming, and post-production editing',
//         'Legal': 'Legal services including research, document preparation, and consultation',
//         'Accounting': 'Accounting services including bookkeeping, analysis, and financial reporting',
//         'General': 'Professional services including planning, execution, and delivery of quality results'
//     };

//     const template = industryTemplates[industry as keyof typeof industryTemplates] || industryTemplates.General;

//     const enhancedPrompt = `Transform "${input}" into a professional invoice line item for ${industry || 'General'} industry.

// Use this structure: [Service Name]: ${template} with specific focus on ${input}.

// Requirements:
// - 20-60 words
// - Professional terminology
// - Specific deliverables
// - Value-focused language

// Generate now:`;

//     const llm = new Ollama({
//         model: "mistral",
//         temperature: 0.2,
//         maxRetries: 2,
//         numPredict: 80,
//     });

//     try {
//         const response = await llm.invoke(enhancedPrompt);
//         return response.trim().replace(/^(Output:|Result:)\s*/i, '');
//     } catch (error) {
//         // Use template-based fallback
//         const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
//         return `${capitalizedInput} Services: ${template.replace('including', `for ${input.toLowerCase()} including`)}`;
//     }
// }



// import { InferenceClient } from "@huggingface/inference";

// // Initialize Hugging Face client
// const hf = new InferenceClient(process.env.HUGGINGFACE_API_KEY);

// export async function generateInvoiceWithOllama(input: string, industry?: string): Promise<string> {
//     const prompt = `<SYSTEM>
// You are an expert billing specialist with 15+ years of experience creating professional invoices across multiple industries. Your task is to transform basic work descriptions into compelling, professional invoice line items that clearly communicate value delivered.
// </SYSTEM>

// <TASK>
// Transform this work description: "${input}"
// Industry context: ${industry || 'General Business'}
// </TASK>

// <REQUIREMENTS>
// 1. LENGTH: 20-75 words (concise yet comprehensive)
// 2. STRUCTURE: [Service Category]: [Detailed deliverables and outcomes achieved]
// 3. LANGUAGE: Professional, action-oriented, value-focused
// 4. INCLUDE: Specific deliverables, methodologies used, tangible outcomes
// 5. AVOID: Vague terms like "worked on," "helped with," "did some"
// 6. TONE: Confident and results-driven
// </REQUIREMENTS>

// <EXAMPLES>
// Input: "logo design"
// Output: Brand Identity Development: Custom logo conceptualization and creation including primary mark, alternative versions, comprehensive color palette, typography system, and delivery of production-ready files in vector and raster formats with brand usage guidelines

// Input: "website maintenance"  
// Output: Website Optimization & Maintenance: Performance diagnostics, security vulnerability patches, plugin updates, database optimization, mobile responsiveness enhancements, and comprehensive site health audit with detailed improvement recommendations

// Input: "social media posts"
// Output: Strategic Social Media Content Creation: Research-driven content development, engaging visual design, platform-optimized copy, hashtag strategy implementation, and scheduled posting across multiple channels with performance tracking setup
// </EXAMPLES>

// <INDUSTRY_CONTEXT>
// ${getIndustryContext(industry)}
// </INDUSTRY_CONTEXT>

// Generate the professional invoice line item now. Respond with ONLY the invoice description, no additional text or formatting.`;

//     try {
//         // Using Hugging Face Chat Completions API with Llama 3.1
//         const response = await hf.chatCompletion({
//             // model: "meta-llama/Llama-3.1-8B-Instruct"
//             model: "Qwen/Qwen2.5-7B-Instruct" , // Using Llama 3.1 8B Instruct model
//             messages: [
//                 {
//                     role: "user",
//                     content: prompt
//                 }
//             ],
//             max_tokens: 150,
//             temperature: 0.3,
//             top_p: 0.85,
//         });

//         let cleanedResponse = response.choices[0]?.message?.content?.trim() || '';

//         // Debug logging
//         console.log('HF API Response:', {
//             // model: "meta-llama/Llama-3.1-8B-Instruct",
//             model: "Qwen/Qwen2.5-7B-Instruct",
//             rawResponse: cleanedResponse,
//             input,
//             industry
//         });

//         // Clean and validate the response
//         cleanedResponse = cleanedResponse
//             .replace(/^(Output:|Result:|Invoice Item:|Line Item:|Description:)\s*/i, '')
//             .replace(/^["']|["']$/g, '') // Remove quotes
//             .replace(/\n[\s\S]*$/, '') // Remove everything after first line break
//             .trim();

//         // Ensure minimum quality - if response is too short or generic, provide fallback
//         if (cleanedResponse.length < 20 ||
//             cleanedResponse.toLowerCase().includes('worked on') ||
//             cleanedResponse.toLowerCase().includes('did some') ||
//             !cleanedResponse.includes(':')) {

//             // Fallback professional description
//             const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
//             cleanedResponse = `Professional ${capitalizedInput} Services: Comprehensive ${input.toLowerCase()} including planning, execution, and delivery of high-quality results tailored to client specifications and industry standards`;
//         }

//         // Ensure proper length (15-80 words)
//         const wordCount = cleanedResponse.split(/\s+/).length;
//         if (wordCount > 80) {
//             // Truncate at sentence boundary if too long
//             const sentences = cleanedResponse.split(/[.!?]/);
//             cleanedResponse = sentences[0] + (sentences[0].endsWith('.') ? '' : '.');
//         }

//         return cleanedResponse;

//     } catch (error) {
//         console.error('Error generating invoice item with Hugging Face Llama:', error);
//         console.error('Error details:', {
//             message: error instanceof Error ? error.message : 'Unknown error',
//             stack: error instanceof Error ? error.stack : undefined,
//             input,
//             industry
//         });

//         // Fallback response in case of API failure
//         const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
//         return `Professional ${capitalizedInput} Services: Comprehensive ${input.toLowerCase()} services delivered according to agreed specifications and industry best practices`;
//     }
// }

// function getIndustryContext(industry?: string): string {
//     const contexts = {
//         'Design': 'Focus on creative process, design thinking methodology, brand strategy, and visual communication outcomes',
//         'Development': 'Emphasize technical implementation, coding standards, testing procedures, deployment processes, and system architecture',
//         'Marketing': 'Highlight strategic planning, market research, campaign optimization, ROI measurement, and audience targeting',
//         'Consulting': 'Stress analytical approach, strategic recommendations, implementation support, and measurable business impact',
//         'Writing': 'Emphasize research depth, editorial process, SEO optimization, brand voice consistency, and content strategy',
//         'Legal': 'Focus on legal research, document preparation, compliance requirements, and risk mitigation',
//         'Accounting': 'Highlight financial analysis, compliance procedures, reporting accuracy, and business insights',
//         'Photography': 'Emphasize creative direction, technical expertise, post-processing, and final deliverable formats',
//         'Video': 'Focus on production planning, filming techniques, post-production workflow, and final output specifications'
//     };

//     return contexts[industry as keyof typeof contexts] || 'Focus on professional methodology, quality deliverables, and measurable client value';
// }

// // Alternative function with industry-specific templates for even better results
// export async function generateInvoiceWithIndustryTemplate(input: string, industry?: string): Promise<string> {
//     const industryTemplates = {
//         'Design': 'Creative design services including conceptualization, iteration, and final delivery',
//         'Development': 'Software development services including coding, testing, and deployment',
//         'Marketing': 'Strategic marketing services including research, planning, and execution',
//         'Consulting': 'Professional consulting services including analysis, recommendations, and implementation support',
//         'Writing': 'Professional writing services including research, drafting, and editing',
//         'Photography': 'Professional photography services including shoot planning, image capture, and post-processing',
//         'Video': 'Video production services including planning, filming, and post-production editing',
//         'Legal': 'Legal services including research, document preparation, and consultation',
//         'Accounting': 'Accounting services including bookkeeping, analysis, and financial reporting',
//         'General': 'Professional services including planning, execution, and delivery of quality results'
//     };

//     const template = industryTemplates[industry as keyof typeof industryTemplates] || industryTemplates.General;

//     const enhancedPrompt = `Transform "${input}" into a professional invoice line item for ${industry || 'General'} industry.

// Use this structure: [Service Name]: ${template} with specific focus on ${input}.

// Requirements:
// - 20-60 words
// - Professional terminology
// - Specific deliverables
// - Value-focused language

// Generate now:`;

//     try {
//         // Using Hugging Face for the template version too
//         const response = await hf.chatCompletion({
//             model: "meta-llama/Llama-3.1-8B-Instruct",
//             messages: [
//                 {
//                     role: "user",
//                     content: enhancedPrompt
//                 }
//             ],
//             max_tokens: 100,
//             temperature: 0.2,
//         });

//         let result = response.choices[0]?.message?.content?.trim() || '';
//         return result.replace(/^(Output:|Result:|Generate now:)\s*/i, '');
//     } catch (error) {
//         console.error('Error with HF template generation:', error);
//         // Use template-based fallback
//         const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
//         return `${capitalizedInput} Services: ${template.replace('including', `for ${input.toLowerCase()} including`)}`;
//     }
// }

import { InferenceClient } from "@huggingface/inference";
import { OpenAI } from "openai"

// Initialize Hugging Face client lazily
let hf: InferenceClient | null = null;
function getHfClient() {
    if (!hf && process.env.HUGGINGFACE_API_KEY) {
        hf = new InferenceClient(process.env.HUGGINGFACE_API_KEY);
    }
    return hf;
}

// Initialize OpenAI client lazily
let client: OpenAI | null = null;
function getOpenAIClient() {
    if (!client && process.env.HUGGINGFACE_API_KEY) {
        client = new OpenAI({
            baseURL: "https://router.huggingface.co/v1",
            apiKey: process.env.HUGGINGFACE_API_KEY,
        });
    }
    return client;
}

// Technical level configurations
export type TechnicalLevel = 'CLIENT_FRIENDLY' | 'BALANCED' | 'TECHNICAL';

// Available models with fallback priority
const AVAILABLE_MODELS = [
    "openai/gpt-oss-120b", // This is the only one that works with your providers
];

// Enhanced prompt templates for different technical levels
const PROMPT_TEMPLATES = {
    CLIENT_FRIENDLY: `You are a professional billing specialist. Create a client-friendly invoice line for: "{input}"

REQUIREMENTS:
- Format: [Service Category]: [Clear deliverables and business benefits]
- Length: 25-50 words
- Professional but accessible language
- Focus on OUTCOMES over technical methods
- Minimize jargon, explain when necessary
- Industry: {industry}

EXAMPLES:
"contact form" → Professional Contact Form Development: Custom-designed inquiry form with mobile optimization, spam protection, and automated response system, enabling seamless customer communication and 25% improvement in lead quality

"logo design" → Brand Identity Creation: Complete logo design package including primary logo, color variations, and brand guidelines, delivered in all necessary formats for print and digital use across marketing materials

"website maintenance" → Website Health & Performance Services: Regular security updates, speed optimization, backup management, and functionality testing to ensure reliable site performance and enhanced user experience

"bug fix" → System Issue Resolution: Comprehensive problem diagnosis and solution implementation with testing protocols to ensure stable, reliable operation and improved user satisfaction

Avoid excessive technical jargon. Focus on business value and clear outcomes.
Respond with ONLY the invoice description. No tables, headers, or additional formatting.`,

    BALANCED: `You are a professional billing specialist. Create a balanced invoice line for: "{input}"

REQUIREMENTS:
- Format: [Service Category]: [Clear deliverables with light technical context]
- Length: 25-55 words
- Professional language with minimal, explained technical terms
- Balance technical competence with client understanding
- Focus on deliverables AND outcomes
- Industry: {industry}

EXAMPLES:
"contact form" → Professional Contact Form Solution: Custom form design and development with mobile-responsive layout, anti-spam security measures, automated email notifications, and visitor tracking capabilities, resulting in streamlined customer inquiries and improved lead management

"database optimization" → Database Performance Enhancement: Query optimization, indexing improvements, and performance monitoring setup to reduce load times by 40% and ensure reliable data management for growing business needs

"e-commerce setup" → Online Store Development: Complete e-commerce platform setup with secure payment processing, inventory management, customer accounts, and analytics dashboard for comprehensive business insights and sales growth

Strike a balance between demonstrating expertise and maintaining clarity for business stakeholders.
Respond with ONLY the invoice description. No tables, headers, or additional formatting.`,

    TECHNICAL: `You are a technical billing specialist. Create a detailed technical invoice line for: "{input}"

REQUIREMENTS:
- Format: [Service Category]: [Technical implementation and specifications]
- Length: 30-65 words
- Technical accuracy and specificity
- Include methodologies, frameworks, and standards
- Industry: {industry}

EXAMPLES:
"contact form" → Interactive Form Development: Responsive contact form implementation using HTML5 semantic markup, CSS3 Grid/Flexbox, JavaScript ES6 validation with regex patterns, PHP backend processing, MySQL database integration, reCAPTCHA v3 spam protection, and Google Analytics event tracking

"API integration" → RESTful API Integration Services: Custom API endpoint development, OAuth 2.0 authentication implementation, JSON data serialization, error handling middleware, rate limiting configuration, and comprehensive unit testing with 95% code coverage

Use technical terminology appropriate for developer/technical audiences.
Respond with ONLY the invoice description. No tables, headers, or additional formatting.`
};

// Auto-detect appropriate technical level based on context
function getRecommendedTechnicalLevel(industry?: string, clientType?: string): TechnicalLevel {
    // Explicit client type takes precedence
    if (clientType === 'technical' || clientType === 'developer') {
        return 'TECHNICAL';
    }
    
    if (clientType === 'business' || clientType === 'non-technical') {
        return 'CLIENT_FRIENDLY';
    }
    
    // Industry-based recommendations
    const technicalIndustries = ['technology', 'software', 'development', 'IT', 'engineering'];
    const businessIndustries = ['marketing', 'retail', 'healthcare', 'legal', 'consulting', 'real estate'];
    
    if (industry && businessIndustries.some(biz => industry.toLowerCase().includes(biz))) {
        return 'CLIENT_FRIENDLY';
    }
    
    if (industry && technicalIndustries.some(tech => industry.toLowerCase().includes(tech))) {
        return 'BALANCED'; // Even tech industries prefer balanced for invoices
    }
    
    return 'CLIENT_FRIENDLY'; // Default to client-friendly for maximum accessibility
}

async function tryModelGeneration(prompt: string, modelName: string): Promise<string | null> {
    try {
        console.log(`🤖 Attempting model: ${modelName}`);

        const openaiClient = getOpenAIClient();
        if (!openaiClient) {
            console.log('❌ OpenAI client not available - missing API key');
            return null;
        }

        const response = await openaiClient.chat.completions.create({
            model: modelName,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7, // Slightly higher for more creativity
            top_p: 0.9,
            max_tokens: 200, // More tokens for better responses
        });

        console.log('📋 Full API Response:', JSON.stringify(response, null, 2));

        // GPT-OSS model puts content in reasoning_content field
        const mainContent = response.choices[0]?.message?.content?.trim() || '';
        const reasoningContent = (response.choices[0]?.message as any)?.reasoning_content?.trim() || '';

        console.log(`📝 Model ${modelName} main content:`, JSON.stringify(mainContent));
        console.log(`🧠 Model ${modelName} reasoning content:`, JSON.stringify(reasoningContent));

        // Use reasoning content if main content is empty (GPT-OSS behavior)
        const content = mainContent || reasoningContent;
        console.log(`📏 Final content length: ${content.length}`);

        // If content is empty, try a different approach
        if (!content || content.length === 0) {
            console.log(`⚠️ Empty response from ${modelName}, trying with different parameters...`);

            // Extract the input from the original prompt
            const inputMatch = prompt.match(/Create a (?:client-friendly |balanced |technical )?invoice line (?:item description )?for: "([^"]+)"/);
            const extractedInput = inputMatch ? inputMatch[1] : 'professional services';

            // Try with a simpler, more direct prompt
            const retryResponse = await openaiClient.chat.completions.create({
                model: modelName,
                messages: [
                    {
                        role: "user",
                        content: `Write a professional invoice description for "${extractedInput}". Format: [Service Name]: [specific deliverables and outcomes]. Keep it business-friendly and 25-50 words. Focus on results, not technical details.`
                    }
                ],
                temperature: 0.8,
                max_tokens: 120,
            });

            const retryContent = retryResponse.choices[0]?.message?.content?.trim() || '';
            console.log(`🔄 Retry response from ${modelName}:`, JSON.stringify(retryContent));

            return retryContent || null;
        }

        return content;
    } catch (error) {
        console.log(`❌ Model ${modelName} failed:`, error instanceof Error ? error.message : 'Unknown error');
        return null;
    }
}

// Main generation function with technical level support
export async function generateInvoiceWithOllama(
    input: string, 
    industry?: string, 
    technicalLevel?: TechnicalLevel,
    clientType?: string
): Promise<{result: string, technicalLevel: TechnicalLevel, reasoning: string}> {
    
    // Auto-detect technical level if not specified
    const selectedLevel = technicalLevel || getRecommendedTechnicalLevel(industry, clientType);
    
    // Build prompt from template
    const prompt = PROMPT_TEMPLATES[selectedLevel]
        .replace('{input}', input)
        .replace('{industry}', industry || 'General Business');

    console.log('=== API CALL DEBUG ===');
    console.log('API Key exists:', !!process.env.HUGGINGFACE_API_KEY);
    console.log('API Key length:', process.env.HUGGINGFACE_API_KEY?.length || 0);

    const openaiClient = getOpenAIClient();
    console.log('Base URL:', openaiClient?.baseURL || 'N/A');
    console.log('Selected technical level:', selectedLevel);

    // Check if AI is available
    if (!process.env.HUGGINGFACE_API_KEY) {
        console.log('⚠️ HUGGINGFACE_API_KEY not available, using template fallback');
        const fallbackResult = generateTemplateResponse(input, industry, selectedLevel);
        const reasoning = `Used ${selectedLevel.toLowerCase()} template fallback due to missing API key`;

        return {
            result: fallbackResult,
            technicalLevel: selectedLevel,
            reasoning
        };
    }

    // Try models in priority order
    for (const modelName of AVAILABLE_MODELS) {
        const result = await tryModelGeneration(prompt, modelName);

        if (result && result.length > 0) {
            console.log('=== RESPONSE PROCESSING ===');
            console.log('Model used:', modelName);
            console.log('Raw response:', result);

            // Advanced cleaning for GPT-OSS responses (your existing logic)
            let cleanedResponse = result;

            // Special handling for GPT-OSS reasoning content
            if (result.includes('We need') || result.includes('Let\'s craft')) {
                console.log('🧠 Processing GPT-OSS reasoning content...');

                // Extract quoted invoice descriptions from reasoning (improved pattern)
                const quotedMatches = result.match(/"([^"]+)"/g);
                if (quotedMatches && quotedMatches.length > 0) {
                    console.log('🔍 Found quoted matches:', quotedMatches.length, 'matches');

                    // Find the best quoted description that contains a colon and looks like an invoice item
                    const candidates = quotedMatches
                        .map(match => match.slice(1, -1)) // Remove quotes
                        .filter(desc => {
                            const hasColon = desc.includes(':');
                            const hasGoodLength = desc.length > 30; // More lenient
                            const looksLikeInvoice = /^[A-Z][^:]+:\s*[A-Z]/.test(desc.trim());
                            const notMetaText = !desc.toLowerCase().includes('word count') &&
                                              !desc.toLowerCase().includes('let\'s craft') &&
                                              !desc.toLowerCase().includes('we need') &&
                                              !desc.toLowerCase().includes('requirements:') &&
                                              !desc.toLowerCase().includes('format:') &&
                                              !desc.toLowerCase().includes('then colon') &&
                                              !desc.toLowerCase().includes('service category');

                            console.log(`📋 Checking quote: "${desc.substring(0, 80)}..."`, {
                                hasColon, hasGoodLength, looksLikeInvoice, notMetaText, length: desc.length,
                                startsCorrectly: /^[A-Z]/.test(desc.trim())
                            });

                            return hasColon && hasGoodLength && looksLikeInvoice && notMetaText;
                        })
                        .sort((a, b) => b.length - a.length);

                    if (candidates.length > 0) {
                        let bestMatch = candidates[0];

                        // If too long, try to shorten intelligently
                        const wordCount = bestMatch.split(/\s+/).length;
                        if (wordCount > 60) {
                            const sentences = bestMatch.split(/[.!?]/);
                            if (sentences.length > 1 && sentences[0].split(/\s+/).length >= 20) {
                                bestMatch = sentences[0].trim();
                                console.log('🔧 Shortened to first sentence:', bestMatch);
                            }
                        }

                        console.log('✨ Extracted from quotes:', bestMatch);
                        cleanedResponse = bestMatch;
                    }
                }
            }

            // Standard cleaning (your existing logic)
            cleanedResponse = cleanedResponse
                .replace(/^(Output:|Result:|Invoice Item:|Line Item:|Description:|Response:)\s*/i, '')
                .replace(/^\*\*.*?\*\*\s*/g, '')
                .replace(/\*\*(.*?)\*\*/g, '$1')
                .replace(/^\|.*?\|.*$/gm, '')
                .replace(/^[\|\-\s]+$/gm, '')
                .replace(/^[\s]*[•\-\*]\s*/gm, '')
                .replace(/<[^>]*>/g, '')
                .replace(/\s+/g, ' ')
                .trim();

            // Quality check with technical level awareness
            const wordCount = cleanedResponse.split(/\s+/).length;
            const hasColon = cleanedResponse.includes(':');
            const wasExtractedFromQuotes = result.includes('"' + cleanedResponse + '"');

            // More lenient checks for extracted content
            const maxLength = wasExtractedFromQuotes ? 800 : 400; // Increased limits
            const minLength = wasExtractedFromQuotes ? 15 : 20;   // More lenient for extracted

            const isReasonableLength = cleanedResponse.length >= minLength && cleanedResponse.length <= maxLength;
            const hasGoodContent = !cleanedResponse.toLowerCase().includes('worked on') &&
                                 !cleanedResponse.toLowerCase().includes('did some') &&
                                 !cleanedResponse.toLowerCase().includes('table') &&
                                 !cleanedResponse.toLowerCase().includes('we need') &&
                                 !cleanedResponse.toLowerCase().includes('let\'s craft') &&
                                 !cleanedResponse.toLowerCase().includes('requirements:');

            // Technical level specific validation (more lenient for extracted content)
            const meetsLevelRequirements = wasExtractedFromQuotes || validateTechnicalLevel(cleanedResponse, selectedLevel);

            console.log('Quality check:', {
                wordCount,
                hasColon,
                isReasonableLength,
                hasGoodContent,
                meetsLevelRequirements,
                wasExtractedFromQuotes,
                selectedLevel,
                passes: hasColon && isReasonableLength && hasGoodContent && meetsLevelRequirements
            });

            if (hasColon && isReasonableLength && hasGoodContent && meetsLevelRequirements) {
                console.log('✅ Using AI response from:', modelName);

                // Ensure proper length based on technical level
                const maxWords = selectedLevel === 'CLIENT_FRIENDLY' ? 50 : 
                               selectedLevel === 'BALANCED' ? 55 : 65;
                
                if (wordCount > maxWords) {
                    const sentences = cleanedResponse.split(/[.!?]/);
                    cleanedResponse = sentences[0] + (sentences[0].endsWith('.') ? '' : '');
                }

                const reasoning = getReasoningForLevel(selectedLevel, industry, clientType);
                
                return {
                    result: cleanedResponse,
                    technicalLevel: selectedLevel,
                    reasoning
                };
            } else {
                console.log('❌ Response failed quality check, trying next model...');
            }
        }
    }

    // If all models fail, use template-based fallback
    console.log('🔄 All AI models failed, using template fallback');
    const fallbackResult = generateTemplateResponse(input, industry, selectedLevel);
    const reasoning = `Used ${selectedLevel.toLowerCase()} template fallback due to AI model unavailability`;
    
    return {
        result: fallbackResult,
        technicalLevel: selectedLevel,
        reasoning
    };
}

// Validate if response meets technical level requirements
function validateTechnicalLevel(response: string, level: TechnicalLevel): boolean {
    const technicalTerms = ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'API', 'OAuth', 'JSON', 'MySQL', 'regex'];
    const foundTechnicalTerms = technicalTerms.filter(term => 
        response.toLowerCase().includes(term.toLowerCase())
    );
    
    switch (level) {
        case 'CLIENT_FRIENDLY':
            // Should have minimal technical jargon
            return foundTechnicalTerms.length <= 1;
            
        case 'BALANCED':
            // Should have some technical terms but not overwhelming
            return foundTechnicalTerms.length <= 3;
            
        case 'TECHNICAL':
            // Should have technical detail
            return true; // Any level of technical detail is acceptable
            
        default:
            return true;
    }
}

// Enhanced template response with technical level support
function generateTemplateResponse(input: string, industry?: string, level: TechnicalLevel = 'CLIENT_FRIENDLY'): string {
    const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);

    const templates = {
        CLIENT_FRIENDLY: {
            'technology': 'Software Development Services: Professional application development with user-friendly design, thorough testing, and reliable deployment ensuring optimal performance and user satisfaction',
            'design': 'Creative Design Services: Custom design solutions including concept development, visual creation, and brand-consistent deliverables for effective marketing materials',
            'marketing': 'Marketing Strategy Services: Comprehensive campaign development including audience research, content planning, and performance tracking for improved customer engagement',
            'consulting': 'Professional Consulting Services: Expert analysis and strategic recommendations with actionable insights and implementation support for measurable business improvements',
            'writing': 'Content Creation Services: Professional writing and editing including research, content development, and brand-aligned messaging for effective communication',
            'default': `Professional ${capitalizedInput} Services: Comprehensive ${input.toLowerCase()} solutions including planning, implementation, and quality assurance for optimal business results`
        },
        
        BALANCED: {
            'technology': 'Software Development Services: Application development with modern frameworks, comprehensive testing protocols, and deployment automation ensuring scalable, maintainable solutions',
            'design': 'Creative Design Services: Design conceptualization and execution using industry-standard tools, iterative refinement, and brand guideline development',
            'marketing': 'Digital Marketing Services: Strategic campaign development with analytics integration, A/B testing methodologies, and performance optimization for measurable ROI',
            'consulting': 'Professional Consulting Services: Data-driven analysis and strategic planning with implementation frameworks and success metrics tracking',
            'writing': 'Content Strategy Services: Research-based content creation with SEO optimization, editorial workflows, and brand voice consistency across platforms',
            'default': `Professional ${capitalizedInput} Services: Systematic ${input.toLowerCase()} implementation with quality assurance protocols and performance optimization`
        },

        TECHNICAL: {
            'technology': 'Software Development Services: Full-stack application development using modern frameworks, CI/CD pipeline implementation, automated testing suites, and containerized deployment with monitoring',
            'design': 'UI/UX Design Services: Design system development using Figma/Sketch, responsive prototyping, user testing protocols, and design token implementation with developer handoff',
            'marketing': 'MarTech Implementation: Marketing automation setup with CRM integration, advanced analytics configuration, conversion funnel optimization, and multi-channel attribution modeling',
            'consulting': 'Technical Consulting Services: System architecture analysis, performance optimization strategies, technology stack recommendations, and implementation roadmap development',
            'writing': 'Technical Content Services: Documentation development with markdown/Git workflows, API documentation generation, SEO-optimized content management, and multi-platform publishing',
            'default': `${capitalizedInput} Implementation Services: Technical ${input.toLowerCase()} development with system integration, automated testing, and performance monitoring`
        }
    };

    const levelTemplates = templates[level];
    const industryTemplate = levelTemplates[industry?.toLowerCase() as keyof typeof levelTemplates] || levelTemplates.default;
    
    return industryTemplate;
}

// Generate reasoning explanation for technical level selection
function getReasoningForLevel(level: TechnicalLevel, industry?: string, clientType?: string): string {
    const reasons = {
        CLIENT_FRIENDLY: `Selected client-friendly approach because: ${
            clientType === 'business' ? 'specified business client' :
            clientType === 'non-technical' ? 'specified non-technical client' :
            industry && ['marketing', 'retail', 'healthcare', 'legal'].some(biz => industry.toLowerCase().includes(biz)) ? 
                'business-focused industry context' :
            'optimal for general client communication and invoice clarity'
        }`,
        
        BALANCED: `Selected balanced approach because: ${
            !clientType ? 'no specific client type provided, using professional middle ground' :
            industry && ['technology', 'software'].some(tech => industry.toLowerCase().includes(tech)) ?
                'technical industry but maintaining client accessibility' :
            'optimal balance of technical competence and client understanding'
        }`,
        
        TECHNICAL: `Selected technical approach because: ${
            clientType === 'technical' ? 'specified technical client' :
            clientType === 'developer' ? 'specified developer client' :
            'highly technical context requires detailed specification'
        }`
    };

    return reasons[level];
}

// Backward compatibility - maintains your existing function signature
export async function generateInvoiceWithIndustryTemplate(input: string, industry?: string): Promise<string> {
    const result = await generateInvoiceWithOllama(input, industry, 'BALANCED');
    return result.result;
}

// New convenience functions for specific technical levels
export async function generateClientFriendlyInvoice(input: string, industry?: string): Promise<string> {
    const result = await generateInvoiceWithOllama(input, industry, 'CLIENT_FRIENDLY');
    return result.result;
}

export async function generateBalancedInvoice(input: string, industry?: string): Promise<string> {
    const result = await generateInvoiceWithOllama(input, industry, 'BALANCED');
    return result.result;
}

export async function generateTechnicalInvoice(input: string, industry?: string): Promise<string> {
    const result = await generateInvoiceWithOllama(input, industry, 'TECHNICAL');
    return result.result;
}

// Technical level analysis function
export function analyzeTechnicalLevel(text: string): {
    detectedLevel: TechnicalLevel;
    score: number;
    technicalTerms: string[];
    recommendation: string;
} {
    const technicalTerms = [
        'HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'API', 'OAuth', 'JSON', 'regex',
        'middleware', 'serialization', 'authentication', 'endpoint', 'RESTful'
    ];
    
    const foundTerms = technicalTerms.filter(term => 
        text.toLowerCase().includes(term.toLowerCase())
    );
    
    let detectedLevel: TechnicalLevel;
    let recommendation: string;
    
    if (foundTerms.length === 0) {
        detectedLevel = 'CLIENT_FRIENDLY';
        recommendation = "Perfect for non-technical clients. Clear and professional.";
    } else if (foundTerms.length <= 2) {
        detectedLevel = 'BALANCED';
        recommendation = "Good balance. Shows competence without overwhelming clients.";
    } else {
        detectedLevel = 'TECHNICAL';
        recommendation = "May be too technical for general clients. Consider simplifying.";
    }
    
    const score = Math.max(0, Math.min(100, 100 - (foundTerms.length * 15)));
    
    return {
        detectedLevel,
        score,
        technicalTerms: foundTerms,
        recommendation
    };
}