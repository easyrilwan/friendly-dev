export type Project = {
  id: number;
  documentId: string;
  title: string;
  description: string;
  image: string;
  url: string;
  date: string | null;
  category: string;
  featured: boolean;
};

export type PostMeta = {
  id: number;
  documentId: string;
  slug: string;
  body: string;
  title: string;
  excerpt: string;
  date: string | null;
  image: string;
};

export type StrapiResponse<T> = {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
};

export type StrapiProject = {
  id: number;
  documentId: string;
  title: string;
  description: string;
  image?: {
    url: string;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
  };
  url: string;
  date: string | null;
  category: string;
  featured: boolean;
};

export type StrapiPost = {
  id: number;
  documentId: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  date: string | null;
  image?: {
    url: string;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
  };
};
