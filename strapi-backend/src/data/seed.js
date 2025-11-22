/**
 * Seed script for Strapi (v4)
 * Place this file in your Strapi project at src/data/seed.js and run `npm run seed`.
 * It programmatically creates one author, one category and one post.
 */
'use strict';
const strapi = require('@strapi/strapi');

async function run() {
  const app = await strapi();
  await app.load();

  try {
    const author = await strapi.entityService.create('api::author.author', {
      data: { name: 'Jane Blogger', slug: 'jane-blogger', bio: 'Tech writer' }
    });

    const cat = await strapi.entityService.create('api::category.category', {
      data: { name: 'Tech', slug: 'tech' }
    });

    await strapi.entityService.create('api::post.post', {
      data: {
        title: 'Hello from Strapi',
        slug: 'hello-from-strapi',
        excerpt: 'Intro to Strapi + Next.js (seeded)',
        content: '<p>This is a seeded post created by the seed script.</p>',
        author: author.id,
        categories: [cat.id],
        publishedAt: new Date()
      }
    });

    console.log('Seed complete');
  } catch (err) {
    console.error('Seed error', err);
  } finally {
    process.exit(0);
  }
}

run();
