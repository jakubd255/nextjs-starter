import AdminDashboardCard from "@/components/admin/admin-dashboard-card";
import { getUsersAdmin } from "@/db/queries/users";
import { Users } from "lucide-react";

export default async function AdminPage() {
    const {total} = await getUsersAdmin({
        role: undefined,
        verified: undefined,
        blocked: undefined,
        page: 0,
        pageSize: 0,
        search: undefined,
        sortField: "",
        sortOrder: "asc"
    });

    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Admin dashboard
            </h1>
            <div className="flex flex-wrap gap-x-5 gap-y-2 h-min">
                <AdminDashboardCard href="/admin/users" label={`${total} users`} icon={Users}/>
            </div>
        </div>
    );
}