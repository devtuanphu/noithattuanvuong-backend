export default {
  routes: [
    {
      method: 'GET',
      path: '/design-page',
      handler: 'design-page.find',
      config: {
        policies: [],
      },
    },
    {
      method: 'PUT',
      path: '/design-page',
      handler: 'design-page.update',
      config: {
        policies: [],
      },
    },
    {
      method: 'DELETE',
      path: '/design-page',
      handler: 'design-page.delete',
      config: {
        policies: [],
      },
    },
  ],
};
