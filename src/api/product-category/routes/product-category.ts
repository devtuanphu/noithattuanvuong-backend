export default {
  routes: [
    { method: 'GET', path: '/product-categories', handler: 'product-category.find', config: { policies: [] } },
    { method: 'GET', path: '/product-categories/:id', handler: 'product-category.findOne', config: { policies: [] } },
  ],
};
