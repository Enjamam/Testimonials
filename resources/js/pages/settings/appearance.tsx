import { Head } from '@inertiajs/react';
import {
    Check,
    CheckCircle2,
    Eye,
    Laptop,
    Moon,
    Palette,
    RefreshCw,
    Sliders,
    Sparkles,
    Star,
    Sun,
    ThumbsUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import type { AccentColor, RadiusPreset } from '@/hooks/use-appearance';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';
import { edit as editAppearance } from '@/routes/appearance';

interface AccentOption {
    id: AccentColor;
    name: string;
    description: string;
    hex: string;
    bgClass: string;
    borderClass: string;
    ringClass: string;
    glowClass: string;
}

const ACCENT_OPTIONS: AccentOption[] = [
    {
        id: 'indigo',
        name: 'Royal Indigo',
        description: 'Modern SaaS & Enterprise',
        hex: '#6366F1',
        bgClass: 'bg-indigo-500',
        borderClass: 'border-indigo-500',
        ringClass: 'ring-indigo-500/30',
        glowClass: 'shadow-indigo-500/20',
    },
    {
        id: 'emerald',
        name: 'Fresh Emerald',
        description: 'High Growth & Mint Fresh',
        hex: '#10B981',
        bgClass: 'bg-emerald-500',
        borderClass: 'border-emerald-500',
        ringClass: 'ring-emerald-500/30',
        glowClass: 'shadow-emerald-500/20',
    },
    {
        id: 'violet',
        name: 'Vibrant Violet',
        description: 'Creative & Electric Purple',
        hex: '#8B5CF6',
        bgClass: 'bg-violet-500',
        borderClass: 'border-violet-500',
        ringClass: 'ring-violet-500/30',
        glowClass: 'shadow-violet-500/20',
    },
    {
        id: 'rose',
        name: 'Sunset Rose',
        description: 'Warm Coral & Passion',
        hex: '#F43F5E',
        bgClass: 'bg-rose-500',
        borderClass: 'border-rose-500',
        ringClass: 'ring-rose-500/30',
        glowClass: 'shadow-rose-500/20',
    },
    {
        id: 'amber',
        name: 'Golden Amber',
        description: 'Warmth, Stars & Honey',
        hex: '#F59E0B',
        bgClass: 'bg-amber-500',
        borderClass: 'border-amber-500',
        ringClass: 'ring-amber-500/30',
        glowClass: 'shadow-amber-500/20',
    },
    {
        id: 'cyan',
        name: 'Ocean Cyan',
        description: 'Crisp Azure & Oceanic',
        hex: '#06B6D4',
        bgClass: 'bg-cyan-500',
        borderClass: 'border-cyan-500',
        ringClass: 'ring-cyan-500/30',
        glowClass: 'shadow-cyan-500/20',
    },
    {
        id: 'neutral',
        name: 'Monochrome',
        description: 'Minimalist Zinc & Slate',
        hex: '#71717A',
        bgClass: 'bg-zinc-500',
        borderClass: 'border-zinc-500',
        ringClass: 'ring-zinc-500/30',
        glowClass: 'shadow-zinc-500/20',
    },
];

const RADIUS_OPTIONS: {
    id: RadiusPreset;
    label: string;
    px: string;
    desc: string;
}[] = [
    { id: 'sm', label: 'Compact', px: '6px', desc: 'Sharp, technical edges' },
    { id: 'md', label: 'Balanced', px: '10px', desc: 'Default modern rounded' },
    { id: 'lg', label: 'Smooth', px: '14px', desc: 'Soft friendly curvature' },
    {
        id: 'full',
        label: 'Pill / Soft',
        px: '20px',
        desc: 'Curved organic style',
    },
];

export default function Appearance() {
    const {
        appearance,
        resolvedAppearance,
        updateAppearance,
        accent,
        updateAccent,
        radius,
        updateRadius,
    } = useAppearance();

    const activeAccent =
        ACCENT_OPTIONS.find((a) => a.id === accent) || ACCENT_OPTIONS[0];

    const handleResetDefaults = () => {
        updateAppearance('system');
        updateAccent('indigo');
        updateRadius('md');
    };

    return (
        <>
            <Head title="Appearance & Themes" />

            <div className="space-y-8">
                {/* Header & Subtitle */}
                <div className="flex flex-col gap-4 border-b border-border/60 pb-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground">
                                <Palette className="h-5 w-5 text-primary" />
                                Appearance & UI Theme
                            </h2>
                            <Badge
                                variant="outline"
                                className="border-primary/40 bg-primary/5 font-semibold text-primary capitalize"
                            >
                                <Sparkles className="mr-1 h-3 w-3 fill-current" />
                                {activeAccent.name}
                            </Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Customize color palettes, interface radiance, and
                            component curvature with live real-time previews.
                        </p>
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleResetDefaults}
                        className="gap-1.5 self-start text-xs sm:self-auto"
                    >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Reset Defaults
                    </Button>
                </div>

                {/* 1. Theme Mode Selection (Light / Dark / System) with rich preview mockups */}
                <Card className="border-border/70 shadow-xs">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base font-semibold">
                            <Sun className="h-4 w-4 text-amber-500 dark:hidden" />
                            <Moon className="hidden h-4 w-4 text-indigo-400 dark:inline-block" />
                            Interface Theme
                        </CardTitle>
                        <CardDescription className="text-xs">
                            Select how the application is rendered across day
                            and night environments.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                            {/* Light Mode Card */}
                            <button
                                type="button"
                                onClick={() => updateAppearance('light')}
                                className={cn(
                                    'group relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all',
                                    appearance === 'light'
                                        ? 'border-primary bg-primary/5 shadow-xs ring-2 ring-primary/20'
                                        : 'border-border/80 hover:border-border hover:bg-muted/40',
                                )}
                            >
                                <div className="mb-3 flex h-20 w-full flex-col justify-between overflow-hidden rounded-lg border border-zinc-200 bg-white p-2.5 shadow-xs">
                                    <div className="flex items-center justify-between">
                                        <div className="h-2 w-12 rounded-full bg-zinc-300" />
                                        <div className="h-3 w-3 rounded-full bg-indigo-500" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <div className="h-2 w-full rounded bg-zinc-100" />
                                        <div className="h-2 w-3/4 rounded bg-zinc-200" />
                                    </div>
                                </div>
                                <div className="flex w-full items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                                        <Sun className="h-4 w-4 text-amber-500" />
                                        Light
                                    </div>
                                    {appearance === 'light' && (
                                        <CheckCircle2 className="h-4 w-4 fill-primary/10 text-primary" />
                                    )}
                                </div>
                                <span className="mt-1 text-[11px] text-muted-foreground">
                                    Crisp, high-contrast daylight mode
                                </span>
                            </button>

                            {/* Dark Mode Card */}
                            <button
                                type="button"
                                onClick={() => updateAppearance('dark')}
                                className={cn(
                                    'group relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all',
                                    appearance === 'dark'
                                        ? 'border-primary bg-primary/5 shadow-xs ring-2 ring-primary/20'
                                        : 'border-border/80 hover:border-border hover:bg-muted/40',
                                )}
                            >
                                <div className="mb-3 flex h-20 w-full flex-col justify-between overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 shadow-xs">
                                    <div className="flex items-center justify-between">
                                        <div className="h-2 w-12 rounded-full bg-zinc-800" />
                                        <div className="h-3 w-3 rounded-full bg-indigo-500" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <div className="h-2 w-full rounded bg-zinc-900" />
                                        <div className="h-2 w-3/4 rounded bg-zinc-800" />
                                    </div>
                                </div>
                                <div className="flex w-full items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                                        <Moon className="h-4 w-4 text-indigo-400" />
                                        Dark
                                    </div>
                                    {appearance === 'dark' && (
                                        <CheckCircle2 className="h-4 w-4 fill-primary/10 text-primary" />
                                    )}
                                </div>
                                <span className="mt-1 text-[11px] text-muted-foreground">
                                    Sleek obsidian theme, easy on the eyes
                                </span>
                            </button>

                            {/* System Mode Card */}
                            <button
                                type="button"
                                onClick={() => updateAppearance('system')}
                                className={cn(
                                    'group relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all',
                                    appearance === 'system'
                                        ? 'border-primary bg-primary/5 shadow-xs ring-2 ring-primary/20'
                                        : 'border-border/80 hover:border-border hover:bg-muted/40',
                                )}
                            >
                                <div className="relative mb-3 flex h-20 w-full flex-col justify-between overflow-hidden rounded-lg border border-zinc-300 bg-gradient-to-tr from-zinc-950 via-zinc-800 to-zinc-100 p-2.5 shadow-xs dark:border-zinc-800">
                                    <div className="flex items-center justify-between">
                                        <div className="h-2 w-12 rounded-full bg-white/40" />
                                        <div className="h-3 w-3 rounded-full bg-indigo-500" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <div className="h-2 w-full rounded bg-white/30" />
                                        <div className="h-2 w-3/4 rounded bg-white/20" />
                                    </div>
                                </div>
                                <div className="flex w-full items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                                        <Laptop className="h-4 w-4 text-zinc-500" />
                                        System
                                    </div>
                                    {appearance === 'system' && (
                                        <CheckCircle2 className="h-4 w-4 fill-primary/10 text-primary" />
                                    )}
                                </div>
                                <span className="mt-1 text-[11px] text-muted-foreground">
                                    Automatically matches OS appearance (
                                    {resolvedAppearance})
                                </span>
                            </button>
                        </div>
                    </CardContent>
                </Card>

                {/* 2. Radiant Accent Palette Selector */}
                <Card className="border-border/70 shadow-xs">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base font-semibold">
                            <Sparkles className="h-4 w-4 text-primary" />
                            Brand Accent Palette
                        </CardTitle>
                        <CardDescription className="text-xs">
                            Choose an accent color to style primary buttons,
                            active states, focus rings, and widget highlights.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                            {ACCENT_OPTIONS.map((opt) => {
                                const isSelected = accent === opt.id;
                                return (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => updateAccent(opt.id)}
                                        className={cn(
                                            'group relative flex flex-col items-center rounded-xl border p-3 text-center transition-all',
                                            isSelected
                                                ? 'scale-102 border-primary bg-muted/60 shadow-sm ring-2 ring-primary/25'
                                                : 'border-border/80 hover:scale-101 hover:border-border hover:bg-muted/40',
                                        )}
                                    >
                                        {/* Color Swatch Circle */}
                                        <div
                                            className={cn(
                                                'mb-2 flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-transform',
                                                opt.bgClass,
                                            )}
                                            style={{ backgroundColor: opt.hex }}
                                        >
                                            {isSelected && (
                                                <Check className="h-5 w-5 animate-in text-white drop-shadow-sm duration-150 zoom-in-75" />
                                            )}
                                        </div>

                                        <span className="text-xs font-semibold tracking-tight text-foreground">
                                            {opt.name.split(' ')[1] || opt.name}
                                        </span>
                                        <span className="mt-0.5 line-clamp-1 text-[10px] text-muted-foreground">
                                            {opt.id}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* 3. Corner Radius / Component Curvature Preset */}
                <Card className="border-border/70 shadow-xs">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base font-semibold">
                            <Sliders className="h-4 w-4 text-primary" />
                            Interface Corner Curvature
                        </CardTitle>
                        <CardDescription className="text-xs">
                            Control border curvature across cards, buttons,
                            dialogs, and inputs.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {RADIUS_OPTIONS.map((item) => {
                                const isSelected = radius === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => updateRadius(item.id)}
                                        className={cn(
                                            'flex flex-col items-start rounded-xl border p-3 text-left transition-all',
                                            isSelected
                                                ? 'border-primary bg-primary/5 shadow-xs ring-2 ring-primary/20'
                                                : 'border-border/80 hover:border-border hover:bg-muted/40',
                                        )}
                                    >
                                        <div className="flex w-full items-center justify-between">
                                            <span className="text-xs font-semibold text-foreground">
                                                {item.label}
                                            </span>
                                            <Badge
                                                variant="secondary"
                                                className="px-1.5 py-0 text-[10px]"
                                            >
                                                {item.px}
                                            </Badge>
                                        </div>
                                        <span className="mt-1 text-[11px] text-muted-foreground">
                                            {item.desc}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* 4. Live Interactive Component Playground Card */}
                <Card className="overflow-hidden border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 shadow-md">
                    <CardHeader className="border-b border-border/50 pb-3">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                                    <Eye className="h-4 w-4 text-primary" />
                                    Live Theme Preview
                                </CardTitle>
                                <CardDescription className="text-xs">
                                    Real-time showcase of how buttons, badges,
                                    star ratings, and testimonial cards render
                                    with your active settings.
                                </CardDescription>
                            </div>

                            <div className="flex items-center gap-2">
                                <Badge className="bg-primary text-xs font-medium text-primary-foreground">
                                    Theme: {activeAccent.name}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    {resolvedAppearance.toUpperCase()}
                                </Badge>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-6 pt-6">
                        {/* Sample UI Controls Row */}
                        <div className="flex flex-wrap items-center gap-3">
                            <Button className="font-medium shadow-xs">
                                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                                Primary Action
                            </Button>

                            <Button variant="outline" className="font-medium">
                                Secondary Button
                            </Button>

                            <Button variant="secondary" className="font-medium">
                                Ghost / Neutral
                            </Button>

                            <Badge className="border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20">
                                <CheckCircle2 className="mr-1 h-3 w-3" />
                                Verified Badge
                            </Badge>

                            <Badge variant="outline" className="border-border">
                                Standard Badge
                            </Badge>
                        </div>

                        {/* Sample Testimonial Card Preview */}
                        <div className="space-y-3 rounded-xl border border-border/70 bg-card/80 p-4 shadow-xs backdrop-blur-xs sm:p-5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className="h-4 w-4 fill-amber-400 text-amber-400"
                                        />
                                    ))}
                                    <span className="ml-1.5 text-xs font-semibold text-foreground">
                                        5.0
                                    </span>
                                </div>
                                <Badge
                                    variant="secondary"
                                    className="bg-primary/10 text-[10px] font-semibold text-primary"
                                >
                                    Featured on Wall of Love
                                </Badge>
                            </div>

                            <p className="text-sm leading-relaxed text-foreground/90 italic">
                                "The testimonial collection flow revolutionized
                                how we capture authentic feedback. Our social
                                proof conversions increased by 42% within the
                                first two weeks!"
                            </p>

                            <div className="flex items-center justify-between border-t border-border/60 pt-2">
                                <div className="flex items-center gap-2.5">
                                    <div
                                        className={cn(
                                            'flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs',
                                            activeAccent.bgClass,
                                        )}
                                        style={{
                                            backgroundColor: activeAccent.hex,
                                        }}
                                    >
                                        SL
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-foreground">
                                            Sarah Lin
                                        </div>
                                        <div className="text-[11px] text-muted-foreground">
                                            VP of Engineering at TechVanguard
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                                    <ThumbsUp className="h-3 w-3 text-primary" />
                                    Verified Contributor
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Appearance.layout = {
    breadcrumbs: [
        {
            title: 'Appearance & Themes',
            href: editAppearance(),
        },
    ],
};
