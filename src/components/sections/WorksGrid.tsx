"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  BarChart3Icon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  ClipboardCheckIcon,
  FileTextIcon,
  FilterIcon,
  HeartPulseIcon,
  LightbulbIcon,
  PawPrintIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  StethoscopeIcon,
  WorkflowIcon,
  XIcon,
  ZapIcon,
} from "lucide-react";
import { withBasePath } from "@/lib/site-path";
import compliancePreview from "../../../public/images/ai-compliance-pre-check-page-view.png";
import complianceIcon from "../../../public/images/portfolio/ai-compliance-sparkle.png";
import energyIcon from "../../../public/images/portfolio/energy-waves.png";
import petPreview from "../../../public/images/portfolio/pet-case-study-preview.webp";
import petIcon from "../../../public/images/portfolio/pet-health-paw.png";
import workforcePreview from "../../../public/images/portfolio/workforce-case-study-preview.webp";
import workforceIcon from "../../../public/images/portfolio/workforce-heart.png";
import { EvidenceDiagram, IntegrationsDiagram, RulesDiagram } from "./ComplianceDiagrams";
import styles from "./WorksGrid.module.css";

type Work = {
  slug: string;
  title: string;
  tags: string;
  cover: string;
  coverAlt: string;
  icon: StaticImageData;
  caseStudy: CaseStudy;
};

type DiagramVariant =
  | "evidence"
  | "rules"
  | "integrations"
  | "matching"
  | "schedule"
  | "operations"
  | "records"
  | "comparison"
  | "booking"
  | "dashboard"
  | "timeline"
  | "guidance";

type HighlightDiagram = {
  title: string;
  caption: string;
  variant: DiagramVariant;
};

type CaseStudyImage = {
  src: StaticImageData;
  alt: string;
};

type DiagramIcon =
  | "barChart"
  | "calendar"
  | "check"
  | "clipboard"
  | "file"
  | "filter"
  | "heart"
  | "lightbulb"
  | "paw"
  | "sliders"
  | "search"
  | "stethoscope"
  | "workflow"
  | "zap";

type CaseStudy = {
  oneLineSummary: string;
  snapshot: {
    label: string;
    value: string;
  }[];
  context: string[];
  coreChallenge: string;
  approachIntro: string;
  principles: string[];
  insights: {
    title: string;
    body: string;
    decision: string;
    impact: string;
    diagram?: HighlightDiagram;
  }[];
  impact: string[];
  preview?: CaseStudyImage;
};

const WORKS: Work[] = [
  {
    slug: "ai-compliance-review",
    title: "AI Compliance Review",
    tags: "Enterprise SaaS | AI Workflows | Human-in-the-Loop UX | Design Systems",
    cover: "compliance-cover-dot-free",
    coverAlt: "",
    icon: complianceIcon,
    caseStudy: {
      oneLineSummary:
        "An AI agent speeds up compliance reviews by checking marketing content against internal rules and regulatory requirements.",
      snapshot: [
        {
          label: "Role",
          value: "Product Designer",
        },
        {
          label: "Timeline",
          value: "2025–present",
        },
        {
          label: "Project type",
          value:
            "Enterprise SaaS, AI compliance and integrations",
        },
        {
          label: "My contribution",
          value:
            "Led design for reviews, rule setup, asset management and integrations. Co-developed the design system and worked with engineers through implementation and QA.",
        },
      ],
      context: [
        "Compliance teams had to check content spread across documents, design files, websites and project management tools.",
        "As the volume of content grew, limited review capacity created a bottleneck before teams could publish.",
      ],
      coreChallenge:
        "Help users see what the AI flagged, why it matters and what to do next, across different content types, rules and user roles.",
      approachIntro:
        "I focused on how reviews start, how users act on findings and how teams track what happened.",
      principles: [
        "Explain each finding in plain language.",
        "Let people start reviews from the tools they already use.",
        "Reuse review patterns across tools and content types.",
      ],
      insights: [
        {
          title: "Make every flag actionable",
          body:
            "A flag alone leaves reviewers guessing where the issue is and why it matters.",
          decision:
            "I designed evidence cards that link each finding to the source content, with inline and side-panel views.",
          impact:
            "Reviewers could move from the flag to the evidence and next step in one flow. The same pattern worked across content types.",
          diagram: {
            title: "Evidence-led reviews",
            caption: "Findings are grouped into a guided path from issue to evidence to next step.",
            variant: "evidence",
          },
        },
        {
          title: "Use context to choose the rules",
          body:
            "The rules that apply can change with the content type, audience or region.",
          decision:
            "I designed a questionnaire with conditional questions, editable answers and visible review details.",
          impact:
            "The system could apply rules with better context, and users could see and correct the answers behind the review.",
          diagram: {
            title: "Context-aware rules",
            caption: "Questionnaire answers shape the active rule set before review starts.",
            variant: "rules",
          },
        },
        {
          title: "Bring review into everyday tools",
          body:
            "Teams wrote and reviewed content across several tools. Starting a review meant switching away from the source.",
          decision:
            "I designed entry points for document editors, design tools, browsers and work management apps, with source links and email and in-app notifications.",
          impact:
            "Teams could start reviews where they worked and find their way back to the source.",
          diagram: {
            title: "Workflow integrations",
            caption: "Source tools, review handoff, and notifications stay connected.",
            variant: "integrations",
          },
        },
        {
          title: "Show what happened after review",
          body:
            "Teams needed to know when an asset was uploaded, submitted, updated or reviewed.",
          decision:
            "I improved the asset library, timestamps, review notifications, saved rules and activity history.",
          impact:
            "Teams could see what changed, when it happened and what still needed attention.",
        },
        {
          title: "Build a shared design system",
          body:
            "As the platform added dashboards, integrations and workflows, teams needed a shared set of components.",
          decision:
            "I helped plan and build the component library, mapped what new dashboards needed and wrote usage guides for designers and engineers.",
          impact:
            "Shared components and usage guides cut repeat design work and gave engineers a consistent reference.",
        },
      ],
      impact: [
        "During this work, the company raised US$12M in Series A funding, grew revenue 4.5× and maintained 100% customer retention.",
        "My contribution gave the team reusable patterns for reviews, integrations and asset management as the platform grew.",
      ],
      preview: {
        src: compliancePreview,
        alt: "Pre-Check review page with the marketing document on the left and flagged compliance issues on the right.",
      },
    },
  },
  {
    slug: "pet-health-app",
    title: "Pet Health App",
    tags: "Mobile UX | Service Design | Prototyping | Usability Testing",
    cover: "pet-phone",
    coverAlt: "Pet Health App showing appointments and pet profiles",
    icon: petIcon,
    caseStudy: {
      oneLineSummary:
        "An experimental mobile prototype lets pet owners compare vet clinics, check their pets’ health records and manage appointments in one place.",
      snapshot: [
        {
          label: "Role",
          value: "UX/UI Designer",
        },
        {
          label: "Timeline",
          value: "Jun 2022",
        },
        {
          label: "Project type",
          value: "Pet care, mobile app and service design",
        },
        {
          label: "My contribution",
          value:
            "Researched how owners manage pet care, reviewed competing apps, and designed and tested the prototype.",
        },
      ],
      context: [
        "Pet owners kept health details in vet emails, paper records, reminders and personal notes.",
        "Choosing a new vet meant checking multiple websites for services, fees and availability.",
      ],
      coreChallenge:
        "Help owners keep track of everyday care and make a confident choice when their pet needs a vet.",
      approachIntro: "I designed around the steps owners take before a vet visit, from finding a record to choosing a clinic and booking.",
      principles: [
        "Keep records, symptoms and reminders in one pet profile.",
        "Show services, availability, location and pricing in a format owners can compare.",
        "Use plain language and clear next steps.",
      ],
      insights: [
        {
          title: "Keep health records in one place",
          body:
            "Research showed how easily owners could lose track of details across emails, notes and paper records.",
          decision:
            "I put medical history, vaccinations, symptoms and care notes in one pet profile.",
          impact:
            "Owners could find the details they needed from one profile.",
          diagram: {
            title: "Pet health hub",
            caption: "Records, symptoms, reminders, and notes come together around one profile.",
            variant: "records",
          },
        },
        {
          title: "Make vet clinics easier to compare",
          body:
            "Clinic websites showed different information, making it hard to compare services, fees and availability.",
          decision:
            "I designed a clinic search that shows key details together before booking.",
          impact:
            "Owners could compare clinics before committing to an appointment.",
        },
        {
          title: "Give worried owners a clear next step",
          body:
            "When a pet is unwell, owners need to find care and act quickly.",
          decision:
            "I designed a flow for choosing a clinic, picking a time and sharing what the vet needs to know.",
          impact:
            "The flow took owners from finding care to preparing for the visit in one place.",
        },
      ],
      impact: [
        "The tested prototype covered the full journey, from checking a vaccination record to choosing and booking a vet.",
        "The project taught me to design for the decisions owners face before they book, especially when they’re worried about their pet.",
      ],
      preview: {
        src: petPreview,
        alt: "Three Pet Health App screens showing onboarding, the dashboard with pet profiles, and vet appointment booking.",
      },
    },
  },
  {
    slug: "launchpad",
    title: "Healthcare Workforce Platform",
    tags: "Marketplace Design | Mobile & Web | Interaction Design | HR Management",
    cover: "workforce-phone",
    coverAlt: "Healthcare workforce app showing available nursing shifts",
    icon: workforceIcon,
    caseStudy: {
      oneLineSummary:
        "A redesigned staffing platform helps nurses find shifts, managers fill them and HR teams approve timesheets.",
      snapshot: [
        {
          label: "Role",
          value: "Product Designer",
        },
        {
          label: "Timeline",
          value: "2022–2023",
        },
        {
          label: "Project type",
          value:
            "Healthcare staffing marketplace, mobile app and B2B SaaS",
        },
        {
          label: "My contribution",
          value:
            "Redesigned job search, scheduling and HR tools, from research and prototyping through to developer handoff.",
        },
      ],
      context: [
        "Staffing agents called nurses one by one to fill shifts. Nurses waited for suitable offers, while managers repeatedly created and reposted similar shifts.",
        "After each shift, HR teams still had to review timesheets and keep worker preferences up to date.",
      ],
      coreChallenge:
        "Give nurses, managers and HR teams the information they need to make quick decisions and cut repetitive work across all three workflows.",
      approachIntro:
        "I followed a shift from job search to scheduling to sign-off, looking for the points where each team lost time.",
      principles: [
        "Put key shift and timesheet details up front.",
        "Use templates, shorter forms and bulk actions to cut repeat work.",
        "Keep familiar patterns so existing users can adapt quickly.",
      ],
      insights: [
        {
          title: "Make shifts easier to compare",
          body:
            "Nurses had plenty of listings to browse. The details they needed to compare shifts were hard to scan.",
          decision:
            "I redesigned Find Work with clearer job cards, better filters and indicators that show how well a shift matches.",
          impact:
            "Nurses could narrow their search and decide which shifts to apply for faster.",
        },
        {
          title: "Reuse the details of repeat shifts",
          body:
            "Managers re-entered the same details when they created similar shifts or reposted jobs.",
          decision:
            "I cut unnecessary form fields and added templates and a quicker way to repost shifts.",
          impact:
            "Managers could set up recurring shifts with fewer steps.",
          diagram: {
            title: "Reusable scheduling",
            caption: "Templates and reposting patterns cut repeated shift setup work.",
            variant: "schedule",
          },
        },
        {
          title: "Make timesheets easier to review",
          body:
            "HR teams needed to check timesheets accurately while keeping track of worker preferences.",
          decision:
            "I redesigned timesheet review, bulk sign-off and worker preferences, with controls that change based on the task.",
          impact:
            "HR teams could check multiple timesheets and sign them off together.",
        },
      ],
      impact: [
        "From April 2023 to March 2024, monthly active talent grew 145% and shift applications rose 38%.",
        "The redesign gave the marketplace a connected workflow from job search to scheduling and sign-off.",
        "Nurses could find work on their own, and managers and HR teams had fewer steps to fill shifts and process timesheets.",
      ],
      preview: {
        src: workforcePreview,
        alt: "Three Healthcare Workforce Platform screens showing available nursing shifts, search filters, and shift details with a Start Application button.",
      },
    },
  },
  {
    slug: "energy-customer-portal",
    title: "Energy Customer Portal",
    tags: "User Research | Data Visualisation | Dashboard Design | MVP Scoping",
    cover: "energy-cover",
    coverAlt: "",
    icon: energyIcon,
    caseStudy: {
      oneLineSummary:
        "A customer portal helps households track changes in their energy use and find ways to lower their bills.",
      snapshot: [
        {
          label: "Role",
          value: "UX/UI Designer",
        },
        {
          label: "Timeline",
          value: "Aug 2022",
        },
        {
          label: "Project type",
          value: "Energy tech, customer portal and data visualisation",
        },
        {
          label: "My contribution",
          value:
            "I led user research and helped set the scope for the first release. I designed and tested flows, charts and interface prototypes.",
        },
      ],
      context: [
        "Customers wanted to lower their bills, but key usage and billing details were hard to find.",
        "Customers interested in lowering their carbon footprint also needed clearer information about renewable energy.",
      ],
      coreChallenge:
        "Help customers see what changed in their energy use, what it cost and where they could save.",
      approachIntro:
        "Our team used surveys and customer interviews to learn how households track energy use and make sense of their bills. We used affinity mapping to group recurring themes and empathy mapping to understand customers’ concerns and needs. Through user testing, we checked whether the portal helped customers find key information, compare their usage and identify ways to save.",
      principles: [
        "Make usage, bills and savings easy to scan.",
        "Pair comparisons with practical tips and plan recommendations.",
        "Show how energy habits change over time.",
      ],
      insights: [
        {
          title: "Put the key numbers up front",
          body:
            "Customers wanted to cut costs. In testing, they struggled to find and interpret their usage and billing data.",
          decision:
            "Our team designed a dashboard that brings bills, usage, savings and renewable energy details into one view.",
          impact:
            "Customers could see the information they came for at a glance.",
          diagram: {
            title: "Usage dashboard",
            caption: "Billing, usage, savings, and renewable signals are easier to scan.",
            variant: "dashboard",
          },
        },
        {
          title: "Show what changed between bills",
          body:
            "Interviews and tests showed that a single usage figure gave customers little sense of whether consumption was rising or falling.",
          decision:
            "Our team designed side-by-side comparisons for bills, seasons and custom date ranges.",
          impact:
            "Customers could spot trends in usage and relate them to changes in their bills.",
        },
        {
          title: "Give customers a next step",
          body:
            "Research pointed to practical ways to make the data useful, including plan advice, alerts and saving tips.",
          decision:
            "Our team prioritised showing customers their current plan, suggested plans, saving tips and relevant alerts.",
          impact:
            "Customers had a practical next step once they understood their usage.",
        },
        {
          title: "Keep the first release focused",
          body:
            "The first release needed to balance what customers valued with what our team could deliver.",
          decision:
            "Our team ranked features by user value and delivery effort. Billing, usage comparisons and quick account switching made the first-release scope.",
          impact:
            "Our team had a clear first-release scope, with features such as appliance tagging left for later.",
        },
      ],
      impact: [
        "The final design let customers see their usage and costs, compare periods and explore ways to save in one place.",
        "The research showed which comparisons and tips mattered most to customers.",
        "That evidence helped define a first release around the tasks customers came to the portal to complete.",
      ],
    },
  },
];

export function WorksGrid() {
  const studyTitle = useRef<HTMLHeadingElement>(null);

  return (
    <section id="work" className="portfolio-work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">Selected work</h2>
      <Dialog.Root<Work>>
        {({ payload: work }) => (
          <>
            <div className="work-grid">
              {WORKS.map((project) => (
                <article key={project.slug} className={`work-card ${styles.card}`}>
                  <div className={`work-cover work-cover-${project.slug} ${styles.cover}`}>
                    <Image
                      src={withBasePath(`/images/portfolio/${project.cover}.webp`)}
                      alt={project.coverAlt}
                      fill
                      sizes="(min-width: 1600px) 550px, (min-width: 701px) 35vw, 92vw"
                      className="work-cover-image"
                    />
                  </div>
                  <div className={`work-card-copy ${styles.copy}`}>
                    <h3>{project.title}</h3>
                    <p>{project.tags}</p>
                    <Dialog.Trigger
                      payload={project}
                      aria-label={`View case study: ${project.title}`}
                      className={`work-trigger ${styles.trigger}`}
                    >
                      View case study
                    </Dialog.Trigger>
                  </div>
                </article>
              ))}
            </div>
            <Dialog.Portal>
              <Dialog.Backdrop className="case-study-backdrop" />
              <Dialog.Popup className="case-study-popup" initialFocus={studyTitle}>
                {work ? (
                  <CaseStudyDialog key={work.slug} initialWork={work} titleRef={studyTitle} />
                ) : null}
              </Dialog.Popup>
            </Dialog.Portal>
          </>
        )}
      </Dialog.Root>
    </section>
  );
}

function CaseStudyDialog({
  initialWork,
  titleRef,
}: {
  initialWork: Work;
  titleRef: RefObject<HTMLHeadingElement | null>;
}) {
  const [work, setWork] = useState(initialWork);
  const [showToolbarTitle, setShowToolbarTitle] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const shouldFocusTitle = useRef(false);
  const index = WORKS.indexOf(work);
  const previous = WORKS[index - 1];
  const next = WORKS[index + 1];

  useEffect(() => {
    const scroll = scrollRef.current;
    if (!scroll) return;

    const mobile = window.matchMedia("(max-width: 700px)");
    let hideTimer: number | undefined;
    const showScrollbar = () => {
      if (!mobile.matches) return;
      scroll.setAttribute("data-scrolling", "");
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => scroll.removeAttribute("data-scrolling"), 180);
    };

    scroll.addEventListener("scroll", showScrollbar, { passive: true });
    return () => {
      scroll.removeEventListener("scroll", showScrollbar);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const title = titleRef.current;
    const scroll = scrollRef.current;
    if (!title || !scroll) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.rootBounds) {
        setShowToolbarTitle(!entry.isIntersecting && entry.boundingClientRect.bottom <= entry.rootBounds.top);
      }
    }, { root: scroll });

    observer.observe(title);
    return () => observer.disconnect();
  }, [work, titleRef]);

  useLayoutEffect(() => {
    if (shouldFocusTitle.current) {
      scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
      titleRef.current?.focus({ preventScroll: true });
      shouldFocusTitle.current = false;
    }
  }, [work, titleRef]);

  function switchTo(project: Work) {
    shouldFocusTitle.current = true;
    setShowToolbarTitle(false);
    setWork(project);
  }

  return (
    <div className={styles.dialogLayout}>
      <div className={styles.dialogToolbar}>
        {showToolbarTitle && (
          <p aria-hidden="true" className={styles.dialogToolbarTitle}>
            <Image src={work.icon} alt="" loading="eager" className={styles.toolbarIcon} />
            {work.title}
          </p>
        )}
        <Dialog.Close aria-label="Close case study" className="case-study-close">
          <XIcon className="size-5" />
        </Dialog.Close>
      </div>
      <div ref={scrollRef} className={`case-study-scroll ${styles.dialogScroll}`}>
        <div>
          <Image src={work.icon} alt="" loading="eager" className={styles.titleIcon} />
          <Dialog.Title ref={titleRef} tabIndex={-1} className="text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08] tracking-[-0.045em]">
            {work.title}
          </Dialog.Title>
          <Dialog.Description className="mt-5 text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed text-body">
            {work.caseStudy.oneLineSummary}
          </Dialog.Description>
          <CaseStudyContent caseStudy={work.caseStudy} />
          <nav aria-label="Previous and next case studies" className={styles.studyPagination}>
            {previous && (
              <button type="button" onClick={() => switchTo(previous)}>
                <span><ChevronLeftIcon aria-hidden="true" /> Previous</span>
                <strong>{previous.title}</strong>
              </button>
            )}
            {next && (
              <button type="button" className={styles.nextStudy} onClick={() => switchTo(next)}>
                <span>Next <ChevronRightIcon aria-hidden="true" /></span>
                <strong>{next.title}</strong>
              </button>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}

function CaseStudyContent({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <div className="mt-10 flex flex-col gap-16 border-t border-border pt-8 md:gap-20">
      <section>
        <p className="eyebrow mb-5">01 / Snapshot</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {caseStudy.snapshot.map((item) => (
            <div
              key={item.label}
              className="rounded-[16px] bg-[var(--bg-surface)] p-5"
            >
              <p className="eyebrow mb-2">{item.label}</p>
              <p className="text-[16px] leading-[1.55] text-[var(--text-strong)]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CaseStudySection eyebrow="02 / The Challenge">
        {caseStudy.context.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="rounded-[16px] bg-[var(--accent-soft)] p-6">
          <p className="eyebrow mb-3 text-accent">Design goal</p>
          <p className="text-[17px] leading-[1.65] text-[var(--text-strong)]">
            {caseStudy.coreChallenge}
          </p>
        </div>
      </CaseStudySection>

      <CaseStudySection eyebrow="03 / Approach">
        <p>{caseStudy.approachIntro}</p>
        <div className="grid gap-3">
          {caseStudy.principles.map((principle, index) => (
            <div
              key={principle}
              className="flex gap-4 rounded-[16px] bg-[var(--bg-surface)] p-5"
            >
              <span className="font-mono text-[13px] text-[var(--accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[17px] leading-[1.45] text-[var(--text-strong)]">
                {principle}
              </p>
            </div>
          ))}
        </div>
      </CaseStudySection>

      <section>
        <p className="eyebrow mb-5">04 / Design Decisions</p>
        <div className="grid gap-5">
          {caseStudy.insights.map((insight, index) => (
            <article
              key={insight.title}
              className="rounded-[18px] border border-border bg-surface p-6"
            >
              <p className="eyebrow mb-3">Insight {index + 1}</p>
              <h3 className="font-sans text-[26px] leading-[1.25] tracking-[-1px] text-[var(--text-heading)]">
                {insight.title}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-strong)]">
                {insight.body}
              </p>
              <div className="mt-5 grid gap-4">
                <div>
                  <p className="text-[16px] leading-[1.65] text-[var(--text-strong)]">
                    {insight.decision}
                  </p>
                </div>
                <div>
                  <p className="text-[16px] leading-[1.65] text-[var(--text-strong)]">
                    {insight.impact}
                  </p>
                </div>
              </div>
              {insight.diagram ? (
                <div className="mt-8 flex justify-center">
                  <ProductDiagram diagram={insight.diagram} />
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h3 className="eyebrow mb-5">05 / Outcomes</h3>
        <div className="grid gap-5 rounded-[20px] bg-[var(--highlight)] p-7">
          {caseStudy.impact.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[17px] leading-[1.65] text-[var(--text-strong)]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>
      {caseStudy.preview ? (
        <section>
          <h3 className="eyebrow mb-5">06 / Preview</h3>
          <Image
            src={caseStudy.preview.src}
            alt={caseStudy.preview.alt}
            loading="eager"
            className="h-auto w-full rounded-[14px]"
          />
        </section>
      ) : null}
    </div>
  );
}

function ProductDiagram({ diagram }: { diagram: HighlightDiagram }) {
  return (
    <aside aria-label={diagram.title} className="w-full overflow-hidden text-[var(--text-strong)]">
      <DiagramArtwork variant={diagram.variant} />
    </aside>
  );
}

function renderDiagramIcon(icon: DiagramIcon, className: string) {
  const props = { className, strokeWidth: 1.8 };

  switch (icon) {
    case "barChart":
      return <BarChart3Icon {...props} />;
    case "calendar":
      return <CalendarDaysIcon {...props} />;
    case "check":
      return <CheckCircle2Icon {...props} />;
    case "clipboard":
      return <ClipboardCheckIcon {...props} />;
    case "filter":
      return <FilterIcon {...props} />;
    case "heart":
      return <HeartPulseIcon {...props} />;
    case "lightbulb":
      return <LightbulbIcon {...props} />;
    case "paw":
      return <PawPrintIcon {...props} />;
    case "search":
      return <SearchIcon {...props} />;
    case "sliders":
      return <SlidersHorizontalIcon {...props} />;
    case "stethoscope":
      return <StethoscopeIcon {...props} />;
    case "workflow":
      return <WorkflowIcon {...props} />;
    case "zap":
      return <ZapIcon {...props} />;
    case "file":
    default:
      return <FileTextIcon {...props} />;
  }
}

function DiagramArtwork({ variant }: { variant: DiagramVariant }) {
  if (variant === "evidence") {
    return <EvidenceDiagram />;
  }

  if (variant === "rules") {
    return <RulesDiagram />;
  }

  if (variant === "integrations") {
    return <IntegrationsDiagram />;
  }

  if (variant === "matching") {
    return <Pipeline labels={["Filter", "Match", "Apply"]} icons={["filter", "search", "check"]} />;
  }

  if (variant === "schedule") {
    return (
      <div className="grid h-full min-h-[220px] grid-cols-3 gap-3">
        {["Mon", "Tue", "Wed"].map((day, index) => (
          <div key={day} className="rounded-[12px] bg-white/70 p-3">
            <p className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-body)]">
              {renderDiagramIcon("calendar", "size-3")}
              {day}
            </p>
            <div className={`mt-5 h-20 rounded-[8px] ${index === 1 ? "bg-[var(--accent)]" : "bg-[var(--highlight)]"}`} />
            <div className="mt-3 h-10 rounded-[8px] bg-[var(--bg-surface-2)]" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "operations") {
    return <Bars labels={["Review", "Sign-off", "Payroll"]} />;
  }

  if (variant === "records") {
    return (
      <div className="grid h-full min-h-[220px] grid-cols-[120px_1fr] gap-5">
        <div className="rounded-[14px] bg-[var(--accent-soft)] p-4 text-[var(--text-heading)]">
          <div className="mx-auto mt-3 flex size-14 items-center justify-center rounded-full bg-white">
            {renderDiagramIcon("paw", "size-7 text-[var(--accent)]")}
          </div>
          <div className="mt-7 h-2 rounded-full bg-[var(--color-input)]" />
          <div className="mt-3 h-2 w-2/3 rounded-full bg-[var(--color-border)]" />
        </div>
        <MiniStack labels={["Vaccines", "Symptoms", "Notes"]} icon="heart" />
      </div>
    );
  }

  if (variant === "comparison") {
    return <Comparison labels={["Clinic A", "Clinic B"]} />;
  }

  if (variant === "booking") {
    return <Pipeline labels={["Care", "Time", "Confirm"]} icons={["stethoscope", "calendar", "check"]} />;
  }

  if (variant === "dashboard") {
    return (
      <div className="grid h-full min-h-[220px] grid-cols-[1.1fr_0.9fr] gap-4">
        <div className="rounded-[12px] bg-white/70 p-4">
          <div className="flex h-28 items-center justify-center rounded-[10px] bg-[var(--highlight)]">
            {renderDiagramIcon("zap", "size-7 text-[var(--text-heading)]")}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <span className="h-8 rounded-[6px] bg-[var(--accent)]" />
            <span className="h-8 rounded-[6px] bg-[var(--bg-surface-2)]" />
            <span className="h-8 rounded-[6px] bg-[var(--bg-surface-2)]" />
          </div>
        </div>
        <Bars labels={["Use", "Cost", "Solar"]} compact />
      </div>
    );
  }

  if (variant === "timeline") {
    return <Comparison labels={["Last bill", "This bill"]} />;
  }

  return <Pipeline labels={["Insight", "Tip", "Action"]} icons={["barChart", "lightbulb", "check"]} />;
}

function MiniStack({
  labels,
  icon = "file",
  gold = false,
}: {
  labels: string[];
  icon?: DiagramIcon;
  gold?: boolean;
}) {
  return (
    <div className="grid gap-2">
      {labels.map((label, index) => (
        <div
          key={label}
          className={`flex items-center gap-3 rounded-[10px] px-4 py-3 text-[14px] inset-ring inset-ring-accent/40 sm:text-[18px] ${
            gold && index === 1
              ? "bg-[var(--accent-soft)] text-[var(--text-heading)]"
              : "bg-white/70 text-[var(--text-body)]"
          }`}
        >
          {renderDiagramIcon(icon, "size-4 shrink-0 text-[var(--accent)]")}
          {label}
        </div>
      ))}
    </div>
  );
}

function Connector() {
  return (
    <div className="h-px w-8 bg-[var(--color-input)] before:block before:size-2 before:-translate-y-[3px] before:translate-x-7 before:rotate-45 before:border-r before:border-t before:border-[var(--color-input)]" />
  );
}

function Pipeline({ labels, icons }: { labels: string[]; icons: DiagramIcon[] }) {
  return (
    <div className="flex items-center justify-between gap-2">
      {labels.map((label, index) => (
        <div key={label} className="flex flex-1 items-center gap-2">
          <div className="flex h-36 flex-1 flex-col justify-between rounded-[12px] bg-white/70 p-4">
            <span className="flex size-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              {renderDiagramIcon(icons[index] ?? "check", "size-5")}
            </span>
            <span className="text-[14px] text-[var(--text-body)]">{label}</span>
          </div>
          {index < labels.length - 1 ? <Connector /> : null}
        </div>
      ))}
    </div>
  );
}

function Bars({ labels, compact = false }: { labels: string[]; compact?: boolean }) {
  return (
    <div className="flex h-full items-end gap-3 rounded-[12px] bg-white/70 p-4">
      {labels.map((label, index) => (
        <div key={label} className="flex flex-1 flex-col items-center gap-2">
          <div
            className={`w-full rounded-t-[7px] ${index === 1 ? "bg-[var(--accent)]" : "bg-[var(--highlight)]"}`}
            style={{ height: compact ? `${54 + index * 18}px` : `${44 + index * 28}px` }}
          />
          <span className="text-[11px] text-[var(--text-body)]">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Comparison({ labels }: { labels: string[] }) {
  return (
    <div className="grid h-full min-h-[220px] grid-cols-2 gap-4">
      {labels.map((label, index) => (
        <div key={label} className="rounded-[12px] bg-white/70 p-4">
          <p className="flex items-center gap-2 text-[14px] text-[var(--text-body)]">
            {renderDiagramIcon("search", "size-4")}
            {label}
          </p>
          <div className="mt-6 h-2 rounded-full bg-[var(--bg-surface-2)]">
            <div
              className="h-full rounded-full bg-[var(--accent)]"
              style={{ width: index === 0 ? "58%" : "78%" }}
            />
          </div>
          <div className="mt-7 grid gap-3">
            <span className="h-12 rounded-[8px] bg-[var(--highlight)]" />
            <span className="h-12 rounded-[8px] bg-[var(--bg-surface-2)]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function CaseStudySection({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h3 className="eyebrow mb-4">{eyebrow}</h3>
      <div className="grid gap-5 text-[16px] leading-[1.7] text-[var(--text-body)]">
        {children}
      </div>
    </section>
  );
}
