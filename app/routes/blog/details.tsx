import Markdown from "react-markdown";
import { Link } from "react-router";

import type { Route } from "./+types/details";
import type { Post, StrapiPost, StrapiResponse } from "~/types";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { slug } = params;
  // console.log(slug);

  // const url = new URL("/posts-meta.json", request.url);
  // console.log(url.href);

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts?filters[slug][$eq]=${slug}&populate=image`,
    { signal: request.signal },
  );

  if (!res.ok) throw new Error("Failed to fetch data");

  const json: StrapiResponse<StrapiPost> = await res.json();

  if (!json.data.length) throw new Response("Not Found", { status: 404 });

  const item = json.data[0];

  const post: Post = {
    id: item.id,
    documentId: item.documentId,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    body: item.body,
    date: item.date,
    image: item.image?.url
       ? `${item?.image.url}`
      // ? `${import.meta.env.VITE_STRAPI_URL}${item?.image.url}`
      : "/images/no-image.png",
  };

  // const index: PostMeta[] = await res.json();
  // console.log(index);

  // const postMeta = index.find((post: PostMeta) => post.slug === slug);
  // console.log(postMeta);

  // Dynamically Import Raw Markdown
  // const markdown = await import(`../../posts/${slug}.md?raw`);
  // console.log(markdown.default);

  return { post };
}

type BlogPostDetailsPageProps = {
  loaderData: {
    post: Post;
  };
};

export default function BlogPostDetailsPage({
  loaderData,
}: BlogPostDetailsPageProps) {
  const { post } = loaderData;
  // console.log(postMeta, markdown);

  return (
    <div className="mx-auto max-w-3xl rounded-lg bg-gray-900 px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold text-pretty text-blue-400">
        {post.title}
      </h1>

      <p className="mb-6 text-sm text-gray-400">
        {post.date
          ? new Date(post.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              weekday: "long",
            })
          : "Date unavailable"}
      </p>

      <img
        src={post.image}
        alt={post.title}
        loading="lazy"
        className="mb-4 h-64 w-full object-cover"
      />

      <div className="mb-12 max-w-none text-pretty text-white">
        <Markdown>{post.body}</Markdown>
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
