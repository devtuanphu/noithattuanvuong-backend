import type { Core } from '@strapi/strapi';
import seedData from './bootstrap';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   * This seeds the database with initial data.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await seedData({ strapi });
  },
};
