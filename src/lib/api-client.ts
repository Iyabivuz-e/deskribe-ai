// Type-safe API client for the application

export interface GenerateRequest {
  input: string;
  industry?: string;
  type?: 'invoice' | 'description';
  format?: 'json' | 'text';
}

export interface GenerateResponse {
  description: string;
  remaining: number;
  isPremium: boolean;
  usedGenerations: number;
}

export interface ApiError {
  error: string;
  details?: string[];
  needsUpgrade?: boolean;
  limit?: number;
  remaining?: number;
  reset?: string;
}

export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(data.error || 'API request failed', response.status, data);
    }

    return data;
  }

  async generate(request: GenerateRequest): Promise<GenerateResponse> {
    return this.request<GenerateResponse>('/api/generate', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getProfile(): Promise<any> {
    return this.request('/api/profile');
  }
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Default client instance
export const apiClient = new ApiClient();

// Type guards
export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function isGenerateResponse(data: unknown): data is GenerateResponse {
  return (
    typeof data === 'object' &&
    data !== null &&
    'description' in data &&
    'remaining' in data &&
    'isPremium' in data &&
    'usedGenerations' in data
  );
}

// Validation helpers
export function validateGenerateRequest(request: unknown): GenerateRequest {
  if (typeof request !== 'object' || request === null) {
    throw new Error('Request must be an object');
  }

  const req = request as any;

  if (typeof req.input !== 'string' || req.input.trim().length === 0) {
    throw new Error('Input is required and must be a non-empty string');
  }

  if (req.industry && typeof req.industry !== 'string') {
    throw new Error('Industry must be a string');
  }

  if (req.type && !['invoice', 'description'].includes(req.type)) {
    throw new Error('Type must be either "invoice" or "description"');
  }

  if (req.format && !['json', 'text'].includes(req.format)) {
    throw new Error('Format must be either "json" or "text"');
  }

  return {
    input: req.input.trim(),
    industry: req.industry?.trim(),
    type: req.type || 'invoice',
    format: req.format || 'json',
  };
}

// Rate limiting helpers
export function isRateLimited(error: unknown): boolean {
  return isApiError(error) && error.status === 429;
}

export function needsUpgrade(error: unknown): boolean {
  return isApiError(error) && error.data?.needsUpgrade === true;
}

// Retry logic with exponential backoff
export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      // Don't retry on client errors (4xx) except rate limiting
      if (isApiError(error) && error.status >= 400 && error.status < 500 && !isRateLimited(error)) {
        throw error;
      }

      // Don't retry on the last attempt
      if (attempt === maxRetries) {
        break;
      }

      // Exponential backoff with jitter
      const delay = baseDelay * Math.pow(2, attempt) + Math.random() * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

// Usage examples and utilities
export const generateWithRetry = (request: GenerateRequest) =>
  withRetry(() => apiClient.generate(request));

export const safeGenerate = async (request: GenerateRequest): Promise<{
  success: boolean;
  data?: GenerateResponse;
  error?: string;
  needsUpgrade?: boolean;
}> => {
  try {
    const data = await generateWithRetry(request);
    return { success: true, data };
  } catch (error) {
    if (needsUpgrade(error)) {
      return { 
        success: false, 
        error: 'Upgrade required', 
        needsUpgrade: true 
      };
    }
    
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
};
