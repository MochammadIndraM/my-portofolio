import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { projects, type Project } from '@/content/projects';
import { ScreenImage } from '@/components/mockups/ScreenImage';
import { CaseMeta, CaseResults, CaseScreens } from '@/components/case/CaseParts';
import { BackToWork, TrackCaseStudy } from '@/components/case/CaseClient';
import { ArrowRightIcon } from '@/components/ui/icons';
import { SiteFooter } from '@/components/home/Contact';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const find = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const project = find(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: 'article',
      url: `/work/${project.slug}`,
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const project = find(slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/case-studies/${project.slug}.mdx`);
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <div className="case-nav-backdrop" aria-hidden="true" />
      <main id="main" className="case">
        <TrackCaseStudy slug={project.slug} />
        <div className="case-wrap">
          <BackToWork />
          <header className="case-hero">
            <div className="case-hero-copy">
              <p className="eyebrow">{`// Case study · ${project.year}`}</p>
              <h1 className="case-title">{project.title}</h1>
              <p className="case-lede">{project.summary}</p>
            </div>
            <div className={`case-visual case-visual-${project.tint}`}>
              <ViewTransition name="case-hero">
                <span className="case-visual-card">
                  <span className="card-screen">
                    <ScreenImage
                      id={project.screens[0].id}
                      alt={`${project.name}: ${project.screens[0].caption} (mockup with sample data)`}
                      sizes="300px"
                      eager
                    />
                  </span>
                </span>
              </ViewTransition>
            </div>
          </header>

          <div className="case-body">
            <Content
              components={{
                Meta: () => <CaseMeta project={project} />,
                Results: () => <CaseResults project={project} />,
                Screens: () => <CaseScreens project={project} />,
              }}
            />
          </div>

          <nav className="case-next" aria-label="More case studies">
            <BackToWork className="case-back case-back-bottom" />
            <Link href={`/work/${next.slug}`} className="case-next-link">
              <span className="eyebrow">Next case study</span>
              <span className="case-next-title">
                {next.title} <ArrowRightIcon width={22} height={22} />
              </span>
            </Link>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
