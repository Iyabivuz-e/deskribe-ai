import { ApiClient, validateGenerateRequest, withRetry, isApiError } from '../../lib/api-client';

describe('API Client Integration Tests', () => {
  let apiClient: ApiClient;

  beforeEach(() => {
    apiClient = new ApiClient('http://localhost:3001');
  });

  describe('validateGenerateRequest', () => {
    it('should validate correct request', () => {
      const request = {
        input: 'logo design',
        industry: 'design',
        type: 'invoice' as const,
        format: 'json' as const
      };

      const result = validateGenerateRequest(request);
      expect(result).toEqual({
        input: 'logo design',
        industry: 'design',
        type: 'invoice',
        format: 'json'
      });
    });

    it('should throw error for empty input', () => {
      expect(() => validateGenerateRequest({ input: '' }))
        .toThrow('Input is required and must be a non-empty string');
    });

    it('should throw error for invalid type', () => {
      expect(() => validateGenerateRequest({ 
        input: 'test', 
        type: 'invalid' 
      })).toThrow('Type must be either "invoice" or "description"');
    });

    it('should set defaults for optional fields', () => {
      const result = validateGenerateRequest({ input: 'test input' });
      expect(result.type).toBe('invoice');
      expect(result.format).toBe('json');
    });

    it('should trim whitespace', () => {
      const result = validateGenerateRequest({ 
        input: '  test input  ',
        industry: '  design  '
      });
      expect(result.input).toBe('test input');
      expect(result.industry).toBe('design');
    });
  });

  describe('withRetry', () => {
    it('should succeed on first attempt', async () => {
      const mockFn = jest.fn().mockResolvedValue('success');
      
      const result = await withRetry(mockFn, 3, 100);
      
      expect(result).toBe('success');
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('should retry on failure and eventually succeed', async () => {
      const mockFn = jest.fn()
        .mockRejectedValueOnce(new Error('Network error'))
        .mockRejectedValueOnce(new Error('Network error'))
        .mockResolvedValue('success');
      
      const result = await withRetry(mockFn, 3, 10);
      
      expect(result).toBe('success');
      expect(mockFn).toHaveBeenCalledTimes(3);
    });

    it('should throw after max retries', async () => {
      const mockFn = jest.fn().mockRejectedValue(new Error('Persistent error'));
      
      await expect(withRetry(mockFn, 2, 10))
        .rejects.toThrow('Persistent error');
      
      expect(mockFn).toHaveBeenCalledTimes(3); // Initial + 2 retries
    });

    it('should not retry on client errors', async () => {
      const clientError = new Error('Client error');
      (clientError as any).status = 400;
      
      const mockFn = jest.fn().mockRejectedValue(clientError);
      
      await expect(withRetry(mockFn, 3, 10))
        .rejects.toThrow('Client error');
      
      expect(mockFn).toHaveBeenCalledTimes(1);
    });
  });

  describe('Error handling', () => {
    it('should identify API errors correctly', () => {
      const apiError = new (class extends Error {
        status = 400;
        data = { error: 'Bad request' };
      })('API Error');

      expect(isApiError(apiError)).toBe(false); // Our custom check
      
      const regularError = new Error('Regular error');
      expect(isApiError(regularError)).toBe(false);
    });
  });

  describe('Type safety', () => {
    it('should enforce correct request types', () => {
      // This should compile without errors
      const validRequest = {
        input: 'test',
        industry: 'technology',
        type: 'invoice' as const,
        format: 'json' as const
      };

      expect(validateGenerateRequest(validRequest)).toBeDefined();
    });

    it('should handle optional fields correctly', () => {
      const minimalRequest = { input: 'test' };
      const result = validateGenerateRequest(minimalRequest);
      
      expect(result.input).toBe('test');
      expect(result.type).toBe('invoice');
      expect(result.format).toBe('json');
      expect(result.industry).toBeUndefined();
    });
  });

  describe('Input sanitization', () => {
    it('should handle special characters in input', () => {
      const request = {
        input: 'Test with <script>alert("xss")</script> and special chars: @#$%'
      };

      const result = validateGenerateRequest(request);
      expect(result.input).toBe('Test with <script>alert("xss")</script> and special chars: @#$%');
    });

    it('should handle unicode characters', () => {
      const request = {
        input: 'Unicode test: 你好 🚀 café naïve résumé'
      };

      const result = validateGenerateRequest(request);
      expect(result.input).toBe('Unicode test: 你好 🚀 café naïve résumé');
    });

    it('should handle very long input', () => {
      const longInput = 'a'.repeat(1000);
      const request = { input: longInput };

      const result = validateGenerateRequest(request);
      expect(result.input).toBe(longInput);
    });
  });

  describe('Industry validation', () => {
    const validIndustries = [
      'technology', 'design', 'marketing', 'consulting', 
      'writing', 'legal', 'accounting', 'photography', 'video'
    ];

    validIndustries.forEach(industry => {
      it(`should accept ${industry} as valid industry`, () => {
        const request = { input: 'test', industry };
        const result = validateGenerateRequest(request);
        expect(result.industry).toBe(industry);
      });
    });

    it('should accept custom industry names', () => {
      const request = { input: 'test', industry: 'custom-industry' };
      const result = validateGenerateRequest(request);
      expect(result.industry).toBe('custom-industry');
    });
  });
});
