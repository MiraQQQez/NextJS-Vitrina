import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Витрина интернет-магазина',
  description: 'Современный интернет-магазин с лучшими товарами',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-2xl font-bold text-gray-900">ТехноМаркет</h1>
              <nav className="flex space-x-8">
                <a href="/" className="text-gray-600 hover:text-gray-900">Главная</a>
                <a href="/catalog" className="text-gray-600 hover:text-gray-900">Каталог</a>
                <a href="/contacts" className="text-gray-600 hover:text-gray-900">Контакты</a>
              </nav>
            </div>
          </div>
        </header>
        <main>
          {children}
        </main>
        <footer className="bg-gray-50 border-t mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-center text-gray-500">© 2024 ТехноМаркет. Все права защищены.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
