import Link from "next/link";
import { Repeat2 } from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
    return (
        <Link href="/" className="flex items-center gap-2" aria-label="Bechedaw.com home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Repeat2 className="size-5" />
            </span>
            <span
                className={`font-heading text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"
                    }`}
            >
                Bechedaw
                <span className={light ? "text-white/60" : "text-muted-foreground"}>.com</span>
            </span>
        </Link>
    );
}