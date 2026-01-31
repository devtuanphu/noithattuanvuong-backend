export default {
  routes: [
    { method: 'GET', path: '/videos', handler: 'video.find', config: { policies: [] } },
    { method: 'GET', path: '/videos/:id', handler: 'video.findOne', config: { policies: [] } },
  ],
};
