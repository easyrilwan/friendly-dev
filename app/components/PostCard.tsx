import { Link } from "react-router";

import type { Post } from "~/types";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="mb-4 rounded-lg bg-gray-800 p-6 shadow">
      <h3 className="text-2xl font-semibold text-blue-400">{post.title}</h3>

      <p className="mb-3 text-sm text-gray-400">
        {post.date
          ? new Date(post.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              weekday: "long",
            })
          : "Date unavailable"}
      </p>

      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="mb-4 h-48 w-full rounded object-cover"
        />
      )}

      <p className="mb-4 text-gray-300">{post.excerpt}</p>

      <Link
        to={`/blog/${post.slug}`}
        className="text-sm text-blue-300 hover:underline"
      >
        Read More →
      </Link>
    </article>
  );
}
