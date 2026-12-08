import { Suspense } from "react";
import { useParams } from "react-router";
import Container from "../components/Container";
import ProjectBody from "./components/project-detail/ProjectBody";
import ProjectHeader from "./components/project-detail/ProjectHeader";
import ProjectMeta from "./components/project-detail/ProjectMeta";
import ProjectPager from "./components/project-detail/ProjectPager";
import ZoomableImage from "../components/ZoomableImage";
import { getProjectContent } from "./data/projectContents";
import { getProjectBySlug } from "./data/projects";
import NotFoundPage from "./NotFoundPage";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage message="존재하지 않는 프로젝트입니다." />;
  }

  const Content = getProjectContent(project.slug);

  return (
    <main className="pt-header">
      <Container className="py-16 sm:py-20">
        <div className="max-w-3xl">
          <ProjectHeader project={project} />
        </div>

        {project.thumbnail && (
          <ZoomableImage
            src={project.thumbnail}
            alt={project.title}
            className="mt-10 aspect-video w-full max-w-3xl rounded-xl border border-border object-cover object-top"
          />
        )}

        <div className="mt-10 max-w-3xl">
          <ProjectMeta project={project} />
        </div>

        <div className="mt-16">
          {Content ? (
            <Suspense fallback={<BodySkeleton />}>
              <ProjectBody key={project.slug} Content={Content} />
            </Suspense>
          ) : (
            <p className="text-fg-muted">상세 내용을 준비 중입니다.</p>
          )}
        </div>

        <div className="mt-24">
          <ProjectPager slug={project.slug} />
        </div>
      </Container>
    </main>
  );
}

function BodySkeleton() {
  return (
    <div className="max-w-3xl animate-pulse space-y-4" aria-hidden>
      <div className="h-7 w-1/3 rounded bg-surface" />
      <div className="h-4 rounded bg-surface" />
      <div className="h-4 w-5/6 rounded bg-surface" />
      <div className="h-4 w-2/3 rounded bg-surface" />
    </div>
  );
}
