'use client';

import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { BlogPost } from '@/types/page';
import { Calendar, Tag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface BlogPostPageProps {
    post: BlogPost;
    content: string;
}

export default function BlogPostPage({ post, content }: BlogPostPageProps) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-3xl mx-auto"
        >
            {/* Back Link */}
            <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-accent transition-colors mb-8"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
            </Link>

            {/* Header */}
            <header className="mb-8 pb-8 border-b border-neutral-200 dark:border-neutral-800">
                <h1 className="text-4xl font-serif font-bold text-primary mb-4">
                    {post.title}
                </h1>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 text-neutral-600 dark:text-neutral-400 mb-4">
                    {post.date && (
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <time dateTime={post.date}>{post.date}</time>
                        </div>
                    )}
                    {post.category && (
                        <span className="font-medium text-accent">{post.category}</span>
                    )}
                </div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                        <Tag className="w-4 h-4 text-neutral-400" />
                        {post.tags.map(tag => (
                            <span
                                key={tag}
                                className="text-sm text-neutral-500 bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </header>

            {/* Content */}
            <div className="prose prose-neutral dark:prose-invert prose-lg max-w-none">
                <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeRaw, rehypeKatex]}
                    components={{
                        h1: ({ children }) => (
                            <h1 className="text-3xl font-serif font-bold text-primary mt-12 mb-6 first:mt-0">
                                {children}
                            </h1>
                        ),
                        h2: ({ children }) => (
                            <h2 className="text-2xl font-serif font-bold text-primary mt-10 mb-5 border-b border-neutral-200 dark:border-neutral-800 pb-2">
                                {children}
                            </h2>
                        ),
                        h3: ({ children }) => (
                            <h3 className="text-xl font-semibold text-primary mt-8 mb-4">
                                {children}
                            </h3>
                        ),
                        h4: ({ children }) => (
                            <h4 className="text-lg font-semibold text-primary mt-6 mb-3">
                                {children}
                            </h4>
                        ),
                        p: ({ children }) => (
                            <p className="mb-6 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                                {children}
                            </p>
                        ),
                        ul: ({ children }) => (
                            <ul className="list-disc list-outside mb-6 space-y-2 ml-6 text-neutral-700 dark:text-neutral-300">
                                {children}
                            </ul>
                        ),
                        ol: ({ children }) => (
                            <ol className="list-decimal list-outside mb-6 space-y-2 ml-6 text-neutral-700 dark:text-neutral-300">
                                {children}
                            </ol>
                        ),
                        li: ({ children }) => (
                            <li className="mb-2 leading-relaxed">{children}</li>
                        ),
                        a: ({ ...props }) => (
                            <a
                                {...props}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-accent font-medium hover:underline transition-colors"
                            />
                        ),
                        blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-accent/50 pl-6 py-2 my-6 italic text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-900/50 rounded-r">
                                {children}
                            </blockquote>
                        ),
                        code: ({ className, children, ...props }) => {
                            const inline = !className;
                            return inline ? (
                                <code
                                    className="bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-sm font-mono text-accent"
                                    {...props}
                                >
                                    {children}
                                </code>
                            ) : (
                                <code
                                    className={`${className} block bg-neutral-100 dark:bg-neutral-900 p-4 rounded-lg overflow-x-auto text-sm font-mono`}
                                    {...props}
                                >
                                    {children}
                                </code>
                            );
                        },
                        pre: ({ children }) => (
                            <pre className="mb-6 overflow-x-auto rounded-lg bg-neutral-100 dark:bg-neutral-900">
                                {children}
                            </pre>
                        ),
                        img: ({ src, alt, width, height, ...props }) => {
                            // If width is specified (HTML img tag), render native img
                            if (width) {
                                return (
                                    <img
                                        src={String(src || '')}
                                        alt={String(alt || '')}
                                        width={width}
                                        height={height}
                                        className="my-8 rounded-lg border border-neutral-200 dark:border-neutral-800"
                                        {...props}
                                    />
                                );
                            }
                            // Otherwise use Next.js Image for markdown syntax
                            return (
                                <span className="block my-8 rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800">
                                    <Image
                                        src={String(src || '')}
                                        alt={String(alt || '')}
                                        width={800}
                                        height={600}
                                        className="w-full h-auto"
                                    />
                                </span>
                            );
                        },
                        hr: () => (
                            <hr className="my-8 border-neutral-200 dark:border-neutral-800" />
                        ),
                        strong: ({ children }) => (
                            <strong className="font-semibold text-primary">{children}</strong>
                        ),
                        em: ({ children }) => (
                            <em className="italic">{children}</em>
                        ),
                        table: ({ children }) => (
                            <div className="overflow-x-auto my-6">
                                <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-lg">
                                    {children}
                                </table>
                            </div>
                        ),
                        thead: ({ children }) => (
                            <thead className="bg-neutral-50 dark:bg-neutral-900">{children}</thead>
                        ),
                        tbody: ({ children }) => (
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {children}
                            </tbody>
                        ),
                        tr: ({ children }) => <tr>{children}</tr>,
                        th: ({ children }) => (
                            <th className="px-4 py-3 text-left text-sm font-semibold text-primary">
                                {children}
                            </th>
                        ),
                        td: ({ children }) => (
                            <td className="px-4 py-3 text-sm text-neutral-700 dark:text-neutral-300">
                                {children}
                            </td>
                        ),
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </motion.article>
    );
}
