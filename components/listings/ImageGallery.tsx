"use client";

import { useState } from "react";

export function ImageGallery({ images, title }: { images: string[]; title: string }) {
    const [active, setActive] = useState(0);
    if (images.length === 0) return null;

    return (
        <div className="space-y-3">
            <div className="aspect-4/3 overflow-hidden rounded-xl border border-border bg-clay">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={images[active]} alt={title} className="size-full object-cover" />
            </div>
            {images.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                    {images.map((src, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-label={`Show image ${i + 1}`}
                            className={`aspect-square overflow-hidden rounded-lg border-2 transition ${i === active ? "border-primary" : "border-transparent opacity-75 hover:opacity-100"
                                }`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={src} alt="" className="size-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}