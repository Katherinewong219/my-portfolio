import Image from "next/image";
import { ArrowDownIcon } from "lucide-react";
import { withBasePath } from "@/lib/site-path";

// Original icon outlines from the case study illustrations.
const icons = {
  scale: {
    viewBox: "22.5 24 30 30",
    path: "M37.9701 29.3365V49.7946M45.9261 35.0193L49.3358 44.1118C48.3521 44.8496 47.1557 45.2484 45.9261 45.2484C44.6965 45.2484 43.5001 44.8496 42.5164 44.1118L45.9261 35.0193ZM45.9261 35.0193V33.8827M27.7411 33.8827H28.8776C32.0491 33.8827 35.1718 33.1021 37.9701 31.6096C40.7685 33.1021 43.8912 33.8827 47.0627 33.8827H48.1992M30.0142 35.0193L33.4239 44.1118C32.4402 44.8496 31.2438 45.2484 30.0142 45.2484C28.7846 45.2484 27.5882 44.8496 26.6045 44.1118L30.0142 35.0193ZM30.0142 35.0193V33.8827M32.2873 49.7946H43.653",
  },
  riskSearch: {
    viewBox: "545.5 69.5 22 22",
    path: "M564.716 88.6844L561.041 85.0099M556.17 76.7207V80.1389M556.17 83.5571H556.179M563.007 80.1389C563.007 83.9146 559.946 86.9753 556.17 86.9753C552.395 86.9753 549.334 83.9146 549.334 80.1389C549.334 76.3633 552.395 73.3025 556.17 73.3025C559.946 73.3025 563.007 76.3633 563.007 80.1389Z",
  },
  reasoning: {
    viewBox: "22.5 126.5 30 30",
    path: "M33.4235 141.856H33.4349M37.9698 141.856H37.9812M42.516 141.856H42.5274M27.7316 146.791C27.8987 147.213 27.9359 147.675 27.8385 148.118L26.628 151.857C26.589 152.047 26.5991 152.243 26.6573 152.428C26.7155 152.612 26.8199 152.779 26.9606 152.912C27.1014 153.045 27.2737 153.14 27.4613 153.187C27.649 153.235 27.8457 153.234 28.0328 153.184L31.9119 152.05C32.3298 151.967 32.7626 152.004 33.161 152.155C35.588 153.288 38.3373 153.528 40.9239 152.832C43.5105 152.136 45.7681 150.548 47.2984 148.35C48.8287 146.152 49.5333 143.483 49.288 140.816C49.0427 138.149 47.8632 135.654 45.9576 133.771C44.052 131.889 41.5428 130.74 38.8727 130.527C36.2025 130.314 33.543 131.051 31.3634 132.608C29.1839 134.166 27.6242 136.442 26.9598 139.037C26.2953 141.632 26.5686 144.378 27.7316 146.791Z",
  },
  action: {
    viewBox: "22.5 228.5 30 30",
    path: "M35.697 233.918H33.4239M41.3878 236.2L45.9193 240.731M47.0627 247.557V252.103M49.3358 249.83H44.7895M28.8776 236.191V240.737M31.1507 238.464H26.6045M34.5604 232.781V235.055M48.397 238.252C48.9702 237.645 49.2844 236.839 49.2728 236.005C49.2611 235.171 48.9245 234.374 48.3346 233.784C47.7447 233.194 46.9478 232.857 46.1135 232.845C45.2792 232.833 44.4731 233.147 43.8666 233.72L28.698 248.892C28.4342 249.155 28.239 249.479 28.1298 249.836L26.6284 254.782C26.599 254.88 26.5968 254.985 26.6219 255.084C26.6471 255.184 26.6987 255.274 26.7713 255.347C26.8439 255.419 26.9348 255.471 27.0343 255.496C27.1338 255.521 27.2382 255.518 27.3364 255.489L32.2839 253.989C32.6398 253.88 32.9638 253.686 33.2273 253.424L48.397 238.252Z",
  },
  brief: {
    viewBox: "29.5 141 17 17",
    path: "M38.3725 146.046V155.074M38.3725 155.074C38.1097 154.724 37.7689 154.439 37.3771 154.244C36.9853 154.048 36.5533 153.946 36.1153 153.946H33.8575C33.5583 153.946 33.2714 153.827 33.0599 153.615C32.8483 153.403 32.7295 153.116 32.7295 152.817V146.046C32.7295 145.746 32.8484 145.459 33.0601 145.247C33.2717 145.036 33.5588 144.917 33.8581 144.917H36.1153C36.5533 144.917 36.9853 145.019 37.3771 145.215C37.7689 145.411 38.1097 145.695 38.3725 146.046C38.6354 145.695 38.9763 145.411 39.368 145.215C39.7598 145.02 40.1917 144.918 40.6297 144.918L42.8874 144.917C43.1867 144.917 43.4736 145.036 43.6851 145.248C43.8966 145.459 44.0155 145.746 44.0155 146.046V152.817C44.0155 153.116 43.8966 153.403 43.6851 153.615C43.4736 153.827 43.1867 153.946 42.8874 153.946H40.6297C40.1917 153.946 39.7596 154.048 39.3679 154.244C38.9761 154.439 38.6353 154.724 38.3725 155.074Z",
  },
  audience: {
    viewBox: "171.5 141 17 17",
    path: "M183.961 155.074C183.961 153.877 183.486 152.729 182.639 151.882C181.793 151.036 180.644 150.56 179.447 150.56M179.447 150.56C178.25 150.56 177.101 151.036 176.255 151.882C175.408 152.729 174.933 153.877 174.933 155.074M179.447 150.56C181.005 150.56 182.269 149.297 182.269 147.738C182.269 146.18 181.005 144.917 179.447 144.917C177.889 144.917 176.626 146.18 176.626 147.738C176.626 149.297 177.889 150.56 179.447 150.56ZM186.219 154.51C186.219 152.608 185.09 150.842 183.961 149.996C184.332 149.717 184.629 149.352 184.825 148.932C185.021 148.511 185.111 148.049 185.085 147.586C185.06 147.123 184.922 146.673 184.681 146.276C184.441 145.88 184.106 145.549 183.707 145.312",
  },
  region: {
    viewBox: "313 140.5 18 18",
    path: "M327.293 148.867C327.293 151.685 324.168 154.619 323.118 155.525C323.02 155.599 322.901 155.638 322.779 155.638C322.657 155.638 322.538 155.599 322.44 155.525C321.39 154.619 318.265 151.685 318.265 148.867C318.265 147.67 318.74 146.521 319.587 145.675C320.433 144.828 321.582 144.353 322.779 144.353C323.976 144.353 325.125 144.828 325.971 145.675C326.818 146.521 327.293 147.67 327.293 148.867ZM324.472 148.867C324.472 149.802 323.714 150.56 322.779 150.56C321.844 150.56 321.086 149.802 321.086 148.867C321.086 147.932 321.844 147.174 322.779 147.174C323.714 147.174 324.472 147.932 324.472 148.867Z",
  },
  shield: {
    viewBox: "173 136.5 21 21",
    path: "M181.547 147.712L183.006 149.17L185.922 146.254M189.568 148.441C189.568 152.087 187.016 153.91 183.983 154.967C183.824 155.021 183.651 155.018 183.494 154.96C180.453 153.91 177.901 152.087 177.901 148.441V143.337C177.901 143.143 177.978 142.958 178.115 142.821C178.252 142.685 178.437 142.608 178.631 142.608C180.089 142.608 181.912 141.733 183.181 140.624C183.335 140.492 183.532 140.42 183.735 140.42C183.938 140.42 184.134 140.492 184.289 140.624C185.565 141.74 187.381 142.608 188.839 142.608C189.032 142.608 189.218 142.685 189.354 142.821C189.491 142.958 189.568 143.143 189.568 143.337V148.441Z",
  },
} as const;

function ComplianceIcon({ name, className }: { name: keyof typeof icons; className: string }) {
  const { viewBox, path } = icons[name];

  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

const evidenceSteps = [
  { icon: "scale", label: "Compliance rules" },
  { icon: "reasoning", label: "Reasoning" },
  { icon: "action", label: "Action" },
] as const;

export function EvidenceDiagram() {
  return (
    <div className="grid items-center gap-3 sm:grid-cols-[1fr_48px_1fr] sm:gap-0">
      <ul className="grid gap-2">
        {evidenceSteps.map(({ icon, label }) => (
          <li key={icon} className="flex min-h-14 items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2 text-sm">
            <ComplianceIcon name={icon} className="size-6 shrink-0 text-accent" />
            {label}
          </li>
        ))}
      </ul>
      <ArrowDownIcon aria-hidden="true" className="mx-auto size-5 text-accent sm:hidden" />
      <svg
        aria-hidden="true"
        viewBox="0 0 48 184"
        className="hidden w-12 text-accent/45 sm:block"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      >
        <path d="M0 28h7a11 11 0 0 1 11 11v36a17 17 0 0 0 17 17h12M0 92h47M0 156h7a11 11 0 0 0 11-11v-36a17 17 0 0 1 17-17m6-6 6 6-6 6" />
      </svg>
      <div className="grid gap-4 rounded-xl border border-accent/35 bg-accent-soft p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-heading">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface text-accent">
            <ComplianceIcon name="riskSearch" className="size-5" />
          </span>
          Risk issue
        </div>
        <div aria-hidden="true" className="grid gap-2">
          <div className="h-3 rounded-full bg-accent/30" />
          <div className="h-3 rounded-full bg-surface" />
          <div className="h-3 rounded-full bg-surface" />
        </div>
      </div>
    </div>
  );
}

const ruleContext = [
  { icon: "brief", label: "Brief" },
  { icon: "audience", label: "Audience" },
  { icon: "region", label: "Region" },
] as const;

export function RulesDiagram() {
  return (
    <ul className="mx-auto grid max-w-[500px] gap-3 text-sm">
      <li className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
        <ComplianceIcon name="scale" className="size-5 text-accent" />
        Rule A
      </li>
      <li className="grid gap-3 rounded-xl border border-accent/35 bg-surface p-4">
        <div className="flex items-center gap-3 font-medium text-heading">
          <ComplianceIcon name="scale" className="size-5 text-accent" />
          Rule B
        </div>
        <ul className="grid gap-2 sm:grid-cols-3">
          {ruleContext.map(({ icon, label }) => (
            <li key={icon} className="flex min-w-0 items-center gap-1.5 rounded-lg bg-accent-soft px-2.5 py-2.5">
              <ComplianceIcon name={icon} className="size-4 shrink-0 text-accent" />
              {label}
            </li>
          ))}
        </ul>
      </li>
      <li className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
        <ComplianceIcon name="scale" className="size-5 text-accent" />
        Rule C
      </li>
    </ul>
  );
}

const integrationLogos = [
  { file: "monday", name: "monday.com", width: 200, height: 38 },
  { file: "google-docs", name: "Google Docs", width: 324, height: 65 },
  { file: "notion", name: "Notion", width: 251, height: 88 },
  { file: "adobe", name: "Adobe", width: 237, height: 60 },
  { file: "word", name: "Microsoft Word", width: 106, height: 109 },
  { file: "figma", name: "Figma", width: 239, height: 67 },
] as const;

function LogoRow({ logos }: { logos: ReadonlyArray<(typeof integrationLogos)[number]> }) {
  return (
    <ul className="grid grid-cols-3 items-center gap-2 sm:gap-5">
      {logos.map(({ file, name, width, height }) => (
        <li key={file} className="flex h-14 min-w-0 items-center justify-center rounded-xl border border-border bg-surface p-2.5 sm:h-16">
          <Image
            src={withBasePath(`/images/portfolio/compliance-integrations/${file}.webp`)}
            alt={name}
            width={width}
            height={height}
            className="h-auto max-h-8 w-auto max-w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

export function IntegrationsDiagram() {
  return (
    <div className="mx-auto grid max-w-[500px] gap-4">
      <LogoRow logos={integrationLogos.slice(0, 3)} />
      <div className="mx-auto flex max-w-full items-center gap-2 rounded-full bg-accent-soft px-4 py-2.5 text-sm font-medium text-heading">
        <ComplianceIcon name="shield" className="size-5 shrink-0 text-accent" />
        Review regulated content
      </div>
      <LogoRow logos={integrationLogos.slice(3)} />
    </div>
  );
}
