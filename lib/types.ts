export type Condition = "new" | "like-new" | "used" | "refurbished";

export interface Listing {
    _id: string;
    title: string;
    description: string;
    images: string[];
    price: number;
    condition: Condition;
    location: string;
    status: string;
    isFeatured: boolean;
    views: number;
    createdAt: string;
    category?: { _id: string; name: string };
    seller?: { _id: string; name: string; image?: string; businessName?: string };
}

export interface Category {
    _id: string;
    name: string;
    description?: string;
    image?: string;
    listingCount?: number;
}

export interface Pagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface ListingsResponse {
    success: boolean;
    data: Listing[];
    pagination: Pagination;
}