"use client";

import { useState } from "react";
import { toast } from "sonner";
import { btnPrimary, inputClass, textareaClass } from "@/lib/styles";

export function ContactForm() {
    const [sending, setSending] = useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const d = new FormData(form);
        const name = String(d.get("name") ?? "").trim();
        const email = String(d.get("email") ?? "").trim();
        const subject = String(d.get("subject") ?? "").trim();
        const message = String(d.get("message") ?? "").trim();

        if (name.length < 2) return toast.error("Please enter your name");
        if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Please enter a valid email address");
        if (subject.length < 3) return toast.error("Please enter a subject");
        if (message.length < 10) return toast.error("Message must be at least 10 characters");

        setSending(true);
        await new Promise((r) => setTimeout(r, 600));
        setSending(false);
        toast.success("Thanks! Your message has been sent. We will get back to you soon.");
        form.reset();
    }

    const label = "mb-1.5 block text-sm font-medium text-ink";
    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-xl border border-border bg-card p-6">
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="c-name" className={label}>Your name</label>
                    <input id="c-name" name="name" className={`w-full ${inputClass}`} />
                </div>
                <div>
                    <label htmlFor="c-email" className={label}>Email</label>
                    <input id="c-email" name="email" type="email" className={`w-full ${inputClass}`} />
                </div>
            </div>
            <div>
                <label htmlFor="c-subject" className={label}>Subject</label>
                <input id="c-subject" name="subject" className={`w-full ${inputClass}`} />
            </div>
            <div>
                <label htmlFor="c-message" className={label}>Message</label>
                <textarea id="c-message" name="message" className={textareaClass} />
            </div>
            <button type="submit" disabled={sending} className={`${btnPrimary} w-full sm:w-auto`}>
                {sending ? "Sending..." : "Send message"}
            </button>
        </form>
    );
}