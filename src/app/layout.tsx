import './globals.css'
import Header from './components/header/Header'
import { Poppins } from 'next/font/google';

export const metadata = {
  title: 'Ruby Interiors',
  description: 'Ruby Interiors offers high-quality, beautiful, and affordable decor options for your home.',
}

const poppins = Poppins({
  weight: ['400', '700'],
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={poppins.className}>
      <body className="bg-white-100">
        <div className='container mx-auto px-2'>
          <Header />
          {children}
        </div>
      </body>
    </html>
  )
}
