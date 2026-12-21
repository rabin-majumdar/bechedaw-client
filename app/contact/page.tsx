import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = { title: "Contact | Bechedaw.com" };

const info = [
    { icon: MapPin, label: "Address", value: "Dhaka, Bangladesh" },
    { icon: Mail, label: "Email", value: "support@bechedaw.com" },
    { icon: Phone, label: "Phone", value: "+880 1700-000000" },
    { icon: Clock, label: "Support hours", value: "Sat to Thu, 10:00 AM to 6:00 PM" },
];

export default function ContactPage() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
            <div className="mb-10 max-w-2xl">
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Contact</p>
                <h1 className="text-3xl font-bold text-ink sm:text-4xl">We would love to hear from you</h1>
                <p className="mt-3 text-muted-foreground">
                    Questions about buying, selling or payments? Send us a message and we will reply soon.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
                <ContactForm />
                <div className="space-y-4">
                    {info.map(({ icon: Icon, label, value }) => (
                        <div key={label} className="stitch flex items-center gap-4 rounded-xl bg-card p-4">
                            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-clay text-ink">
                                <Icon className="size-5" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
                                <p className="truncate font-medium text-ink">{value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}