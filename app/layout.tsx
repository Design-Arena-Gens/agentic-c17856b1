import './globals.css'

export const metadata = {
  title: 'Cours VLAN - Réseaux Informatiques',
  description: 'Cours magistral complet sur les VLANs avec exemples et schémas',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
