import Link from "next/link";
import { ArrowRight } from "./Icons";

export interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  date,
  readTime,
  category,
  image,
}: BlogCardProps) {
  return (
    <Link href={`/blogs/${slug}`} className="group relative flex flex-col items-start justify-between rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:ring-primary/20 overflow-hidden h-full">
      <div className="relative w-full aspect-video overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 z-10 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-primary shadow-sm ring-1 ring-black/5">
          {category}
        </div>
      </div>
      <div className="flex flex-col flex-grow p-6 w-full">
        <div className="flex items-center gap-x-4 text-xs text-ink-dim mb-3">
          <time dateTime={date}>{date}</time>
          <span>&middot;</span>
          <span>{readTime}</span>
        </div>
        <div className="group relative flex-grow">
          <h3 className="text-lg font-semibold leading-tight text-ink group-hover:text-primary transition-colors line-clamp-2 mb-3">
            {title}
          </h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-ink-dim mb-6">
            {excerpt}
          </p>
        </div>
        <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-blue-700 transition-colors">
          Read More <ArrowRight width={16} height={16} />
        </div>
      </div>
    </Link>
  );
}
