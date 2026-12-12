import { Button } from "@/components/ui/button";

interface HeaderProps {
  onOpenMenu?: () => void;
}

export default function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between shrink-0 gap-2 sm:gap-4 shadow-2xs sticky top-0 z-30">
      {/* Left: Mobile Hamburger & Search */}
      <div className="flex items-center gap-2 flex-1 min-w-0 max-w-xs sm:max-w-sm md:max-w-md">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMenu}
          className="md:hidden shrink-0 text-slate-600 hover:text-slate-900"
          aria-label="Buka menu navigasi"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </Button>

        {/* Search Bar */}
        <div className="w-full relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Cari menu, informasi, atau nama..."
            className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:bg-white text-slate-700 placeholder-slate-400 transition-colors shadow-2xs"
            readOnly
          />
        </div>
      </div>

      {/* Right Actions: Notification & Profile */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Bell Notification */}
        <Button
          variant="ghost"
          size="icon"
          className="relative text-slate-500 hover:text-slate-700"
          aria-label="Notifikasi"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
        </Button>

        {/* User Info */}
        <div className="flex items-center gap-2 sm:gap-3 pl-1 sm:pl-3 border-l border-slate-200">
          <div className="hidden sm:block text-right">
            <div className="text-xs sm:text-sm font-semibold text-slate-800 leading-tight">
              Admin Cicantayan
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-500">
              LKP Doa Bangsa Cicantayan
            </div>
          </div>
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-semibold text-xs sm:text-sm border border-blue-200 shrink-0 shadow-2xs">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-blue-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
