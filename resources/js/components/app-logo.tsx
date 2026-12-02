import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <div className="flex items-center gap-2.5">
            <div className="relative flex aspect-square size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg shadow-sm ring-1 shadow-primary/25 ring-white/10">
                <AppLogoIcon className="size-8" />
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="flex items-center gap-1.5 truncate font-semibold tracking-tight text-foreground">
                    {name ?? 'Testimonials'}
                </span>
                <span className="truncate text-[11px] font-normal text-muted-foreground">
                    Social Proof Platform
                </span>
            </div>
        </div>
    );
}
