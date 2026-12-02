import type { Route } from "./+types/index";
import PostCard from "~/components/PostCard";
import type { PostMeta } from "~/types";

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ posts: PostMeta[] }> {
  const url = new URL("/posts-meta.json", request.url);
  const res = await fetch(url.href);

  if (!res.ok) throw new Error("Failed to fetch data");

  const data: PostMeta[] = await res.json();

  return { posts: data };
}

export default function BlogPage({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;
  // console.log(posts);

  return (
    <div className="mx-auto mt-10 max-w-3xl rounded-lg bg-gray-900 p-6">
      <h2 className="mb-8 text-3xl font-bold text-white">📝 Blog</h2>

      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
