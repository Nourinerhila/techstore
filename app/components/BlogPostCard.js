import Image from "next/image";
import Link from "next/link";

export default function BlogPostCard({ post }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
        <Image
          src={post.image}
          alt={post.titre}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="flex h-full flex-col gap-3 p-5">
        <h2 className="line-clamp-2 text-xl font-bold text-slate-900">
          {post.titre}
        </h2>

        <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">
          {post.extrait}
        </p>

        <Link
          href={`/blog/${post.id}`}
          className="mt-2 inline-flex w-fit items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          Lire plus
        </Link>
      </div>
    </article>
  );
}