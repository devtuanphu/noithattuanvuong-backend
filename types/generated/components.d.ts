import type { Schema, Struct } from '@strapi/strapi';

export interface HomepageAchievementsSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_achievements_sections';
  info: {
    description: 'Section Th\u00E0nh t\u1EF1u';
    displayName: 'Achievements Section';
    icon: 'trophy';
  };
  attributes: {
    achievements: Schema.Attribute.Component<'shared.stat-item', true>;
    commitments: Schema.Attribute.Component<'shared.commitment', true>;
    description: Schema.Attribute.Text;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomepageBlogSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_blog_sections';
  info: {
    description: 'Section Blog/Tin t\u1EE9c';
    displayName: 'Blog Section';
    icon: 'newspaper';
  };
  attributes: {
    articles: Schema.Attribute.Relation<
      'oneToMany',
      'api::news-article.news-article'
    >;
    badgeLabel: Schema.Attribute.String;
    badgeNumber: Schema.Attribute.String;
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface HomepageCompanyIntroSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_company_intro_sections';
  info: {
    description: 'Section Gi\u1EDBi thi\u1EC7u c\u00F4ng ty';
    displayName: 'Company Intro Section';
    icon: 'briefcase';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    image: Schema.Attribute.Media<'images'>;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomepageConstructionServicesSection
  extends Struct.ComponentSchema {
  collectionName: 'components_homepage_construction_services_sections';
  info: {
    description: 'Section D\u1ECBch v\u1EE5 thi c\u00F4ng';
    displayName: 'Construction Services Section';
    icon: 'hammer';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    services: Schema.Attribute.Relation<
      'oneToMany',
      'api::construction-service.construction-service'
    >;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomepageCtaBannerSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_cta_banner_sections';
  info: {
    description: 'Section CTA Banner';
    displayName: 'CTA Banner Section';
    icon: 'bullhorn';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'shared.cta-feature', true>;
    pricingFile: Schema.Attribute.Media<'files'>;
    projectTypes: Schema.Attribute.Component<'shared.project-type', true>;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomepageDesignServicesSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_design_services_sections';
  info: {
    description: 'Section D\u1ECBch v\u1EE5 thi\u1EBFt k\u1EBF';
    displayName: 'Design Services Section';
    icon: 'paint-brush';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    services: Schema.Attribute.Relation<
      'oneToMany',
      'api::design-service.design-service'
    >;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomepageFeaturedProjectsSection
  extends Struct.ComponentSchema {
  collectionName: 'components_homepage_featured_projects_sections';
  info: {
    description: 'Section D\u1EF1 \u00E1n n\u1ED5i b\u1EADt';
    displayName: 'Featured Projects Section';
    icon: 'folder';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    projects: Schema.Attribute.Relation<'oneToMany', 'api::project.project'>;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomepageHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_hero_sections';
  info: {
    description: 'Section Hero trang ch\u1EE7';
    displayName: 'Hero Section';
    icon: 'star';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    images: Schema.Attribute.Media<'images', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    secondaryButtonLink: Schema.Attribute.String;
    secondaryButtonText: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'shared.stat-item', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageMediaSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_media_sections';
  info: {
    description: 'Section Truy\u1EC1n th\u00F4ng';
    displayName: 'Media Section';
    icon: 'video';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    mediaLogos: Schema.Attribute.Component<'shared.media-logo', true>;
    mediaLogosSubtitle: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    testimonials: Schema.Attribute.Component<'shared.testimonial', true>;
    title: Schema.Attribute.String;
    videoUrl: Schema.Attribute.String;
  };
}

export interface SharedAdvantage extends Struct.ComponentSchema {
  collectionName: 'components_shared_advantages';
  info: {
    description: '\u01AFu \u0111i\u1EC3m d\u1ECBch v\u1EE5';
    displayName: '\u01AFu \u0110i\u1EC3m';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCommitment extends Struct.ComponentSchema {
  collectionName: 'components_shared_commitments';
  info: {
    description: 'Cam k\u1EBFt c\u1EE7a c\u00F4ng ty';
    displayName: 'Commitment';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedConstructionPricing extends Struct.ComponentSchema {
  collectionName: 'components_shared_construction_pricings';
  info: {
    description: 'B\u1EA3ng gi\u00E1 thi c\u00F4ng theo lo\u1EA1i c\u00F4ng tr\u00ECnh';
    displayName: 'B\u00E1o Gi\u00E1 Thi C\u00F4ng';
    icon: 'priceTag';
  };
  attributes: {
    basic: Schema.Attribute.String & Schema.Attribute.Required;
    luxury: Schema.Attribute.String & Schema.Attribute.Required;
    premium: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedContactInfoItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_contact_info_items';
  info: {
    description: 'Th\u00F4ng tin li\u00EAn h\u1EC7';
    displayName: 'Th\u00F4ng Tin Li\u00EAn H\u1EC7';
    icon: 'phone';
  };
  attributes: {
    description: Schema.Attribute.String;
    href: Schema.Attribute.String;
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCtaFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_cta_features';
  info: {
    description: 'Feature item cho CTA Banner';
    displayName: 'CTA Feature';
    icon: 'check';
  };
  attributes: {
    icon: Schema.Attribute.String;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedDesignPackage extends Struct.ComponentSchema {
  collectionName: 'components_shared_design_packages';
  info: {
    description: 'G\u00F3i d\u1ECBch v\u1EE5 thi\u1EBFt k\u1EBF';
    displayName: 'G\u00F3i Thi\u1EBFt K\u1EBF';
    icon: 'priceTag';
  };
  attributes: {
    color: Schema.Attribute.String;
    features: Schema.Attribute.JSON;
    icon: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    notIncluded: Schema.Attribute.JSON;
    popular: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    unit: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    description: 'FAQ - C\u00E2u h\u1ECFi v\u00E0 tr\u1EA3 l\u1EDDi';
    displayName: 'C\u00E2u H\u1ECFi Th\u01B0\u1EDDng G\u1EB7p';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedMediaLogo extends Struct.ComponentSchema {
  collectionName: 'components_shared_media_logos';
  info: {
    description: 'B\u00E1o ch\u00ED truy\u1EC1n th\u00F4ng';
    displayName: 'Media Logo';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface SharedMilestone extends Struct.ComponentSchema {
  collectionName: 'components_shared_milestones';
  info: {
    description: 'C\u1ED9t m\u1ED1c ph\u00E1t tri\u1EC3n';
    displayName: 'C\u1ED9t M\u1ED1c';
    icon: 'calendar';
  };
  attributes: {
    event: Schema.Attribute.Text & Schema.Attribute.Required;
    year: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedOrderItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_order_items';
  info: {
    description: 'Order item details';
    displayName: 'OrderItem';
    icon: 'shoppingCart';
  };
  attributes: {
    price: Schema.Attribute.BigInteger & Schema.Attribute.Required;
    productId: Schema.Attribute.String & Schema.Attribute.Required;
    productImage: Schema.Attribute.String;
    productName: Schema.Attribute.String & Schema.Attribute.Required;
    quantity: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
  };
}

export interface SharedProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_shared_process_steps';
  info: {
    description: 'B\u01B0\u1EDBc trong quy tr\u00ECnh l\u00E0m vi\u1EC7c';
    displayName: 'B\u01B0\u1EDBc Quy Tr\u00ECnh';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    step: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedProjectType extends Struct.ComponentSchema {
  collectionName: 'components_shared_project_types';
  info: {
    description: 'Lo\u1EA1i d\u1EF1 \u00E1n cho form CTA Banner';
    displayName: 'Project Type';
    icon: 'folder';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seo';
  info: {
    description: 'C\u1EA5u h\u00ECnh SEO cho trang';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaKeywords: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    noIndex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    ogImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedShowroomFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_showroom_features';
  info: {
    description: 'Khu v\u1EF1c tr\u01B0ng b\u00E0y showroom';
    displayName: 'Khu V\u1EF1c Showroom';
    icon: 'store';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    description: 'Link \u0111\u1EBFn m\u1EA1ng x\u00E3 h\u1ED9i';
    displayName: 'Link M\u1EA1ng X\u00E3 H\u1ED9i';
    icon: 'link';
  };
  attributes: {
    color: Schema.Attribute.String;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSpecification extends Struct.ComponentSchema {
  collectionName: 'components_shared_specifications';
  info: {
    description: 'Product specification key-value pair';
    displayName: 'Specification';
    icon: 'list';
  };
  attributes: {
    key: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStatItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_stat_items';
  info: {
    description: 'S\u1ED1 li\u1EC7u th\u1ED1ng k\u00EA';
    displayName: 'Th\u1ED1ng K\u00EA';
    icon: 'chartLine';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_shared_testimonials';
  info: {
    description: 'Nh\u1EADn x\u00E9t t\u1EEB kh\u00E1ch h\u00E0ng';
    displayName: '\u0110\u00E1nh Gi\u00E1 Kh\u00E1ch H\u00E0ng';
    icon: 'star';
  };
  attributes: {
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    location: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
  };
}

export interface SharedValueItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_value_items';
  info: {
    description: 'Gi\u00E1 tr\u1ECB c\u1ED1t l\u00F5i c\u1EE7a c\u00F4ng ty';
    displayName: 'Gi\u00E1 Tr\u1ECB C\u1ED1t L\u00F5i';
    icon: 'heart';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'homepage.achievements-section': HomepageAchievementsSection;
      'homepage.blog-section': HomepageBlogSection;
      'homepage.company-intro-section': HomepageCompanyIntroSection;
      'homepage.construction-services-section': HomepageConstructionServicesSection;
      'homepage.cta-banner-section': HomepageCtaBannerSection;
      'homepage.design-services-section': HomepageDesignServicesSection;
      'homepage.featured-projects-section': HomepageFeaturedProjectsSection;
      'homepage.hero-section': HomepageHeroSection;
      'homepage.media-section': HomepageMediaSection;
      'shared.advantage': SharedAdvantage;
      'shared.commitment': SharedCommitment;
      'shared.construction-pricing': SharedConstructionPricing;
      'shared.contact-info-item': SharedContactInfoItem;
      'shared.cta-feature': SharedCtaFeature;
      'shared.design-package': SharedDesignPackage;
      'shared.faq-item': SharedFaqItem;
      'shared.media-logo': SharedMediaLogo;
      'shared.milestone': SharedMilestone;
      'shared.order-item': SharedOrderItem;
      'shared.process-step': SharedProcessStep;
      'shared.project-type': SharedProjectType;
      'shared.seo': SharedSeo;
      'shared.showroom-feature': SharedShowroomFeature;
      'shared.social-link': SharedSocialLink;
      'shared.specification': SharedSpecification;
      'shared.stat-item': SharedStatItem;
      'shared.testimonial': SharedTestimonial;
      'shared.value-item': SharedValueItem;
    }
  }
}
