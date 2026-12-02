import { Head } from '@inertiajs/react';
import {
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Heart,
    Star,
} from 'lucide-react';
import React, { useRef } from 'react';

interface TestimonialData {
    id: number;
    name: string;
    company_name: string | null;
    social_url: string | null;
    profile_photo_path: string | null;
    testimonial: string;
    rating: number | null;
    created_at: string;
}

interface EmbedConfig {
    layout: 'masonry' | 'carousel';
    dark_mode: boolean;
    animation_enabled: boolean;
    background_color: string | null;
    item_limit: number;
    display_options: {
        show_rating: boolean;
        show_profile_photo: boolean;
        show_company_name: boolean;
        min_rating?: number;
        card_radius?: string;
        card_shadow?: string;
    };
}

interface Props {
    space: {
        public_id: string;
        title: string;
        rating_enabled: boolean;
    };
    config: EmbedConfig;
    testimonials: TestimonialData[];
}

export default function EmbedWall({ space, config, testimonials }: Props) {
    const carouselRef = useRef<HTMLDivElement>(null);

    const scrollCarousel = (direction: 'left' | 'right') => {
        if (carouselRef.current) {
            const scrollAmount = direction === 'left' ? -340 : 340;
            carouselRef.current.scrollBy({
                left: scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    const isDark = config.dark_mode;

    React.useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
        document.documentElement.style.backgroundColor = 'transparent';
        document.body.style.backgroundColor = 'transparent';
        document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
        document.body.style.colorScheme = isDark ? 'dark' : 'light';
    }, [isDark]);

    const cardRadius = config.display_options?.card_radius || 'rounded-2xl';
    const cardShadow =
        config.display_options?.card_shadow ||
        (isDark ? 'shadow-md' : 'shadow-xs');
    const cardBg = isDark
        ? `bg-zinc-900/90 border-zinc-800 text-zinc-100 ${cardShadow}`
        : `bg-white border-slate-200 text-slate-900 ${cardShadow}`;
    const mutedText = isDark ? 'text-zinc-400' : 'text-slate-500';

    const isWhiteBg = Boolean(
        config.background_color &&
        (config.background_color === '#ffffff' ||
            config.background_color === '#fff' ||
            config.background_color.toLowerCase() === 'rgb(255, 255, 255)'),
    );

    const hasCustomBg = Boolean(
        config.background_color &&
        config.background_color !== 'transparent' &&
        (!isDark || !isWhiteBg),
    );

    return (
        <div
            className={`w-full p-4 transition-colors duration-200 sm:p-6 ${
                hasCustomBg
                    ? ''
                    : isDark
                      ? 'bg-transparent text-zinc-100'
                      : 'bg-transparent text-slate-900'
            }`}
            style={{
                backgroundColor: hasCustomBg
                    ? config.background_color!
                    : 'transparent',
            }}
        >
            <Head title={`${space.title} — Wall of Love`} />

            {testimonials.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-500 dark:bg-rose-950/50">
                        <Heart className="h-6 w-6" />
                    </div>
                    <p className={`text-sm font-medium ${mutedText}`}>
                        No testimonials published on the Wall of Love yet.
                    </p>
                </div>
            ) : config.layout === 'carousel' ? (
                /* Carousel Layout */
                <div className="group relative mx-auto max-w-7xl py-2">
                    {/* Carousel Nav Arrows */}
                    <button
                        type="button"
                        onClick={() => scrollCarousel('left')}
                        className="absolute top-1/2 -left-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border bg-white text-foreground opacity-80 shadow-md transition-opacity hover:opacity-100 dark:bg-zinc-800"
                        aria-label="Previous testimonials"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>

                    <button
                        type="button"
                        onClick={() => scrollCarousel('right')}
                        className="absolute top-1/2 -right-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border bg-white text-foreground opacity-80 shadow-md transition-opacity hover:opacity-100 dark:bg-zinc-800"
                        aria-label="Next testimonials"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>

                    <div
                        ref={carouselRef}
                        className="flex snap-x snap-mandatory scrollbar-none gap-4 overflow-x-auto scroll-smooth px-2 pb-4"
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                        }}
                    >
                        {testimonials.map((item) => (
                            <div
                                key={item.id}
                                className={`w-[300px] shrink-0 snap-start sm:w-[340px] ${cardRadius} flex flex-col justify-between border p-5 ${cardBg} ${
                                    config.animation_enabled
                                        ? 'transition-transform duration-200 hover:-translate-y-1'
                                        : ''
                                }`}
                            >
                                <div className="space-y-3">
                                    {/* Star Rating */}
                                    {config.display_options.show_rating &&
                                        item.rating && (
                                            <div className="flex items-center gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star
                                                        key={star}
                                                        className={`h-4 w-4 ${
                                                            star <= item.rating!
                                                                ? 'fill-amber-400 text-amber-400'
                                                                : 'text-slate-300 dark:text-zinc-700'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                        )}

                                    {/* Testimonial Quote */}
                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                        "{item.testimonial}"
                                    </p>
                                </div>

                                {/* Author Profile Footer */}
                                <div className="mt-2 flex items-center gap-3 border-t border-border/50 pt-4">
                                    {config.display_options
                                        .show_profile_photo &&
                                        (item.profile_photo_path ? (
                                            <img
                                                src={`/storage/${item.profile_photo_path}`}
                                                alt={item.name}
                                                className="h-10 w-10 rounded-full border object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full border bg-primary/10 text-xs font-bold text-primary">
                                                {item.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>
                                        ))}

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5">
                                            <span className="truncate text-sm font-semibold">
                                                {item.name}
                                            </span>
                                            {item.social_url && (
                                                <a
                                                    href={item.social_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-primary hover:opacity-80"
                                                >
                                                    <ExternalLink className="h-3 w-3" />
                                                </a>
                                            )}
                                        </div>
                                        {config.display_options
                                            .show_company_name &&
                                            item.company_name && (
                                                <p
                                                    className={`truncate text-xs ${mutedText}`}
                                                >
                                                    {item.company_name}
                                                </p>
                                            )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                /* Uniform Responsive Grid Layout (Equal Card Heights) */
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((item) => (
                        <div
                            key={item.id}
                            className={`${cardRadius} flex h-full min-h-[200px] flex-col justify-between border p-5 ${cardBg} ${
                                config.animation_enabled
                                    ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md'
                                    : ''
                            }`}
                        >
                            <div className="flex flex-1 flex-col space-y-3">
                                {/* Rating */}
                                {config.display_options.show_rating &&
                                    item.rating && (
                                        <div className="flex items-center gap-1">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    className={`h-4 w-4 ${
                                                        star <= item.rating!
                                                            ? 'fill-amber-400 text-amber-400'
                                                            : 'text-slate-300 dark:text-zinc-700'
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                    )}

                                {/* Testimonial Text */}
                                <p className="flex-1 text-sm leading-relaxed whitespace-pre-wrap">
                                    "{item.testimonial}"
                                </p>
                            </div>

                            {/* Author Profile Footer */}
                            <div className="mt-4 flex items-center gap-3 border-t border-border/50 pt-4">
                                {config.display_options.show_profile_photo &&
                                    (item.profile_photo_path ? (
                                        <img
                                            src={`/storage/${item.profile_photo_path}`}
                                            alt={item.name}
                                            className="h-10 w-10 rounded-full border object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full border bg-primary/10 text-xs font-bold text-primary">
                                            {item.name.charAt(0).toUpperCase()}
                                        </div>
                                    ))}

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5">
                                        <span className="truncate text-sm font-semibold">
                                            {item.name}
                                        </span>
                                        {item.social_url && (
                                            <a
                                                href={item.social_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-primary hover:opacity-80"
                                            >
                                                <ExternalLink className="h-3 w-3" />
                                            </a>
                                        )}
                                    </div>
                                    {config.display_options.show_company_name &&
                                        item.company_name && (
                                            <p
                                                className={`truncate text-xs ${mutedText}`}
                                            >
                                                {item.company_name}
                                            </p>
                                        )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Powered by Watermark */}
            <div className="pt-8 pb-4 text-center">
                <p
                    className={`flex items-center justify-center gap-1 text-[11px] font-medium opacity-70 ${mutedText}`}
                >
                    Powered by{' '}
                    <span className="font-semibold text-foreground">
                        Testimonials SaaS
                    </span>
                </p>
            </div>
        </div>
    );
}
