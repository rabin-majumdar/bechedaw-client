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
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Eye,
    EyeOff,
    Mail,
    LockKeyhole,
    ShoppingBag,
    ArrowRight,
    Loader2,
    ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const form = new FormData(e.currentTarget);
        const email = String(form.get("email") ?? "").trim();
        const password = String(form.get("password") ?? "");

        setLoading(true);

        try {
            const { error } = await authClient.signIn.email({
                email,
                password,
            });

            if (error) {
                toast.error(error.message || "Invalid email or password");
                return;
            }

            toast.success("Logged in successfully");
            router.push("/");
            router.refresh();
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-[calc(100dvh-4rem)] items-center justify-center bg-sand px-4 py-6 sm:px-6 lg:py-8">
            <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-clay bg-white shadow-[0_20px_60px_-20px_rgba(30,27,75,0.15)] lg:grid-cols-2">

                {/* Left Branding Section */}
                <section className="relative hidden flex-col justify-between overflow-hidden bg-ink p-10 text-white lg:flex xl:p-14">

                    <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
                    <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

                    <Link href="/" className="relative z-10 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
                            <ShoppingBag className="h-6 w-6" />
                        </div>
                        <span className="font-heading text-2xl font-bold tracking-tight">
                            Bechedaw<span className="text-primary">.</span>
                        </span>
                    </Link>

                    <div className="relative z-10 my-12">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-clay">
                            <ShieldCheck className="h-4 w-4 text-primary" />
                            Your trusted marketplace
                        </div>

                        <h1 className="max-w-md font-heading text-4xl font-bold leading-tight xl:text-5xl">
                            Everything you need,
                            <span className="text-[#E77B50]"> all in one place.</span>
                        </h1>

                        <p className="mt-6 max-w-sm leading-7 text-white/65">
                            Discover amazing products, find great deals, and enjoy
                            a seamless shopping experience with Bechedaw.
                        </p>

                        <div className="mt-10 flex items-center gap-3">
                            <div className="flex -space-x-2">
                                {["A", "S", "R"].map((letter) => (
                                    <div
                                        key={letter}
                                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-clay text-sm font-bold text-ink"
                                    >
                                        {letter}
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm text-white/65">
                                A better way to shop online
                            </p>
                        </div>
                    </div>

                    <p className="relative z-10 text-xs text-white/40">
                        © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
                    </p>
                </section>

                {/* Right Login Section */}
                <section className="flex items-center justify-center bg-white p-5 sm:p-10 lg:p-12">
                    <Card className="w-full max-w-md border-0 bg-transparent shadow-none">

                        <CardHeader className="space-y-3 px-0 pb-8">
                            <Link
                                href="/"
                                className="mb-5 flex w-fit items-center gap-2 font-heading text-lg font-bold tracking-tight text-ink lg:hidden"
                            >
                                <ShoppingBag className="h-6 w-6 text-primary" />
                                Bechedaw<span className="text-primary">.</span>
                            </Link>

                            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-clay text-primary">
                                <LockKeyhole className="h-6 w-6" />
                            </div>

                            <CardTitle className="font-heading text-3xl font-bold tracking-tight text-ink">
                                Welcome back!
                            </CardTitle>

                            <CardDescription className="text-sm leading-6 text-muted-foreground">
                                Sign in to your account and continue your shopping journey.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="px-0">
                            <form onSubmit={handleSubmit} className="space-y-5">

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="font-medium text-ink">
                                        Email address
                                    </Label>

                                    <div className="relative">
                                        <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            autoComplete="email"
                                            required
                                            className="h-12 rounded-xl border-clay bg-sand/50 pl-10 text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password" className="font-medium text-ink">
                                        Password
                                    </Label>

                                    <div className="relative">
                                        <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            required
                                            className="h-12 rounded-xl border-clay bg-sand/50 pl-10 pr-12 text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary"
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="h-12 w-full rounded-xl bg-primary text-base font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-primary/90"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Logging in...
                                        </>
                                    ) : (
                                        <>
                                            Login to your account
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>

                                <div className="relative py-2">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t border-clay" />
                                    </div>
                                    <div className="relative flex justify-center">
                                        <span className="bg-white px-3 text-xs font-medium tracking-wider text-muted-foreground">
                                            NEW TO BECHEDAW?
                                        </span>
                                    </div>
                                </div>

                                <p className="text-center text-sm text-muted-foreground">
                                    Don&apos;t have an account?{" "}
                                    <Link
                                        href="/register"
                                        className="font-semibold text-primary underline-offset-4 hover:underline"
                                    >
                                        Create an account
                                    </Link>
                                </p>
                            </form>

                            <p className="mt-8 text-center text-xs text-muted-foreground lg:hidden">
                                © {new Date().getFullYear()} Bechedaw.com
                            </p>
                        </CardContent>
                    </Card>
                </section>
            </div>
        </main>
    );
}
