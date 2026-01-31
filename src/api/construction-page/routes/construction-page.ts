export default {
  routes: [
    {
      method: 'GET',
      path: '/construction-page',
      handler: 'construction-page.find',
      config: {
        policies: [],
      },
    },
    {
      method: 'PUT',
      path: '/construction-page',
      handler: 'construction-page.update',
      config: {
        policies: [],
      },
    },
    {
      method: 'DELETE',
      path: '/construction-page',
      handler: 'construction-page.delete',
      config: {
        policies: [],
      },
    },
  ],
};
