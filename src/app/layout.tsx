import './globals.css'
import Header from './components/header/Header'

export const metadata = {
  title: 'Ruby Interiors',
  description: 'Ruby Interiors offers high-quality, beautiful, and affordable decor options for your home.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white-100">
        <div className='container px-2'>
          <Header />
          {children}
        </div>
      </body>
    </html>
  )
}
