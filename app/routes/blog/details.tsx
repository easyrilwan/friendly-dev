import type { Route } from "./+types/details";
import type { PostMeta } from "~/types";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { slug } = params;
  // console.log(slug);

  const url = new URL("/posts-meta.json", request.url);
  // console.log(url.href);

  const res = await fetch(url.href);

  if (!res.ok) throw new Error("Failed to fetch data");

  const index: PostMeta[] = await res.json();
  // console.log(index);

  const postMeta = index.find((post: PostMeta) => post.slug === slug);
  console.log(postMeta);

  if (!postMeta) throw new Response("Not Found", { status: 404 });

  // Dynamically Import Raw Markdown
  const markdown = await import(`../../posts/${slug}.md?raw`);
  console.log(markdown.default);

  return { postMeta, markdown: markdown.default };
}

type BlogPostDetailsPageProps = {
  loaderData: {
    postMeta: PostMeta;
    markdown: string;
  };
};

export default function BlogPostDetailsPage({
  loaderData,
}: BlogPostDetailsPageProps) {
  const { postMeta, markdown } = loaderData;
  // console.log("Post Meta:", postMeta, "MarkDown:", markdown);

  return <div>Blog</div>;
}
