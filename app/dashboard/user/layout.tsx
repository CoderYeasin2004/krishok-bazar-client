import { RoleGuard } from "@/components/auth/role-guard"
import { UserShell } from "./_components/user-shell"

export default function UserDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <RoleGuard role="user">
      <UserShell>{children}</UserShell>
    </RoleGuard>
  )
}
