const strapi = require('@strapi/strapi');

async function run() {
  const app = await strapi();
  await app.load();
  try {
    const posts = await app.entityService.findMany('api::post.post', { populate: '*' });
    console.log('posts length:', posts.length);
    for (const p of posts) {
      console.log('-', p.title || p.attributes?.title || JSON.stringify(p));
    }
  } catch (err) {
    console.error('Error querying posts', err);
  } finally {
    process.exit(0);
  }
}

run();
