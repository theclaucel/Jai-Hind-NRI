import React from "react";
import { ChevronRight } from "lucide-react";
import { m } from "motion/react";
import Icon from "./Icon";
import Photo from "./Photo";

interface Crumb {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  description?: string;
  crumbs: Crumb[];
  eyebrow?: string;
  iconName?: string;
  image?: string;
}

// Dark banner at the top of inner pages: keeps the transparent navbar readable and names the page
export default function PageBanner({ title, description, crumbs, eyebrow = "Jai Hind NRI Properties", iconName, image }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-16 pt-40 md:pb-24 md:pt-48">
      {/* A building photo on the right, fading into the navy on the left, where the words are */}
      <div className="absolute inset-y-0 right-0 w-full [mask-image:linear-gradient(to_right,transparent,black_45%)] md:w-1/2">
        <Photo
          src={image ?? "images/banner/building"}
          widths={[800, 1600]}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-[50%_35%]"
        />
      </div>
      <div className="absolute inset-0 bg-navy-950/55 md:bg-navy-950/20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-transparent md:via-navy-950/60"></div>
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-950/70 to-transparent"></div>

      <m.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 mx-auto max-w-7xl px-6 text-left md:px-12"
      >
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-white/60"
        >
          {crumbs.map((crumb, index) => (
            <React.Fragment key={crumb.label}>
              {index > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0" />}
              {index === crumbs.length - 1 ? (
                <span className="text-gold-300" aria-current="page">{crumb.label}</span>
              ) : crumb.href ? (
                <a href={crumb.href} className="transition-colors hover:text-white">{crumb.label}</a>
              ) : (
                <span>{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex items-start gap-5 md:gap-6">
          {iconName && (
            <div className="hidden shrink-0 rounded-2xl bg-gold-500 p-4 text-navy-950 shadow-lg sm:block">
              <Icon name={iconName} size={30} />
            </div>
          )}
          <div>
            <span className="eyebrow eyebrow-dark">{eyebrow}</span>
            <h1 className="font-heading mt-4 text-4xl font-bold leading-tight tracking-tight text-balance text-white md:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
                {description}
              </p>
            )}
          </div>
        </div>
      </m.div>
    </section>
  );
}
