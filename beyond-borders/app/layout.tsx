import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: any;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}

export const metadata = {
  title: "Beyond Borders - Travel Advice Planner",
  description: "Plan your perfect trip with real-time flights, hotels, and travel advice",
  generator: "v0.app",
}
