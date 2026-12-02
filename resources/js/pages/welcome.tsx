import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Code2,
    Copy,
    ExternalLink,
    Inbox,
    Layers,
    QrCode,
    Shield,
    Sparkles,
    Star,
} from 'lucide-react';
import React, { useState } from 'react';

import AppLogoIcon from '@/components/app-logo-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { dashboard, login, register } from '@/routes';

interface SampleTestimonial {
    id: number;
    name: string;
    role: string;
    company: string;
    rating: number;
    text: string;
    initials: string;
    avatarBg: string;
    tag: string;
}

const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
    {
        id: 1,
        name: 'Sarah Jenkins',
        role: 'VP of Growth',
        company: 'CloudScale DevOps',
        rating: 5,
        text: 'Testimonials transformed our landing page conversions within 48 hours. The Wall of Love embed looks like it took two weeks of custom engineering to build.',
        initials: 'SJ',
        avatarBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        tag: '34% Conversion Lift',
    },
    {
        id: 2,
        name: 'Alex Rivera',
        role: 'Founder & CEO',
        company: 'HyperFlow Media',
        rating: 5,
        text: 'The branded collection links and instant QR code for our physical event made gathering 60+ verified reviews totally effortless. Incredible product.',
        initials: 'AR',
        avatarBg: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
        tag: 'Verified Contributor',
    },
    {
        id: 3,
        name: 'Elena Rostova',
        role: 'Head of Product Marketing',
        company: 'SaaSMetrics',
        rating: 5,
        text: 'The zero-dependency embed script loaded in under 15ms on our Shopify store. Zero performance hit, maximum buyer trust.',
        initials: 'ER',
        avatarBg: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        tag: 'Instant CDN Delivery',
    },
];

export default function Welcome() {
    const { auth } = usePage<{
        auth: { user?: { name: string; email: string } | null };
    }>().props;
    const [previewTheme, setPreviewTheme] = useState<
        'dark' | 'light' | 'lavender'
    >('dark');
    const [previewLayout, setPreviewLayout] = useState<'grid' | 'carousel'>(
        'grid',
    );
    const [activeSlide, setActiveSlide] = useState(0);
    const [copiedSnippet, setCopiedSnippet] = useState(false);

    const handleCopySnippet = async () => {
        try {
            await navigator.clipboard.writeText(
                '<script src="https://testimonials.app/embed.js" async></script>\n<div id="testimonials-wall" data-space="spc_demo"></div>',
            );
            setCopiedSnippet(true);
            setTimeout(() => setCopiedSnippet(false), 2500);
        } catch {
            // fallback
        }
    };

    return (
        <div className="min-h-screen overflow-x-hidden bg-slate-950 font-sans text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950">
            <Head>
                <title>
                    Testimonials — Social Proof &amp; Wall of Love Platform
                </title>
                <meta
                    name="description"
                    content="Collect authentic customer testimonials with branded forms and instant QR codes. Embed stunning, responsive Wall of Love widgets on any website in minutes."
                />
            </Head>

            {/* Ambient Background Glow Mesh */}
            <div
                className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
                aria-hidden="true"
            >
                <div className="absolute -top-40 left-1/2 h-[550px] w-[1000px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-600/20 via-teal-500/15 to-indigo-600/15 opacity-70 blur-[120px]" />
                <div className="absolute top-[35%] -left-48 h-96 w-96 rounded-full bg-emerald-500/10 blur-[100px]" />
                <div className="absolute top-[50%] -right-48 h-96 w-96 rounded-full bg-indigo-500/10 blur-[100px]" />
            </div>

            {/* Sticky Navigation Header */}
            <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    {/* Brand Logo */}
                    <Link href="/" className="group flex items-center gap-2.5">
                        <div className="relative flex aspect-square size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-md ring-1 shadow-emerald-500/20 ring-white/10 transition-transform group-hover:scale-105">
                            <AppLogoIcon className="size-9" />
                        </div>
                        <div className="flex flex-col">
                            <span className="flex items-center gap-1.5 text-base font-bold tracking-tight text-white">
                                Testimonials
                            </span>
                            <span className="text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
                                Social Proof Platform
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
                        <a
                            href="#features"
                            className="transition-colors hover:text-white"
                        >
                            Features
                        </a>
                        <a
                            href="#how-it-works"
                            className="transition-colors hover:text-white"
                        >
                            How It Works
                        </a>
                        <a
                            href="#preview"
                            className="transition-colors hover:text-white"
                        >
                            Wall of Love
                        </a>
                        <a
                            href="#pricing"
                            className="transition-colors hover:text-white"
                        >
                            Pricing
                        </a>
                        <a
                            href="/embed-demo.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-400 transition-colors hover:text-emerald-300"
                        >
                            <span>Live Embed Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                    </nav>

                    {/* Auth CTA Controls */}
                    <div className="flex items-center gap-3">
                        {auth?.user ? (
                            <Button
                                asChild
                                className="bg-emerald-500 font-bold text-slate-950 shadow-md shadow-emerald-500/25 hover:bg-emerald-400"
                            >
                                <Link href={dashboard()}>
                                    Go to Dashboard
                                    <ArrowRight className="ml-1.5 h-4 w-4" />
                                </Link>
                            </Button>
                        ) : (
                            <>
                                <Button
                                    variant="ghost"
                                    asChild
                                    className="text-slate-300 hover:bg-slate-800/60 hover:text-white"
                                >
                                    <Link href={login()}>Log in</Link>
                                </Button>
                                <Button
                                    asChild
                                    className="bg-emerald-500 font-bold text-slate-950 shadow-md shadow-emerald-500/25 hover:bg-emerald-400"
                                >
                                    <Link href={register()}>
                                        Get Started Free
                                        <ArrowRight className="ml-1.5 h-4 w-4" />
                                    </Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative px-4 pt-16 pb-20 sm:px-6 md:pt-24 md:pb-28 lg:px-8">
                <div className="mx-auto max-w-5xl space-y-6 text-center">
                    {/* Announcement Pill */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 shadow-inner shadow-emerald-500/10 backdrop-blur-xs">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        <span>Production-Grade Social Proof SaaS</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-300">
                            Zero Dependencies
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
                        Turn Customer Praise Into Your{' '}
                        <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                            #1 Conversion Engine
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl">
                        Collect authentic testimonials with frictionless branded
                        forms and instant QR codes. Moderate with 1 click and
                        embed glowing, responsive Wall of Love widgets on any
                        site in under 2 minutes.
                    </p>

                    {/* Primary CTAs */}
                    <div className="flex flex-col items-center justify-center gap-3.5 pt-4 sm:flex-row">
                        <Button
                            asChild
                            size="lg"
                            className="w-full rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 px-8 py-6 text-base font-bold text-slate-950 shadow-xl shadow-emerald-500/25 transition-all hover:from-emerald-400 hover:to-teal-300 active:scale-95 sm:w-auto"
                        >
                            <Link href={auth?.user ? dashboard() : register()}>
                                Start Collecting Free
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>

                        <Button
                            asChild
                            variant="outline"
                            size="lg"
                            className="w-full rounded-xl border-slate-700 bg-slate-900/80 px-6 py-6 text-base font-semibold text-slate-200 hover:bg-slate-800 hover:text-white sm:w-auto"
                        >
                            <a
                                href="/embed-demo.html"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Code2 className="mr-2 h-5 w-5 text-emerald-400" />
                                View Live Embed Demo
                            </a>
                        </Button>
                    </div>

                    {/* Trust Proof Micro-items */}
                    <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1.5">
                            <Check className="h-4 w-4 text-emerald-400" /> Free
                            15 testimonials
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Check className="h-4 w-4 text-emerald-400" /> No
                            credit card needed
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Check className="h-4 w-4 text-emerald-400" />{' '}
                            2-minute instant setup
                        </span>
                    </div>

                    {/* Customer Rating Proof Badge */}
                    <div className="flex items-center justify-center gap-2 pt-4">
                        <div className="flex -space-x-2">
                            {['SJ', 'AR', 'ER', 'MD'].map((initials, i) => (
                                <div
                                    key={initials}
                                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-900 text-[10px] font-bold ${
                                        i === 0
                                            ? 'bg-emerald-600 text-white'
                                            : i === 1
                                              ? 'bg-indigo-600 text-white'
                                              : i === 2
                                                ? 'bg-amber-600 text-white'
                                                : 'bg-rose-600 text-white'
                                    }`}
                                >
                                    {initials}
                                </div>
                            ))}
                        </div>
                        <div className="ml-1.5 flex items-center gap-1 text-amber-400">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                    key={s}
                                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                                />
                            ))}
                        </div>
                        <span className="text-xs font-semibold text-slate-300">
                            4.9/5 from 850+ growing businesses
                        </span>
                    </div>
                </div>
            </section>

            {/* Interactive Wall of Love Sandbox Preview */}
            <section
                id="preview"
                className="relative px-4 py-12 sm:px-6 lg:px-8"
            >
                <div className="mx-auto max-w-6xl">
                    {/* Sandbox Control Bar */}
                    <div className="mb-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl backdrop-blur-md sm:flex-row">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2 text-emerald-400">
                                <Sparkles className="h-4 w-4" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-white">
                                    Live Wall of Love Sandbox
                                </h3>
                                <p className="text-xs text-slate-400">
                                    Simulating dynamic embed styles in real-time
                                </p>
                            </div>
                        </div>

                        {/* Interactive Preset Buttons */}
                        <div className="flex flex-wrap items-center gap-2">
                            <div className="flex items-center rounded-xl border border-slate-800 bg-slate-950 p-1 text-xs">
                                <button
                                    onClick={() => setPreviewTheme('dark')}
                                    className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                                        previewTheme === 'dark'
                                            ? 'bg-emerald-500 font-bold text-slate-950'
                                            : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    Obsidian Dark
                                </button>
                                <button
                                    onClick={() => setPreviewTheme('light')}
                                    className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                                        previewTheme === 'light'
                                            ? 'bg-emerald-500 font-bold text-slate-950'
                                            : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    Minimal Light
                                </button>
                                <button
                                    onClick={() => setPreviewTheme('lavender')}
                                    className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                                        previewTheme === 'lavender'
                                            ? 'bg-emerald-500 font-bold text-slate-950'
                                            : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    Soft Lavender
                                </button>
                            </div>

                            <div className="flex items-center rounded-xl border border-slate-800 bg-slate-950 p-1 text-xs">
                                <button
                                    onClick={() => setPreviewLayout('grid')}
                                    className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                                        previewLayout === 'grid'
                                            ? 'bg-slate-800 font-bold text-white'
                                            : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    Grid
                                </button>
                                <button
                                    onClick={() => setPreviewLayout('carousel')}
                                    className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                                        previewLayout === 'carousel'
                                            ? 'bg-slate-800 font-bold text-white'
                                            : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    Carousel
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Sandbox Preview Container */}
                    <div
                        className={`rounded-3xl border p-6 shadow-2xl transition-all duration-300 sm:p-8 ${
                            previewTheme === 'dark'
                                ? 'border-slate-800 bg-slate-950'
                                : previewTheme === 'light'
                                  ? 'border-slate-200 bg-slate-100'
                                  : 'border-indigo-200 bg-gradient-to-br from-indigo-100/90 via-purple-50/90 to-pink-100/90'
                        }`}
                    >
                        {previewLayout === 'grid' ? (
                            /* Responsive Equal-Height Grid */
                            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
                                {SAMPLE_TESTIMONIALS.map((t) => (
                                    <Card
                                        key={t.id}
                                        className={`flex h-full flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
                                            previewTheme === 'dark'
                                                ? 'border-slate-800 bg-slate-900/90 text-slate-100 shadow-lg'
                                                : previewTheme === 'light'
                                                  ? 'border-slate-200 bg-white text-slate-900 shadow-md'
                                                  : 'border-indigo-100 bg-white/95 text-slate-900 shadow-lg'
                                        }`}
                                    >
                                        <CardContent className="flex h-full flex-col justify-between space-y-4 p-6">
                                            <div className="space-y-3">
                                                {/* Top Rating Row & Badge */}
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-1 text-amber-400">
                                                        {[
                                                            ...Array(t.rating),
                                                        ].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className="h-4 w-4 fill-amber-400 text-amber-400"
                                                            />
                                                        ))}
                                                    </div>
                                                    <Badge
                                                        variant="secondary"
                                                        className={`text-[10px] font-semibold ${
                                                            previewTheme ===
                                                            'dark'
                                                                ? 'border border-emerald-800/60 bg-emerald-950/80 text-emerald-300'
                                                                : 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                                                        }`}
                                                    >
                                                        {t.tag}
                                                    </Badge>
                                                </div>

                                                {/* Testimonial Quote */}
                                                <p
                                                    className={`text-sm leading-relaxed italic ${
                                                        previewTheme === 'dark'
                                                            ? 'text-slate-200'
                                                            : 'text-slate-700'
                                                    }`}
                                                >
                                                    "{t.text}"
                                                </p>
                                            </div>

                                            {/* Author Bottom Anchor */}
                                            <div
                                                className={`flex items-center gap-3 border-t pt-4 ${
                                                    previewTheme === 'dark'
                                                        ? 'border-slate-800'
                                                        : 'border-slate-100'
                                                }`}
                                            >
                                                <div
                                                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold ${t.avatarBg}`}
                                                >
                                                    {t.initials}
                                                </div>
                                                <div className="min-w-0">
                                                    <p
                                                        className={`truncate text-xs font-bold ${
                                                            previewTheme ===
                                                            'dark'
                                                                ? 'text-white'
                                                                : 'text-slate-900'
                                                        }`}
                                                    >
                                                        {t.name}
                                                    </p>
                                                    <p
                                                        className={`truncate text-[11px] ${
                                                            previewTheme ===
                                                            'dark'
                                                                ? 'text-slate-400'
                                                                : 'text-slate-500'
                                                        }`}
                                                    >
                                                        {t.role} · {t.company}
                                                    </p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            /* Interactive Carousel Slider */
                            <div className="space-y-5">
                                <div className="relative flex items-center justify-center">
                                    {/* Previous Slide Button */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveSlide((prev) =>
                                                prev > 0
                                                    ? prev - 1
                                                    : SAMPLE_TESTIMONIALS.length -
                                                      1,
                                            )
                                        }
                                        aria-label="Previous testimonial"
                                        className={`absolute left-0 z-10 rounded-full border p-2.5 shadow-xl transition-all duration-200 active:scale-95 sm:-left-3 ${
                                            previewTheme === 'dark'
                                                ? 'border-slate-700 bg-slate-900 text-white hover:border-emerald-500 hover:bg-slate-800'
                                                : 'border-slate-300 bg-white text-slate-800 hover:border-emerald-500 hover:bg-slate-50'
                                        }`}
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </button>

                                    {/* Active Slide Card */}
                                    <div className="w-full max-w-2xl px-8 sm:px-14">
                                        <Card
                                            className={`shadow-2xl transition-all duration-300 ${
                                                previewTheme === 'dark'
                                                    ? 'border-slate-800 bg-slate-900/95 text-slate-100 shadow-emerald-950/20'
                                                    : previewTheme === 'light'
                                                      ? 'border-slate-200 bg-white text-slate-900'
                                                      : 'border-indigo-100 bg-white/95 text-slate-900'
                                            }`}
                                        >
                                            <CardContent className="space-y-6 p-8 sm:p-10">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-1.5 text-amber-400">
                                                        {[
                                                            ...Array(
                                                                SAMPLE_TESTIMONIALS[
                                                                    activeSlide
                                                                ].rating,
                                                            ),
                                                        ].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className="h-5 w-5 fill-amber-400 text-amber-400"
                                                            />
                                                        ))}
                                                    </div>
                                                    <Badge
                                                        variant="secondary"
                                                        className={`px-2.5 py-1 text-xs font-semibold ${
                                                            previewTheme ===
                                                            'dark'
                                                                ? 'border border-emerald-800/60 bg-emerald-950/80 text-emerald-300'
                                                                : 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                                                        }`}
                                                    >
                                                        {
                                                            SAMPLE_TESTIMONIALS[
                                                                activeSlide
                                                            ].tag
                                                        }
                                                    </Badge>
                                                </div>

                                                <blockquote
                                                    className={`text-base leading-relaxed italic sm:text-lg ${
                                                        previewTheme === 'dark'
                                                            ? 'text-slate-100'
                                                            : 'text-slate-800'
                                                    }`}
                                                >
                                                    "
                                                    {
                                                        SAMPLE_TESTIMONIALS[
                                                            activeSlide
                                                        ].text
                                                    }
                                                    "
                                                </blockquote>

                                                <div
                                                    className={`flex items-center justify-between border-t pt-6 ${
                                                        previewTheme === 'dark'
                                                            ? 'border-slate-800'
                                                            : 'border-slate-100'
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-3.5">
                                                        <div
                                                            className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm font-bold ${SAMPLE_TESTIMONIALS[activeSlide].avatarBg}`}
                                                        >
                                                            {
                                                                SAMPLE_TESTIMONIALS[
                                                                    activeSlide
                                                                ].initials
                                                            }
                                                        </div>
                                                        <div>
                                                            <p
                                                                className={`text-sm font-bold ${
                                                                    previewTheme ===
                                                                    'dark'
                                                                        ? 'text-white'
                                                                        : 'text-slate-900'
                                                                }`}
                                                            >
                                                                {
                                                                    SAMPLE_TESTIMONIALS[
                                                                        activeSlide
                                                                    ].name
                                                                }
                                                            </p>
                                                            <p
                                                                className={`text-xs ${
                                                                    previewTheme ===
                                                                    'dark'
                                                                        ? 'text-slate-400'
                                                                        : 'text-slate-500'
                                                                }`}
                                                            >
                                                                {
                                                                    SAMPLE_TESTIMONIALS[
                                                                        activeSlide
                                                                    ].role
                                                                }{' '}
                                                                ·{' '}
                                                                {
                                                                    SAMPLE_TESTIMONIALS[
                                                                        activeSlide
                                                                    ].company
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <span className="hidden font-mono text-[11px] text-slate-400 sm:inline-block">
                                                        Slide {activeSlide + 1}{' '}
                                                        of{' '}
                                                        {
                                                            SAMPLE_TESTIMONIALS.length
                                                        }
                                                    </span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>

                                    {/* Next Slide Button */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveSlide((prev) =>
                                                prev <
                                                SAMPLE_TESTIMONIALS.length - 1
                                                    ? prev + 1
                                                    : 0,
                                            )
                                        }
                                        aria-label="Next testimonial"
                                        className={`absolute right-0 z-10 rounded-full border p-2.5 shadow-xl transition-all duration-200 active:scale-95 sm:-right-3 ${
                                            previewTheme === 'dark'
                                                ? 'border-slate-700 bg-slate-900 text-white hover:border-emerald-500 hover:bg-slate-800'
                                                : 'border-slate-300 bg-white text-slate-800 hover:border-emerald-500 hover:bg-slate-50'
                                        }`}
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </button>
                                </div>

                                {/* Pagination Dots */}
                                <div className="flex items-center justify-center gap-2 pt-1">
                                    {SAMPLE_TESTIMONIALS.map((_, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setActiveSlide(idx)}
                                            aria-label={`Go to slide ${idx + 1}`}
                                            className={`rounded-full transition-all duration-200 ${
                                                activeSlide === idx
                                                    ? 'h-2.5 w-7 bg-emerald-500'
                                                    : 'h-2.5 w-2.5 bg-slate-600 hover:bg-slate-400'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Live Snippet Box */}
                        <div
                            className={`mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 font-mono text-xs transition-colors sm:flex-row ${
                                previewTheme === 'dark'
                                    ? 'border-slate-800 text-slate-400'
                                    : previewTheme === 'light'
                                      ? 'border-slate-300 text-slate-600'
                                      : 'border-indigo-200 text-slate-700'
                            }`}
                        >
                            <div className="flex max-w-xl items-center gap-2 truncate">
                                <Code2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                <span className="truncate">
                                    &lt;script
                                    src="https://testimonials.app/embed.js"
                                    async&gt;&lt;/script&gt;
                                </span>
                            </div>

                            {/* Prominent High-Contrast Copy Button with Crisp White Hover Contrast */}
                            <button
                                type="button"
                                onClick={handleCopySnippet}
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none active:scale-95"
                            >
                                {copiedSnippet ? (
                                    <>
                                        <Check className="h-4 w-4 text-white" />
                                        <span>Copied to Clipboard!</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-4 w-4 text-emerald-100" />
                                        <span>Copy 1-Line Embed Code</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Impact / Proof Metrics Strip */}
            <section className="border-y border-slate-900 bg-slate-950/40 py-12">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
                        <div>
                            <p className="text-3xl font-extrabold text-white sm:text-4xl">
                                34%
                            </p>
                            <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                                Average Conversion Lift
                            </p>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-emerald-400 sm:text-4xl">
                                2.5M+
                            </p>
                            <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                                Social Proof Impressions
                            </p>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-white sm:text-4xl">
                                &lt; 2 min
                            </p>
                            <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                                Setup Time to First Review
                            </p>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-emerald-400 sm:text-4xl">
                                100%
                            </p>
                            <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                                Zero-Dependency Embeds
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Pillars Grid */}
            <section
                id="features"
                className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
            >
                <div className="mx-auto mb-16 max-w-3xl space-y-3 text-center">
                    <Badge
                        variant="outline"
                        className="border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs font-semibold text-emerald-400"
                    >
                        Production Architecture
                    </Badge>
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                        Engineered for Highest Conversion.
                    </h2>
                    <p className="text-base text-slate-400 sm:text-lg">
                        Everything you need to gather authentic customer praise,
                        curate high-impact reviews, and display social proof
                        anywhere.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Pillar 1: Effortless Collection */}
                    <Card className="border-slate-800 bg-slate-900/60 text-slate-100 shadow-xl transition-colors hover:border-slate-700">
                        <CardContent className="space-y-5 p-8">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 shadow-inner">
                                <QrCode className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white">
                                Frictionless Collection
                            </h3>
                            <p className="text-sm leading-relaxed text-slate-400">
                                Share branded human-friendly URLs formatted as{' '}
                                <code className="font-mono text-xs text-emerald-400">
                                    /s/{'{slug}'}
                                </code>{' '}
                                or download high-contrast scannable QR codes for
                                physical desks, receipts, and invoices.
                            </p>
                            <ul className="space-y-2.5 text-xs text-slate-300">
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>Instant QR Code PNG generator</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Configurable photos, companies, and
                                        social links
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Silent honeypot spam and abuse
                                        protection
                                    </span>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Pillar 2: Moderation & Curation */}
                    <Card className="border-slate-800 bg-slate-900/60 text-slate-100 shadow-xl transition-colors hover:border-slate-700">
                        <CardContent className="space-y-5 p-8">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 shadow-inner">
                                <Inbox className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white">
                                Curated Moderation Inbox
                            </h3>
                            <p className="text-sm leading-relaxed text-slate-400">
                                Moderate incoming feedback with 1 click. Tag
                                standout reviews into your public Wall of Love,
                                search by customer keyword, and filter by star
                                rating.
                            </p>
                            <ul className="space-y-2.5 text-xs text-slate-300">
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        1-Click Wall of Love inclusion toggles
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        1-Click UTF-8 CSV exports for marketing
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Protected respondent email privacy
                                    </span>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Pillar 3: Fast Zero-Dependency Embeds */}
                    <Card className="border-slate-800 bg-slate-900/60 text-slate-100 shadow-xl transition-colors hover:border-slate-700">
                        <CardContent className="space-y-5 p-8">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-500/20 bg-teal-500/10 text-teal-400 shadow-inner">
                                <Layers className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white">
                                Lightweight Embed Studio
                            </h3>
                            <p className="text-sm leading-relaxed text-slate-400">
                                Embed dynamic walls of love anywhere. Works with
                                Webflow, Shopify, WordPress, Framer, React,
                                Next.js, or plain HTML with zero configuration.
                            </p>
                            <ul className="space-y-2.5 text-xs text-slate-300">
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Uniform equal-height CSS Grid and
                                        Carousels
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Theme-adaptive transparent background
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Minimum star rating filter (4★ &amp; 5★
                                        only)
                                    </span>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* How It Works Section */}
            <section
                id="how-it-works"
                className="border-t border-slate-900 bg-slate-950/60 px-4 py-20 sm:px-6 lg:px-8"
            >
                <div className="mx-auto max-w-6xl">
                    <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
                        <Badge
                            variant="outline"
                            className="border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs font-semibold text-emerald-400"
                        >
                            Simple 3-Step Setup
                        </Badge>
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                            From Zero to Social Proof in Minutes
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div className="relative space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/20 text-sm font-bold text-emerald-400">
                                1
                            </div>
                            <h4 className="text-lg font-bold text-white">
                                Create Your Space
                            </h4>
                            <p className="text-sm leading-relaxed text-slate-400">
                                Customize your header, questions, star rating,
                                and brand theme. Choose between 6 curated
                                palettes.
                            </p>
                        </div>

                        <div className="relative space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/20 text-sm font-bold text-emerald-400">
                                2
                            </div>
                            <h4 className="text-lg font-bold text-white">
                                Collect Reviews
                            </h4>
                            <p className="text-sm leading-relaxed text-slate-400">
                                Share your custom{' '}
                                <code className="text-emerald-400">
                                    /s/your-brand
                                </code>{' '}
                                link or print your instant QR code on customer
                                materials.
                            </p>
                        </div>

                        <div className="relative space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/20 text-sm font-bold text-emerald-400">
                                3
                            </div>
                            <h4 className="text-lg font-bold text-white">
                                Embed Wall of Love
                            </h4>
                            <p className="text-sm leading-relaxed text-slate-400">
                                Curate glowing feedback into your Wall of Love
                                and paste one line of HTML to showcase reviews
                                anywhere.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Plans Section */}
            <section
                id="pricing"
                className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
            >
                <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
                    <Badge
                        variant="outline"
                        className="border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs font-semibold text-emerald-400"
                    >
                        Simple Pricing
                    </Badge>
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        Start Free, Upgrade as You Grow
                    </h2>
                    <p className="text-sm text-slate-400 sm:text-base">
                        Transparent plans with zero hidden fees. Powered by
                        Stripe.
                    </p>
                </div>

                <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
                    {/* Free Starter Tier */}
                    <Card className="flex flex-col justify-between border-slate-800 bg-slate-900/60 text-slate-100 shadow-xl">
                        <CardContent className="space-y-6 p-8">
                            <div>
                                <h3 className="text-xl font-bold text-white">
                                    Free Starter
                                </h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    Perfect for launching your first product or
                                    side-project.
                                </p>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-extrabold text-white">
                                    $0
                                </span>
                                <span className="text-sm font-medium text-slate-400">
                                    / month forever
                                </span>
                            </div>

                            <ul className="space-y-3 text-xs text-slate-300">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        <strong>Up to 3 Active Spaces</strong>
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        <strong>
                                            100 Testimonials per Space
                                        </strong>
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Short &amp; branded URL (
                                        <code className="font-mono text-emerald-400">
                                            /s/{'{slug}'}
                                        </code>
                                        )
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Instant high-contrast QR code generator
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Wall of Love curation &amp; moderation
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Honeypot spam &amp; bot protection
                                    </span>
                                </li>
                            </ul>

                            <Button
                                asChild
                                variant="outline"
                                className="w-full rounded-xl border-slate-700 bg-slate-900 py-5 font-semibold text-white hover:bg-slate-800"
                            >
                                <Link href={register()}>Start Free</Link>
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Pro Growth Tier */}
                    <Card className="relative flex flex-col justify-between border-emerald-500/60 bg-gradient-to-b from-slate-900 via-emerald-950/20 to-slate-900 text-slate-100 shadow-2xl shadow-emerald-950/50">
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                            <span className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 px-3.5 py-1 text-[11px] font-bold text-slate-950 shadow-md">
                                MOST POPULAR
                            </span>
                        </div>
                        <CardContent className="space-y-6 p-8">
                            <div>
                                <h3 className="flex items-center gap-2 text-xl font-bold text-white">
                                    Pro Growth
                                </h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    For high-converting businesses scaling
                                    social proof.
                                </p>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-extrabold text-white">
                                    $9.99
                                </span>
                                <span className="text-sm font-medium text-slate-400">
                                    / month
                                </span>
                            </div>

                            <ul className="space-y-3 text-xs text-slate-300">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        <strong>Up to 25 Active Spaces</strong>
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        <strong>
                                            1,000 Testimonials per Space
                                        </strong>
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Full 6-Theme Palette Customization
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Equal-height Grid &amp; Carousel embed
                                        layouts
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Min-Star rating filter (4★ &amp; 5★
                                        reviews only)
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        1-Click UTF-8 CSV exports for marketing
                                        reports
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>
                                        Direct Stripe Customer Portal Access
                                    </span>
                                </li>
                            </ul>

                            <Button
                                asChild
                                className="w-full rounded-xl bg-emerald-500 py-5 font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-400 active:scale-95"
                            >
                                <Link href={register()}>Upgrade to Pro</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Bottom Call to Action Banner */}
            <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="relative space-y-6 overflow-hidden rounded-3xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-indigo-950/60 p-8 text-center shadow-2xl sm:p-14">
                    <div className="pointer-events-none absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
                    <div className="relative z-10 space-y-4">
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                            Ready to collect and showcase glowing testimonials?
                        </h2>
                        <p className="mx-auto max-w-xl text-sm text-slate-300 sm:text-base">
                            Join hundreds of businesses converting website
                            visitors into loyal customers with authentic social
                            proof.
                        </p>
                        <div className="pt-2">
                            <Button
                                asChild
                                size="lg"
                                className="rounded-xl bg-emerald-500 px-8 py-6 text-base font-bold text-slate-950 shadow-xl shadow-emerald-500/30 hover:bg-emerald-400"
                            >
                                <Link
                                    href={auth?.user ? dashboard() : register()}
                                >
                                    Start Collecting Today Free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-900 bg-slate-950 px-4 py-12 text-xs text-slate-400 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
                    <div className="flex items-center gap-2.5">
                        <AppLogoIcon className="size-6" />
                        <span className="text-sm font-bold text-white">
                            Testimonials
                        </span>
                        <span className="text-slate-600">|</span>
                        <span>Social Proof Platform</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <a
                            href="/embed-demo.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-white"
                        >
                            Embed Demo
                        </a>
                        <a
                            href="#features"
                            className="transition-colors hover:text-white"
                        >
                            Features
                        </a>
                        <a
                            href="#pricing"
                            className="transition-colors hover:text-white"
                        >
                            Pricing
                        </a>
                        <Link
                            href={login()}
                            className="transition-colors hover:text-white"
                        >
                            Sign In
                        </Link>
                        <Link
                            href={register()}
                            className="transition-colors hover:text-white"
                        >
                            Create Account
                        </Link>
                    </div>

                    <div className="flex items-center gap-4 text-slate-500">
                        <span className="flex items-center gap-1">
                            <Shield className="h-3.5 w-3.5 text-emerald-500" />{' '}
                            256-bit SSL
                        </span>
                        <span>•</span>
                        <span>Stripe Verified</span>
                        <span>•</span>
                        <span>GDPR Consent Gated</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
