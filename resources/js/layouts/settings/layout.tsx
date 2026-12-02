import { Link } from '@inertiajs/react';
import { Palette, Shield, User } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { edit as editAppearance } from '@/routes/appearance';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import type { NavItem } from '@/types';

const sidebarNavItems: NavItem[] = [
    {
        title: 'Profile',
        href: edit(),
        icon: User,
    },
    {
        title: 'Security',
        href: editSecurity(),
        icon: Shield,
    },
    {
        title: 'Appearance',
        href: editAppearance(),
        icon: Palette,
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <div className="flex h-full w-full flex-1 flex-col p-4 md:p-6">
            <div className="mb-6">
                <Heading
                    title="Account Settings"
                    description="Manage your profile information, security credentials, and application appearance"
                />
            </div>

            <Separator className="mb-8" />

            <div className="flex flex-col lg:flex-row lg:space-x-10">
                <aside className="w-full shrink-0 lg:w-56">
                    <nav
                        className="sticky top-6 flex flex-col space-y-1"
                        aria-label="Settings navigation"
                    >
                        {sidebarNavItems.map((item, index) => {
                            const active = isCurrentOrParentUrl(item.href);
                            return (
                                <Button
                                    key={`${toUrl(item.href)}-${index}`}
                                    size="sm"
                                    variant="ghost"
                                    asChild
                                    className={cn(
                                        'h-10 w-full justify-start gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-200',
                                        active
                                            ? 'bg-primary/10 font-semibold text-primary shadow-xs hover:bg-primary/15'
                                            : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                                    )}
                                >
                                    <Link href={item.href} prefetch>
                                        {item.icon && (
                                            <item.icon
                                                className={cn(
                                                    'h-4 w-4 shrink-0 transition-colors',
                                                    active
                                                        ? 'text-primary'
                                                        : 'text-muted-foreground',
                                                )}
                                            />
                                        )}
                                        <span>{item.title}</span>
                                    </Link>
                                </Button>
                            );
                        })}
                    </nav>
                </aside>

                <Separator className="my-6 lg:hidden" />

                <main className="min-w-0 flex-1">
                    <div className="animate-in space-y-8 duration-300 fade-in-50 slide-in-from-bottom-1">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
