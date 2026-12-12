import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticleLayout from "@/app/components/blog/BlogArticleLayout";
import { blogPosts, getBlogPostBySlug } from "@/app/blog/blogData";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "BHARAT CFD Solutions",
      url: `/blog/${post.slug}`,
      title: post.seoTitle,
      description: post.metaDescription,
      publishedTime: `${post.publishedDate}T00:00:00+05:30`,
      authors: [post.author],
      images: [
        {
          url: post.image,
          width: post.imageWidth,
          height: post.imageHeight,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.metaDescription,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogArticleLayout post={post} />;
}
