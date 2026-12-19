import Requests from "@/utils/Requests";

type BlogCard = {
  id: number;
  title: string;
  description: string;
  url: string;
  image: {
    data: {
      attributes: {
        url: string;
      };
    };
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function mediaUrl(value: unknown): string | undefined {
  if (!isRecord(value)) return undefined;
  if (typeof value.url === "string") return value.url;
  return mediaUrl(value.data) ?? mediaUrl(value.attributes);
}

function articlesUrl(): string {
  if (typeof window !== "undefined") return Requests.fetchArticles;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_BASE_URL is required to fetch articles.");
  }

  const upstreamPath = Requests.fetchArticles.replace(
    /^\/api\/strapi\//,
    "/api/",
  );
  return new URL(upstreamPath, baseUrl).toString();
}

const fetchBlogs = async (): Promise<BlogCard[]> => {
  const response = await fetch(articlesUrl());
  if (!response.ok) {
    throw new Error(`Articles API returned HTTP ${response.status}`);
  }

  const result: unknown = await response.json();
  if (!isRecord(result) || !Array.isArray(result.data)) {
    throw new Error("Articles API returned an invalid response.");
  }

  return result.data.map((value: unknown) => {
    if (
      !isRecord(value) ||
      typeof value.id !== "number" ||
      typeof value.title !== "string"
    ) {
      throw new Error("Articles API returned invalid article data.");
    }

    const url = mediaUrl(value.cover) ?? "/blogs/09C9701.jpg";

    return {
      id: value.id,
      title: value.title,
      description:
        (typeof value.description === "string" && value.description) ||
        (typeof value.excerpt === "string" && value.excerpt) ||
        "",
      url,
      image: { data: { attributes: { url } } },
    };
  });
};

export default fetchBlogs;
