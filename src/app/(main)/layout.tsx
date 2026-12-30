import { getCurrentUser } from "@/services/auth.service";
import { redirect } from "next/navigation";
export const instant = false;
async function MainLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return children;
}

export default MainLayout;
