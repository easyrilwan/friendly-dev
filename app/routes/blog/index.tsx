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

  data.sort((a: PostMeta, b: PostMeta) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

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
