import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import type { Route } from "./+types/index";
import Pagination from "~/components/Pagination";
import PostCard from "~/components/PostCard";
import PostFilter from "~/components/PostFilter";
import type { Post, StrapiPost, StrapiResponse } from "~/types";

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ posts: Post[] }> {
  // const url = new URL("/posts-meta.json", request.url);

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts?populate=image&sort=date:desc`,
    {
      signal: request.signal,
    },
  );

  if (!res.ok) throw new Error("Failed to fetch data");

  const json: StrapiResponse<StrapiPost> = await res.json();

  const posts: Post[] = json.data.map((item) => ({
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

  // const data: PostMeta[] = await res.json();

  // data.sort((a: PostMeta, b: PostMeta) => {
  //   return new Date(b.date).getTime() - new Date(a.date).getTime();
  // });

  return { posts };
}

export default function BlogPage({ loaderData }: Route.ComponentProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;

  const { posts } = loaderData;
  // console.log(posts);

  const filterPosts = posts.filter((post) => {
    const query = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query)
    );
  });

  // Calculate Total Pages
  const totalPages = Math.ceil(filterPosts.length / postsPerPage);

  // Get Current Pages Posts
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = filterPosts.slice(indexOfFirst, indexOfLast);

  return (
    <div className="mx-auto mt-10 max-w-3xl rounded-lg bg-gray-900 p-6">
      <h2 className="mb-8 text-3xl font-bold text-white">📝 Blog</h2>

      <PostFilter
        searchQuery={searchQuery}
        onSearchChange={(query) => {
          setSearchQuery(query);
          setCurrentPage(1);
        }}
      />

      <div className="space-y-8">
        {currentPosts.length === 0 ? (
          <p className="text-center text-gray-400">No Posts Found</p>
        ) : (
          <AnimatePresence mode="sync">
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
                <motion.div key={post.documentId}>
                  <PostCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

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
