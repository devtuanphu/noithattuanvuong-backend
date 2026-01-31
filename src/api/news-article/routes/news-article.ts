export default {
  routes: [
    { method: 'GET', path: '/news-articles', handler: 'news-article.find', config: { policies: [] } },
    { method: 'GET', path: '/news-articles/:id', handler: 'news-article.findOne', config: { policies: [] } },
  ],
};
