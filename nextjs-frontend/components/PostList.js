import Link from 'next/link';

export default function PostList({ posts }) {
  if(!posts || posts.length === 0) return (
    <div style={{ textAlign: 'center', padding: '80px 0' }}>
      <p style={{ fontSize: '18px', color: '#666' }}>📚 No posts yet. Check back soon!</p>
    </div>
  );
  
  return (
    <div>
      <div className="hero">
        <h2>Latest Articles</h2>
      </div>
      <div className="posts-grid">
        {posts.map(p => {
          // Normalize post shape (Strapi v3 vs v4)
          const attrs = p.attributes || p;
          const slug = attrs?.slug || p.slug || p.id;
          const title = attrs?.title || p.title || 'Untitled';
          const excerpt = attrs?.excerpt || p.excerpt || '';
          const author = (attrs?.author?.data?.attributes?.name) || attrs?.author?.name || p.author?.name || 'Unknown';
          const date = p.publishedAt ? new Date(p.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : (p.attributes?.publishedAt ? new Date(p.attributes.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '');
          
          // Get featured image URL
          const imageUrl = p.featured_image?.formats?.thumbnail?.url || 
                          p.featured_image?.formats?.small?.url ||
                          p.featured_image?.url ||
                          p.featured_image?.data?.attributes?.formats?.thumbnail?.url ||
                          p.featured_image?.data?.attributes?.url;
          
          const fullImageUrl = imageUrl ? (imageUrl.startsWith('http') ? imageUrl : `${process.env.NEXT_PUBLIC_STRAPI_URL}${imageUrl}`) : null;
          
          return (
            <article className="post-card" key={p.id} data-slug={slug}>
              <div className="post-card-image">
                {fullImageUrl ? (
                  <img src={fullImageUrl} alt={title} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #ff6b35, #ff8c5a)', fontSize: '48px' }}>
                    📸
                  </div>
                )}
              </div>
              <div className="post-card-content">
                <h2>
                  <Link href={`/posts/${slug}`}>
                    {title}
                  </Link>
                </h2>
                <div className="post-meta">
                  <span>✍️ {author}</span>
                  <span>•</span>
                  <span>📅 {date}</span>
                </div>
                <p dangerouslySetInnerHTML={{ __html: excerpt }} />
                <Link href={`/posts/${slug}`} className="read-more">
                  Read More
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  )
}
