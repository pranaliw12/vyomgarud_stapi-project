module.exports = {
  async find(ctx) {
    const entities = await strapi.entityService.findMany('api::post.post', { populate: '*' });
    ctx.body = { data: entities };
  },
  async findOne(ctx) {
    const { id } = ctx.params;
    const entity = await strapi.entityService.findOne('api::post.post', id, { populate: '*' });
    ctx.body = { data: entity };
  },
};
