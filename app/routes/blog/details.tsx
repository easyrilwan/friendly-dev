import Markdown from "react-markdown";
import { Link } from "react-router";

import type { Route } from "./+types/details";
import type { PostMeta } from "~/types";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { slug } = params;
  // console.log(slug);

  const url = new URL("/posts-meta.json", request.url);
  // console.log(url.href);

  const res = await fetch(url.href, { signal: request.signal });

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
  // console.log(postMeta, markdown);

  return (
    <div className="mx-auto max-w-3xl rounded-lg bg-gray-900 px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold text-blue-400">
        {postMeta.title}{" "}
      </h1>

      <p className="mb-6 text-sm text-gray-400">
        {postMeta.date
          ? new Date(postMeta.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : "Date unavailable"}
      </p>

      <div className="prose prose-invert mb-12 max-w-none text-white">
        <Markdown>{markdown}</Markdown>
      </div>

      <Link
        to="/blog"
        className="inline-block rounded-lg bg-blue-600 px-6 py-2 text-white transition hover:bg-blue-700"
      >
        ← Back to Posts
      </Link>
    </div>
  );
}
