import Layout from '../../components/Layout';
import PostList from '../../components/PostList';

export default function AuthorPage({ author, posts }) {
  if (!author) return <Layout><p>Author not found</p></Layout>
  return (
    <Layout>
      <h2>Posts by {author.attributes.name}</h2>
      <PostList posts={posts} />
    </Layout>
  )
}

export async function getStaticProps({ params }){
  const API = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const authorRes = await fetch(`${API}/api/authors?filters[slug][$eq]=${params.slug}`);
  const authorData = await authorRes.json().catch(()=>({data:[]}));
  if(!authorData.data || authorData.data.length===0) return { notFound: true };
  const author = authorData.data[0];
  const postsRes = await fetch(`${API}/api/posts?filters[author][id][$eq]=${author.id}&populate=author,categories`);
  const postsData = await postsRes.json().catch(()=>({data:[]}));
  return { props: { author, posts: postsData.data || [] }, revalidate: 60 };
}

export async function getStaticPaths(){
  const API = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const res = await fetch(`${API}/api/authors?fields=slug`);
  const data = await res.json().catch(()=>({data:[]}));
  const paths = (data.data || []).map(a => ({ params: { slug: a.attributes.slug } }));
  return { paths, fallback: 'blocking' };
}
