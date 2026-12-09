import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";

import type { Route } from "./+types/details";
import type { Project, StrapiProject, StrapiResponse } from "~/types";

export async function loader({
  request,
  params,
}: Route.LoaderArgs): Promise<Project> {
  const { id } = params;

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/projects?filters[documentId][$eq]=${id}&populate=*`,
    { signal: request.signal },
  );

  if (!res.ok) throw new Response("Project Not Found", { status: 404 });

  const json: StrapiResponse<StrapiProject> = await res.json();

  const item = json.data[0];

  const project: Project = {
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
  };
  // console.log(project);

  return project;
}

export default function ProjectDetailsPage({
  loaderData,
}: Route.ComponentProps) {
  const project = loaderData;

  return (
    <>
      <Link
        to="/projects"
        className="mb-6 flex items-center text-blue-400 transition hover:text-blue-500"
      >
        <FaArrowLeft className="mr-2" /> Back To Projects
      </Link>

      <div className="grid items-start gap-8 md:grid-cols-2">
        <div>
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full rounded-lg shadow-md"
          />
        </div>

        <div>
          <h1 className="mb-4 text-3xl font-bold text-blue-400">
            {project.title}
          </h1>

          <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">
            {project.date
              ? new Date(project.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  weekday: "long",
                })
              : "Date unavailable"}{" "}
            • {project.category}
          </p>
          {/* This uses the browser's default locale and formatting preferences. */}
          {/* <p className="mb-4 text-sm text-gray-300">
            {new Date(project.date).toLocaleDateString()} • {project.category}
          </p> */}

          <p className="mb-6 text-gray-800 dark:text-gray-200">
            {project.description}
          </p>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded bg-blue-600 px-6 py-2 text-white transition hover:bg-blue-700"
          >
            View Live Site →
          </a>
        </div>
      </div>
    </>
  );
}
