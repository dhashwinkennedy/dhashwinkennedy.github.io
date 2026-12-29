import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, ChevronDown, ExternalLink } from "lucide-react";
import { localLogoUrl, type Certificate, type SubCertificate } from "../constants";
import useModalA11y from "../hooks/useModalA11y";

interface Props {
  certificates: Certificate[];
}

const CalendarIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

interface PreviewImage {
  src: string;
  alt: string;
  title: string;
  verifyLink: string;
}

function CertificateLightbox({
  image,
  onClose,
}: {
  image: PreviewImage;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useModalA11y<HTMLDivElement>({
    initialFocusRef: closeButtonRef,
    onEscape: onClose,
  });

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
    >
      <div
        ref={dialogRef}
        className="lightbox-box cert-lightbox-box"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close certificate preview"
        >
          ✕
        </button>
        <img src={image.src} alt={image.alt} className="lightbox-img" decoding="async" />
        <div className="cert-lightbox-footer">
          <span className="cert-lightbox-title">{image.title}</span>
          <a
            href={image.verifyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-course-verify-btn"
          >
            Verify
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function CertificatesSection({ certificates }: Props) {
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});
  const [preview, setPreview] = useState<PreviewImage | null>(null);

  const toggleExpanded = (id: number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openCoursePreview = (course: SubCertificate) => {
    setPreview({
      src: course.image,
      alt: course.title,
      title: course.title,
      verifyLink: course.verifyLink,
    });
  };

  return (
    <>
      <div className="certs-list">
        {certificates.map((cert) => {
          const courses = cert.courses ?? [];
          const hasCourses = courses.length > 0;
          const isExpanded = Boolean(expandedIds[cert.id]);
          const panelId = `cert-courses-${cert.id}`;
          const themeClass = hasCourses ? ` cert-card--${cert.theme ?? "coursera"}` : "";
          const singular = cert.unitLabel?.singular ?? "Course";
          const plural = cert.unitLabel?.plural ?? "Courses";
          const showLabel = cert.toggleLabels?.show ?? `View ${courses.length} Certificates`;
          const hideLabel = cert.toggleLabels?.hide ?? "Hide Certificates";
          const panelHeading =
            cert.toggleLabels?.heading ?? `Included Certificates (${courses.length})`;

          return (
            <div
              key={cert.id}
              className={`current-grid cert-card${hasCourses ? ` cert-card--professional${themeClass}` : ""}`}
            >
              <div className="cert-card-main">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className={`Certificate-img-pic ${cert.imageClass}${hasCourses ? " cert-img-clickable" : ""}`}
                  width={220}
                  height={165}
                  loading="lazy"
                  decoding="async"
                  onClick={
                    hasCourses
                      ? () =>
                          setPreview({
                            src: cert.image,
                            alt: cert.title,
                            title: cert.title,
                            verifyLink: cert.verifyLink,
                          })
                      : undefined
                  }
                />
                <div className="text-right-div">
                  {hasCourses && (
                    <div className="cert-badge-row">
                      <span className="cert-pro-badge">
                        {cert.providerLogo && !cert.providerLogoOnly ? (
                          <img
                            src={localLogoUrl(cert.providerLogo)}
                            alt={cert.providerName ?? ""}
                            className="cert-provider-logo"
                            width={14}
                            height={14}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <Award size={12} strokeWidth={2.2} aria-hidden="true" />
                        )}
                        <span>{cert.badge ?? "Professional Certificate"}</span>
                      </span>
                      <span className="cert-count-badge">
                        {courses.length} {courses.length === 1 ? singular : plural}
                      </span>
                      {cert.providerLogo && cert.providerLogoOnly && (
                        <span className="cert-courses-provider cert-courses-provider--inline">
                          <img
                            src={localLogoUrl(cert.providerLogo)}
                            alt={cert.providerName ?? ""}
                            className="cert-provider-wordmark"
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                      )}
                    </div>
                  )}

                  <h2 className="h2-tag">{cert.title}</h2>
                  <p className="p-tag">{cert.description}</p>
                  <p className="p2-tag">Issued by: {cert.issuer}</p>

                  <div className="skills-wrap-container cert-skills">
                    {cert.skills.map((skill, i) => (
                      <div key={i} className="skill-badge">
                        {skill.iconUrl && (
                          <img
                            src={localLogoUrl(skill.iconUrl)}
                            alt={skill.name}
                            className="skill-icon"
                            width={22}
                            height={22}
                            loading="lazy"
                            decoding="async"
                            onError={(event) => event.currentTarget.remove()}
                          />
                        )}
                        <span className="skill-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>

                  {/* ── ISSUED ON ── */}
                  {cert.date && (
                    <div className="cert-date">
                      <CalendarIcon />
                      <span>
                        <span className="cert-date-label">Issued on: </span>
                        {cert.date}
                      </span>
                    </div>
                  )}

                  <div
                    className={`btn-container${hasCourses ? " cert-actions" : ""}${
                      hasCourses && cert.hideVerifyButton ? " cert-actions--end" : ""
                    }`}
                  >
                    {hasCourses && (
                      <button
                        type="button"
                        className={`cert-expand-btn${isExpanded ? " is-expanded" : ""}`}
                        onClick={() => toggleExpanded(cert.id)}
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                      >
                        <span>{isExpanded ? hideLabel : showLabel}</span>
                        <ChevronDown size={15} className="cert-expand-chevron" aria-hidden="true" />
                      </button>
                    )}

                    {!cert.hideVerifyButton && (
                      <a
                        href={cert.verifyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="verify-btn"
                      >
                        {cert.verifyLabel ?? "Verify Certificate"}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {hasCourses && (
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      className="cert-courses-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeInOut" }}
                    >
                      <div className="cert-courses-inner">
                        <div className="cert-courses-header">
                          <p className="cert-courses-heading">{panelHeading}</p>
                          {cert.providerLogo && (
                            <span className="cert-courses-provider">
                              {cert.providerLogoOnly ? (
                                <img
                                  src={localLogoUrl(cert.providerLogo)}
                                  alt={cert.providerName ?? ""}
                                  className="cert-provider-wordmark"
                                  loading="lazy"
                                  decoding="async"
                                />
                              ) : (
                                <>
                                  <img
                                    src={localLogoUrl(cert.providerLogo)}
                                    alt=""
                                    className="cert-provider-logo"
                                    width={14}
                                    height={14}
                                    loading="lazy"
                                    decoding="async"
                                  />
                                  <span>{cert.providerName ?? "Coursera"}</span>
                                </>
                              )}
                            </span>
                          )}
                        </div>
                        <ul className="cert-courses-list">
                          {courses.map((course, index) => (
                            <li key={course.id} className="cert-course-item">
                              <button
                                type="button"
                                className="cert-course-thumb-btn"
                                onClick={() => openCoursePreview(course)}
                                aria-label={`Preview ${course.title}`}
                              >
                                <img
                                  src={course.image}
                                  alt={course.title}
                                  className="cert-course-thumb"
                                  loading="lazy"
                                  decoding="async"
                                />
                              </button>
                              <div className="cert-course-info">
                                <div className="cert-course-title-row">
                                  <span className="cert-course-index">
                                    {String(index + 1).padStart(2, "0")}
                                  </span>
                                  <h3 className="cert-course-title">{course.title}</h3>
                                </div>
                                <div className="cert-course-meta">
                                  {course.badgeType && (
                                    <span className="cert-course-type">{course.badgeType}</span>
                                  )}
                                  {course.badgeType && (course.issuer || course.date) && (
                                    <span className="cert-course-dot" aria-hidden="true">
                                      •
                                    </span>
                                  )}
                                  {course.issuer && <span>{course.issuer}</span>}
                                  {course.issuer && course.date && (
                                    <span className="cert-course-dot" aria-hidden="true">
                                      •
                                    </span>
                                  )}
                                  {course.date && (
                                    <span className="cert-course-date">
                                      <CalendarIcon />
                                      {course.date}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <a
                                href={course.verifyLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cert-course-verify-btn"
                                aria-label={`Verify ${course.title}`}
                              >
                                <span>Verify</span>
                                <ExternalLink size={13} aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          );
        })}
      </div>

      {preview && (
        <CertificateLightbox image={preview} onClose={() => setPreview(null)} />
      )}
    </>
  );
}
