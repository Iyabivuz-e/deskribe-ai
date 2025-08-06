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



import { InferenceClient } from "@huggingface/inference";

// Initialize Hugging Face client
const hf = new InferenceClient(process.env.HUGGINGFACE_API_KEY);

export async function generateInvoiceWithOllama(input: string, industry?: string): Promise<string> {
    const prompt = `<SYSTEM>
You are an expert billing specialist with 15+ years of experience creating professional invoices across multiple industries. Your task is to transform basic work descriptions into compelling, professional invoice line items that clearly communicate value delivered.
</SYSTEM>

<TASK>
Transform this work description: "${input}"
Industry context: ${industry || 'General Business'}
</TASK>

<REQUIREMENTS>
1. LENGTH: 20-75 words (concise yet comprehensive)
2. STRUCTURE: [Service Category]: [Detailed deliverables and outcomes achieved]
3. LANGUAGE: Professional, action-oriented, value-focused
4. INCLUDE: Specific deliverables, methodologies used, tangible outcomes
5. AVOID: Vague terms like "worked on," "helped with," "did some"
6. TONE: Confident and results-driven
</REQUIREMENTS>

<EXAMPLES>
Input: "logo design"
Output: Brand Identity Development: Custom logo conceptualization and creation including primary mark, alternative versions, comprehensive color palette, typography system, and delivery of production-ready files in vector and raster formats with brand usage guidelines

Input: "website maintenance"  
Output: Website Optimization & Maintenance: Performance diagnostics, security vulnerability patches, plugin updates, database optimization, mobile responsiveness enhancements, and comprehensive site health audit with detailed improvement recommendations

Input: "social media posts"
Output: Strategic Social Media Content Creation: Research-driven content development, engaging visual design, platform-optimized copy, hashtag strategy implementation, and scheduled posting across multiple channels with performance tracking setup
</EXAMPLES>

<INDUSTRY_CONTEXT>
${getIndustryContext(industry)}
</INDUSTRY_CONTEXT>

Generate the professional invoice line item now. Respond with ONLY the invoice description, no additional text or formatting.`;

    try {
        // Using Hugging Face Chat Completions API with Llama 3.1
        const response = await hf.chatCompletion({
            // model: "meta-llama/Llama-3.1-8B-Instruct"
            model: "Qwen/Qwen2.5-7B-Instruct" , // Using Llama 3.1 8B Instruct model
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            max_tokens: 150,
            temperature: 0.3,
            top_p: 0.85,
        });

        let cleanedResponse = response.choices[0]?.message?.content?.trim() || '';

        // Debug logging
        console.log('HF API Response:', {
            // model: "meta-llama/Llama-3.1-8B-Instruct",
            model: "Qwen/Qwen2.5-7B-Instruct",
            rawResponse: cleanedResponse,
            input,
            industry
        });

        // Clean and validate the response
        cleanedResponse = cleanedResponse
            .replace(/^(Output:|Result:|Invoice Item:|Line Item:|Description:)\s*/i, '')
            .replace(/^["']|["']$/g, '') // Remove quotes
            .replace(/\n[\s\S]*$/, '') // Remove everything after first line break
            .trim();

        // Ensure minimum quality - if response is too short or generic, provide fallback
        if (cleanedResponse.length < 20 ||
            cleanedResponse.toLowerCase().includes('worked on') ||
            cleanedResponse.toLowerCase().includes('did some') ||
            !cleanedResponse.includes(':')) {

            // Fallback professional description
            const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
            cleanedResponse = `Professional ${capitalizedInput} Services: Comprehensive ${input.toLowerCase()} including planning, execution, and delivery of high-quality results tailored to client specifications and industry standards`;
        }

        // Ensure proper length (15-80 words)
        const wordCount = cleanedResponse.split(/\s+/).length;
        if (wordCount > 80) {
            // Truncate at sentence boundary if too long
            const sentences = cleanedResponse.split(/[.!?]/);
            cleanedResponse = sentences[0] + (sentences[0].endsWith('.') ? '' : '.');
        }

        return cleanedResponse;

    } catch (error) {
        console.error('Error generating invoice item with Hugging Face Llama:', error);
        console.error('Error details:', {
            message: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined,
            input,
            industry
        });

        // Fallback response in case of API failure
        const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
        return `Professional ${capitalizedInput} Services: Comprehensive ${input.toLowerCase()} services delivered according to agreed specifications and industry best practices`;
    }
}

function getIndustryContext(industry?: string): string {
    const contexts = {
        'Design': 'Focus on creative process, design thinking methodology, brand strategy, and visual communication outcomes',
        'Development': 'Emphasize technical implementation, coding standards, testing procedures, deployment processes, and system architecture',
        'Marketing': 'Highlight strategic planning, market research, campaign optimization, ROI measurement, and audience targeting',
        'Consulting': 'Stress analytical approach, strategic recommendations, implementation support, and measurable business impact',
        'Writing': 'Emphasize research depth, editorial process, SEO optimization, brand voice consistency, and content strategy',
        'Legal': 'Focus on legal research, document preparation, compliance requirements, and risk mitigation',
        'Accounting': 'Highlight financial analysis, compliance procedures, reporting accuracy, and business insights',
        'Photography': 'Emphasize creative direction, technical expertise, post-processing, and final deliverable formats',
        'Video': 'Focus on production planning, filming techniques, post-production workflow, and final output specifications'
    };
    
    return contexts[industry as keyof typeof contexts] || 'Focus on professional methodology, quality deliverables, and measurable client value';
}

// Alternative function with industry-specific templates for even better results
export async function generateInvoiceWithIndustryTemplate(input: string, industry?: string): Promise<string> {
    const industryTemplates = {
        'Design': 'Creative design services including conceptualization, iteration, and final delivery',
        'Development': 'Software development services including coding, testing, and deployment',
        'Marketing': 'Strategic marketing services including research, planning, and execution',
        'Consulting': 'Professional consulting services including analysis, recommendations, and implementation support',
        'Writing': 'Professional writing services including research, drafting, and editing',
        'Photography': 'Professional photography services including shoot planning, image capture, and post-processing',
        'Video': 'Video production services including planning, filming, and post-production editing',
        'Legal': 'Legal services including research, document preparation, and consultation',
        'Accounting': 'Accounting services including bookkeeping, analysis, and financial reporting',
        'General': 'Professional services including planning, execution, and delivery of quality results'
    };

    const template = industryTemplates[industry as keyof typeof industryTemplates] || industryTemplates.General;

    const enhancedPrompt = `Transform "${input}" into a professional invoice line item for ${industry || 'General'} industry.

Use this structure: [Service Name]: ${template} with specific focus on ${input}.

Requirements:
- 20-60 words
- Professional terminology
- Specific deliverables
- Value-focused language

Generate now:`;

    try {
        // Using Hugging Face for the template version too
        const response = await hf.chatCompletion({
            model: "meta-llama/Llama-3.1-8B-Instruct",
            messages: [
                {
                    role: "user",
                    content: enhancedPrompt
                }
            ],
            max_tokens: 100,
            temperature: 0.2,
        });

        let result = response.choices[0]?.message?.content?.trim() || '';
        return result.replace(/^(Output:|Result:|Generate now:)\s*/i, '');
    } catch (error) {
        console.error('Error with HF template generation:', error);
        // Use template-based fallback
        const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
        return `${capitalizedInput} Services: ${template.replace('including', `for ${input.toLowerCase()} including`)}`;
    }
}