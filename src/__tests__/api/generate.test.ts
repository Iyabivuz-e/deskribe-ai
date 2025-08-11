import { NextRequest } from 'next/server';
import { POST } from '../../app/api/generate/route';

// Mock dependencies
jest.mock('@clerk/nextjs/server', () => ({
  getAuth: jest.fn(),
  currentUser: jest.fn()
}));

jest.mock('../../generated/prisma', () => ({
  PrismaClient: jest.fn().mockImplementation(() => ({
    userProfile: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn()
    },
    generation: {
      create: jest.fn()
    },
    $transaction: jest.fn(),
    $disconnect: jest.fn()
  }))
}));

jest.mock('../../lib/ai', () => ({
  generateInvoiceWithOllama: jest.fn()
}));

jest.mock('../../lib/rate-limit', () => ({
  rateLimit: jest.fn(),
  rateLimiters: {
    generate: {}
  }
}));

jest.mock('../../lib/validation', () => ({
  validateInput: jest.fn(),
  schemas: {
    generateInput: {}
  },
  sanitize: {
    text: jest.fn()
  }
}));

import { getAuth, currentUser } from '@clerk/nextjs/server';
import { PrismaClient } from '../../generated/prisma';
import { generateInvoiceWithOllama } from '../../lib/ai';
import { rateLimit } from '../../lib/rate-limit';
import { validateInput, sanitize } from '../../lib/validation';

const mockGetAuth = getAuth as jest.MockedFunction<typeof getAuth>;
const mockCurrentUser = currentUser as jest.MockedFunction<typeof currentUser>;
const mockGenerateInvoice = generateInvoiceWithOllama as jest.MockedFunction<typeof generateInvoiceWithOllama>;
const mockRateLimit = rateLimit as jest.MockedFunction<typeof rateLimit>;
const mockValidateInput = validateInput as jest.MockedFunction<typeof validateInput>;
const mockSanitize = sanitize.text as jest.MockedFunction<typeof sanitize.text>;

describe('/api/generate', () => {
  let mockPrisma: any;

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Setup default mocks
    mockGetAuth.mockReturnValue({
      userId: 'test-user-id',
      sessionClaims: {},
      sessionId: 'test-session',
      sessionStatus: 'active',
      actor: null,
      orgId: null,
      orgRole: null,
      orgSlug: null,
      orgPermissions: null,
      has: jest.fn(),
      debug: jest.fn()
    } as any);
    mockCurrentUser.mockResolvedValue({
      id: 'test-user-id',
      emailAddresses: [{ emailAddress: 'test@example.com' }]
    } as any);
    
    mockRateLimit.mockResolvedValue({
      success: true,
      limit: 10,
      remaining: 9,
      reset: new Date()
    });

    mockValidateInput.mockReturnValue({
      success: true,
      data: { input: 'test input', type: 'invoice', format: 'json' }
    });

    mockSanitize.mockImplementation((text: string) => Promise.resolve(text));
    mockGenerateInvoice.mockResolvedValue({
      result: 'Professional Test Services: Comprehensive test implementation',
      technicalLevel: 'BALANCED',
      reasoning: 'Generated professional service description'
    });

    // Setup Prisma mocks
    mockPrisma = {
      userProfile: {
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn()
      },
      generation: {
        create: jest.fn()
      },
      $transaction: jest.fn(),
      $disconnect: jest.fn()
    };

    (PrismaClient as jest.Mock).mockImplementation(() => mockPrisma);
  });

  it('should generate invoice successfully for existing user', async () => {
    // Mock existing user
    mockPrisma.userProfile.findUnique.mockResolvedValue({
      id: 1,
      clerk_user_id: 'test-user-id',
      subscription_status: 'free',
      free_generations_used: 5
    });

    mockPrisma.$transaction.mockImplementation(async (callback: any) => {
      return await callback({
        generation: {
          create: jest.fn().mockResolvedValue({ id: 1 })
        },
        userProfile: {
          update: jest.fn().mockResolvedValue({ free_generations_used: 6 })
        }
      });
    });

    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      body: JSON.stringify({
        input: 'logo design',
        industry: 'design'
      })
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.description).toBeDefined();
    expect(data.remaining).toBeDefined();
    expect(data.isPremium).toBe(false);
  });

  it('should create new user profile if not exists', async () => {
    // Mock no existing user
    mockPrisma.userProfile.findUnique.mockResolvedValue(null);
    mockPrisma.userProfile.create.mockResolvedValue({
      id: 1,
      clerk_user_id: 'test-user-id',
      subscription_status: 'free',
      free_generations_used: 0
    });

    mockPrisma.$transaction.mockImplementation(async (callback: any) => {
      return await callback({
        generation: {
          create: jest.fn().mockResolvedValue({ id: 1 })
        },
        userProfile: {
          update: jest.fn().mockResolvedValue({ free_generations_used: 1 })
        }
      });
    });

    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      body: JSON.stringify({
        input: 'website development'
      })
    });

    const response = await POST(request);
    
    expect(response.status).toBe(200);
    expect(mockPrisma.userProfile.create).toHaveBeenCalled();
  });

  it('should handle rate limiting', async () => {
    mockRateLimit.mockResolvedValue({
      success: false,
      limit: 10,
      remaining: 0,
      reset: new Date()
    });

    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      body: JSON.stringify({
        input: 'test input'
      })
    });

    const response = await POST(request);
    
    expect(response.status).toBe(429);
  });

  it('should handle unauthorized requests', async () => {
    mockGetAuth.mockReturnValue({
      userId: null,
      sessionClaims: null,
      sessionId: null,
      sessionStatus: 'unauthenticated',
      actor: null,
      orgId: null,
      orgRole: null,
      orgSlug: null,
      orgPermissions: null,
      has: jest.fn(),
      debug: jest.fn()
    } as any);

    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      body: JSON.stringify({
        input: 'test input'
      })
    });

    const response = await POST(request);

    expect(response.status).toBe(401);
  });

  it('should handle validation errors', async () => {
    mockValidateInput.mockReturnValue({
      success: false,
      errors: ['Invalid input']
    });

    mockPrisma.userProfile.findUnique.mockResolvedValue({
      id: 1,
      subscription_status: 'free',
      free_generations_used: 5
    });

    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      body: JSON.stringify({
        input: ''
      })
    });

    const response = await POST(request);
    
    expect(response.status).toBe(400);
  });
});
