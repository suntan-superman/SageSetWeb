import { Link, useParams } from 'react-router-dom';
import { getBlogPost } from '../data/blogPosts.js';

const canonicalInternalHref = (href) => (
  typeof href === 'string' && href.startsWith('/') && href !== '/' && !href.endsWith('/')
    ? `${href}/`
    : href
);

function ArticleBlock({ block }) {
  if (block.h) return <h2 className="pt-3 text-2xl font-semibold text-gray-900">{block.h}</h2>;
  if (block.h3) return <h3 className="pt-2 text-xl font-semibold text-gray-900">{block.h3}</h3>;
  if (block.table) return <div className="overflow-x-auto rounded-xl border border-gray-200" role="region" aria-label={block.table.caption} tabIndex={0}>
    <table className="min-w-[600px] w-full border-collapse text-left text-sm leading-6">
      <caption className="sr-only">{block.table.caption}</caption>
      <thead className="bg-sage-50 text-gray-900"><tr>{block.table.headers.map((header) => <th key={header} scope="col" className="border-b border-gray-200 px-4 py-3 font-semibold">{header}</th>)}</tr></thead>
      <tbody>{block.table.rows.map((row, rowIndex) => <tr key={rowIndex} className="border-b border-gray-100 last:border-0">{row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-3 align-top text-gray-700">{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
  return <p className="text-base leading-7 text-gray-700">{block.p}{block.links?.length ? <span> {' '} {block.links.map((link, index) => <span key={link.href}>{index > 0 ? ' · ' : ''}<a href={canonicalInternalHref(link.href)} className="font-medium text-sage-700 underline underline-offset-2 hover:text-sage-800">{link.label}</a></span>)}</span> : null}</p>;
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Post not found</h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">This article is not currently available.</p>
          <Link to="/blog/" className="mt-8 inline-flex rounded-lg bg-sage-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sage-800">
            Back to the blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-6">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-gray-600"><Link to="/" className="text-sage-700 hover:underline">Home</Link><span aria-hidden="true"> / </span><Link to="/blog/" className="text-sage-700 hover:underline">Fitness guides</Link><span aria-hidden="true"> / </span><span>{post.title}</span></nav>
        <p className="text-xs font-semibold uppercase tracking-wide text-sage-700">{post.pillar}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">{post.title}</h1>
        <p className="mt-4 text-sm text-gray-500"><time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</time></p>
        {post.image ? <img src={post.image} alt={post.imageAlt || ''} width="1200" height="630" fetchPriority="high" decoding="async" className="mt-7 aspect-[1200/630] w-full rounded-xl object-cover" /> : null}
        <div className="mt-8 space-y-5">
          {post.body.map((block, index) => <ArticleBlock key={index} block={block} />)}
        </div>
        <a
          href="/download/"
          className="mt-10 inline-flex rounded-lg bg-sage-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sage-800"
        >
          Try SageSet
        </a>
        <div className="mt-6">
          <Link to="/blog/" className="text-sm font-semibold text-sage-700 hover:text-sage-800">&larr; Back to the blog</Link>
        </div>
      </div>
    </article>
  );
}
