import type { Pagination } from "./types";

export interface OrderListItem {
    _id: string;
    amount: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
    listingId: string;
    listingSnapshot: { title: string; image: string; price: number };
    buyer?: { _id: string; name: string; email?: string; image?: string };
    seller?: { _id: string; name: string; email?: string; image?: string; businessName?: string };
    review?: { rating: number; comment: string; createdAt: string };
    refundRequest?: { status: string; reason?: string };
    shippingAddress?: { fullName: string; phone: string; address: string; city: string };
}

export interface OrderDetail extends OrderListItem {
    shippingAddress: { fullName: string; phone: string; address: string; city: string };
    timeline: { status: string; note: string; at: string }[];
    payment?: { transactionId: string; method: string; status: string; amount: number; createdAt: string };
}

export interface ReviewItem {
    _id: string;
    rating: number;
    comment: string;
    listingTitle: string;
    createdAt: string;
}

export interface NotificationItem {
    _id: string;
    title: string;
    message: string;
    link?: string;
    isRead: boolean;
    createdAt: string;
}

export interface Paged<T> {
    data: T[];
    pagination: Pagination;
}

export interface SellerListing {
    _id: string;
    title: string;
    description: string;
    price: number;
    condition: string;
    location: string;
    status: string;
    views: number;
    images: string[];
    createdAt: string;
    categoryId?: string;
    category?: { _id: string; name: string };
    rejectionReason?: string;
}

export interface AdminUser {
    _id: string;
    name: string;
    email: string;
    image?: string;
    role: "user" | "seller" | "admin";
    sellerStatus?: string;
    phone?: string;
    address?: string;
    businessName?: string;
    businessDescription?: string;
    isBanned?: boolean;
    createdAt: string;
}

export interface ApplicationItem {
    _id: string;
    businessName: string;
    businessDescription: string;
    nidOrDocument: string;
    status: "pending" | "approved" | "rejected";
    createdAt: string;
    rejectionReason?: string;
    applicant?: { _id: string; name: string; email: string; image?: string; role: string };
}

export interface AdminUserDetail {
    user: AdminUser;
    orders: OrderListItem[];
    seller: {
        listingsByStatus: Record<string, number>;
        sales: { orders: number; revenue: number };
    } | null;
}