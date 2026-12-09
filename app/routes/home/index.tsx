import type { Route } from "./+types/index";
import AboutPreview from "~/components/AboutPreview";
import FeaturedProjects from "~/components/FeaturedProjects";
import LatestPosts from "~/components/LatestPosts";

import type {
  Post,
  Project,
  StrapiPost,
  StrapiProject,
  StrapiResponse,
} from "~/types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Friendly Dev Portfolio | Welcome" },
    { name: "description", content: "Web design and development projects" },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; posts: Post[] }> {
  const url = new URL(request.url);

  const [projectRes, postRes] = await Promise.all([
    fetch(
      `${import.meta.env.VITE_API_URL}/projects?filters[featured][$eq]=true&populate=*`,
      {
        signal: request.signal,
      },
    ),
    fetch(
      `${import.meta.env.VITE_API_URL}/posts?sort[0]=date:desc&populate=image`,
      {
        signal: request.signal,
      },
    ),
  ]);

  if (!projectRes.ok || !postRes.ok)
    throw new Error("Failed to fetch projects or posts");

  const projectJson: StrapiResponse<StrapiProject> = await projectRes.json();
  const postJson: StrapiResponse<StrapiPost> = await postRes.json();

  // const [projects, posts] = await Promise.all([
  //   projectRes.json(),
  //   postRes.json(),
  // ]);

  const projects = projectJson.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    image: item.image?.url
      ? `${item?.image.url}`
      : // ? `${import.meta.env.VITE_STRAPI_URL}${item?.image.url}`
        "/images/no-image.png",
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
  }));

  const posts = postJson.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    body: item.body,
    date: item.date,
    image: item.image?.url
      ? `${item?.image.url}`
      : // ? `${import.meta.env.VITE_STRAPI_URL}${item?.image.url}`
        "/images/no-image.png",
  }));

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
