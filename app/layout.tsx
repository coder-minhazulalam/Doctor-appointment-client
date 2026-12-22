import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import ThemeProvider from '@/components/providers/ThemeProvider'
import ConditionalNavFooter from '@/components/layout/ConditionalNavFooter'

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MediCare Connect',
  description: 'Book appointments with top doctors near you',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="medicare">
      <head>
        {/* anti-FOUC: apply saved theme, else system preference, before first paint */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var s=localStorage.getItem('theme');var t=s==='medicaredark'?'medicaredark':(s==='medicare'?'medicare':(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'medicaredark':'medicare'));document.documentElement.setAttribute('data-theme',t)}catch(e){}})()` }} />
      </head>
      <body className={geistSans.className}>
        <ThemeProvider>
          <ConditionalNavFooter>
            {children}
          </ConditionalNavFooter>
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  )
}
