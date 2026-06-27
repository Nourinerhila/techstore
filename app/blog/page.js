import blogPosts from "../data/blogPosts";
import BlogPostCard from "../components/BlogPostCard";

export const metadata = {
  title: "Blog",
  description:
    "Découvrez les actualités, conseils et nouveautés high-tech de TechStore.",
};

export default function BlogPage() {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-600">
            Actualités TechStore
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Blog TechStore
          </h1>
          <p className="mt-4 text-slate-600">
            Conseils, tendances et nouveautés pour rester à jour dans l’univers high-tech.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}