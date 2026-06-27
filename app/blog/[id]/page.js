import Image from "next/image";
import Link from "next/link";
import blogPosts from "../../data/blogPosts";

export default async function BlogDetailsPage({ params }) {
  const { id } = await params;

  const article = blogPosts.find(
    (post) => post.id === Number(id)
  );

  if (!article) {
    return (
      <h1 className="text-center text-3xl mt-10">
        Article introuvable
      </h1>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative w-full h-96 mb-6">
        <Image
          src={article.image}
          alt={article.titre}
          fill
          className="object-cover rounded-lg"
        />
      </div>

      <h1 className="text-4xl font-bold mb-3">
        {article.titre}
      </h1>

      <p className="text-gray-500 mb-6">
        Publié le : {article.date}
      </p>

      <p className="text-lg leading-8 mb-8">
        {article.contenu}
      </p>

      <Link
        href="/blog"
        className="bg-gray-700 text-white px-5 py-3 rounded hover:bg-gray-800"
      >
        Retour au blog
      </Link>
    </div>
  );
}