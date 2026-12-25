"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Crown,
  Gem,
  MapPin,
  MapPinned,
  MoveUpRight,
  Route,
} from "lucide-react";
import type { Project } from "@/data/projects";
import useReducedMotion from "@/hooks/use-reduced-motion";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import ScrollProgress from "@/components/motion/scroll-progress";
import HorizonCTA from "@/components/home/horizon-cta";
import "./project-pages.css";

const icons = { road: Route, pin: MapPin, crown: Crown, gem: Gem };
const ease = [.22, 1, .36, 1] as const;
const container = "mx-auto w-[calc(100%-44px)] min-[761px]:w-[calc(100%-88px)] min-[1201px]:w-[min(1280px,calc(100%-128px))]";

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();

  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main className="overflow-hidden">
        <section className="bg-[var(--brand-dark)] pb-[45px] pt-[115px] text-[var(--surface)] md:pb-[72px] md:pt-[150px]">
          <div className={container}>
            <motion.h1
              className="mb-[31px] text-[clamp(59px,15vw,92px)] leading-[.98] tracking-[-.065em] md:mb-[43px] md:text-[clamp(64px,10vw,148px)]"
              initial={reduced ? false : { opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .8, ease }}
            >
              Places to <em className="text-[var(--brand-accent)]">belong.</em>
            </motion.h1>
            <div className="flex flex-col items-start gap-[22px] border-t border-[color-mix(in_srgb,var(--surface)_18%,transparent)] pt-[23px] md:flex-row md:items-end md:justify-between">
              <p className="max-w-[380px] text-[11px] leading-[1.9] text-[var(--text-on-dark-muted)] md:text-[13px]">
                Discover a collection of considered addresses, each with its own character and room for your next chapter.
              </p>
              <a href="#collection" className="flex items-center gap-[17px] text-[10px]">
                Explore the collection <ArrowDown size={16} className="text-[var(--brand-accent)]" />
              </a>
            </div>
          </div>
        </section>

        <section className={`${container} pb-[65px] pt-[28px] md:pb-[100px] md:pt-[47px]`} id="collection" aria-label="Project collection">
          <div className="border-b border-[var(--border)] pb-[13px] text-[8px] tracking-[.14em] text-[var(--text-muted)]">
            01 — {String(projects.length).padStart(2, "0")}
          </div>
          <div className="grid grid-cols-1 gap-[34px] pt-[17px] md:grid-cols-2 md:gap-x-[28px] md:gap-y-[58px] md:pt-[25px]">
            {projects.map((project, index) => (
              <motion.article
                className="group"
                key={project.id}
                initial={reduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .15 }}
                transition={{ duration: .65, delay: index * .08, ease }}
              >
                <Link href={`/projects/${project.id}/`} className="block">
                  <div className="relative aspect-[1.1] overflow-hidden bg-[var(--surface-secondary)] md:aspect-[1.25]">
                    <Image
                      src={project.image}
                      alt={`${project.name} landscape and architecture concept`}
                      fill
                      sizes="(max-width: 760px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.045] motion-reduce:transition-none"
                    />
                    <div className="pointer-events-none absolute inset-[30%_0_0] bg-gradient-to-b from-transparent to-black/35" />
                    <span className="absolute left-[21px] top-[20px] z-[1] text-[8px] uppercase tracking-[.12em] text-white">
                      0{index + 1} / {project.status}
                    </span>
                    <span className="absolute bottom-5 right-5 z-[1] grid size-[42px] place-items-center rounded-full border border-white/70 text-white transition duration-300 group-hover:rotate-45 group-hover:bg-[var(--brand-accent)] group-hover:text-[var(--brand-dark)]">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-[18px] border-b border-[var(--border)] py-[19px] md:items-end">
                    <div>
                      <p className="mb-[10px] flex items-center gap-[5px] text-[8px] text-[var(--text-muted)]">
                        <MapPin size={12} /> {project.location} · {project.region}
                      </p>
                      <h2 className="project-card-title">{project.name}</h2>
                      <p className="mt-[7px] text-[10px] text-[var(--text-muted)]">{project.tagline}</p>
                    </div>
                    <span className="max-w-[95px] text-right text-[8px] leading-[1.6] text-[var(--text-muted)] md:max-w-[130px]">
                      {project.type}
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </section>
        <HorizonCTA />
      </main>
      <SiteFooter />
    </>
  );
}

export function ProjectDetail({ project, related }: { project: Project; related?: Project }) {
  const reduced = useReducedMotion();
  const ribbonIcons = [Route, MapPin, Crown, Gem];
  const mapCoordinates = project.coordinates?.join(",");
  const projectFacts: [string, string][] = [
    ["LOCATION", project.location],
    ["THE SETTING", project.region],
    ...(project.sizes ? [["PLOT CONCEPT", `${project.sizes[0]}–${project.sizes[1]} sq. yd.`] as [string, string]] : []),
    ["THE VISION", project.type],
  ];

  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main className="overflow-hidden">
        <section className="relative flex min-h-[82svh] items-end bg-[var(--brand-dark)] text-white md:min-h-[min(770px,90svh)]">
          <Image src={project.image} alt={`${project.name} architectural landscape concept`} fill priority sizes="100vw" className="object-cover object-[center_54%]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,24,19,.75),rgba(0,24,19,.12)_75%),linear-gradient(0deg,rgba(0,24,19,.75),transparent_65%)]" />
          <div className={`${container} relative z-[1] flex min-h-[82svh] flex-col items-start justify-between pb-[35px] pt-[115px] md:min-h-[min(770px,90svh)] md:pb-[53px] md:pt-[155px]`}>
            <Link href="/projects/" className="flex items-center gap-[9px] text-[10px] text-white/80 transition-colors hover:text-[var(--brand-accent)]">
              <ArrowLeft size={15} /> All projects
            </Link>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .85, ease }}
            >
              <p className="mb-[17px] text-[10px] tracking-[.06em] text-[var(--brand-accent)]">
                {project.status} <span className="mx-2 text-white/55">·</span> {project.location}
              </p>
              <h1 className="project-detail-title">
                {project.name}
              </h1>
              <p className="mt-[23px] text-[clamp(13px,1.5vw,17px)] text-white/80">{project.tagline}</p>
            </motion.div>
            <a href="#project-story" className="mt-10 flex items-center gap-[15px] text-[10px]">
              Discover the project <ArrowDown size={15} className="text-[var(--brand-accent)]" />
            </a>
          </div>
        </section>

        <section id="project-story" className={`${container} grid gap-[25px] py-[60px] md:grid-cols-[.35fr_1.65fr] md:gap-[50px] md:py-[92px]`}>
          <div className="mb-[28px] flex items-start gap-3 pt-[5px] text-[8px] tracking-[.14em] text-[var(--text-muted)] md:mb-0">
            <span>01 / THE IDEA</span>
          </div>
          <div>
            <h2 className="max-w-[470px] text-[clamp(31px,8vw,38px)] leading-[1.15] tracking-[-.035em] md:max-w-[660px] md:text-[clamp(34px,3.8vw,50px)]">
              {project.tagline}
            </h2>
            <p className="mt-[13px] max-w-[560px] text-[11px] leading-[1.85] text-[var(--text-muted)] md:mt-[17px] md:text-[12px] md:leading-[1.9]">
              {project.description}
            </p>
            <div className="mt-7 grid grid-cols-2 border-y border-[var(--border)] md:mt-[37px] md:grid-cols-4">
              {projectFacts.map(([label, value], index) => (
                <div
                  key={label}
                  className={`flex flex-col gap-[11px] py-[15px] pr-[10px] ${index > 0 ? "pl-[13px]" : ""} ${index >= 2 ? "border-t border-[var(--border)] md:border-t-0" : ""} ${index === 2 ? "pl-0 md:border-l md:border-[var(--border)] md:pl-5" : ""} ${index === 1 ? "md:border-l md:border-[var(--border)] md:pl-5" : ""} ${index === 3 ? "md:border-l md:border-[var(--border)] md:pl-5" : ""} md:py-[21px]`}
                >
                  <span className="text-[7px] tracking-[.1em] text-[var(--text-muted)]">{label}</span>
                  <strong className="text-[10px] font-semibold leading-[1.6] md:text-[11px]">{value}</strong>
                </div>
              ))}
            </div>

            {mapCoordinates && <details className="group mt-4 w-full overflow-hidden border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface-secondary)_28%,var(--surface))]">
              <summary className="flex cursor-pointer list-none items-center gap-[10px] p-3 transition-colors hover:bg-[var(--surface-secondary)] [&::-webkit-details-marker]:hidden md:gap-[15px] md:px-4 md:py-[14px]">
                <span className="grid size-[34px] shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--brand-primary)] md:size-[38px]">
                  <MapPinned size={19} strokeWidth={1.5} />
                </span>
                <span className="flex min-w-0 flex-col gap-[5px]">
                  <small className="text-[7px] tracking-[.11em] text-[var(--text-muted)]">PROJECT LOCATION</small>
                  <strong className="text-[8px] font-semibold tracking-[.015em] md:text-[10px]">{project.coordinates?.[0].toFixed(7)}° N, {project.coordinates?.[1].toFixed(7)}° E</strong>
                </span>
                <span className="ml-auto flex shrink-0 items-center gap-1 text-[7px] text-[var(--brand-primary)] md:gap-2 md:text-[9px]">
                  View map
                  <ChevronDown size={16} className="text-[var(--brand-accent)] transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none" />
                </span>
              </summary>
              <div className="invisible grid grid-rows-[0fr] overflow-hidden transition-[grid-template-rows,visibility] duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)] group-open:visible group-open:grid-rows-[1fr] motion-reduce:transition-none">
                <div className="min-h-0 overflow-hidden">
                  <iframe
                    className="block h-[210px] w-full border-0 border-t border-[var(--border)] bg-[var(--surface-secondary)] md:h-[280px]"
                    title={`Map location for ${project.name}`}
                    src={`https://maps.google.com/maps?q=${mapCoordinates}&z=12&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  <a
                    className="flex items-center justify-end gap-2 border-t border-[var(--border)] px-4 py-[11px] text-[9px]"
                    href={`https://maps.google.com/?q=${mapCoordinates}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps <ArrowUpRight size={14} className="text-[var(--brand-accent)]" />
                  </a>
                </div>
              </div>
            </details>}
          </div>
        </section>

        <section className="relative bg-[var(--brand-dark)] py-[70px] text-[var(--surface)] md:py-[105px]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_90%,color-mix(in_srgb,var(--brand-accent)_8%,transparent),transparent_55%)]" />
          <div className={`${container} relative`}>
            <div className="mb-7 flex flex-col gap-[15px] md:mb-[43px] md:flex-row md:items-end md:justify-between md:gap-[45px]">
              <h2 className="max-w-[680px] text-[40px] leading-[1.16] tracking-[-.035em] md:text-[clamp(36px,5vw,66px)]">
                Designed around <em className="text-[var(--brand-accent)]">living well.</em>
              </h2>
              <p className="max-w-[330px] text-[10px] leading-[1.9] text-white/65 md:max-w-[245px] md:pb-[7px]">
                Thoughtful choices create places that feel considered from the very first moment.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-[9px] md:grid-cols-4 md:gap-[13px]">
              {project.highlights.map((item, index) => {
                const Icon = icons[item.icon];
                return (
                  <motion.article
                    key={item.title}
                    className="group relative min-h-[220px] overflow-hidden border border-[var(--border-on-dark)] p-[17px_14px] transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--brand-accent)_50%,transparent)] hover:bg-white/[.045] md:min-h-[260px] md:p-6 md:px-5"
                    initial={reduced ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: .2 }}
                    transition={{ duration: .55, delay: index * .08, ease }}
                  >
                    <span className="grid size-[41px] place-items-center rounded-full bg-[color-mix(in_srgb,var(--brand-accent)_18%,transparent)] text-[var(--brand-accent)] md:size-12">
                      <Icon size={22} strokeWidth={1.2} />
                    </span>
                    <span className="absolute right-[13px] top-[22px] text-[8px] tracking-[.1em] text-white/35 md:right-5 md:top-[27px]">0{index + 1}</span>
                    <h3 className="mb-[11px] mt-[23px] font-sans text-[11px] font-semibold md:mt-[30px] md:text-[13px]">{item.title}</h3>
                    <p className="text-[8px] leading-[1.9] text-white/70 md:text-[9px]">{item.description}</p>
                  </motion.article>
                );
              })}
            </div>
            <div className="mt-7 grid grid-cols-3 border-t border-[var(--border-on-dark)] pt-[15px] md:mt-[45px] md:pt-[25px]">
              {["A considered address", "Room for possibility", "A life well imagined"].map((label, index) => {
                const Icon = ribbonIcons[index];
                return (
                  <div key={label} className={`flex min-h-[75px] flex-col items-center justify-center gap-2 text-[var(--brand-accent)] ${index > 0 ? "border-l border-[var(--border-on-dark)]" : ""}`}>
                    <Icon size={23} />
                    <span className="text-center text-[7px] uppercase leading-[1.5] tracking-[.05em] text-[var(--surface)] md:text-[9px]">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className={`${container} py-[70px] md:py-[105px]`}>
          <div className="mb-7 flex flex-col gap-[15px] md:mb-[43px] md:flex-row md:items-end md:justify-between md:gap-[45px]">
            <h2 className="max-w-[680px] text-[40px] leading-[1.16] tracking-[-.035em] md:text-[clamp(36px,5vw,66px)]">
              Close to what <em className="text-[var(--brand-accent)]">moves you.</em>
            </h2>
            <p className="max-w-[330px] text-[10px] leading-[1.9] text-[var(--text-muted)] md:max-w-[245px] md:pb-[7px]">
              Explore a few of the connections and everyday landmarks that shape the wider setting.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-[10px] gap-y-5 md:grid-cols-4 md:gap-x-[14px] md:gap-y-6">
            {project.advantages.map((item, index) => (
              <motion.article
                key={item.title}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .2 }}
                transition={{ duration: .55, delay: index * .07, ease }}
              >
                <div className="group relative aspect-square overflow-hidden bg-[var(--surface-secondary)] md:aspect-[1.22]">
                  <Image src={item.image} alt={`${item.title} in the ${project.location} region`} fill sizes="(max-width: 700px) 100vw, 25vw" quality={92} className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none" />
                  <div className="pointer-events-none absolute inset-[45%_0_0] bg-gradient-to-b from-transparent to-black/35" />
                  <span className="absolute left-[13px] top-[13px] z-[1] text-[8px] text-white">0{index + 1}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[var(--border)] py-[14px]">
                  <div>
                    <h3 className="font-sans text-[9px] font-semibold md:text-[10px]">{item.title}</h3>
                    <p className="mt-[5px] text-[8px] text-[var(--text-muted)]">{item.distance}</p>
                  </div>
                  <MoveUpRight size={17} className="text-[var(--brand-accent)]" />
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="bg-[#efe5d9] py-[65px] pb-[35px] md:py-[95px] md:pb-[45px]">
          <div className={container}>
            <div className="flex items-center border-b border-[var(--border-strong)] pb-[15px] text-[8px] tracking-[.12em] text-[var(--text-muted)]">
              02 / THE BIGGER PICTURE
            </div>
            <div className="grid gap-[18px] py-[25px] md:grid-cols-[1.1fr_.65fr] md:items-end md:gap-[70px] md:py-[35px_40px]">
              <h2 className="max-w-[670px] text-[43px] leading-[1.16] tracking-[-.045em] md:text-[clamp(40px,5vw,70px)]">{project.infrastructure.title}</h2>
              <p className="text-[11px] leading-[1.9] text-[var(--text-muted)]">{project.infrastructure.description}</p>
            </div>
            <div className="grid grid-cols-1 gap-[13px] md:grid-cols-[1.5fr_1fr]">
              {[
                { image: project.infrastructure.image, alt: `${project.infrastructure.name} illustrative vision`, label: project.infrastructure.name, size: "60vw" },
                { image: project.infrastructure.mapImage, alt: `Illustrative regional context for ${project.location}`, label: "REGIONAL CONTEXT · ILLUSTRATIVE", size: "35vw" },
              ].map((item) => (
                <div key={item.label} className="group relative min-h-[240px] overflow-hidden bg-[var(--surface-secondary)] md:min-h-[330px]">
                  <Image src={item.image} alt={item.alt} fill sizes={item.size} quality={92} className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  <div className="absolute inset-[45%_0_0] bg-gradient-to-b from-transparent to-black/50" />
                  <span className="absolute bottom-[18px] left-[19px] z-[1] text-[7px] uppercase tracking-[.09em] text-white md:text-[8px]">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="grid gap-7 border-b border-[var(--border-strong)] py-[25px] md:grid-cols-[1.4fr_.7fr] md:gap-[60px] md:py-[39px]">
              <div className="grid grid-cols-2">
                {project.infrastructure.facts.map((fact, index) => (
                  <div key={fact.label} className={`flex flex-col gap-[9px] border-b border-[var(--border)] py-[13px] pr-5 ${index % 2 === 1 ? "border-l border-[var(--border)] pl-5" : ""} ${index >= project.infrastructure.facts.length - 2 ? "border-b-0" : ""}`}>
                    <span className="text-[7px] uppercase tracking-[.1em] text-[var(--text-muted)]">{fact.label}</span>
                    <strong className="text-[11px] font-semibold">{fact.value}</strong>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="text-[25px]">Why this place?</h3>
                <p className="mt-2 text-[9px] leading-[1.8] text-[var(--text-muted)]">A point of view shaped by its setting, connections and possibility.</p>
                <ul className="mt-[18px] list-none p-0">
                  {project.infrastructure.benefits.map((benefit) => (
                    <li key={benefit} className="relative border-t border-[var(--border)] py-2 pl-[17px] text-[9px] before:absolute before:left-0 before:top-[13px] before:size-[5px] before:rounded-full before:bg-[var(--brand-accent)]">{benefit}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="pt-4 text-[8px] leading-[1.8] text-[var(--text-muted)]">
              Project imagery and descriptions are illustrative concepts. Details shown are for design direction and should not be taken as a representation of approved inventory or verified amenities.
            </p>
          </div>
        </section>

        {related && <section className={`${container} grid gap-[18px] py-12 md:grid-cols-[.85fr_1.15fr] md:items-center md:gap-[46px] md:py-[68px]`}>
          <div>
            <p className="mb-2 text-[8px] text-[var(--text-muted)]">The collection, continued</p>
            <h2 className="text-[36px] tracking-[-.04em] md:text-[clamp(31px,3.8vw,46px)]">{related.name}</h2>
            <p className="mt-2 text-[10px] text-[var(--text-muted)]">{related.tagline}</p>
            <Link href={`/projects/${related.id}/`} className="group mt-[13px] inline-flex items-center gap-7 border-b border-[var(--border)] py-3 text-[11px] font-semibold md:mt-[17px]">
              Discover this project <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
          <Link href={`/projects/${related.id}/`} className="group relative order-first aspect-[1.8] overflow-hidden md:order-last md:aspect-[1.7]">
            <Image src={related.image} alt={`${related.name} concept`} fill sizes="50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
            <span className="absolute bottom-[17px] right-[17px] grid size-[42px] place-items-center rounded-full bg-[var(--brand-accent)] text-[var(--brand-dark)]"><ArrowRight size={22} /></span>
          </Link>
        </section>}
        <HorizonCTA />
      </main>
      <SiteFooter />
    </>
  );
}
