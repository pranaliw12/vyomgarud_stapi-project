module.exports = {
  async find(ctx) {
    const entities = await strapi.entityService.findMany('api::author.author', { populate: '*' });
    ctx.body = { data: entities };
  },
  async findOne(ctx) {
    const { id } = ctx.params;
    const entity = await strapi.entityService.findOne('api::author.author', id, { populate: '*' });
    ctx.body = { data: entity };
  },
};
