'use client';

import { motion } from 'framer-motion';
import { BlogPageConfig, BlogPost } from '@/types/page';
import Link from 'next/link';
import { Calendar, Tag } from 'lucide-react';

export default function BlogPage({ config }: { config: BlogPageConfig }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
        >
            <div className="mb-8">
                <h1 className="text-4xl font-serif font-bold text-primary mb-4">{config.title}</h1>
                {config.description && (
                    <p className="text-lg text-neutral-600 dark:text-neutral-500 max-w-2xl">
                        {config.description}
                    </p>
                )}
            </div>

            <div className="grid gap-6">
                {config.posts.map((post, index) => (
                    <motion.article
                        key={post.slug}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 * index }}
                        className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 hover:shadow-lg transition-all duration-200 hover:scale-[1.01]"
                    >
                        <Link href={`/blog/${post.slug}`} className="block group">
                            {/* Header */}
                            <div className="mb-4">
                                <h2 className="text-2xl font-serif font-bold text-primary group-hover:text-accent transition-colors mb-2">
                                    {post.title}
                                </h2>
                                
                                {/* Meta Info */}
                                <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                                    {post.date && (
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            <time dateTime={post.date}>{post.date}</time>
                                        </div>
                                    )}
                                    {post.category && (
                                        <span className="font-medium text-accent">{post.category}</span>
                                    )}
                                </div>
                            </div>

                            {/* Excerpt */}
                            {post.excerpt && (
                                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                                    {post.excerpt}
                                </p>
                            )}

                            {/* Tags */}
                            {post.tags && post.tags.length > 0 && (
                                <div className="flex flex-wrap items-center gap-2">
                                    <Tag className="w-4 h-4 text-neutral-400" />
                                    {post.tags.map(tag => (
                                        <span
                                            key={tag}
                                            className="text-xs text-neutral-500 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Read More Link */}
                            <div className="mt-4 text-accent font-medium group-hover:underline">
                                Read more →
                            </div>
                        </Link>
                    </motion.article>
                ))}
            </div>
        </motion.div>
    );
}
