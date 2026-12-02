import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import type { Route } from "./+types/index";
import Pagination from "~/components/Pagination";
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
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 2;

  const { posts } = loaderData;
  // console.log(posts);

  // Calculate Total Pages
  const totalPages = Math.ceil(posts.length / postsPerPage);

  // Get Current Pages Posts
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = posts.slice(indexOfFirst, indexOfLast);

  return (
    <div className="mx-auto mt-10 max-w-3xl rounded-lg bg-gray-900 p-6">
      <h2 className="mb-8 text-3xl font-bold text-white">📝 Blog</h2>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {currentPosts.map((post) => (
            <motion.div key={post.id}>
              <PostCard key={post.slug} post={post} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}
