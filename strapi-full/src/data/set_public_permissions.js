const strapi = require('@strapi/strapi');

async function run() {
  const app = await strapi();
  await app.load();

  const publicRole = (await app.entityService.findMany('plugin::users-permissions.role', { filters: { type: 'public' } }))[0];
  if (!publicRole) {
    console.error('Public role not found');
    process.exit(1);
  }
  const roleId = publicRole.id;
  const actions = [
    'api::post.post.find',
    'api::post.post.findOne',
    'api::author.author.find',
    'api::author.author.findOne',
    'api::category.category.find',
    'api::category.category.findOne'
  ];

  for (const action of actions) {
    const existing = await app.entityService.findMany('plugin::users-permissions.permission', { filters: { action, role: roleId } });
    if (existing && existing.length) {
      console.log('Permission already exists:', action);
      continue;
    }
    try {
      await app.entityService.create('plugin::users-permissions.permission', {
        data: {
          action,
          subject: null,
          properties: {},
          conditions: [],
          role: roleId
        }
      });
      console.log('Created permission:', action);
    } catch (e) {
      console.error('Error creating permission for', action, e);
    }
  }

  console.log('Done');
  process.exit(0);
}

run();
