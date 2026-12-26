// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";
// import { authClient } from "@/lib/auth-client";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from "@/components/ui/card";
// import {
//     Eye,
//     EyeOff,
//     Mail,
//     LockKeyhole,
//     ShoppingBag,
//     ArrowRight,
//     Loader2,
//     ShieldCheck,
//     UserRound,
//     Store,
//     UploadCloud,
//     User,
//     CheckCircle2,
// } from "lucide-react";
// import { Logo } from "@/components/layout/Logo";

// type Intent = "user" | "seller";

// function validatePassword(pw: string) {
//     if (pw.length < 6) return "Password must be at least 6 characters";
//     if (!/[A-Z]/.test(pw)) return "Password needs at least one uppercase letter";
//     if (!/[a-z]/.test(pw)) return "Password needs at least one lowercase letter";
//     return null;
// }

// export default function RegisterPage() {
//     const router = useRouter();

//     const [loading, setLoading] = useState(false);
//     const [role, setRole] = useState<Intent>("user");
//     const [image, setImage] = useState<File | null>(null);
//     const [showPassword, setShowPassword] = useState(false);

//     async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
//         e.preventDefault();

//         const form = new FormData(e.currentTarget);

//         const name = String(form.get("name") ?? "").trim();
//         const email = String(form.get("email") ?? "").trim();
//         const password = String(form.get("password") ?? "");

//         if (name.length < 2) {
//             return toast.error("Please enter your full name");
//         }

//         const pwError = validatePassword(password);

//         if (pwError) {
//             return toast.error(pwError);
//         }

//         if (!image) {
//             return toast.error("Please upload a profile image");
//         }

//         setLoading(true);

//         try {
//             const upload = new FormData();
//             upload.append("file", image);

//             const res = await fetch("/api/upload", {
//                 method: "POST",
//                 body: upload,
//             });

//             const data = await res.json();

//             if (!res.ok) {
//                 throw new Error(data.message || "Image upload failed");
//             }

//             const { error } = await authClient.signUp.email({
//                 name,
//                 email,
//                 password,
//                 image: data.url,
//                 role,
//             });

//             if (error) {
//                 throw new Error(error.message || "Registration failed");
//             }

//             toast.success(
//                 role === "seller"
//                     ? "Account created! Your seller account is awaiting admin approval."
//                     : "Account created! Welcome to Bechedaw."
//             );

//             router.push("/");
//             router.refresh();
//         } catch (err) {
//             toast.error(
//                 err instanceof Error
//                     ? err.message
//                     : "Something went wrong"
//             );
//         } finally {
//             setLoading(false);
//         }
//     }

//     return (
//         <main className="flex min-h-[calc(100dvh-4rem)] w-full min-w-0 items-center justify-center overflow-x-clip bg-sand px-4 py-6 sm:px-6 lg:py-8">

//             {/* Main Registration Container */}
//             <div className="mx-auto grid w-full min-w-0 max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-clay bg-white shadow-[0_20px_60px_-20px_rgba(30,27,75,0.15)] lg:grid-cols-2">

//                 {/* Left Branding Section */}
//                 <section className="relative hidden flex-col justify-between overflow-hidden bg-ink p-10 text-white lg:flex xl:p-14">

//                     <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />

//                     <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

//                     <div className="relative z-10">
//                         <Logo light />
//                     </div>

//                     <div className="relative z-10 my-12">

//                         <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-clay">
//                             <ShieldCheck className="h-4 w-4 text-primary" />
//                             Your trusted marketplace
//                         </div>

//                         <h1 className="max-w-md font-heading text-4xl font-bold leading-tight xl:text-5xl">
//                             Join our community,
//                             <span className="text-[#E77B50]">
//                                 {" "}start your journey.
//                             </span>
//                         </h1>

//                         <p className="mt-6 max-w-sm leading-7 text-white/65">
//                             Whether you are here to discover amazing products
//                             or grow your business, Bechedaw brings everyone
//                             together in one marketplace.
//                         </p>

//                         <div className="mt-10 space-y-5">

//                             <div className="flex items-start gap-3">
//                                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary">
//                                     <ShoppingBag className="h-4 w-4" />
//                                 </div>

//                                 <div className="min-w-0">
//                                     <p className="font-medium">
//                                         Discover great products
//                                     </p>

//                                     <p className="mt-1 text-sm text-white/50">
//                                         Explore products and find great deals.
//                                     </p>
//                                 </div>
//                             </div>

//                             <div className="flex items-start gap-3">
//                                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary">
//                                     <Store className="h-4 w-4" />
//                                 </div>

//                                 <div className="min-w-0">
//                                     <p className="font-medium">
//                                         Grow your business
//                                     </p>

//                                     <p className="mt-1 text-sm text-white/50">
//                                         Reach customers and showcase your products.
//                                     </p>
//                                 </div>
//                             </div>

//                         </div>
//                     </div>

//                     <p className="relative z-10 text-xs text-white/40">
//                         © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
//                     </p>
//                 </section>

//                 {/* Right Registration Section */}
//                 <section className="flex min-w-0 items-center justify-center bg-white p-5 sm:p-10 lg:p-12">

//                     <Card className="w-full min-w-0 max-w-md border-0 bg-transparent shadow-none">

//                         <CardHeader className="space-y-3 px-0 pb-7">

//                             {/* Mobile Logo */}
//                             <div className="mb-4 lg:hidden">
//                                 <Logo />
//                             </div>

//                             <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clay text-primary">
//                                 <UserRound className="h-6 w-6" />
//                             </div>

//                             <CardTitle className="font-heading text-3xl font-bold tracking-tight text-ink">
//                                 Create your account
//                             </CardTitle>

//                             <CardDescription className="text-sm leading-6 text-muted-foreground">
//                                 Join the Bechedaw community and get started today.
//                             </CardDescription>

//                         </CardHeader>

//                         <CardContent className="min-w-0 px-0">

//                             <form
//                                 onSubmit={handleSubmit}
//                                 className="w-full min-w-0 space-y-4"
//                             >

//                                 {/* Account Type Selection */}
//                                 <div className="min-w-0 space-y-2">

//                                     <Label className="font-medium text-ink">
//                                         I want to...
//                                     </Label>

//                                     <div className="grid min-w-0 grid-cols-2 gap-3">

//                                         {/* Buyer */}
//                                         <button
//                                             type="button"
//                                             onClick={() => setRole("user")}
//                                             aria-pressed={role === "user"}
//                                             className={`flex min-w-0 items-center gap-2 rounded-xl border p-3 text-left transition-all sm:gap-3 ${role === "user"
//                                                 ? "border-primary bg-primary/5 ring-1 ring-primary"
//                                                 : "border-clay bg-sand/40 hover:border-primary/40"
//                                                 }`}
//                                         >
//                                             <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${role === "user"
//                                                 ? "bg-primary text-white"
//                                                 : "bg-clay text-ink"
//                                                 }`}>
//                                                 <ShoppingBag className="h-5 w-5" />
//                                             </div>

//                                             <div className="min-w-0">
//                                                 <p className="text-sm font-semibold text-ink">
//                                                     Buy
//                                                 </p>

//                                                 <p className="text-xs text-muted-foreground">
//                                                     Shop products
//                                                 </p>
//                                             </div>

//                                             {role === "user" && (
//                                                 <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-primary" />
//                                             )}
//                                         </button>

//                                         {/* Seller */}
//                                         <button
//                                             type="button"
//                                             onClick={() => setRole("seller")}
//                                             aria-pressed={role === "seller"}
//                                             className={`flex min-w-0 items-center gap-2 rounded-xl border p-3 text-left transition-all sm:gap-3 ${role === "seller"
//                                                 ? "border-primary bg-primary/5 ring-1 ring-primary"
//                                                 : "border-clay bg-sand/40 hover:border-primary/40"
//                                                 }`}
//                                         >
//                                             <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${role === "seller"
//                                                 ? "bg-primary text-white"
//                                                 : "bg-clay text-ink"
//                                                 }`}>
//                                                 <Store className="h-5 w-5" />
//                                             </div>

//                                             <div className="min-w-0">
//                                                 <p className="text-sm font-semibold text-ink">
//                                                     Sell
//                                                 </p>

//                                                 <p className="text-xs text-muted-foreground">
//                                                     Grow business
//                                                 </p>
//                                             </div>

//                                             {role === "seller" && (
//                                                 <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-primary" />
//                                             )}
//                                         </button>

//                                     </div>
//                                 </div>

//                                 {/* Full Name */}
//                                 <div className="min-w-0 space-y-2">

//                                     <Label htmlFor="name" className="font-medium text-ink">
//                                         Full name
//                                     </Label>

//                                     <div className="relative min-w-0">
//                                         <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

//                                         <Input
//                                             id="name"
//                                             name="name"
//                                             type="text"
//                                             placeholder="Enter your full name"
//                                             autoComplete="name"
//                                             required
//                                             className="h-11 w-full min-w-0 rounded-xl border-clay bg-sand/50 pl-10 focus-visible:border-primary focus-visible:ring-primary/20"
//                                         />
//                                     </div>
//                                 </div>

//                                 {/* Email */}
//                                 <div className="min-w-0 space-y-2">

//                                     <Label htmlFor="email" className="font-medium text-ink">
//                                         Email address
//                                     </Label>

//                                     <div className="relative min-w-0">
//                                         <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

//                                         <Input
//                                             id="email"
//                                             name="email"
//                                             type="email"
//                                             placeholder="you@example.com"
//                                             autoComplete="email"
//                                             required
//                                             className="h-11 w-full min-w-0 rounded-xl border-clay bg-sand/50 pl-10 focus-visible:border-primary focus-visible:ring-primary/20"
//                                         />
//                                     </div>
//                                 </div>

//                                 {/* Password */}
//                                 <div className="min-w-0 space-y-2">

//                                     <Label htmlFor="password" className="font-medium text-ink">
//                                         Password
//                                     </Label>

//                                     <div className="relative min-w-0">
//                                         <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

//                                         <Input
//                                             id="password"
//                                             name="password"
//                                             type={showPassword ? "text" : "password"}
//                                             placeholder="Create a password"
//                                             autoComplete="new-password"
//                                             required
//                                             className="h-11 w-full min-w-0 rounded-xl border-clay bg-sand/50 pl-10 pr-11 focus-visible:border-primary focus-visible:ring-primary/20"
//                                         />

//                                         <button
//                                             type="button"
//                                             onClick={() => setShowPassword(!showPassword)}
//                                             aria-label={showPassword ? "Hide password" : "Show password"}
//                                             className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary"
//                                         >
//                                             {showPassword ? (
//                                                 <EyeOff className="h-4 w-4" />
//                                             ) : (
//                                                 <Eye className="h-4 w-4" />
//                                             )}
//                                         </button>
//                                     </div>

//                                     <p className="text-xs leading-5 text-muted-foreground">
//                                         At least 6 characters with one uppercase and one lowercase letter.
//                                     </p>
//                                 </div>

//                                 {/* Profile Image Upload */}
//                                 <div className="min-w-0 space-y-2">

//                                     <Label htmlFor="image" className="font-medium text-ink">
//                                         Profile image
//                                     </Label>

//                                     <label
//                                         htmlFor="image"
//                                         className={`flex min-w-0 cursor-pointer items-center gap-2 rounded-xl border border-dashed p-3 transition-all sm:gap-3 ${image
//                                             ? "border-primary bg-primary/5"
//                                             : "border-clay bg-sand/40 hover:border-primary/50"
//                                             }`}
//                                     >
//                                         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-clay text-primary">
//                                             {image ? (
//                                                 <CheckCircle2 className="h-5 w-5" />
//                                             ) : (
//                                                 <UploadCloud className="h-5 w-5" />
//                                             )}
//                                         </div>

//                                         <div className="min-w-0 flex-1">
//                                             <p className="truncate text-sm font-medium text-ink">
//                                                 {image ? image.name : "Choose a profile image"}
//                                             </p>

//                                             <p className="text-xs text-muted-foreground">
//                                                 {image
//                                                     ? "Image selected successfully"
//                                                     : "Click to browse your files"}
//                                             </p>
//                                         </div>

//                                         <span className="shrink-0 text-xs font-semibold text-primary">
//                                             Browse
//                                         </span>
//                                     </label>

//                                     <Input
//                                         id="image"
//                                         type="file"
//                                         accept="image/*"
//                                         required
//                                         className="sr-only!"
//                                         onChange={(e) =>
//                                             setImage(e.target.files?.[0] ?? null)
//                                         }
//                                     />

//                                 </div>

//                                 {/* Submit Button */}
//                                 <Button
//                                     type="submit"
//                                     disabled={loading}
//                                     className="h-12 w-full rounded-xl bg-primary text-base font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-primary/90"
//                                 >
//                                     {loading ? (
//                                         <>
//                                             <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                             Creating account...
//                                         </>
//                                     ) : (
//                                         <>
//                                             Create account
//                                             <ArrowRight className="ml-2 h-4 w-4" />
//                                         </>
//                                     )}
//                                 </Button>

//                                 {/* Login Link */}
//                                 <div className="relative py-2">
//                                     <div className="absolute inset-0 flex items-center">
//                                         <span className="w-full border-t border-clay" />
//                                     </div>

//                                     <div className="relative flex justify-center">
//                                         <span className="bg-white px-3 text-xs font-medium tracking-wider text-muted-foreground">
//                                             ALREADY A MEMBER?
//                                         </span>
//                                     </div>
//                                 </div>

//                                 <p className="text-center text-sm text-muted-foreground">
//                                     Already have an account?{" "}
//                                     <Link
//                                         href="/login"
//                                         className="font-semibold text-primary underline-offset-4 hover:underline"
//                                     >
//                                         Login
//                                     </Link>
//                                 </p>

//                             </form>

//                             {/* Mobile Copyright */}
//                             <p className="mt-6 text-center text-xs text-muted-foreground lg:hidden">
//                                 © {new Date().getFullYear()} Bechedaw.com
//                             </p>

//                         </CardContent>
//                     </Card>
//                 </section>
//             </div>
//         </main>
//     );
// }


"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GoogleButton, OrDivider } from "@/components/auth/GoogleButton";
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
    UserRound,
    Store,
    UploadCloud,
    User,
    CheckCircle2,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";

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
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const form = new FormData(e.currentTarget);

        const name = String(form.get("name") ?? "").trim();
        const email = String(form.get("email") ?? "").trim();
        const password = String(form.get("password") ?? "");

        if (name.length < 2) {
            return toast.error("Please enter your full name");
        }

        const pwError = validatePassword(password);

        if (pwError) {
            return toast.error(pwError);
        }

        if (!image) {
            return toast.error("Please upload a profile image");
        }

        setLoading(true);

        try {
            const upload = new FormData();
            upload.append("file", image);

            const res = await fetch("/api/upload", {
                method: "POST",
                body: upload,
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Image upload failed");
            }

            const { error } = await authClient.signUp.email({
                name,
                email,
                password,
                image: data.url,
                role,
            });

            if (error) {
                throw new Error(error.message || "Registration failed");
            }

            toast.success(
                role === "seller"
                    ? "Account created! Your seller account is awaiting admin approval."
                    : "Account created! Welcome to Bechedaw."
            );

            router.push("/");
            router.refresh();
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-[calc(100dvh-4rem)] w-full min-w-0 items-center justify-center overflow-x-clip bg-sand px-4 py-6 sm:px-6 lg:py-8">

            {/* Main Registration Container */}
            <div className="mx-auto grid w-full min-w-0 max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-clay bg-white shadow-[0_20px_60px_-20px_rgba(30,27,75,0.15)] lg:grid-cols-2">

                {/* Left Branding Section */}
                <section className="relative hidden flex-col justify-between overflow-hidden bg-ink p-10 text-white lg:flex xl:p-14">

                    <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />

                    <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

                    <div className="relative z-10">
                        <Logo light />
                    </div>

                    <div className="relative z-10 my-12">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-clay">
                            <ShieldCheck className="h-4 w-4 text-primary" />
                            Your trusted marketplace
                        </div>

                        <h1 className="max-w-md font-heading text-4xl font-bold leading-tight xl:text-5xl">
                            Join our community,
                            <span className="text-[#E77B50]">
                                {" "}start your journey.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-sm leading-7 text-white/65">
                            Whether you are here to discover amazing products
                            or grow your business, Bechedaw brings everyone
                            together in one marketplace.
                        </p>

                        <div className="mt-10 space-y-5">

                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary">
                                    <ShoppingBag className="h-4 w-4" />
                                </div>

                                <div className="min-w-0">
                                    <p className="font-medium">
                                        Discover great products
                                    </p>

                                    <p className="mt-1 text-sm text-white/50">
                                        Explore products and find great deals.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary">
                                    <Store className="h-4 w-4" />
                                </div>

                                <div className="min-w-0">
                                    <p className="font-medium">
                                        Grow your business
                                    </p>

                                    <p className="mt-1 text-sm text-white/50">
                                        Reach customers and showcase your products.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    <p className="relative z-10 text-xs text-white/40">
                        © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
                    </p>
                </section>

                {/* Right Registration Section */}
                <section className="flex min-w-0 items-center justify-center bg-white p-5 sm:p-10 lg:p-12">

                    <Card className="w-full min-w-0 max-w-md border-0 bg-transparent shadow-none">

                        <CardHeader className="space-y-3 px-0 pb-7">

                            {/* Mobile Logo */}
                            <div className="mb-4 lg:hidden">
                                <Logo />
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clay text-primary">
                                <UserRound className="h-6 w-6" />
                            </div>

                            <CardTitle className="font-heading text-3xl font-bold tracking-tight text-ink">
                                Create your account
                            </CardTitle>

                            <CardDescription className="text-sm leading-6 text-muted-foreground">
                                Join the Bechedaw community and get started today.
                            </CardDescription>

                        </CardHeader>

                        <CardContent className="min-w-0 px-0">

                            {/* Email & Password Registration */}
                            <form
                                onSubmit={handleSubmit}
                                className="w-full min-w-0 space-y-4"
                            >

                                {/* Account Type Selection */}
                                <div className="min-w-0 space-y-2">

                                    <Label className="font-medium text-ink">
                                        I want to...
                                    </Label>

                                    <div className="grid min-w-0 grid-cols-2 gap-3">

                                        {/* Buyer */}
                                        <button
                                            type="button"
                                            onClick={() => setRole("user")}
                                            aria-pressed={role === "user"}
                                            className={`flex min-w-0 items-center gap-2 rounded-xl border p-3 text-left transition-all sm:gap-3 ${role === "user"
                                                ? "border-primary bg-primary/5 ring-1 ring-primary"
                                                : "border-clay bg-sand/40 hover:border-primary/40"
                                                }`}
                                        >
                                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${role === "user"
                                                ? "bg-primary text-white"
                                                : "bg-clay text-ink"
                                                }`}>
                                                <ShoppingBag className="h-5 w-5" />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="text-sm font-semibold text-ink">
                                                    Buy
                                                </p>

                                                <p className="text-xs text-muted-foreground">
                                                    Shop products
                                                </p>
                                            </div>

                                            {role === "user" && (
                                                <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-primary" />
                                            )}
                                        </button>

                                        {/* Seller */}
                                        <button
                                            type="button"
                                            onClick={() => setRole("seller")}
                                            aria-pressed={role === "seller"}
                                            className={`flex min-w-0 items-center gap-2 rounded-xl border p-3 text-left transition-all sm:gap-3 ${role === "seller"
                                                ? "border-primary bg-primary/5 ring-1 ring-primary"
                                                : "border-clay bg-sand/40 hover:border-primary/40"
                                                }`}
                                        >
                                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${role === "seller"
                                                ? "bg-primary text-white"
                                                : "bg-clay text-ink"
                                                }`}>
                                                <Store className="h-5 w-5" />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="text-sm font-semibold text-ink">
                                                    Sell
                                                </p>

                                                <p className="text-xs text-muted-foreground">
                                                    Grow business
                                                </p>
                                            </div>

                                            {role === "seller" && (
                                                <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-primary" />
                                            )}
                                        </button>

                                    </div>
                                </div>

                                {/* Full Name */}
                                <div className="min-w-0 space-y-2">

                                    <Label htmlFor="name" className="font-medium text-ink">
                                        Full name
                                    </Label>

                                    <div className="relative min-w-0">
                                        <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                        <Input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            autoComplete="name"
                                            required
                                            className="h-11 w-full min-w-0 rounded-xl border-clay bg-sand/50 pl-10 focus-visible:border-primary focus-visible:ring-primary/20"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="min-w-0 space-y-2">

                                    <Label htmlFor="email" className="font-medium text-ink">
                                        Email address
                                    </Label>

                                    <div className="relative min-w-0">
                                        <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            autoComplete="email"
                                            required
                                            className="h-11 w-full min-w-0 rounded-xl border-clay bg-sand/50 pl-10 focus-visible:border-primary focus-visible:ring-primary/20"
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="min-w-0 space-y-2">

                                    <Label htmlFor="password" className="font-medium text-ink">
                                        Password
                                    </Label>

                                    <div className="relative min-w-0">
                                        <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Create a password"
                                            autoComplete="new-password"
                                            required
                                            className="h-11 w-full min-w-0 rounded-xl border-clay bg-sand/50 pl-10 pr-11 focus-visible:border-primary focus-visible:ring-primary/20"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>

                                    <p className="text-xs leading-5 text-muted-foreground">
                                        At least 6 characters with one uppercase and one lowercase letter.
                                    </p>
                                </div>

                                {/* Profile Image Upload */}
                                <div className="min-w-0 space-y-2">

                                    <Label htmlFor="image" className="font-medium text-ink">
                                        Profile image
                                    </Label>

                                    <label
                                        htmlFor="image"
                                        className={`flex min-w-0 cursor-pointer items-center gap-2 rounded-xl border border-dashed p-3 transition-all sm:gap-3 ${image
                                            ? "border-primary bg-primary/5"
                                            : "border-clay bg-sand/40 hover:border-primary/50"
                                            }`}
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-clay text-primary">
                                            {image ? (
                                                <CheckCircle2 className="h-5 w-5" />
                                            ) : (
                                                <UploadCloud className="h-5 w-5" />
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-ink">
                                                {image ? image.name : "Choose a profile image"}
                                            </p>

                                            <p className="text-xs text-muted-foreground">
                                                {image
                                                    ? "Image selected successfully"
                                                    : "Click to browse your files"}
                                            </p>
                                        </div>

                                        <span className="shrink-0 text-xs font-semibold text-primary">
                                            Browse
                                        </span>
                                    </label>

                                    <Input
                                        id="image"
                                        type="file"
                                        accept="image/*"
                                        required
                                        className="sr-only!"
                                        onChange={(e) =>
                                            setImage(e.target.files?.[0] ?? null)
                                        }
                                    />

                                </div>

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="h-12 w-full rounded-xl bg-primary text-base font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-primary/90"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Creating account...
                                        </>
                                    ) : (
                                        <>
                                            Create account
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>

                            </form>

                            {/* Google Sign Up */}
                            <div className="mt-5 space-y-5">
                                <OrDivider />
                                <GoogleButton />
                            </div>

                            {/* Login Link */}
                            <div className="relative mt-7 py-2">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-clay" />
                                </div>

                                <div className="relative flex justify-center">
                                    <span className="bg-white px-3 text-xs font-medium tracking-wider text-muted-foreground">
                                        ALREADY A MEMBER?
                                    </span>
                                </div>
                            </div>

                            <p className="text-center text-sm text-muted-foreground">
                                Already have an account?{" "}
                                <Link
                                    href="/login"
                                    className="font-semibold text-primary underline-offset-4 hover:underline"
                                >
                                    Login
                                </Link>
                            </p>

                            {/* Mobile Copyright */}
                            <p className="mt-6 text-center text-xs text-muted-foreground lg:hidden">
                                © {new Date().getFullYear()} Bechedaw.com
                            </p>

                        </CardContent>
                    </Card>
                </section>
            </div>
        </main>
    );
}
