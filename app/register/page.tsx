"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";

type Intent = "user" | "seller";

function validatePassword(pw: string) {
    if (pw.length < 6) return "Password must be at least 6 characters";
    if (!/[A-Z]/.test(pw)) return "Password needs at least one uppercase letter";
    if (!/[a-z]/.test(pw)) return "Password needs at least one lowercase letter";
    return null;
}

export default function RegisterPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [role, setRole] = useState<Intent>("user");
    const [image, setImage] = useState<File | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const name = String(form.get("name") ?? "").trim();
        const email = String(form.get("email") ?? "").trim();
        const password = String(form.get("password") ?? "");

        if (name.length < 2) return toast.error("Please enter your full name");
        const pwError = validatePassword(password);
        if (pwError) return toast.error(pwError);
        if (!image) return toast.error("Please upload a profile image");

        setLoading(true);
        try {
            const upload = new FormData();
            upload.append("file", image);
            const res = await fetch("/api/upload", { method: "POST", body: upload });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Image upload failed");

            const { error } = await authClient.signUp.email({
                name,
                email,
                password,
                image: data.url,
                role,
            });
            if (error) throw new Error(error.message || "Registration failed");

            toast.success(
                role === "seller"
                    ? "Account created! Your seller account is awaiting admin approval."
                    : "Account created! Welcome to Bechedaw."
            );
            router.push("/");
            router.refresh();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-[70vh] items-center justify-center px-4 py-10">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl">Create your account</CardTitle>
                    <CardDescription>Join the Bechedaw.com community marketplace</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                            <Button
                                type="button"
                                variant={role === "user" ? "default" : "outline"}
                                onClick={() => setRole("user")}
                            >
                                I want to Buy
                            </Button>
                            <Button
                                type="button"
                                variant={role === "seller" ? "default" : "outline"}
                                onClick={() => setRole("seller")}
                            >
                                I want to Sell
                            </Button>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="name">Full name</Label>
                            <Input id="name" name="name" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" name="password" type="password" required />
                            <p className="text-xs text-muted-foreground">
                                At least 6 characters with one uppercase and one lowercase letter.
                            </p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="image">Profile image</Label>
                            <Input
                                id="image"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                                required
                            />
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? "Creating account..." : "Register"}
                        </Button>
                        <p className="text-center text-sm text-muted-foreground">
                            Already have an account?{" "}
                            <Link href="/login" className="font-medium underline">Login</Link>
                        </p>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}