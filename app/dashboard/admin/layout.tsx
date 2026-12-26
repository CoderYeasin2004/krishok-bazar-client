import { RoleGuard } from "@/components/auth/role-guard"
import { AdminShell } from "./_components/admin-shell"

export default function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <RoleGuard role="admin">
      <AdminShell>{children}</AdminShell>
    </RoleGuard>
  )
}
