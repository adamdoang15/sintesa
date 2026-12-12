"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SubMenuItem {
  name: string;
  href: string;
}

interface MenuItem {
  name: string;
  href: string;
  subItems?: SubMenuItem[];
}

const menuItems: MenuItem[] = [
  {
    name: "Ketua",
    href: "/ketua",
    subItems: [
      { name: "Ringkasan Divisi", href: "/ketua" },
      { name: "Persetujuan Pengajuan", href: "/ketua/persetujuan-pengajuan" },
    ],
  },
  {
    name: "Bendahara",
    href: "/bendahara",
    subItems: [
      { name: "Ringkasan Divisi", href: "/bendahara" },
      { name: "Buku Kas Umum", href: "/bendahara/buku-kas-umum" },
      { name: "Verifikasi Pengajuan", href: "/bendahara/verifikasi-pengajuan" },
      { name: "Pengajuan Dana", href: "/bendahara/pengajuan-dana" },
    ],
  },
  {
    name: "Sekretaris",
    href: "/sekretaris",
    subItems: [
      { name: "Ringkasan Divisi", href: "/sekretaris" },
      { name: "Pengajuan Dana", href: "/sekretaris/pengajuan-dana" },
    ],
  },
  {
    name: "Kerumahtangaan",
    href: "/kerumahtanggaan",
    subItems: [
      { name: "Ringkasan Divisi", href: "/kerumahtanggaan" },
      { name: "Pengajuan Dana", href: "/kerumahtanggaan/pengajuan-dana" },
    ],
  },
  {
    name: "Kesiswaan",
    href: "/kesiswaan",
    subItems: [
      { name: "Ringkasan Divisi", href: "/kesiswaan" },
      { name: "Pengajuan Dana", href: "/kesiswaan/pengajuan-dana" },
    ],
  },
  {
    name: "Kurikulum",
    href: "/kurikulum",
    subItems: [
      { name: "Ringkasan Divisi", href: "/kurikulum" },
      { name: "Pengajuan Dana", href: "/kurikulum/pengajuan-dana" },
    ],
  },
  {
    name: "PJ Humas",
    href: "/pj-humas",
    subItems: [
      { name: "Ringkasan Divisi", href: "/pj-humas" },
      { name: "Pengajuan Dana", href: "/pj-humas/pengajuan-dana" },
    ],
  },
  {
    name: "PJ Sarpras",
    href: "/pj-sarpras",
    subItems: [
      { name: "Ringkasan Divisi", href: "/pj-sarpras" },
      { name: "Pengajuan Dana", href: "/pj-sarpras/pengajuan-dana" },
    ],
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(() => {
    return menuItems.find((item) => pathname.startsWith(item.href))?.name ?? null;
  });

  useEffect(() => {
    const active = menuItems.find((item) => pathname.startsWith(item.href));
    if (active) {
      setOpenMenu(active.name);
    }
  }, [pathname]);

  const toggleMenu = (name: string) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden backdrop-blur-xs transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#133E87] text-white flex flex-col shrink-0 transition-transform duration-200 ease-in-out md:static md:translate-x-0 h-screen ${
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        {/* Brand Logo & Name */}
        <div className="p-4 sm:p-5 flex items-center justify-between border-b border-blue-900/50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center font-bold text-blue-900 shadow-sm shrink-0">
              <svg className="w-6 h-6 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-wide uppercase leading-tight">
                LKP DOA BANGSA
              </h2>
              <p className="text-[10px] text-blue-200 uppercase tracking-wider">
                JUJUR, IKHLAS, AMANAH
              </p>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="md:hidden p-2 text-blue-200 hover:text-white rounded-lg hover:bg-white/10"
            aria-label="Tutup menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto custom-sidebar-scroll">
          {menuItems.map((item) => {
            const hasSub = item.subItems && item.subItems.length > 0;
            const isCurrentDivision = pathname.startsWith(item.href);
            const isExpanded = openMenu === item.name;

            if (!hasSub) {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-blue-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-4 h-4 opacity-80 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                      />
                    </svg>
                    <span>{item.name}</span>
                  </div>
                </Link>
              );
            }

            return (
              <div key={item.name} className="space-y-1">
                <button
                  type="button"
                  onClick={() => toggleMenu(item.name)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                    isCurrentDivision
                      ? "bg-blue-800/80 text-white font-semibold"
                      : "text-blue-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-4 h-4 opacity-80 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                      />
                    </svg>
                    <span>{item.name}</span>
                  </div>
                  <svg
                    className={`w-3.5 h-3.5 opacity-70 shrink-0 transition-transform duration-200 ${
                      isExpanded ? "rotate-90" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Sub Menu Accordion */}
                {isExpanded && (
                  <div className="pl-6 pr-1 py-1 space-y-1 border-l border-blue-400/30 ml-4">
                    {item.subItems?.map((sub) => {
                      const isSubActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={onClose}
                          className={`flex items-center px-3 py-2 rounded-md text-xs font-medium transition-colors min-h-[36px] ${
                            isSubActive
                              ? "bg-blue-600 text-white font-semibold shadow-xs"
                              : "text-blue-200 hover:text-white hover:bg-white/10"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current mr-2.5 opacity-60"></span>
                          <span>{sub.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
