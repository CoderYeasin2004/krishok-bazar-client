"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react"
import { MotionConfig, motion, type Variants } from "motion/react"

import { BrandLogo } from "@/components/brand/logo"
import { useTranslation } from "@/components/language-provider"
import type { TranslationKey } from "@/lib/i18n"

const MotionLink = motion.create(Link)

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const quickLinks: { labelKey: TranslationKey; href: string }[] = [
  { labelKey: "nav.home", href: "/" },
  { labelKey: "nav.harvestBatches", href: "/harvest-batches" },
  { labelKey: "nav.aiAssistant", href: "/ai-assistant" },
  { labelKey: "nav.about", href: "/about" },
]

const cropCategories: { labelKey: TranslationKey; href: string }[] = [
  { labelKey: "category.fruits", href: "/harvest-batches?category=fruits" },
  {
    labelKey: "category.vegetables",
    href: "/harvest-batches?category=vegetables",
  },
  {
    labelKey: "category.riceGrains",
    href: "/harvest-batches?category=rice-grains",
  },
  { labelKey: "category.fish", href: "/harvest-batches?category=fish" },
  {
    labelKey: "category.honeyDairy",
    href: "/harvest-batches?category=honey-dairy",
  },
  { labelKey: "category.spices", href: "/harvest-batches?category=spices" },
]

const footerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
}

const linkVariants: Variants = {
  rest: { x: 0 },
  hover: {
    x: 3,
    transition: { type: "spring", stiffness: 420, damping: 30, mass: 0.6 },
  },
  tap: { x: 1 },
}

const arrowVariants: Variants = {
  rest: { opacity: 0, x: -3 },
  hover: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 420, damping: 30, mass: 0.6 },
  },
  tap: { opacity: 1, x: 0 },
}

const socialVariants: Variants = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -3,
    scale: 1.04,
    transition: { type: "spring", stiffness: 420, damping: 24, mass: 0.6 },
  },
  tap: { y: 0, scale: 0.95 },
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="size-4"
    >
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="size-4"
    >
      <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="size-4"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="size-4"
    >
      <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
    </svg>
  )
}

const socialLinks = [
  { label: "Facebook", icon: FacebookIcon },
  { label: "Instagram", icon: InstagramIcon },
  { label: "LinkedIn", icon: LinkedInIcon },
  { label: "X", icon: XIcon },
] as const

function FooterHeading({
  id,
  children,
}: {
  id: string
  children: React.ReactNode
}) {
  return (
    <h2
      id={id}
      className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-foreground uppercase"
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
      {children}
    </h2>
  )
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <MotionLink
      href={href}
      variants={linkVariants}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap="tap"
      className="group inline-flex items-center gap-1.5 rounded-sm text-sm text-foreground/75 transition-colors duration-200 outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
    >
      <span>{label}</span>
      <motion.span
        aria-hidden="true"
        variants={arrowVariants}
        className="inline-flex shrink-0 text-primary"
      >
        <ArrowUpRight className="size-3.5" />
      </motion.span>
    </MotionLink>
  )
}

function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  const contactItems: {
    label: string
    value: string
    icon: LucideIcon
    href?: string
  }[] = [
    {
      label: t("footer.contact.email"),
      value: "hello@krishokbazar.example",
      href: "mailto:hello@krishokbazar.example",
      icon: Mail,
    },
    {
      label: t("footer.contact.phone"),
      value: "+880 1XXX-XXXXXX",
      icon: Phone,
    },
    {
      label: t("footer.contact.address"),
      value: t("footer.contact.addressValue"),
      icon: MapPin,
    },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative isolate mt-16 overflow-hidden sm:mt-20 lg:mt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-linear-to-b from-background via-background to-secondary/60" />
          <div className="absolute -bottom-32 left-1/2 h-64 w-[92%] max-w-5xl -translate-x-1/2 rounded-[100%] bg-chart-2/10 blur-3xl dark:bg-primary/10" />
        </div>

        <div className="mx-auto w-full max-w-[86rem] px-3 pb-4 sm:px-5 sm:pb-6 lg:px-6 lg:pb-8">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/95 shadow-lg shadow-primary/5 backdrop-blur-xl sm:rounded-[2rem] dark:border-primary/20">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-chart-2 to-chart-5 dark:to-chart-4"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute -top-24 -right-16 size-64 rounded-full bg-primary/10 blur-3xl dark:bg-primary/10" />
              <div className="absolute -bottom-28 -left-20 size-72 rounded-full bg-chart-2/10 blur-3xl dark:bg-chart-2/10" />
              <div className="absolute top-1/2 left-1/2 h-56 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-chart-5/10 blur-3xl dark:bg-chart-4/10" />
            </div>

            <motion.div
              variants={footerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="relative px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14 xl:px-14 xl:py-16"
            >
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                <motion.div
                  variants={itemVariants}
                  className="sm:col-span-2 lg:col-span-4 xl:col-span-5"
                >
                  <BrandLogo size="lg" />
                  <p className="mt-6 max-w-sm text-lg leading-snug font-medium tracking-[-0.02em] text-foreground sm:text-xl">
                    {t("footer.tagline")}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                    {t("footer.description")}
                  </p>
                </motion.div>

                <motion.nav
                  variants={itemVariants}
                  aria-labelledby="footer-quick-links"
                  className="lg:col-span-2"
                >
                  <FooterHeading id="footer-quick-links">
                    {t("footer.quickLinks")}
                  </FooterHeading>
                  <ul className="mt-5 flex flex-col items-start gap-3.5">
                    {quickLinks.map((item) => (
                      <li key={item.href}>
                        <FooterLink
                          href={item.href}
                          label={t(item.labelKey)}
                        />
                      </li>
                    ))}
                  </ul>
                </motion.nav>

                <motion.nav
                  variants={itemVariants}
                  aria-labelledby="footer-categories"
                  className="lg:col-span-3 xl:col-span-2"
                >
                  <FooterHeading id="footer-categories">
                    {t("footer.cropCategories")}
                  </FooterHeading>
                  <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-1">
                    {cropCategories.map((item) => (
                      <li key={item.href}>
                        <FooterLink
                          href={item.href}
                          label={t(item.labelKey)}
                        />
                      </li>
                    ))}
                  </ul>
                </motion.nav>

                <motion.section
                  variants={itemVariants}
                  aria-labelledby="footer-contact"
                  className="sm:col-span-2 lg:col-span-3"
                >
                  <FooterHeading id="footer-contact">
                    {t("footer.contact")}
                  </FooterHeading>
                  <ul className="mt-5 space-y-4">
                    {contactItems.map((item) => {
                      const Icon = item.icon

                      return (
                        <li key={item.label} className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border/70 bg-secondary/80 text-primary">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                              {item.label}
                            </p>
                            {item.href ? (
                              <a
                                href={item.href}
                                className="mt-0.5 block rounded-sm text-sm break-all text-foreground/85 transition-colors duration-200 outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <p className="mt-0.5 text-sm text-foreground/85">
                                {item.value}
                              </p>
                            )}
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                  <p className="mt-5 max-w-xs text-xs leading-5 text-muted-foreground">
                    {t("footer.contactNote")}
                  </p>
                </motion.section>
              </div>

              <motion.div
                variants={itemVariants}
                className="mt-10 flex flex-col gap-5 border-t border-border/70 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pt-7"
              >
                <p className="text-sm text-muted-foreground">
                  {t("footer.copyright", { year })}
                </p>

                <nav aria-label={t("footer.socialLabel")}>
                  <ul className="flex items-center gap-2">
                    {socialLinks.map((item) => {
                      const Icon = item.icon

                      return (
                        <li key={item.label}>
                          <motion.a
                            href="#"
                            onClick={(event) => event.preventDefault()}
                            aria-label={t("footer.socialLinkLabel", {
                              platform: item.label,
                            })}
                            title={t("footer.socialLinkLabel", {
                              platform: item.label,
                            })}
                            variants={socialVariants}
                            initial="rest"
                            animate="rest"
                            whileHover="hover"
                            whileTap="tap"
                            className="inline-flex size-10 items-center justify-center rounded-full border border-border/80 bg-secondary/70 text-foreground/75 transition-colors duration-200 outline-none hover:border-primary/40 hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                          >
                            <Icon />
                          </motion.a>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </footer>
    </MotionConfig>
  )
}

export { Footer }
