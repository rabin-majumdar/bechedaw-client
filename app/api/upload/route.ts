import { NextResponse } from "next/server";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(req: Request) {
    const form = await req.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
        return NextResponse.json({ message: "No file provided" }, { status: 400 });
    }
    if (!file.type.startsWith("image/")) {
        return NextResponse.json({ message: "Only image files are allowed" }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
        return NextResponse.json({ message: "Image must be under 5MB" }, { status: 400 });
    }

    const body = new FormData();
    body.append("image", Buffer.from(await file.arrayBuffer()).toString("base64"));

    const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
        { method: "POST", body }
    );
    const json = await res.json();

    if (!res.ok || !json?.data?.url) {
        return NextResponse.json({ message: "Image upload failed" }, { status: 502 });
    }
    return NextResponse.json({ url: json.data.url });
}