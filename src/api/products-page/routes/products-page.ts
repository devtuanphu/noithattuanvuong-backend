export default {
  routes: [
    {
      method: 'GET',
      path: '/products-page',
      handler: 'products-page.find',
      config: {
        policies: [],
      },
    },
    {
      method: 'PUT',
      path: '/products-page',
      handler: 'products-page.update',
      config: {
        policies: [],
      },
    },
    {
      method: 'DELETE',
      path: '/products-page',
      handler: 'products-page.delete',
      config: {
        policies: [],
      },
    },
  ],
};
