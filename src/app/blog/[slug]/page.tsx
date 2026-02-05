import { notFound } from 'next/navigation';
import { getPageConfig, getMarkdownContent } from '@/lib/content';
import BlogPostPage from '@/components/pages/BlogPostPage';
import { BlogPageConfig, BlogPost } from '@/types/page';
import { Metadata } from 'next';

export function generateStaticParams() {
    const blogConfig = getPageConfig('blog') as BlogPageConfig | null;
    
    if (!blogConfig || !blogConfig.posts) {
        return [];
    }

    return blogConfig.posts.map(post => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const blogConfig = getPageConfig('blog') as BlogPageConfig | null;
    
    if (!blogConfig) {
        return {};
    }

    const post = blogConfig.posts.find(p => p.slug === slug);

    if (!post) {
        return {};
    }

    return {
        title: post.title,
        description: post.excerpt,
    };
}

export default async function BlogPostPageRoute({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const blogConfig = getPageConfig('blog') as BlogPageConfig | null;

    if (!blogConfig) {
        notFound();
    }

    const post = blogConfig.posts.find(p => p.slug === slug);

    if (!post) {
        notFound();
    }

    const content = getMarkdownContent(post.source);

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <BlogPostPage post={post} content={content} />
        </div>
    );
}
