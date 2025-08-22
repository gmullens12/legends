export const metadata = {
  title: 'Legends & Rookies LLC — Buy • Sell • Trade Cards',
  description: 'Pokémon and Sports Cards — Singles, Sealed, Slabs. Ohio-based shop.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}
