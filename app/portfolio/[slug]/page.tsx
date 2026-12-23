import MDXContent from "@/components/blog/MDXContent";
import Header from "@/components/Header";
import { projectMdxComponents } from "@/components/project/mdxComponents";
import { getProject, getProjectSlugs } from "@/lib/projects";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getProject(slug);
  if (!entry) return {};
  return {
    title: entry.project.name,
    description: entry.project.description,
  };
}

const buttonClass =
  "inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-[17px] font-medium transition-colors duration-200";
const solidButton =
  "bg-mygreen-ink text-white hover:bg-myblack dark:bg-myred dark:hover:bg-white dark:hover:text-myblack";
const outlineButton =
  "border border-metal-400 text-myblack hover:border-mygreen-ink hover:text-mygreen-ink dark:text-white dark:hover:border-myred-ink dark:hover:text-myred-ink";
const backLinkClass =
  "inline-flex min-h-11 items-center gap-2 font-mono text-sm text-metal-500 transition-colors hover:text-mygreen-ink dark:text-metal-300 dark:hover:text-myred-ink";

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { slug } = await params;
  const entry = getProject(slug);
  if (!entry) notFound();

  const { project, next } = entry;

  const facts = [
    { label: "my role", value: project.role },
    { label: "built with", value: project.stack?.join(", ") },
    {
      label: "where it stands",
      value:
        project.standing ??
        (project.status === "shipped" ? "shipped" : "in progress"),
    },
  ].filter((fact) => fact.value);

  return (
    <>
      <Header key={slug} secretTitle={`/${project.name}`} />
      <main className="overflow-x-clip">
        <div className="mx-auto max-w-[1168px] px-4 pb-16 pt-6 md:px-6 md:pt-8">
          <Link href="/portfolio" className={`${backLinkClass} mb-6 md:mb-10`}>
            <span aria-hidden>←</span> back to /portfolio
          </Link>

          <p className="max-w-[1000px] text-balance text-[40px] font-black leading-[1.06] tracking-tight text-myblack sm:text-6xl lg:text-[82px] dark:text-white">
            {project.headline ?? project.name}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-12 gap-y-6 md:mt-8">
            <p className="max-w-[620px] text-lg leading-[1.5] text-metal-700 md:text-[21px] dark:text-metal-200">
              {project.description}
            </p>
            {(project.demo || project.github) && (
              <div className="flex flex-wrap gap-3">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClass} ${solidButton}`}
                  >
                    visit {new URL(project.demo).hostname.replace(/^www\./, "")}
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClass} ${project.demo ? outlineButton : solidButton}`}
                  >
                    <FaGithub size={18} aria-hidden />
                    read the source
                  </a>
                )}
              </div>
            )}
          </div>

          <dl className="mt-10 grid gap-x-12 gap-y-6 border-t border-dashed border-mygreen/50 pt-7 md:mt-12 md:grid-cols-3 dark:border-myred">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[15px] text-metal-500 dark:text-metal-300">{fact.label}</dt>
                <dd className="text-[17px] font-medium leading-[1.6] text-myblack dark:text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <article className="mt-2 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-x-16">
            <MDXContent code={project.code} components={projectMdxComponents} />
          </article>

          {next && (
            <nav aria-label="more projects" className="mt-16 md:mt-24">
              <Link
                href={`/portfolio/${next.slug}`}
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-dashed border-mygreen/50 pt-8 text-myblack transition-colors hover:text-mygreen-ink dark:border-myred dark:text-white dark:hover:text-myred-ink"
              >
                <span className="text-[17px] text-metal-500 dark:text-metal-300">next project</span>
                <span className="font-medownhere text-6xl leading-[1.1] md:text-[80px]">
                  {next.name} <span aria-hidden>→</span>
                </span>
              </Link>
              <Link href="/portfolio" className={`${backLinkClass} mt-6`}>
                <span aria-hidden>←</span> all projects
              </Link>
            </nav>
          )}
        </div>
      </main>
    </>
  );
};

export default ProjectPage;
