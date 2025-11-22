import Layout from '../components/Layout';
import PostList from '../components/PostList';

export default function Home({ posts }) {
  return (
    <Layout>
      {/* <h2>Latest posts</h2> */}
      <PostList posts={posts} />
    </Layout>
  )
}

export async function getStaticProps() {
  const API = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  const res = await fetch(`${API}/api/posts?populate=author,categories&sort=publishedAt:desc`);
  const data = await res.json().catch(()=>({data:[]}));
  return { props: { posts: data.data || [] }, revalidate: 60 };
}
