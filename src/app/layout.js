import './globals.css'

export const metadata = {
  title: 'CEA — Candidate Experience Agent | JSO Platform',
  description: 'AI-powered candidate satisfaction measurement for JSO Phase-2',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
