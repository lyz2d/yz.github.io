export interface BasePageConfig {
    type: 'about' | 'publication' | 'card' | 'text' | 'gallery' | 'blog';
    title: string;
    description?: string;
}

export interface PublicationPageConfig extends BasePageConfig {
    type: 'publication';
    source: string;
}

export interface TextPageConfig extends BasePageConfig {
    type: 'text';
    source: string;
}

export interface CardItem {
    title: string;
    subtitle?: string;
    date?: string;
    content?: string;
    tags?: string[];
    link?: string;
    image?: string;
}

export interface CardPageConfig extends BasePageConfig {
    type: 'card';
    items: CardItem[];
}

export interface GalleryImage {
    src: string;
    alt?: string;
    title?: string;
    description?: string;
}

export interface GalleryPageConfig extends BasePageConfig {
    type: 'gallery';
    images: GalleryImage[];
}

export interface BlogPost {
    slug: string;
    title: string;
    date?: string;
    category?: string;
    excerpt?: string;
    tags?: string[];
    source: string;
}

export interface BlogPageConfig extends BasePageConfig {
    type: 'blog';
    posts: BlogPost[];
}
