# 🚀 Deskribe AI - Professional Invoice Line Item Generator

Transform your casual work descriptions into professional, client-ready invoice line items using advanced AI technology.

![Deskribe AI Banner](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop&crop=center)

## ✨ Overview

Deskribe AI is a modern SaaS application that helps freelancers, agencies, and businesses convert informal work descriptions into polished, professional invoice line items. Say goodbye to "worked on website" and hello to "Website Maintenance & Optimization: Comprehensive debugging and performance enhancement..."

### 🎯 Key Features

- **🤖 AI-Powered Transformation**: Advanced Mistral AI model converts casual descriptions into professional language
- **🏭 Industry-Specific Optimization**: Tailored outputs for Technology, Design, Marketing, and more
- **📊 Usage Tracking**: Visual progress bars and generation history
- **💳 Flexible Pricing**: Freemium model with 3 free generations, unlimited premium access
- **🔐 Secure Authentication**: Clerk-powered user management with social logins
- **💰 Stripe Integration**: Seamless subscription management and billing
- **📱 Responsive Design**: Beautiful UI that works on all devices
- **🌙 Dark/Light Mode**: Customizable theme preferences
- **📈 Analytics**: Track usage patterns and generation history

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons
- **Next Themes** - Theme management

### Backend
- **Next.js API Routes** - Serverless backend
- **Prisma ORM** - Type-safe database access
- **PostgreSQL** - Robust relational database
- **LangChain + Ollama** - AI integration with Mistral model

### Authentication & Payments
- **Clerk** - Complete authentication solution
- **Stripe** - Payment processing and subscriptions

### Deployment & DevOps
- **Vercel** - Optimized for Next.js deployment
- **Vercel Postgres** - Managed database solution

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Ollama with Mistral model installed locally
- Clerk account for authentication
- Stripe account for payments

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/deskribe-ai.git
   cd deskribe-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Fill in your environment variables (see [Environment Variables](#environment-variables) section)

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Install and start Ollama**
   ```bash
   # Install Ollama (macOS/Linux)
   curl -fsSL https://ollama.ai/install.sh | sh

   # Pull the Mistral model
   ollama pull mistral

   # Start Ollama service
   ollama serve
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/deskribe_ai"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
CLERK_WEBHOOK_SECRET="whsec_..."

# Stripe Payments
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PREMIUM_MONTHLY_PRICE_ID="price_..."
NEXT_PUBLIC_STRIPE_PREMIUM_YEARLY_PRICE_ID="price_..."

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"

# Optional: Tempo Analytics
NEXT_PUBLIC_TEMPO="your_tempo_key"

# Admin (for user sync utilities)
ADMIN_SECRET_KEY="your_admin_secret"
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── api/               # API routes
│   ├── dashboard/         # Protected dashboard
│   ├── pricing/           # Pricing page
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   ├── nav/              # Navigation components
│   ├── settings/         # Settings components
│   └── upgrade/          # Subscription components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
│   ├── ai.ts            # AI generation logic
│   ├── auth.ts          # Authentication helpers
│   ├── prisma.ts        # Database client
│   └── stripe.ts        # Payment processing
├── types/               # TypeScript type definitions
└── generated/           # Prisma generated files
```

## 🎨 Features Deep Dive

### AI Generation Engine
- **Mistral AI Integration**: Uses local Ollama instance for privacy and speed
- **Smart Prompting**: Industry-specific templates and optimization
- **Fallback System**: Template-based generation if AI fails
- **Response Cleaning**: Automatic formatting and validation

### Subscription Management
- **Freemium Model**: 3 free generations per month
- **Premium Unlimited**: $15/month or $150/year
- **Usage Tracking**: Real-time generation counting
- **Stripe Integration**: Secure payment processing
- **Billing Portal**: Self-service subscription management

### User Experience
- **Instant Generation**: Fast AI responses with loading states
- **Copy to Clipboard**: One-click copying of generated content
- **Generation History**: Track and reuse previous generations (Premium)
- **Industry Selection**: Optimized outputs for different sectors
- **Responsive Design**: Works seamlessly on all devices

## 🔌 API Endpoints

### Authentication Required
- `GET /api/profile` - Get user profile and subscription status
- `POST /api/generate` - Generate professional invoice line item
- `DELETE /api/profile` - Delete user account and data
- `POST /api/manage-subscription` - Access Stripe billing portal

### Webhooks
- `POST /api/webhook/stripe` - Handle Stripe subscription events
- `POST /api/webhook/clerk` - Handle Clerk user lifecycle events

## 🧪 Development

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Database Management
```bash
# Generate Prisma client
npx prisma generate

# Push schema changes
npx prisma db push

# Reset database
npx prisma db reset

# Open Prisma Studio
npx prisma studio
```

### Code Quality
```bash
# Lint code
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

### Environment Setup for Production

- Set up production database (Vercel Postgres recommended)
- Configure Clerk for production domain
- Set up Stripe webhooks for production
- Update CORS settings if needed

## 🔐 Security Features

- **Authentication**: Secure JWT-based authentication via Clerk
- **Authorization**: Route-level protection for sensitive operations
- **Data Validation**: Input sanitization and validation
- **Rate Limiting**: API rate limiting to prevent abuse
- **HTTPS**: SSL/TLS encryption for all communications
- **Environment Variables**: Sensitive data stored securely

## 📊 Monitoring & Analytics

- **Error Tracking**: Comprehensive error logging and monitoring
- **Performance Metrics**: Real-time performance monitoring
- **User Analytics**: Usage patterns and feature adoption
- **Billing Analytics**: Subscription and revenue tracking

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check our [docs](https://docs.deskribe.ai)
- **Issues**: Report bugs on [GitHub Issues](https://github.com/yourusername/deskribe-ai/issues)
- **Email**: Contact us at support@deskribe.ai
- **Discord**: Join our [community](https://discord.gg/deskribe-ai)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework for production
- [Clerk](https://clerk.dev/) - Authentication and user management
- [Stripe](https://stripe.com/) - Payment processing
- [Prisma](https://prisma.io/) - Next-generation ORM
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://radix-ui.com/) - Low-level UI primitives
- [Ollama](https://ollama.ai/) - Local AI model serving

---

**Built with ❤️ by the Deskribe AI Team**

*Transform your work descriptions into professional invoice line items with the power of AI.*