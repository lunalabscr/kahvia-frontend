import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/image";
import { useLanguage } from "@/context/LanguageContext";
import type { SanityDocument } from "@sanity/client";

interface BlogCardProps {
  post: SanityDocument;
}

export default function BlogCard({ post }: BlogCardProps) {
  const { language, t } = useLanguage();

  return (
    <Link
      href={`/${language}/post/${post.slug.current}`}
      className="group block h-full"
    >
      <span className="relative block aspect-[1.36] overflow-hidden rounded-[32px] bg-dt-stone">
        {post.image && (
          <Image
            src={urlFor(post.image).width(900).height(660).url()}
            alt=""
            fill
            sizes="(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-600 motion-safe:group-hover:scale-[1.035]"
          />
        )}
      </span>
      <span className="mt-4 block text-[15px] text-dt-wine">
        {new Date(post.publishedAt).toLocaleDateString(language, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </span>
      <h2 className="mt-1.5 text-[clamp(20px,1.6vw,22px)] leading-[1.28] font-bold">
        {post.title}
      </h2>
      {post.excerpt && (
        <p className="mt-2 line-clamp-3 leading-normal">{post.excerpt}</p>
      )}
      <span className="text-link mt-2 text-dt-red">
        {t.home.blog.readMore}
        <ArrowRight size={18} aria-hidden />
      </span>
    </Link>
  );
}
