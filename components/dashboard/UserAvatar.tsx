export function UserAvatar({ name, image, size = "size-9" }: { name: string; image?: string | null; size?: string }) {
    if (image) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={image} alt={name} className={`${size} rounded-full border border-border object-cover`} />;
    }
    return (
        <span className={`${size} flex items-center justify-center rounded-full bg-ink text-sm font-semibold text-white`}>
            {name.charAt(0).toUpperCase()}
        </span>
    );
}