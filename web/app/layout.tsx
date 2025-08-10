import './globals.css'

export const metadata = {
  title: 'AI Companion',
  description: 'A modern AI chat application powered by Ollama',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
