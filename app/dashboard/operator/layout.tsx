
import { OperatorShell } from "./_components/operator-shell"

export default function OperatorDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <OperatorShell>{children}</OperatorShell>
}
