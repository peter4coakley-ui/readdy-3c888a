import { Link } from 'react-router-dom';
import type { BlogPostMeta } from '@/mocks/blog';

interface PostCardProps {
  post: BlogPostMeta;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden bg-background-900/60 border border-background-800/50 rounded-lg transition-all duration-500 hover:border-primary-500/40">
      {/* Thumbnail */}
      <Link to={`/blog/${post.slug}`} className="block relative overflow-hidden cursor-pointer">
        <div className="w-full h-52 overflow-hidden">
          <img
            src={post.thumbnail}
            alt={post.title}
            title={`${post.title} — Pacific Mobile Detailing`}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background-950/70 via-transparent to-transparent" />
      </Link>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-flex items-center px-3 py-1 bg-primary-500/15 text-primary-400 text-[10px] font-oswald tracking-[0.2em] uppercase rounded-full whitespace-nowrap">
            {post.category}
          </span>
          <span className="text-foreground-500 text-[11px] font-oswald tracking-[0.1em] uppercase whitespace-nowrap">
            {post.dateLabel}
          </span>
        </div>

        <h3 className="font-oswald font-semibold text-xl leading-snug text-foreground-100 mb-3">
          <Link
            to={`/blog/${post.slug}`}
            className="hover:text-primary-400 transition-colors cursor-pointer"
          >
            {post.title}
          </Link>
        </h3>

        <p className="text-foreground-400 text-[14px] leading-relaxed mb-6 flex-1">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-background-800/50">
          <span className="text-foreground-500 text-[12px] flex items-center gap-2">
            <i className="ri-time-line w-4 h-4 flex items-center justify-center"></i>
            {post.readTime}
          </span>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-primary-400 text-[12px] font-oswald tracking-[0.15em] uppercase hover:text-primary-300 transition-colors cursor-pointer whitespace-nowrap"
          >
            Read More
            <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"></i>
          </Link>
        </div>
      </div>
    </article>
  );
}