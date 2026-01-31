export default {
  routes: [
    { method: 'POST', path: '/contact-forms', handler: 'contact-form.create', config: { policies: [] } },
  ],
};
