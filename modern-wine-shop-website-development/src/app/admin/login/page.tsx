import { redirect } from "next/navigation";
import { AdminLogin } from "@/components/admin-login";
import { isAdminAuthenticated, verifyPassword, getInitialAdminPassword } from "@/lib/auth";
import { getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin");
  const settings = await getSettings();
  return (
    <AdminLogin
      logoUrl={settings.logoUrl}
      defaultPasswordHint={verifyPassword(getInitialAdminPassword(), settings.adminPasswordHash)}
    />
  );
}
