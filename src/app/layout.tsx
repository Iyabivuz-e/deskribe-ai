"use client";

import { TempoInit } from "@/components/tempo-init";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/toaster";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Script src="https://api.tempo.build/proxy-asset?url=https://storage.googleapis.com/tempo-public-assets/error-handling.js" />
      <ClerkProvider>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <TempoInit />
        </ThemeProvider>
      </body>
      </ClerkProvider>
    </html>
  );
}


// // If you continue having server-side issues, use this client-side version
// "use client";

// import { TempoInit } from "@/components/tempo-init";
// import { ThemeProvider } from "next-themes";
// import { Toaster } from "@/components/ui/toaster";
// import { Inter } from "next/font/google";
// import Script from "next/script";
// import "./globals.css";
// import { ClerkProvider } from "@clerk/nextjs";

// const inter = Inter({ 
//   subsets: ["latin"],
//   display: 'swap',
//   preload: true,
// });

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         {/* Essential Meta Tags */}
//         <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
//         <meta name="description" content="Transform your work into professional invoice descriptions with AI. Generate accurate, professional line items for invoices, proposals, and billing documents instantly." />
//         <meta name="keywords" content="AI invoice generator, invoice line items, professional billing, invoice description generator, business automation" />
        
//         {/* Open Graph */}
//         <meta property="og:title" content="Deskribe AI - Professional Invoice Line Item Generator" />
//         <meta property="og:description" content="Transform your work into professional invoice descriptions with AI" />
//         <meta property="og:type" content="website" />
//         <meta property="og:url" content="https://your-domain.com" />
//         <meta property="og:image" content="https://your-domain.com/og-image.png" />
        
//         {/* Twitter Card */}
//         <meta name="twitter:card" content="summary_large_image" />
//         <meta name="twitter:title" content="Deskribe AI - Professional Invoice Line Item Generator" />
//         <meta name="twitter:description" content="Transform your work into professional invoice descriptions with AI" />
//         <meta name="twitter:image" content="https://your-domain.com/twitter-image.png" />
        
//         {/* Favicons */}
//         <link rel="icon" href="/favicon-32x32.png" sizes="32x32" />
//         <link rel="icon" href="/favicon-16x16.png" sizes="16x16" />
//         <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        
//         {/* Preconnect for performance */}
//         <link rel="preconnect" href="https://fonts.googleapis.com" />
//         <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
//         <link rel="preconnect" href="https://api.tempo.build" />
        
//         {/* Theme */}
//         <meta name="theme-color" content="#000000" />
        
//         {/* Security */}
//         <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
//         <meta httpEquiv="X-Frame-Options" content="DENY" />
//         <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        
//         {/* Canonical URL */}
//         <link rel="canonical" href="https://your-domain.com" />
        
//         {/* Manifest */}
//         <link rel="manifest" href="/site.webmanifest" />
//       </head>

//       {/* Analytics Scripts */}
//       <Script
//         src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
//         strategy="afterInteractive"
//       />
//       <Script id="google-analytics" strategy="afterInteractive">
//         {`
//           window.dataLayer = window.dataLayer || [];
//           function gtag(){dataLayer.push(arguments);}
//           gtag('js', new Date());
//           gtag('config', 'GA_MEASUREMENT_ID');
//         `}
//       </Script>

//       {/* Tempo Script */}
//       <Script 
//         src="https://api.tempo.build/proxy-asset?url=https://storage.googleapis.com/tempo-public-assets/error-handling.js"
//         strategy="beforeInteractive"
//       />

//       <ClerkProvider>
//         <body className={`${inter.className} antialiased`}>
//           <ThemeProvider
//             attribute="class"
//             defaultTheme="dark"
//             enableSystem
//             disableTransitionOnChange
//           >
//             {/* Skip to main content for accessibility */}
//             <a 
//               href="#main-content" 
//               className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-primary text-primary-foreground p-2 z-50"
//             >
//               Skip to main content
//             </a>
            
//             <main id="main-content">
//               {children}
//             </main>
            
//             <Toaster />
//             <TempoInit />
//           </ThemeProvider>
//         </body>
//       </ClerkProvider>
//     </html>
//   );
// }

