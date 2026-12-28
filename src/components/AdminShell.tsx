import Link from "next/link";
import AdminSidebar from "./AdminSidebar";

export default function AdminShell({
  crumb,
  children,
}: {
  crumb: string;
  children: React.ReactNode;
}) {
  return (
    // Covers the shared customer header and footer
    <div className="fixed inset-0 z-[100] flex bg-page">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="flex items-center justify-between gap-6 bg-white px-6 py-5 lg:px-10">
          <p className="text-sm text-muted">Workspace &nbsp;/&nbsp; {crumb}</p>
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="hidden text-sm font-bold text-primary sm:block"
            >
              View customer website ↗
            </Link>
            <div className="text-sm">
              <p className="font-bold text-navy">Jamie Chen · Admin</p>
              <p className="text-xs text-muted">Operations team</p>
            </div>
          </div>
        </header>
        <main className="p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
