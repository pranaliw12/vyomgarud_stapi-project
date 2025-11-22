import Layout from '../../components/Layout';

export default function Post({ post }) {
  if (!post) return <Layout><p>Post not found</p></Layout>
  // Handle both Strapi v3 (nested attributes) and v4 (flat) formats
  const p = post.attributes || post;
  const img = p.featured_image?.data?.attributes?.formats?.thumbnail?.url || p.featured_image?.data?.attributes?.url || (typeof p.featured_image === 'string' ? p.featured_image : null);
  return (
    <Layout>
      <article>
        <h1>{p.title}</h1>
        <div className="post-meta">By {p.author?.data?.attributes?.name || p.author?.name}</div>
        {img && <img src={img.startsWith('http') ? img : `${process.env.NEXT_PUBLIC_STRAPI_URL}${img}`} alt="" style={{maxWidth:'100%'}}/>}
        <div dangerouslySetInnerHTML={{ __html: p.content }} />
      </article>
    </Layout>
  )
}

export async function getStaticPaths() {
  const API = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const res = await fetch(`${API}/api/posts?fields=slug`);
  const data = await res.json().catch(()=>({data:[]}));
  const paths = (data.data || []).map(p => ({ params: { slug: (p.attributes?.slug || p.slug || String(p.id)) } }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
  const API = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  // If the slug looks like a numeric id, fetch by id endpoint
  const isId = /^[0-9]+$/.test(params.slug);
  let data;
  if (isId) {
    const res = await fetch(`${API}/api/posts/${params.slug}?populate=author,categories,featured_image`);
    data = await res.json().catch(()=>({}));
    if (!data || !data.data) return { notFound: true };
    return { props: { post: data.data }, revalidate: 60 };
  }

  const res = await fetch(`${API}/api/posts?filters[slug][$eq]=${params.slug}&populate=author,categories,featured_image`);
  data = await res.json().catch(()=>({data:[]}));
  if (!data.data || data.data.length === 0) return { notFound: true };
  return { props: { post: data.data[0] }, revalidate: 60 };
}
