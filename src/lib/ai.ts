import { Ollama } from "@langchain/ollama";

export async function generateInvoiceWithOllama(input: string, industry?: string): Promise<string> {
    const prompt = `You are a professional billing specialist. Transform the work description into a clear, professional invoice line item.

TASK: Convert "${input}" into a professional invoice description for ${industry || 'General'} industry.

RULES:
- Use clear, professional business language
- Include specific deliverables and outcomes
- Keep between 15-80 words (concise but detailed)
- Focus on value delivered, not time spent
- Use action-oriented language (designed, developed, implemented, etc.)
- Avoid vague terms like "worked on" or "did some"

STRUCTURE:
[Service/Product Name]: [Detailed description including scope, deliverables, and specific outcomes]

EXAMPLES:
Input: "Logo design" 
Output: Brand Identity Design: Conceptualization and creation of custom logo including color variations, typography selection, and delivery of scalable vector files in multiple formats (AI, EPS, PNG, SVG)

Input: "Website fixes"
Output: Website Maintenance & Optimization: Diagnosed and resolved critical bugs, implemented security patches, and enhanced site performance including page load optimization and mobile responsiveness improvements

Input: "SEO work"
Output: Search Engine Optimization Services: Comprehensive keyword research, on-page optimization, meta tag implementation, and technical SEO audit with actionable recommendations to improve search rankings

Input: "Content writing"
Output: Professional Content Creation: Research, writing, and editing of engaging web copy including headline optimization, SEO integration, and brand voice consistency across all materials

Generate the professional invoice line item now:`;

    const llm = new Ollama({
        model: "mistral",
        temperature: 0.3, // Lower temperature for more consistent, professional output
        maxRetries: 3,
        // Additional options for better performance
        numPredict: 100, // Limit output length
        topK: 10,        // More focused responses
        topP: 0.9,       // Better coherence
    });

    try {
        const response = await llm.invoke(prompt);

        // Clean and validate the response
        let cleanedResponse = response.trim();

        // Remove any unwanted prefixes or suffixes that the model might add
        cleanedResponse = cleanedResponse
            .replace(/^(Output:|Result:|Invoice Item:|Line Item:)\s*/i, '')
            .replace(/\n[\s\S]*$/, '') // Remove everything after first line break
            .trim();

        // Ensure minimum quality - if response is too short or generic, provide fallback
        if (cleanedResponse.length < 20 ||
            cleanedResponse.toLowerCase().includes('worked on') ||
            cleanedResponse.toLowerCase().includes('did some')) {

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
        console.error('Error generating invoice item:', error);

        // Fallback response in case of API failure
        const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
        return `Professional ${capitalizedInput} Services: Comprehensive ${input.toLowerCase()} services delivered according to agreed specifications and industry best practices`;
    }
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

    const llm = new Ollama({
        model: "mistral",
        temperature: 0.2,
        maxRetries: 2,
        numPredict: 80,
    });

    try {
        const response = await llm.invoke(enhancedPrompt);
        return response.trim().replace(/^(Output:|Result:)\s*/i, '');
    } catch (error) {
        // Use template-based fallback
        const capitalizedInput = input.charAt(0).toUpperCase() + input.slice(1);
        return `${capitalizedInput} Services: ${template.replace('including', `for ${input.toLowerCase()} including`)}`;
    }
}