import {
    BadgeCheck, Banknote, ClipboardList, CreditCard, Heart, LayoutDashboard, Package, Plus,
    ShoppingBag, Star, Store, Tag, UserCog, Users, type LucideIcon,
} from "lucide-react";

export type DashboardRole = "user" | "seller" | "admin";
export interface NavItem {
    href: string;
    label: string;
    icon: LucideIcon;
    exact?: boolean;
}

export const navByRole: Record<DashboardRole, NavItem[]> = {
    user: [
        { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard, exact: true },
        { href: "/dashboard/user/orders", label: "My Orders", icon: ShoppingBag },
        { href: "/dashboard/user/reviews", label: "My Reviews", icon: Star },
        { href: "/dashboard/user/payments", label: "Payments", icon: CreditCard },
        { href: "/dashboard/user/wishlist", label: "Wishlist", icon: Heart },
        { href: "/dashboard/user/become-seller", label: "Become a Seller", icon: Store },
        { href: "/dashboard/user/profile", label: "Profile", icon: UserCog },
    ],
    seller: [
        { href: "/dashboard/seller", label: "Overview", icon: LayoutDashboard, exact: true },
        { href: "/dashboard/seller/listings", label: "My Listings", icon: Package, exact: true },
        { href: "/dashboard/seller/listings/create", label: "Create Listing", icon: Plus },
        { href: "/dashboard/seller/sales", label: "My Sales", icon: Banknote },
        { href: "/dashboard/seller/payments", label: "Payments", icon: CreditCard },
        { href: "/dashboard/seller/purchases", label: "My Purchases", icon: ShoppingBag },
        { href: "/dashboard/seller/wishlist", label: "Wishlist", icon: Heart },
        { href: "/dashboard/seller/profile", label: "Profile", icon: UserCog },
    ],
    admin: [
        { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard, exact: true },
        { href: "/dashboard/admin/users", label: "Users", icon: Users },
        { href: "/dashboard/admin/sellers", label: "Sellers", icon: BadgeCheck },
        { href: "/dashboard/admin/listings", label: "Listings", icon: Package },
        { href: "/dashboard/admin/categories", label: "Categories", icon: Tag },
        { href: "/dashboard/admin/orders", label: "Orders", icon: ClipboardList },
        { href: "/dashboard/admin/transactions", label: "Transactions", icon: CreditCard },
        { href: "/dashboard/admin/reviews", label: "Reviews", icon: Star },
    ],
};