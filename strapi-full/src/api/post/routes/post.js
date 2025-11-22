module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/posts',
      handler: 'api::post.post.find',
      config: { policies: [] },
    },
    {
      method: 'GET',
      path: '/posts/:id',
      handler: 'api::post.post.findOne',
      config: { policies: [] },
    },
  ],
};
