import { Link } from "react-router";

import type { Post } from "~/types";

type LatestPostsProps = {
  posts: Post[];
  limit?: number;
};

export default function LatestPosts({ posts, limit = 3 }: LatestPostsProps) {
  // const sortedPosts = [...posts].sort((a: Post, b: Post) => {
  //   return new Date(b.date).getTime() - new Date(a.date).getTime();
  // });

  const latest = posts.slice(0, limit);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="mb-6 size-full text-left align-text-top text-2xl font-bold dark:text-white">
        Latest Posts
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="flex flex-col rounded-lg border border-gray-700 bg-gray-800 p-4 transition hover:shadow-md"
          >
            <h3 className="mb-1 text-lg font-semibold text-balance text-blue-400">
              {post.title}
            </h3>

            <p className="mb-3 text-sm text-pretty text-gray-300">
              {post.excerpt}
            </p>

            <span className="mt-auto block text-xs text-gray-400">
              {post.date
                ? new Date(post.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    weekday: "long",
                  })
                : "Date unavailable"}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
