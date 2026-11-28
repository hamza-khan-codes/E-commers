import { Outlet } from "react-router";
import UnAuth from "../pages/UnAuth";
import { getCurrentUser } from "../controllers/user.controller";


export default function ProtectedRoute() {
    const user = getCurrentUser() || null
    if (!user) return <UnAuth />
    return (
        <Outlet />
    )
}
