import Link from "next/link";
import AdminDashboard from "@/components/AdminDashboard";
import AdminLogin from "@/components/AdminLogin";
import { getAdmin } from "@/lib/auth";
import { site } from "@/lib/site";
import { enquiryTypes, statuses } from "@/lib/validate";

export const metadata = { title: "Admin", description: "Staff enquiry dashboard.", robots: { index: false, follow: false } };

export default async function Admin() {
  const admin = await getAdmin();
  return (
    <main className="mx-auto min-h-svh max-w-6xl px-5 py-10 sm:px-8">
      <Link href="/" className="text-sm text-zinc-400 hover:text-white">← Back to {site.name}</Link>
      <h1 className="mt-6 text-5xl">{admin ? "Enquiries" : "Staff sign in"}</h1>
      {admin ? <AdminDashboard username={admin.username} statuses={statuses} types={enquiryTypes} /> : <AdminLogin />}
    </main>
  );
}
