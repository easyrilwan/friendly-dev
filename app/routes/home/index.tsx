import type { Route } from "./+types/index";
import AboutPreview from "~/components/AboutPreview";
import FeaturedProjects from "~/components/FeaturedProjects";
import LatestPosts from "~/components/LatestPosts";
import type { PostMeta, Project } from "~/types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Friendly Dev Portfolio | Welcome" },
    { name: "description", content: "Web design and development projects" },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; posts: PostMeta[] }> {
  const url = new URL(request.url);

  const [projectRes, postRes] = await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/projects`),
    fetch(new URL("/posts-meta.json", url)),
  ]);

  if (!projectRes.ok || !postRes.ok)
    throw new Error("Failed to fetch projects or posts");

  const [projects, posts] = await Promise.all([
    projectRes.json(),
    postRes.json(),
  ]);

  // console.log(projects, posts);

  return { projects, posts };

  // const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
  // const data: Project[] = await res.json();
  // return { projects: data };
}

export default function HomePage({ loaderData }: Route.ComponentProps) {
  const { projects, posts } = loaderData;
  // console.log(projects);

  return (
    <>
      <FeaturedProjects projects={projects} count={2} />

      <AboutPreview />

      <LatestPosts posts={posts} />
    </>
  );
}
