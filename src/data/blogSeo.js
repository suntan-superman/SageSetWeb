const ORIGIN = 'https://sagesetfitness.com';

export function blogStructuredData(post) {
  const url = `${ORIGIN}/blog/${post.slug}/`;
  return [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: post.title,
      description: post.description, datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      ...(post.image ? { image: `${ORIGIN}${post.image}` } : {}),
      author: { '@type': 'Organization', name: 'SageSet Fitness' },
      publisher: { '@type': 'Organization', name: 'SageSet Fitness', url: ORIGIN },
      mainEntityOfPage: url,
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Fitness guides', item: `${ORIGIN}/blog/` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];
}
