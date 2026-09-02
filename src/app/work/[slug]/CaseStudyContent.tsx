"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/data/projects";
import styles from "./page.module.scss";

export default function CaseStudyContent({ project }: { project: Project }) {
  const [lang, setLang] = useState<"en" | "ko">("en");
  const [lightboxLabel, setLightboxLabel] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const summary =
    lang === "ko" ? project.summaryKo || project.summary : project.summary;
  const problem =
    lang === "ko" ? project.problemKo || project.problem : project.problem;
  const result =
    lang === "ko" ? project.resultKo || project.result : project.result;
  const highlights =
    lang === "ko"
      ? project.highlightsKo || project.highlights
      : project.highlights;

  const openLightbox = (label: string) => {
    setLightboxLabel(label);
    setLightboxIndex(0);
  };

  const closeLightbox = () => setLightboxLabel(null);

  const lightboxMedia = lightboxLabel
    ? (project.sectionMedia?.filter((m) => m.afterLabel === lightboxLabel) ??
      [])
    : [];

  const prev = () =>
    setLightboxIndex(
      (i) => (i - 1 + lightboxMedia.length) % lightboxMedia.length,
    );
  const next = () => setLightboxIndex((i) => (i + 1) % lightboxMedia.length);

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <div className={styles.companyRow}>
          <p className={styles.company}>{project.company}</p>
          <Link href="/work" className={styles.back}>
            ← Back to Work
          </Link>
        </div>
        <h1 className={styles.title}>{project.title}</h1>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Period</span>
            <span className={styles.metaValue}>{project.period}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Role</span>
            <span className={styles.metaValue}>
              {project.role || "UX Engineer"}
            </span>
          </div>
        </div>
        <div className={styles.stack}>
          {project.stack.map((tech) => (
            <span key={tech} className={styles.tag}>
              {tech}
            </span>
          ))}
        </div>
        <div className={styles.bottomRow}>
          <button
            type="button"
            className={styles.langToggle}
            onClick={() => setLang((prev) => (prev === "en" ? "ko" : "en"))}
            aria-label="Toggle language"
          >
            <span className={lang === "en" ? styles.langActive : ""}>EN</span>
            <span className={styles.langDivider}>/</span>
            <span className={lang === "ko" ? styles.langActive : ""}>KO</span>
          </button>
        </div>
      </div>

      {(project.githubUrl || project.liveUrl) && (
        <div className={styles.links}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkBtn}
            >
              View Live →
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkBtnSecondary}
            >
              View Code →
            </a>
          )}
        </div>
      )}

      <div className={styles.thumbnail}>
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.title} mockup`}
            fill
            className={styles.thumbnailImage}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <span className={styles.thumbnailPlaceholder}>{project.slug}</span>
        )}
        {project.isMockImage && (
          <span className={styles.mockBadge}>Mock Image</span>
        )}
      </div>

      <div className={styles.section}>
        <p className={styles.sectionLabel}>01 — Context</p>
        <h2 className={styles.sectionTitle}>Summary</h2>
        <p className={styles.sectionBody}>{summary || "Coming soon."}</p>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionLabel}>02 — Challenge</p>
        <h2 className={styles.sectionTitle}>Problem</h2>
        <p className={styles.sectionBody}>{problem || "Coming soon."}</p>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionLabel}>03 — Approach</p>
        <h2 className={styles.sectionTitle}>What I Did</h2>
        {highlights.length === 0 ? (
          <ul className={styles.highlights}>
            <li className={styles.highlight}>Coming soon.</li>
          </ul>
        ) : typeof highlights[0] === "string" ? (
          <ul className={styles.highlights}>
            {(highlights as string[]).map((h, i) => (
              <li key={i} className={styles.highlight}>
                {h}
              </li>
            ))}
          </ul>
        ) : (
          (highlights as { label: string; items: string[] }[]).map((group) => (
            <div key={group.label} className={styles.highlightGroup}>
              <div className={styles.highlightGroupHeader}>
                <h3 className={styles.highlightGroupLabel}>{group.label}</h3>
                {project.sectionMedia?.some(
                  (m) => m.afterLabel === group.label,
                ) && (
                  <button
                    type="button"
                    className={styles.viewMediaBtn}
                    onClick={() => openLightbox(group.label)}
                  >
                    View Components & Demo →
                  </button>
                )}
              </div>
              <ul className={styles.highlights}>
                {group.items.map((item, i) => (
                  <li key={i} className={styles.highlight}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      <div className={styles.section}>
        <p className={styles.sectionLabel}>04 — Outcome</p>
        <h2 className={styles.sectionTitle}>Result</h2>
        <p className={styles.sectionBody}>{result || "Coming soon."}</p>
      </div>

      {/* Lightbox */}
      {lightboxLabel && lightboxMedia.length > 0 && (
        <div
          className={styles.lightboxOverlay}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Media viewer"
        >
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={closeLightbox}
              aria-label="Close"
            >
              ✕
            </button>

            <div className={styles.lightboxMedia}>
              {lightboxMedia[lightboxIndex].type === "image" ? (
                <Image
                  src={lightboxMedia[lightboxIndex].src}
                  alt={
                    lightboxMedia[lightboxIndex].caption ||
                    "Component screenshot"
                  }
                  width={1200}
                  height={800}
                  className={styles.lightboxImage}
                />
              ) : (
                <video
                  src={lightboxMedia[lightboxIndex].src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className={styles.lightboxVideo}
                />
              )}
            </div>

            {lightboxMedia[lightboxIndex].caption && (
              <p className={styles.lightboxCaption}>
                {lightboxMedia[lightboxIndex].caption}
              </p>
            )}

            {lightboxMedia.length > 1 && (
              <div className={styles.lightboxControls}>
                <button
                  type="button"
                  className={styles.lightboxArrow}
                  onClick={prev}
                  aria-label="Previous"
                >
                  ←
                </button>
                <span className={styles.lightboxCount}>
                  {lightboxIndex + 1} / {lightboxMedia.length}
                </span>
                <button
                  type="button"
                  className={styles.lightboxArrow}
                  onClick={next}
                  aria-label="Next"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
