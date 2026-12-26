
import { RoleGuard } from "@/components/auth/role-guard"
import { OperatorShell } from "./_components/operator-shell"

export default function OperatorDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <RoleGuard role="operator">
      <OperatorShell>{children}</OperatorShell>
    </RoleGuard>
  )
}
