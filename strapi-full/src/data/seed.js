/**
 * Seed script for Strapi (v4)
 * Place this file in your Strapi project at src/data/seed.js and run `npm run seed`.
 * It programmatically creates multiple authors, categories and posts.
 */
'use strict';
const strapi = require('@strapi/strapi');

async function run() {
  const app = await strapi();
  await app.load();

  try {
    // Check if authors already exist to avoid duplicates
    const authors = await app.entityService.findMany('api::author.author');
    let jane, john, sarah, mike;

    if (authors.length === 0) {
      // Create authors only if they don't exist
      jane = await app.entityService.create('api::author.author', {
        data: { name: 'Jane Blogger', slug: 'jane-blogger', bio: 'Tech writer and travel enthusiast' }
      });

      john = await app.entityService.create('api::author.author', {
        data: { name: 'John Smith', slug: 'john-smith', bio: 'Travel photographer and adventure lover' }
      });

      sarah = await app.entityService.create('api::author.author', {
        data: { name: 'Sarah Johnson', slug: 'sarah-johnson', bio: 'Food blogger and cultural explorer' }
      });

      mike = await app.entityService.create('api::author.author', {
        data: { name: 'Mike Chen', slug: 'mike-chen', bio: 'Tech innovator and digital nomad' }
      });
    } else {
      jane = authors[0];
      john = authors[1] || authors[0];
      sarah = authors[2] || authors[0];
      mike = authors[3] || authors[0];
    }

    // Create categories
    const categories = await app.entityService.findMany('api::category.category');
    let tech, travel, food, lifestyle;

    if (categories.length === 0) {
      tech = await app.entityService.create('api::category.category', {
        data: { name: 'Technology', slug: 'technology' }
      });

      travel = await app.entityService.create('api::category.category', {
        data: { name: 'Travel', slug: 'travel' }
      });

      food = await app.entityService.create('api::category.category', {
        data: { name: 'Food & Culture', slug: 'food-culture' }
      });

      lifestyle = await app.entityService.create('api::category.category', {
        data: { name: 'Lifestyle', slug: 'lifestyle' }
      });
    } else {
      tech = categories[0];
      travel = categories[1] || categories[0];
      food = categories[2] || categories[0];
      lifestyle = categories[3] || categories[0];
    }

    // Create posts
    const existingPosts = await app.entityService.findMany('api::post.post');
    const postsToCreate = [
      {
        title: 'Getting Started with Next.js',
        slug: 'getting-started-nextjs',
        excerpt: 'Learn the fundamentals of Next.js and build your first application with this comprehensive guide.',
        content: '<h2>Introduction to Next.js</h2><p>Next.js is a powerful React framework that makes building modern web applications easier. In this tutorial, we\'ll explore the core features and get you up and running.</p><h3>Key Features</h3><ul><li>Server-side rendering</li><li>Static generation</li><li>API routes</li><li>Built-in CSS support</li></ul><p>Start your journey into modern web development today!</p>',
        author: mike.id,
        categories: [tech.id],
        publishedAt: new Date('2025-10-15')
      },
      {
        title: 'Exploring the Streets of Tokyo',
        slug: 'exploring-tokyo',
        excerpt: 'Discover the vibrant culture, amazing food, and hidden gems in Tokyo\'s bustling streets.',
        content: '<h2>Tokyo: A City That Never Sleeps</h2><p>Tokyo is one of the most fascinating cities in the world. With over 37 million people, it\'s a blend of ancient traditions and cutting-edge modernity.</p><h3>Must-Visit Locations</h3><ul><li>Shibuya Crossing - The busiest intersection in the world</li><li>Senso-ji Temple - Historic Buddhist temple</li><li>Akihabara - Electronics and anime heaven</li></ul><p>From street food to fine dining, Tokyo offers culinary experiences you won\'t forget.</p>',
        author: john.id,
        categories: [travel.id],
        publishedAt: new Date('2025-10-20')
      },
      {
        title: 'Street Food Guide: Bangkok Edition',
        slug: 'street-food-bangkok',
        excerpt: 'Dive into Bangkok\'s incredible street food scene and discover the flavors that make this city legendary.',
        content: '<h2>Bangkok\'s Food Paradise</h2><p>Bangkok is renowned for its vibrant street food culture. Walking through the markets, you\'ll find endless options of delicious, affordable food.</p><h3>Must-Try Dishes</h3><ul><li>Pad Thai - Stir-fried noodles with shrimp</li><li>Green Curry - Aromatic and spicy coconut curry</li><li>Mango Sticky Rice - Sweet dessert classic</li></ul><p>The best time to explore street food is during evening hours when vendors set up their stalls.</p>',
        author: sarah.id,
        categories: [food.id, travel.id],
        publishedAt: new Date('2025-10-25')
      },
      {
        title: 'Digital Nomad Lifestyle in Bali',
        slug: 'digital-nomad-bali',
        excerpt: 'Why Bali has become the ultimate destination for remote workers and digital nomads in 2025.',
        content: '<h2>Why Choose Bali?</h2><p>Bali has become a hotspot for digital nomads thanks to its low cost of living, reliable internet, and paradise setting.</p><h3>Benefits of Working from Bali</h3><ul><li>Affordable accommodation and food</li><li>Beautiful natural surroundings</li><li>Thriving digital nomad community</li><li>Perfect weather year-round</li></ul><p>Join thousands of remote workers building their businesses from Bali\'s tropical beaches.</p>',
        author: mike.id,
        categories: [lifestyle.id, travel.id],
        publishedAt: new Date('2025-11-01')
      },
      {
        title: 'Mastering React Hooks',
        slug: 'mastering-react-hooks',
        excerpt: 'Deep dive into React Hooks and learn how to write cleaner, more efficient React components.',
        content: '<h2>What are React Hooks?</h2><p>React Hooks are functions that let you use state and other React features in functional components. They revolutionized how we write React code.</p><h3>Common Hooks</h3><ul><li>useState - Manage component state</li><li>useEffect - Handle side effects</li><li>useContext - Access context values</li><li>useReducer - Complex state management</li></ul><p>Master these hooks and become a React expert.</p>',
        author: jane.id,
        categories: [tech.id],
        publishedAt: new Date('2025-11-05')
      },
      {
        title: 'Winter Travel Guide to Switzerland',
        slug: 'winter-switzerland',
        excerpt: 'Experience the magic of Switzerland during winter with snow-capped mountains and cozy alpine villages.',
        content: '<h2>Switzerland in Winter</h2><p>Winter transforms Switzerland into a fairy-tale landscape. Snow-covered mountains, charming villages, and world-class skiing await.</p><h3>Top Winter Activities</h3><ul><li>Skiing in Zermatt and Verbier</li><li>Exploring Interlaken\'s Alpine scenery</li><li>Visiting Christmas markets in Lucerne</li><li>Enjoying fondue in mountain lodges</li></ul><p>Pack your warmest clothes and prepare for an unforgettable winter adventure.</p>',
        author: john.id,
        categories: [travel.id],
        publishedAt: new Date('2025-11-08')
      },
      {
        title: 'Mediterranean Cuisine: A Culinary Journey',
        slug: 'mediterranean-cuisine',
        excerpt: 'Explore the healthy, delicious flavors of Mediterranean cooking from Greece to Italy to Spain.',
        content: '<h2>The Mediterranean Diet</h2><p>Mediterranean cuisine is not just delicious—it\'s one of the healthiest diets in the world. Olive oil, fresh vegetables, and fresh fish are staples.</p><h3>Regional Specialties</h3><ul><li>Greek Moussaka - Layered eggplant and meat</li><li>Italian Pasta - Fresh, simple, perfect</li><li>Spanish Paella - Saffron rice with seafood</li></ul><p>Learn the secrets of Mediterranean cooking and transform your kitchen.</p>',
        author: sarah.id,
        categories: [food.id],
        publishedAt: new Date('2025-11-10')
      },
      {
        title: 'Building Scalable APIs with Node.js',
        slug: 'scalable-nodejs-apis',
        excerpt: 'Learn best practices for building high-performance, scalable APIs using Node.js and Express.',
        content: '<h2>Scalable API Design</h2><p>As your application grows, your API must handle increasing traffic. Learn techniques to build APIs that scale.</p><h3>Key Principles</h3><ul><li>Use caching strategies</li><li>Implement rate limiting</li><li>Monitor performance metrics</li><li>Load balance requests</li></ul><p>Build APIs that can handle millions of requests with confidence.</p>',
        author: mike.id,
        categories: [tech.id],
        publishedAt: new Date('2025-11-12')
      }
    ];

    let createdCount = 0;
    for (const post of postsToCreate) {
      // Check if post already exists
      const existing = existingPosts.find(p => p.slug === post.slug);
      if (!existing) {
        await app.entityService.create('api::post.post', { data: post });
        createdCount++;
      }
    }

    console.log(`Seed complete - Created ${createdCount} new posts`);
  } catch (err) {
    console.error('Seed error', err);
  } finally {
    process.exit(0);
  }
}

run();
