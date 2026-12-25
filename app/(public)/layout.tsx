import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { getNavigationItems, getPublicProfile, getSiteSettings } from "@/lib/public-data";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, navItems, profile] = await Promise.all([
    getSiteSettings(),
    getNavigationItems("header"),
    getPublicProfile(),
  ]);

  return (
    <SmoothScroll>
      <div className="min-h-screen flex flex-col bg-[#080D1A] text-[#F8FAFC]">
        <Navbar
          items={navItems}
          logoText={settings?.logoText || "RIYAN.DEV"}
          cvUrl={profile?.cvFileUrl}
        />
        <main className="flex-1">{children}</main>
        <Footer
          logoText={settings?.logoText || "RIYAN.DEV"}
          footerText={
            settings?.footerText ||
            "Building, Automating & Securing Digital Infrastructure."
          }
          socials={profile?.socialLinks || []}
        />
      </div>
    </SmoothScroll>
  );
}
