import { Ollama } from "@langchain/ollama"


export async function generateInvoiceWithOllama(input: string, industry?: string): Promise<string> {

    const prompt = `
        Transform this simple work description into a professional invoice line item:
            Input: "${input}"
            Industry: ${industry || 'General'}

            Requirements:
            - Sound professional and detailed
            - Include specific deliverables when possible
            - Use business-appropriate language
            - Keep under 100 words
            - Focus on value delivered

            Examples:
            "Logo design" → "Brand identity design including logo conceptualization, color palette development, and delivery of high-resolution files in multiple formats"
            "Website fixes" → "Website maintenance including bug resolution, security updates, and performance optimization"
        `;

    const llm = new Ollama({
        model: "llama3.1",
        temperature: 0.7,
        maxRetries: 3,
    })

    const response = llm.invoke(prompt)

    return (await response).trim()

}   