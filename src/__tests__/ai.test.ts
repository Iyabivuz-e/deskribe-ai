import { generateInvoiceWithOllama } from '../lib/ai';

// Mock the OpenAI client
jest.mock('openai', () => ({
  OpenAI: jest.fn().mockImplementation(() => ({
    chat: {
      completions: {
        create: jest.fn()
      }
    }
  }))
}));

describe('AI Invoice Generation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock environment variable
    process.env.HUGGINGFACE_API_KEY = 'test-key';
  });

  afterEach(() => {
    delete process.env.HUGGINGFACE_API_KEY;
  });

  describe('generateInvoiceWithOllama', () => {
    it('should generate invoice description for basic input', async () => {
      const result = await generateInvoiceWithOllama('logo design', 'design');

      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
      expect(result.result).toBeDefined();
      expect(typeof result.result).toBe('string');
      expect(result.result.length).toBeGreaterThan(20);
      expect(result.result).toContain(':');
      expect(result.technicalLevel).toBeDefined();
      expect(result.reasoning).toBeDefined();
    });

    it('should handle technology industry input', async () => {
      const result = await generateInvoiceWithOllama('bug fix', 'technology');

      expect(result).toBeDefined();
      expect(result.result).toBeDefined();
      expect(result.result.length).toBeGreaterThan(20);
      expect(result.technicalLevel).toBeDefined();
    });

    it('should handle marketing industry input', async () => {
      const result = await generateInvoiceWithOllama('social media campaign', 'marketing');

      expect(result).toBeDefined();
      expect(result.result).toBeDefined();
      expect(result.technicalLevel).toBeDefined();
    });

    it('should handle input without industry', async () => {
      const result = await generateInvoiceWithOllama('website maintenance');

      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
      expect(result.result).toBeDefined();
      expect(typeof result.result).toBe('string');
      expect(result.result.length).toBeGreaterThan(20);
    });

    it('should handle empty input gracefully', async () => {
      const result = await generateInvoiceWithOllama('');

      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
      expect(result.result).toBeDefined();
      expect(typeof result.result).toBe('string');
    });

    it('should handle very long input', async () => {
      const longInput = 'This is a very long description of work that includes multiple tasks and deliverables spanning across different phases of the project with detailed requirements and specifications that need to be addressed comprehensively';
      const result = await generateInvoiceWithOllama(longInput, 'consulting');

      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
      expect(result.result).toBeDefined();
      expect(typeof result.result).toBe('string');
      expect(result.result.length).toBeGreaterThan(20);
    });

    it('should not contain forbidden phrases', async () => {
      const result = await generateInvoiceWithOllama('project work', 'general');

      expect(result.result.toLowerCase()).not.toContain('worked on');
      expect(result.result.toLowerCase()).not.toContain('did some');
      expect(result.result.toLowerCase()).not.toContain('helped with');
    });

    it('should be within reasonable word count', async () => {
      const result = await generateInvoiceWithOllama('database optimization', 'technology');
      const wordCount = result.result.split(/\s+/).length;

      expect(wordCount).toBeGreaterThanOrEqual(15);
      expect(wordCount).toBeLessThanOrEqual(80);
    });
  });
});
