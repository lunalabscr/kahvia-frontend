import type { MetadataRoute } from "next";
import { client } from "@/sanity/client";

export const revalidate = 3600;

const POSTS_QUERY = `*[_type == "post" && defined(slug.current)]{slug, language, publishedAt}`;
const PRODUCTS_QUERY = `*[_type == "product" && defined(slug.current)]{slug, language}`;
const PRODUCERS_QUERY = `*[_type == "producer" && defined(slug.current)]{slug, language}`;
const EQUIPMENT_QUERY = `*[_type in ["equipment", "kit"] && defined(slug.current)]{_type, slug, language}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.cafedostazas.com";

  // Static routes for each language
  const staticRoutes = [
    {
      url: `${baseUrl}/en`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/es`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
  ];

  // Section routes that were previously missing from the sitemap
  const sectionRoutes = ["en", "es"].flatMap((lang) =>
    [
      { path: "market", priority: 0.9, frequency: "daily" as const },
      { path: "menu", priority: 0.8, frequency: "weekly" as const },
      { path: "producers", priority: 0.7, frequency: "weekly" as const },
      { path: "locations", priority: 0.7, frequency: "weekly" as const },
      { path: "blog", priority: 0.7, frequency: "daily" as const },
    ].map((section) => ({
      url: `${baseUrl}/${lang}/${section.path}`,
      lastModified: new Date(),
      changeFrequency: section.frequency,
      priority: section.priority,
    })),
  );

  // Fetch posts
  const posts =
    await client.fetch<
      { slug: { current: string }; language: string; publishedAt: string }[]
    >(POSTS_QUERY);
  const postRoutes = posts.map((post) => ({
    url: `${baseUrl}/${post.language}/post/${post.slug.current}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Fetch products
  const products =
    await client.fetch<{ slug: { current: string }; language: string }[]>(
      PRODUCTS_QUERY,
    );
  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/${product.language}/product/${product.slug.current}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Fetch producers
  const producers =
    await client.fetch<{ slug: { current: string }; language: string }[]>(
      PRODUCERS_QUERY,
    );
  const producerRoutes = producers.map((producer) => ({
    url: `${baseUrl}/${producer.language}/producer/${producer.slug.current}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Fetch accessories and kits; the path is the document type
  const equipment =
    await client.fetch<
      { _type: string; slug: { current: string }; language: string }[]
    >(EQUIPMENT_QUERY);
  const equipmentRoutes = equipment.map((item) => ({
    url: `${baseUrl}/${item.language}/${item._type}/${item.slug.current}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...sectionRoutes,
    ...postRoutes,
    ...productRoutes,
    ...producerRoutes,
    ...equipmentRoutes,
  ];
}
