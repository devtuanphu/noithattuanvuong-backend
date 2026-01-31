import type { Struct, Schema } from '@strapi/strapi';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async ({ strapi }: { strapi: any }) => {
  // Set up public permissions for API access
  const setupPublicPermissions = async () => {
    const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
      where: { type: 'public' },
    });

    if (publicRole) {
      const contentTypes = [
        'api::design-service.design-service',
        'api::construction-service.construction-service',
        'api::project.project',
        'api::product-category.product-category',
        'api::product.product',
        'api::news-article.news-article',
        'api::video.video',
        'api::global.global',
        'api::homepage.homepage',
        'api::about-page.about-page',
        'api::contact-page.contact-page',
        'api::pricing-page.pricing-page',
        'api::showroom-page.showroom-page',
        'api::design-page.design-page',
        'api::construction-page.construction-page',
        'api::projects-page.projects-page',
        'api::products-page.products-page',
        'api::news-page.news-page',
        'api::video-page.video-page',
      ];

      for (const contentType of contentTypes) {
        const actions = ['find', 'findOne'];
        
        for (const action of actions) {
          const existingPermission = await strapi.query('plugin::users-permissions.permission').findOne({
            where: {
              role: publicRole.id,
              action: `${contentType}.${action}`,
            },
          });

          if (!existingPermission) {
            await strapi.query('plugin::users-permissions.permission').create({
              data: {
                action: `${contentType}.${action}`,
                role: publicRole.id,
              },
            });
          }
        }
      }
      
      // Add create permission for yeu-cau-bao-gia (lead form submission)
      const yeuCauBaoGiaPermission = await strapi.query('plugin::users-permissions.permission').findOne({
        where: {
          role: publicRole.id,
          action: 'api::yeu-cau-bao-gia.yeu-cau-bao-gia.create',
        },
      });
      if (!yeuCauBaoGiaPermission) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: {
            action: 'api::yeu-cau-bao-gia.yeu-cau-bao-gia.create',
            role: publicRole.id,
          },
        });
      }
      
      console.log('✅ Public permissions set up');
    }
  };

  await setupPublicPermissions();

  // TEMPORARILY DISABLED: Seed data - uncomment to reseed
  // To reseed: delete .tmp/data.db and uncomment below
  return;

  /* SEED DATA DISABLED
  // Check if already seeded
  const existingServices = await strapi.documents('api::service.service').findMany({ limit: 1 });
  if (existingServices.length > 0) {
    console.log('Data already seeded, skipping...');
    return;
  }

  console.log('🌱 Starting seed...');

  // =====================
  // COLLECTION TYPES
  // =====================

  // Seed Services
  const services = [
    {
      title: 'Thiết kế căn hộ chung cư',
      slug: 'thiet-ke-can-ho',
      type: 'thiet-ke',
      shortDescription: 'Thiết kế nội thất căn hộ chung cư hiện đại, tối ưu không gian',
      description: 'Dịch vụ thiết kế nội thất căn hộ chung cư chuyên nghiệp.',
      content: '## Thiết kế căn hộ\\n\\nCăn hộ chung cư cần được thiết kế thông minh...',
      features: ['Tư vấn miễn phí', 'Thiết kế 3D', 'Báo giá chi tiết'],
      price: 'Từ 150.000đ/m²',
    },
    {
      title: 'Thiết kế nhà phố',
      slug: 'thiet-ke-nha-pho',
      type: 'thiet-ke',
      shortDescription: 'Thiết kế nội thất nhà phố sang trọng, đẳng cấp',
      description: 'Dịch vụ thiết kế nội thất nhà phố với phong cách đa dạng.',
      content: '## Thiết kế nhà phố\\n\\nNhà phố cần được thiết kế để tối ưu ánh sáng...',
      features: ['Không gian thư giãn', 'Phong cách đa dạng', 'Nội thất thông minh'],
      price: 'Từ 180.000đ/m²',
    },
    {
      title: 'Thiết kế biệt thự',
      slug: 'thiet-ke-biet-thu',
      type: 'thiet-ke',
      shortDescription: 'Thiết kế nội thất biệt thự cao cấp, đẳng cấp quốc tế',
      description: 'Dịch vụ thiết kế nội thất biệt thự với vật liệu cao cấp.',
      content: '## Thiết kế biệt thự\\n\\nBiệt thự xứng đáng với nội thất đẳng cấp...',
      features: ['Phong cách đa dạng', 'Vật liệu cao cấp', 'Video 3D walkthrough'],
      price: 'Từ 200.000đ/m²',
    },
    {
      title: 'Thi công nội thất căn hộ',
      slug: 'thi-cong-can-ho',
      type: 'thi-cong',
      shortDescription: 'Thi công nội thất căn hộ chung cư trọn gói',
      description: 'Dịch vụ thi công nội thất căn hộ chuyên nghiệp từ A-Z.',
      content: '## Thi công căn hộ\\n\\nChúng tôi cung cấp giải pháp thi công toàn diện...',
      features: ['Bảo hành 5 năm', 'Tiến độ cam kết', 'Chất lượng cao'],
      price: 'Từ 18-22 triệu/m²',
    },
    {
      title: 'Thi công nội thất nhà phố',
      slug: 'thi-cong-nha-pho',
      type: 'thi-cong',
      shortDescription: 'Thi công nội thất nhà phố trọn gói chất lượng cao',
      description: 'Dịch vụ thi công nội thất nhà phố với xưởng sản xuất riêng.',
      content: '## Thi công nhà phố\\n\\nNhà phố được thi công với vật liệu cao cấp...',
      features: ['Xưởng sản xuất riêng', 'Đội ngũ chuyên nghiệp', 'Bảo hành 5 năm'],
      price: 'Từ 20-25 triệu/m²',
    },
    {
      title: 'Thi công nội thất biệt thự',
      slug: 'thi-cong-biet-thu',
      type: 'thi-cong',
      shortDescription: 'Thi công nội thất biệt thự cao cấp đẳng cấp',
      description: 'Dịch vụ thi công nội thất biệt thự với vật liệu nhập khẩu.',
      content: '## Thi công biệt thự\\n\\nBiệt thự xứng đáng với nội thất đẳng cấp...',
      features: ['Vật liệu nhập khẩu', 'Đội ngũ chuyên nghiệp', 'Bảo hành 10 năm'],
      price: 'Từ 25-35 triệu/m²',
    },
  ];

  for (const service of services) {
    await strapi.documents('api::service.service').create({ data: service });
  }
  console.log('✅ Services seeded');

  // Seed Design Services (new separate collection)
  const designServices = [
    {
      title: 'Thiết kế căn hộ chung cư',
      slug: 'thiet-ke-can-ho',
      shortDescription: 'Thiết kế nội thất căn hộ chung cư hiện đại, tối ưu không gian',
      description: 'Dịch vụ thiết kế nội thất căn hộ chung cư chuyên nghiệp.',
      content: '## Thiết kế căn hộ\\n\\nCăn hộ chung cư cần được thiết kế thông minh...',
      features: ['Tư vấn miễn phí', 'Thiết kế 3D', 'Báo giá chi tiết'],
      price: 'Từ 150.000đ/m²',
    },
    {
      title: 'Thiết kế nhà phố',
      slug: 'thiet-ke-nha-pho',
      shortDescription: 'Thiết kế nội thất nhà phố sang trọng, đẳng cấp',
      description: 'Dịch vụ thiết kế nội thất nhà phố với phong cách đa dạng.',
      content: '## Thiết kế nhà phố\\n\\nNhà phố cần được thiết kế để tối ưu ánh sáng...',
      features: ['Không gian thư giãn', 'Phong cách đa dạng', 'Nội thất thông minh'],
      price: 'Từ 180.000đ/m²',
    },
    {
      title: 'Thiết kế biệt thự',
      slug: 'thiet-ke-biet-thu',
      shortDescription: 'Thiết kế nội thất biệt thự cao cấp, đẳng cấp quốc tế',
      description: 'Dịch vụ thiết kế nội thất biệt thự với vật liệu cao cấp.',
      content: '## Thiết kế biệt thự\\n\\nBiệt thự xứng đáng với nội thất đẳng cấp...',
      features: ['Phong cách đa dạng', 'Vật liệu cao cấp', 'Video 3D walkthrough'],
      price: 'Từ 200.000đ/m²',
    },
  ];

  for (const designService of designServices) {
    await strapi.documents('api::design-service.design-service').create({ data: designService });
  }
  console.log('✅ Design Services seeded');

  // Seed Construction Services (new separate collection)
  const constructionServices = [
    {
      title: 'Thi công nội thất căn hộ',
      slug: 'thi-cong-can-ho',
      shortDescription: 'Thi công nội thất căn hộ chung cư trọn gói',
      description: 'Dịch vụ thi công nội thất căn hộ chuyên nghiệp từ A-Z.',
      content: '## Thi công căn hộ\\n\\nChúng tôi cung cấp giải pháp thi công toàn diện...',
      features: ['Bảo hành 5 năm', 'Tiến độ cam kết', 'Chất lượng cao'],
      price: 'Từ 18-22 triệu/m²',
    },
    {
      title: 'Thi công nội thất nhà phố',
      slug: 'thi-cong-nha-pho',
      shortDescription: 'Thi công nội thất nhà phố trọn gói chất lượng cao',
      description: 'Dịch vụ thi công nội thất nhà phố với xưởng sản xuất riêng.',
      content: '## Thi công nhà phố\\n\\nNhà phố được thi công với vật liệu cao cấp...',
      features: ['Xưởng sản xuất riêng', 'Đội ngũ chuyên nghiệp', 'Bảo hành 5 năm'],
      price: 'Từ 20-25 triệu/m²',
    },
    {
      title: 'Thi công nội thất biệt thự',
      slug: 'thi-cong-biet-thu',
      shortDescription: 'Thi công nội thất biệt thự cao cấp đẳng cấp',
      description: 'Dịch vụ thi công nội thất biệt thự với vật liệu nhập khẩu.',
      content: '## Thi công biệt thự\\n\\nBiệt thự xứng đáng với nội thất đẳng cấp...',
      features: ['Vật liệu nhập khẩu', 'Đội ngũ chuyên nghiệp', 'Bảo hành 10 năm'],
      price: 'Từ 25-35 triệu/m²',
    },
  ];

  for (const constructionService of constructionServices) {
    await strapi.documents('api::construction-service.construction-service').create({ data: constructionService });
  }
  console.log('✅ Construction Services seeded');
  const projects = [
    {
      title: 'Căn hộ Vinhomes Central Park',
      slug: 'vinhomes-central-park',
      category: 'can-ho',
      categoryName: 'Căn hộ',
      shortDescription: 'Thiết kế nội thất căn hộ cao cấp phong cách hiện đại',
      description: 'Dự án thiết kế và thi công nội thất căn hộ 3 phòng ngủ.',
      content: '## Dự án Vinhomes Central Park\\n\\nCăn hộ được thiết kế theo phong cách hiện đại...',
      area: '120m²',
      location: 'Quận Bình Thạnh, TP.HCM',
      style: 'Hiện đại',
      completedAt: '2024-06',
    },
    {
      title: 'Nhà phố Quận 7',
      slug: 'nha-pho-quan-7',
      category: 'nha-pho',
      categoryName: 'Nhà phố',
      shortDescription: 'Thi công nội thất nhà phố 4 tầng phong cách Indochine',
      description: 'Dự án thi công nội thất nhà phố với phong cách Indochine.',
      content: '## Dự án Nhà phố Quận 7\\n\\nNhà phố phong cách Indochine sang trọng...',
      area: '200m²',
      location: 'Quận 7, TP.HCM',
      style: 'Indochine',
      completedAt: '2024-03',
    },
    {
      title: 'Biệt thự Thảo Điền',
      slug: 'biet-thu-thao-dien',
      category: 'biet-thu',
      categoryName: 'Biệt thự',
      shortDescription: 'Thiết kế nội thất biệt thự cao cấp phong cách tân cổ điển',
      description: 'Dự án thiết kế nội thất biệt thự tại Thảo Điền.',
      content: '## Dự án Biệt thự Thảo Điền\\n\\nBiệt thự phong cách tân cổ điển...',
      area: '500m²',
      location: 'Thảo Điền, Quận 2, TP.HCM',
      style: 'Tân cổ điển',
      completedAt: '2024-01',
    },
    {
      title: 'Căn hộ Masteri An Phú',
      slug: 'masteri-an-phu',
      category: 'can-ho',
      categoryName: 'Căn hộ',
      shortDescription: 'Nội thất căn hộ phong cách Scandinavian',
      description: 'Dự án thiết kế căn hộ 2 phòng ngủ tại Masteri An Phú.',
      content: '## Dự án Masteri An Phú\\n\\nCăn hộ theo phong cách Scandinavian...',
      area: '85m²',
      location: 'An Phú, Quận 2, TP.HCM',
      style: 'Scandinavian',
      completedAt: '2024-05',
    },
    {
      title: 'Penthouse Saigon Pearl',
      slug: 'penthouse-saigon-pearl',
      category: 'can-ho',
      categoryName: 'Căn hộ',
      shortDescription: 'Thiết kế Penthouse sang trọng đẳng cấp quốc tế',
      description: 'Dự án thiết kế Penthouse cao cấp tại Saigon Pearl.',
      content: '## Dự án Penthouse Saigon Pearl\\n\\nPenthouse đẳng cấp quốc tế...',
      area: '350m²',
      location: 'Bình Thạnh, TP.HCM',
      style: 'Luxury Modern',
      completedAt: '2023-12',
    },
    {
      title: 'Villa Phú Mỹ Hưng',
      slug: 'villa-phu-my-hung',
      category: 'biet-thu',
      categoryName: 'Biệt thự',
      shortDescription: 'Thi công nội thất villa phong cách Contemporary',
      description: 'Dự án thi công villa tại Phú Mỹ Hưng.',
      content: '## Dự án Villa Phú Mỹ Hưng\\n\\nVilla phong cách Contemporary...',
      area: '400m²',
      location: 'Phú Mỹ Hưng, Quận 7, TP.HCM',
      style: 'Contemporary',
      completedAt: '2024-02',
    },
  ];

  for (const project of projects) {
    await strapi.documents('api::project.project').create({ data: project });
  }
  console.log('✅ Projects seeded');

  // Seed Product Categories
  const categories = [
    { name: 'Phòng khách', slug: 'phong-khach', description: 'Nội thất phòng khách' },
    { name: 'Phòng ngủ', slug: 'phong-ngu', description: 'Nội thất phòng ngủ' },
    { name: 'Phòng bếp', slug: 'phong-bep', description: 'Nội thất phòng bếp' },
    { name: 'Phòng ăn', slug: 'phong-an', description: 'Nội thất phòng ăn' },
    { name: 'Văn phòng', slug: 'van-phong', description: 'Nội thất văn phòng' },
  ];

  const categoryRecords: any = {};
  for (const cat of categories) {
    const created = await strapi.documents('api::product-category.product-category').create({ data: cat });
    categoryRecords[cat.slug] = created.documentId;
  }
  console.log('✅ Product Categories seeded');

  // Seed Products
  const products = [
    { name: 'Sofa góc L Scandinavian', slug: 'sofa-goc-l-scandinavian', categorySlug: 'phong-khach', price: 25000000, salePrice: 22000000, description: 'Sofa góc chữ L phong cách Bắc Âu', inStock: true, featured: true },
    { name: 'Giường ngủ gỗ óc chó', slug: 'giuong-ngu-go-oc-cho', categorySlug: 'phong-ngu', price: 35000000, description: 'Giường ngủ gỗ óc chó tự nhiên', inStock: true, featured: true },
    { name: 'Bàn ăn gỗ sồi 6 ghế', slug: 'ban-an-go-soi-6-ghe', categorySlug: 'phong-an', price: 18000000, salePrice: 15000000, description: 'Bộ bàn ăn gỗ sồi tự nhiên', inStock: true, featured: true },
    { name: 'Tủ bếp Acrylic hiện đại', slug: 'tu-bep-acrylic-hien-dai', categorySlug: 'phong-bep', price: 45000000, description: 'Tủ bếp chữ L Acrylic cao cấp', inStock: true, featured: false },
    { name: 'Bàn làm việc Industrial', slug: 'ban-lam-viec-industrial', categorySlug: 'van-phong', price: 3500000, description: 'Bàn làm việc phong cách Industrial', inStock: true, featured: true },
    { name: 'Tủ quần áo 4 cánh', slug: 'tu-quan-ao-4-canh', categorySlug: 'phong-ngu', price: 28000000, description: 'Tủ quần áo 4 cánh gỗ công nghiệp', inStock: true, featured: false },
  ];

  for (const product of products) {
    const { categorySlug, ...productData } = product;
    await strapi.documents('api::product.product').create({
      data: { ...productData, category: categoryRecords[categorySlug] },
    });
  }
  console.log('✅ Products seeded');

  // Seed News Articles
  const articles = [
    { title: 'Xu hướng thiết kế nội thất 2024', slug: 'xu-huong-thiet-ke-noi-that-2024', category: 'Xu hướng', excerpt: 'Khám phá những xu hướng thiết kế nội thất hot nhất năm 2024', content: '## Xu hướng 2024\\n\\nNăm 2024 chứng kiến sự trở lại của phong cách tối giản...', author: 'Admin', publishedAt: new Date('2024-01-15') },
    { title: '10 mẹo trang trí phòng khách nhỏ', slug: '10-meo-trang-tri-phong-khach-nho', category: 'Kinh nghiệm', excerpt: 'Biến phòng khách nhỏ trở nên rộng rãi hơn với 10 mẹo đơn giản', content: '## 10 mẹo hay\\n\\nPhòng khách nhỏ không còn là vấn đề...', author: 'Admin', publishedAt: new Date('2024-02-10') },
    { title: 'Cách chọn màu sơn tường phù hợp', slug: 'cach-chon-mau-son-tuong-phu-hop', category: 'Kinh nghiệm', excerpt: 'Hướng dẫn chọn màu sơn tường phù hợp với từng không gian', content: '## Chọn màu sơn\\n\\nMàu sắc có ảnh hưởng lớn đến không gian...', author: 'Admin', publishedAt: new Date('2024-03-05') },
    { title: 'Review dự án căn hộ Vinhomes', slug: 'review-du-an-can-ho-vinhomes', category: 'Dự án', excerpt: 'Review chi tiết dự án thiết kế nội thất căn hộ Vinhomes', content: '## Review Vinhomes\\n\\nDự án thiết kế nội thất căn hộ Vinhomes...', author: 'Admin', publishedAt: new Date('2024-04-20') },
  ];

  for (const article of articles) {
    await strapi.documents('api::news-article.news-article').create({ data: article });
  }
  console.log('✅ News Articles seeded');

  // Seed Videos
  const videos = [
    { title: 'Tour căn hộ 120m² phong cách hiện đại', slug: 'tour-can-ho-120m2', description: 'Video tour căn hộ 120m²', youtubeId: 'dQw4w9WgXcQ', duration: '8:45', category: 'Tour', publishedAt: new Date('2024-01-20') },
    { title: 'Thiết kế phòng ngủ nhỏ 12m²', slug: 'thiet-ke-phong-ngu-nho-12m2', description: 'Chia sẻ kinh nghiệm thiết kế phòng ngủ nhỏ gọn', youtubeId: 'dQw4w9WgXcQ', duration: '6:30', category: 'Tips', publishedAt: new Date('2024-02-15') },
    { title: 'Quá trình thi công biệt thự Thảo Điền', slug: 'qua-trinh-thi-cong-biet-thu', description: 'Timelapse quá trình thi công', youtubeId: 'dQw4w9WgXcQ', duration: '12:00', category: 'Timelapse', publishedAt: new Date('2024-03-10') },
    { title: 'Tour showroom Nội Thất Tuấn Vương', slug: 'tour-showroom-noi-that-tuan-vuong', description: 'Tham quan showroom trưng bày sản phẩm', youtubeId: 'dQw4w9WgXcQ', duration: '5:45', category: 'Tour', publishedAt: new Date('2024-06-10') },
  ];

  for (const video of videos) {
    await strapi.documents('api::video.video').create({ data: video });
  }
  console.log('✅ Videos seeded');

  // =====================
  // SINGLE TYPES
  // =====================

  // Get created records for relations
  const createdProjects = await strapi.documents('api::project.project').findMany({ limit: 6 });
  const createdServices = await strapi.documents('api::service.service').findMany({ limit: 10 });
  const createdVideos = await strapi.documents('api::video.video').findMany({ limit: 4 });
  const createdNews = await strapi.documents('api::news-article.news-article').findMany({ limit: 4 });
  
  const createdDesignServiceIds = createdServices.filter((s: { type: string }) => s.type === 'thiet-ke').map((s: { documentId: string }) => s.documentId);
  const createdConstructionServiceIds = createdServices.filter((s: { type: string }) => s.type === 'thi-cong').map((s: { documentId: string }) => s.documentId);

  // Seed Global
  await strapi.documents('api::global.global').create({
    data: {
      siteName: 'Nội Thất Tuấn Vương',
      siteDescription: 'Thiết kế và thi công nội thất cao cấp hàng đầu Việt Nam',
      phone: '0901 234 567',
      email: 'info@noithattuanvuong.vn',
      address: '123 Nguyễn Văn Linh, Quận 7, TP.HCM',
      zalo: 'https://zalo.me/0901234567',
      workingHours: '8:00 - 20:00 (T2 - CN)',
      footerDescription: 'Nội Thất Tuấn Vương - Đơn vị thiết kế và thi công nội thất uy tín với hơn 15 năm kinh nghiệm.',
      footerServices: [
        { name: 'Thiết kế nội thất', href: '/thiet-ke' },
        { name: 'Thi công nội thất', href: '/thi-cong' },
        { name: 'Sản xuất nội thất', href: '/san-xuat' },
        { name: 'Tư vấn phong thủy', href: '/phong-thuy' },
      ],
      footerSupport: [
        { name: 'Quy trình làm việc', href: '/quy-trinh' },
        { name: 'Chính sách bảo hành', href: '/bao-hanh' },
        { name: 'Hình thức thanh toán', href: '/thanh-toan' },
        { name: 'Vận chuyển - Giao nhận', href: '/van-chuyen' },
      ],
      copyrightText: '© 2024 Nội Thất Tuấn Vương. All rights reserved.',
      socialLinks: [
        { name: 'Facebook', icon: 'facebook', href: 'https://facebook.com/noithattuanvuong', color: '#1877F2' },
        { name: 'Instagram', icon: 'instagram', href: 'https://instagram.com/noithattuanvuong', color: '#E4405F' },
        { name: 'Youtube', icon: 'youtube', href: 'https://youtube.com/@noithattuanvuong', color: '#FF0000' },
      ],
      defaultSeo: {
        metaTitle: 'Nội Thất Tuấn Vương - Thiết Kế & Thi Công Nội Thất Cao Cấp',
        metaDescription: 'Nội Thất Tuấn Vương - Đơn vị thiết kế và thi công nội thất uy tín hàng đầu Việt Nam với hơn 15 năm kinh nghiệm.',
        metaKeywords: 'nội thất, thiết kế nội thất, thi công nội thất, nội thất cao cấp',
        noIndex: false,
      },
    },
  });
  console.log('✅ Global seeded');

  // Seed Homepage
  await strapi.documents('api::homepage.homepage').create({
    data: {
      // SEO Component
      seo: {
        metaTitle: 'Nội Thất Tuấn Vương - Thiết Kế & Thi Công Nội Thất Cao Cấp',
        metaDescription: 'Nội Thất Tuấn Vương - Đơn vị thiết kế và thi công nội thất uy tín với hơn 15 năm kinh nghiệm và 5000+ dự án hoàn thành.',
        metaKeywords: 'nội thất, thiết kế nội thất, thi công nội thất, nội thất cao cấp, nội thất tuấn Vương',
        canonicalUrl: 'https://noithattuanvuong.vn',
        noIndex: false,
      },

      // 1. Hero Section
      heroSection: {
        title: 'Thiết Kế & Thi Công Nội Thất Cao Cấp',
        subtitle: 'Biến ngôi nhà của bạn thành tổ ấm hoàn hảo với đội ngũ kiến trúc sư giàu kinh nghiệm',
        buttonText: 'Nhận tư vấn miễn phí',
        buttonLink: '/lien-he',
        secondaryButtonText: 'Xem dự án',
        secondaryButtonLink: '/du-an',
        stats: [
          { number: '15+', label: 'Năm kinh nghiệm', icon: 'Clock' },
          { number: '500+', label: 'Dự án hoàn thành', icon: 'Award' },
          { number: '98%', label: 'Khách hàng hài lòng', icon: 'Users' },
        ],
      },

      // 2. Company Intro Section
      companyIntroSection: {
        tagline: 'Về chúng tôi',
        title: 'VỀ NỘI THẤT **TUẤN Vương**',
        description: '<p>Với hơn <strong>15 năm kinh nghiệm</strong> trong ngành nội thất, chúng tôi tự hào mang đến những giải pháp thiết kế và thi công hoàn hảo cho mọi không gian sống.</p><p>Sở hữu <strong>xưởng sản xuất riêng</strong> quy mô 3000m² cùng đội ngũ kiến trúc sư và thợ thi công lành nghề, Tuấn Vương cam kết mang đến sản phẩm chất lượng cao với giá thành cạnh tranh nhất.</p>',
        buttonText: 'Tìm hiểu thêm',
        buttonLink: '/gioi-thieu',
      },

      // 3. Featured Projects Section
      featuredProjectsSection: {
        tagline: 'Dự án tiêu biểu',
        title: 'DỰ ÁN **NỔI BẬT**',
        description: 'Khám phá các dự án thiết kế và thi công nội thất tiêu biểu đã được Tuấn Vương Interior thực hiện',
        buttonText: 'Xem tất cả dự án',
        buttonLink: '/du-an',
      },

      // 4. Design Services Section
      designServicesSection: {
        tagline: 'Dịch vụ thiết kế',
        title: 'THIẾT KẾ **NỘI THẤT**',
        description: 'Dịch vụ thiết kế nội thất chuyên nghiệp cho mọi không gian sống với đội ngũ kiến trúc sư sáng tạo',
        buttonText: 'Xem tất cả dịch vụ',
        buttonLink: '/thiet-ke',
      },

      // 5. Construction Services Section
      constructionServicesSection: {
        tagline: 'Dịch vụ thi công',
        title: 'THI CÔNG **NỘI THẤT**',
        description: 'Dịch vụ thi công nội thất trọn gói với đội ngũ thợ lành nghề và xưởng sản xuất riêng',
        buttonText: 'Xem tất cả dịch vụ',
        buttonLink: '/thi-cong',
      },

      // 6. CTA Banner Section
      ctaBannerSection: {
        tagline: 'Miễn phí tư vấn & báo giá',
        title: 'XEM BẢNG GIÁ **THIẾT KẾ**',
        description: 'Đăng ký ngay để nhận báo giá chi tiết và tư vấn miễn phí từ chuyên gia',
        buttonText: 'TẢI BẢNG GIÁ NGAY',
        features: [
          { icon: 'FileText', text: 'Báo giá trong 24h' },
          { icon: 'Download', text: 'Tải PDF miễn phí' },
          { icon: 'Phone', text: 'Tư vấn miễn phí' },
        ],
        projectTypes: [
          { value: 'apartment', label: 'Căn hộ chung cư' },
          { value: 'house', label: 'Nhà phố' },
          { value: 'villa', label: 'Biệt thự' },
          { value: 'office', label: 'Văn phòng' },
          { value: 'shop', label: 'Cửa hàng / Showroom' },
        ],
      },

      // 7. Achievements Section
      achievementsSection: {
        tagline: 'Thành tựu',
        title: 'NHỮNG **CON SỐ** ẤN TƯỢNG',
        description: 'Minh chứng cho sự tin tưởng của khách hàng qua từng năm tháng',
        achievements: [
          { number: '500+', label: 'Dự án hoàn thành', icon: 'Trophy' },
          { number: '15+', label: 'Năm kinh nghiệm', icon: 'Factory' },
          { number: '1000+', label: 'Khách hàng tin tưởng', icon: 'Users' },
          { number: '98%', label: 'Khách hàng hài lòng', icon: 'ThumbsUp' },
        ],
        commitments: [
          { icon: 'Clock', title: 'CAM KẾT ĐÚNG TIẾN ĐỘ', description: 'Trước khi thiết kế hay thi công, Tuấn Vương đều đưa ra thời gian bàn giao bản vẽ rõ ràng trong hợp đồng' },
          { icon: 'Wallet', title: 'TIẾT KIỆM 30% CHI PHÍ', description: 'Ưu thế lớn nhất của Tuấn Vương là sở hữu xưởng sản xuất quy mô hơn 2500m² với hệ thống máy móc hiện đại' },
          { icon: 'Shield', title: 'BẢO HÀNH 2 NĂM', description: 'Toàn bộ sản phẩm do chính Tuấn Vương sản xuất đều được cam kết BẢO HÀNH 2 NĂM và BẢO TRÌ VĨNH VIỄN' },
        ],
      },

      // 8. Media Section
      mediaSection: {
        title: 'TRUYỀN THÔNG **NÓI GÌ**',
        subtitle: 'Nội Thất Tuấn Vương được các kênh truyền thông uy tín đưa tin',
        buttonText: 'Xem tất cả video',
        buttonLink: '/video',
        mediaLogosSubtitle: 'Được tin tưởng bởi các đơn vị truyền thông hàng đầu',
        testimonials: [
          { name: 'Anh Minh', location: 'Quận 7, TP.HCM', content: 'Rất hài lòng với dịch vụ của Tuấn Vương. Đội ngũ chuyên nghiệp, thi công đúng tiến độ.', rating: 5 },
          { name: 'Chị Hương', location: 'Quận 2, TP.HCM', content: 'Thiết kế đẹp, thi công chất lượng. Sẽ giới thiệu cho bạn bè.', rating: 5 },
          { name: 'Anh Tuấn', location: 'Bình Thạnh, TP.HCM', content: 'Giá cả hợp lý, chất lượng tốt. Rất đáng để đầu tư.', rating: 5 },
        ],
        mediaLogos: [
          { name: 'VnExpress' },
          { name: 'Dân Trí' },
          { name: 'CafeF' },
          { name: 'Zing News' },
          { name: '24h' },
        ],
      },

      // 9. Blog Section
      blogSection: {
        badgeNumber: '20',
        badgeLabel: 'Năm KINH NGHIỆM',
        description: 'Được thể hiện qua **1001+ bài viết** chia sẻ dưới đây, mời bạn tham khảo',
        buttonText: 'Xem tất cả bài viết',
        buttonLink: '/tin-tuc',
      },
    },
  });
  console.log('✅ Homepage seeded');

  // Seed About Page
  await strapi.documents('api::about-page.about-page').create({
    data: {
      heroTagline: 'Về chúng tôi',
      heroTitle: 'Nội Thất Tuấn Vương',
      heroDescription: '15+ năm kinh nghiệm thiết kế và thi công nội thất cao cấp',
      stats: [
        { number: '15+', label: 'Năm kinh nghiệm' },
        { number: '5000+', label: 'Dự án hoàn thành' },
        { number: '200+', label: 'Nhân viên' },
        { number: '3000m²', label: 'Xưởng sản xuất' },
      ],
      storyTagline: 'Hành trình của chúng tôi',
      storyTitle: 'Câu Chuyện Tuấn Vương',
      storyContent: 'Được thành lập từ năm 2009, Nội Thất Tuấn Vương đã trải qua hơn 15 năm xây dựng và phát triển.',
      storyBadgeNumber: '15+',
      storyBadgeLabel: 'Năm kinh nghiệm',
      valuesTagline: 'Giá trị cốt lõi',
      valuesTitle: 'Những Giá Trị Chúng Tôi Theo Đuổi',
      values: [
        { icon: 'heart', title: 'Tận Tâm', description: 'Luôn đặt lợi ích khách hàng lên hàng đầu' },
        { icon: 'award', title: 'Chất Lượng', description: 'Cam kết chất lượng sản phẩm và dịch vụ' },
        { icon: 'lightbulb', title: 'Sáng Tạo', description: 'Không ngừng đổi mới trong thiết kế' },
        { icon: 'handshake', title: 'Uy Tín', description: 'Giữ chữ tín trong mọi cam kết' },
      ],
      milestonesTagline: 'Hành trình phát triển',
      milestonesTitle: 'Các Cột Mốc Quan Trọng',
      milestones: [
        { year: '2009', event: 'Thành lập công ty Nội Thất Tuấn Vương' },
        { year: '2012', event: 'Mở rộng xưởng sản xuất 1000m²' },
        { year: '2015', event: 'Đạt mốc 1000 dự án hoàn thành' },
        { year: '2018', event: 'Khai trương showroom 500m²' },
        { year: '2021', event: 'Nâng cấp xưởng sản xuất 3000m²' },
        { year: '2024', event: 'Đạt mốc 5000 dự án hoàn thành' },
      ],
      whyChooseTagline: 'Lý do chọn chúng tôi',
      whyChooseTitle: 'Tại Sao Chọn Tuấn Vương',
      whyChooseItems: ['Đội ngũ kiến trúc sư giàu kinh nghiệm', 'Xưởng sản xuất riêng 3000m²', 'Bảo hành dài hạn 5-10 năm', 'Giá thành cạnh tranh, minh bạch', 'Tiến độ cam kết, phạt nếu trễ', 'Chất lượng đảm bảo'],
      ctaTitle: 'Sẵn Sàng Bắt Đầu?',
      ctaDescription: 'Liên hệ ngay để được tư vấn miễn phí',
      ctaButton1Text: 'Liên hệ ngay',
      ctaButton1Link: '/lien-he',
      ctaButton2Text: 'Xem dự án',
      ctaButton2Link: '/du-an',
      seo: {
        metaTitle: 'Giới Thiệu | Nội Thất Tuấn Vương',
        metaDescription: 'Tìm hiểu về Nội Thất Tuấn Vương - đơn vị thiết kế và thi công nội thất uy tín với 15+ năm kinh nghiệm.',
        noIndex: false,
      },
    },
  });
  console.log('✅ About Page seeded');

  // Seed Contact Page
  await strapi.documents('api::contact-page.contact-page').create({
    data: {
      heroTagline: 'Liên hệ',
      heroTitle: 'Liên Hệ Với Chúng Tôi',
      heroDescription: 'Gửi thông tin để nhận tư vấn miễn phí từ đội ngũ chuyên gia',
      contactInfo: [
        { icon: 'phone', label: 'Hotline', value: '0901 234 567', href: 'tel:0901234567', description: 'Hỗ trợ 24/7' },
        { icon: 'mail', label: 'Email', value: 'info@noithattuanvuong.vn', href: 'mailto:info@noithattuanvuong.vn', description: 'Phản hồi trong 24h' },
        { icon: 'map-pin', label: 'Địa chỉ', value: '123 Nguyễn Văn Linh, Quận 7, TP.HCM', description: 'Showroom chính' },
        { icon: 'clock', label: 'Giờ làm việc', value: '8:00 - 20:00', description: 'Thứ 2 - Chủ nhật' },
      ],
      formTagline: 'Gửi yêu cầu',
      formTitle: 'Nhận Tư Vấn Miễn Phí',
      formDescription: 'Điền thông tin để được tư vấn chi tiết về dự án của bạn',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.123!2d106.699!3d10.727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768',
      showroomTitle: 'Showroom Nội Thất Tuấn Vương',
      showroomAddress: '123 Nguyễn Văn Linh, Phường Tân Phong, Quận 7, TP.HCM',
      socialLinksTitle: 'Kết nối với chúng tôi',
      socialLinks: [
        { name: 'Facebook', icon: 'facebook', href: 'https://facebook.com/noithattuanvuong', color: '#1877F2' },
        { name: 'Zalo', icon: 'zalo', href: 'https://zalo.me/noithattuanvuong', color: '#0068FF' },
      ],
      seo: {
        metaTitle: 'Liên Hệ | Nội Thất Tuấn Vương',
        metaDescription: 'Liên hệ Nội Thất Tuấn Vương để được tư vấn thiết kế và báo giá miễn phí.',
        noIndex: false,
      },
    },
  });
  console.log('✅ Contact Page seeded');

  // Seed Pricing Page
  await strapi.documents('api::pricing-page.pricing-page').create({
    data: {
      heroTagline: 'Bảng giá',
      heroTitle: 'Bảng Giá Thiết Kế & Thi Công',
      heroDescription: 'Giá thành minh bạch, phù hợp với mọi ngân sách',
      designPackagesTagline: 'Gói thiết kế',
      designPackagesTitle: 'Bảng Giá Thiết Kế Nội Thất',
      designPackages: [
        { name: 'Gói Cơ Bản', price: '150.000', unit: 'đ/m²', icon: 'zap', color: 'accent', features: ['Bản vẽ mặt bằng công năng', 'Phối cảnh 3D (5-7 góc nhìn)', 'Tư vấn phong thủy'], notIncluded: ['Bản vẽ chi tiết thi công'], popular: false },
        { name: 'Gói Tiêu Chuẩn', price: '200.000', unit: 'đ/m²', icon: 'star', color: 'primary', features: ['Tất cả trong Gói Cơ Bản', 'Phối cảnh 3D (10-15 góc nhìn)', 'Bản vẽ chi tiết thi công', 'Dự toán chi phí'], notIncluded: [], popular: true },
        { name: 'Gói Cao Cấp', price: '250.000', unit: 'đ/m²', icon: 'crown', color: 'gold', features: ['Tất cả trong Gói Tiêu Chuẩn', 'Video 3D walkthrough', 'Giám sát thi công miễn phí'], notIncluded: [], popular: false },
      ],
      constructionPackagesTagline: 'Gói thi công',
      constructionPackagesTitle: 'Bảng Giá Thi Công Trọn Gói',
      constructionPackages: [
        { type: 'Căn hộ', basic: '18 - 22 triệu/m²', premium: '25 - 35 triệu/m²', luxury: '40 - 60 triệu/m²' },
        { type: 'Nhà phố', basic: '20 - 25 triệu/m²', premium: '28 - 40 triệu/m²', luxury: '45 - 70 triệu/m²' },
        { type: 'Biệt thự', basic: '25 - 35 triệu/m²', premium: '40 - 55 triệu/m²', luxury: '60 - 100 triệu/m²' },
      ],
      includesTitle: 'Gói Thi Công Trọn Gói Bao Gồm',
      includeItems: ['Thiết kế 3D miễn phí', 'Vật liệu gỗ công nghiệp cao cấp', 'Phụ kiện nhập khẩu', 'Bảo hành 5 năm', 'Vận chuyển & lắp đặt'],
      faqsTitle: 'Câu Hỏi Thường Gặp',
      faqs: [
        { question: 'Giá trên đã bao gồm VAT chưa?', answer: 'Giá trên chưa bao gồm VAT 8%. Hóa đơn VAT sẽ được xuất theo yêu cầu.' },
        { question: 'Thời gian thiết kế mất bao lâu?', answer: 'Tùy quy mô, thời gian thiết kế từ 2-4 tuần cho căn hộ, 3-6 tuần cho biệt thự.' },
        { question: 'Chính sách bảo hành như thế nào?', answer: 'Bảo hành 5 năm cho nội thất gỗ, 2 năm cho phụ kiện.' },
      ],
      ctaTitle: 'Nhận Báo Giá Chi Tiết Miễn Phí',
      ctaDescription: 'Gửi thông tin dự án để nhận báo giá trong vòng 24h',
      seo: {
        metaTitle: 'Bảng Giá Thiết Kế & Thi Công | Nội Thất Tuấn Vương',
        metaDescription: 'Bảng giá thiết kế và thi công nội thất chi tiết, minh bạch. Gói cơ bản từ 150.000đ/m².',
        noIndex: false,
      },
    },
  });
  console.log('✅ Pricing Page seeded');

  // Seed Showroom Page
  await strapi.documents('api::showroom-page.showroom-page').create({
    data: {
      heroTagline: 'Showroom',
      heroTitle: 'Trải Nghiệm Nội Thất Thực Tế',
      heroDescription: 'Ghé thăm showroom để trải nghiệm hơn 1000+ mẫu nội thất cao cấp',
      highlights: [
        { number: '1000+', label: 'Sản phẩm trưng bày' },
        { number: '500m²', label: 'Diện tích showroom' },
        { number: '50+', label: 'Combo nội thất trọn gói' },
      ],
      featuresTagline: 'Không gian trưng bày',
      featuresTitle: 'Khám Phá Các Khu Vực Trưng Bày',
      features: [
        { icon: 'sofa', title: 'Phòng Khách', description: '200+ bộ sofa, bàn trà, kệ TV' },
        { icon: 'bed', title: 'Phòng Ngủ', description: '150+ mẫu giường, tủ quần áo' },
        { icon: 'chef-hat', title: 'Phòng Bếp', description: '100+ mẫu tủ bếp hiện đại' },
      ],
      galleryTagline: 'Hình ảnh showroom',
      galleryTitle: 'Không Gian Trưng Bày Sang Trọng',
      infoTagline: 'Thông tin showroom',
      infoTitle: 'Địa Chỉ & Giờ Mở Cửa',
      address: '123 Nguyễn Văn Linh, Phường Tân Phong, Quận 7, TP.HCM',
      openingHours: '8:00 - 20:00 (Thứ 2 - Chủ nhật)',
      openingNote: 'Mở cửa tất cả các ngày trong tuần',
      phone: '0901 234 567',
      parkingInfo: 'Bãi đậu xe rộng rãi, miễn phí cho khách tham quan',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.123!2d106.699!3d10.727',
      testimonialsTagline: 'Khách hàng nói gì',
      testimonialsTitle: 'Đánh Giá Từ Khách Hàng',
      testimonials: [
        { name: 'Chị Hương', location: 'Quận 7', content: 'Showroom rất đẹp và rộng rãi. Nhân viên tư vấn nhiệt tình.', rating: 5 },
        { name: 'Anh Minh', location: 'Quận 2', content: 'Rất ấn tượng với chất lượng sản phẩm.', rating: 5 },
        { name: 'Chị Lan', location: 'Bình Thạnh', content: 'Không gian trưng bày sang trọng, đa dạng mẫu mã.', rating: 5 },
      ],
      ctaTitle: 'Sẵn Sàng Ghé Thăm Showroom?',
      ctaDescription: 'Đặt lịch hẹn để được đón tiếp chu đáo và nhận ưu đãi đặc biệt',
      seo: {
        metaTitle: 'Showroom Nội Thất | Nội Thất Tuấn Vương',
        metaDescription: 'Tham quan Showroom Nội Thất Tuấn Vương tại Quận 7 với hơn 1000+ mẫu nội thất cao cấp.',
        noIndex: false,
      },
    },
  });
  console.log('✅ Showroom Page seeded');

  // Seed Design Page
  await strapi.documents('api::design-page.design-page').create({
    data: {
      heroTagline: 'Dịch vụ thiết kế',
      heroTitle: 'Thiết Kế Nội Thất Chuyên Nghiệp',
      heroDescription: 'Biến ý tưởng thành hiện thực với đội ngũ kiến trúc sư sáng tạo',
      servicesTagline: 'Các dịch vụ thiết kế',
      servicesTitle: 'Chọn Loại Công Trình Của Bạn',
      processTagline: 'Quy trình thiết kế',
      processTitle: 'Quy Trình Làm Việc Chuyên Nghiệp',
      process: [
        { step: '01', title: 'Khảo sát & Tư vấn', description: 'Gặp gỡ, trao đổi nhu cầu và khảo sát thực tế công trình' },
        { step: '02', title: 'Lên ý tưởng', description: 'Xây dựng concept và phương án thiết kế sơ bộ' },
        { step: '03', title: 'Thiết kế 3D', description: 'Hoàn thiện bản vẽ 3D chân thực với đầy đủ chi tiết' },
        { step: '04', title: 'Bàn giao hồ sơ', description: 'Cung cấp file thiết kế và hỗ trợ thi công' },
      ],
      featuresTagline: 'Tại sao chọn chúng tôi',
      featuresTitle: 'Ưu Điểm Khi Thiết Kế Với Tuấn Vương',
      features: ['Đội ngũ kiến trúc sư giàu kinh nghiệm', 'Thiết kế 3D chân thực, sống động', 'Tư vấn phong thủy miễn phí', 'Đa dạng phong cách thiết kế', 'Hỗ trợ giám sát thi công'],
      ctaTitle: 'Bắt Đầu Dự Án Thiết Kế Của Bạn',
      ctaDescription: 'Liên hệ ngay để được tư vấn miễn phí',
      seo: {
        metaTitle: 'Thiết Kế Nội Thất | Nội Thất Tuấn Vương',
        metaDescription: 'Dịch vụ thiết kế nội thất chuyên nghiệp cho căn hộ, nhà phố, biệt thự.',
        noIndex: false,
      },
    },
  });
  console.log('✅ Design Page seeded');

  // Seed Construction Page
  await strapi.documents('api::construction-page.construction-page').create({
    data: {
      heroTagline: 'Dịch vụ thi công',
      heroTitle: 'Thi Công Nội Thất Trọn Gói',
      heroDescription: 'Từ sản xuất đến lắp đặt, chúng tôi mang đến giải pháp toàn diện',
      advantages: [
        { icon: 'factory', title: 'Xưởng sản xuất riêng', description: 'Xưởng 3000m² với trang thiết bị hiện đại' },
        { icon: 'hammer', title: 'Đội ngũ thợ lành nghề', description: 'Hơn 50 thợ kinh nghiệm 10+ năm' },
        { icon: 'truck', title: 'Đúng tiến độ', description: 'Cam kết bàn giao đúng thời hạn' },
      ],
      servicesTagline: 'Các dịch vụ thi công',
      servicesTitle: 'Chọn Loại Công Trình Của Bạn',
      processTagline: 'Quy trình thi công',
      processTitle: 'Quy Trình Thi Công Chuyên Nghiệp',
      process: [
        { step: '01', title: 'Ký hợp đồng', description: 'Xác nhận thiết kế và ký hợp đồng chi tiết' },
        { step: '02', title: 'Sản xuất', description: 'Sản xuất tại xưởng với quy trình chuẩn' },
        { step: '03', title: 'Thi công', description: 'Lắp đặt tại công trình với đội ngũ thợ lành nghề' },
        { step: '04', title: 'Nghiệm thu', description: 'Kiểm tra chất lượng và bàn giao' },
      ],
      featuresTagline: 'Tại sao chọn chúng tôi',
      featuresTitle: 'Cam Kết Chất Lượng Thi Công',
      features: ['Xưởng sản xuất riêng 3000m²', 'Đội ngũ thợ lành nghề 10+ năm kinh nghiệm', 'Vật liệu cao cấp, nhập khẩu', 'Bảo hành dài hạn 5-10 năm', 'Đúng tiến độ cam kết'],
      ctaTitle: 'Bắt Đầu Thi Công Ngôi Nhà Mơ Ước',
      ctaDescription: 'Liên hệ ngay để được khảo sát miễn phí',
      seo: {
        metaTitle: 'Thi Công Nội Thất | Nội Thất Tuấn Vương',
        metaDescription: 'Dịch vụ thi công nội thất trọn gói với xưởng sản xuất riêng 3000m².',
        noIndex: false,
      },
    },
  });
  console.log('✅ Construction Page seeded');

  // Seed Projects Page
  await strapi.documents('api::projects-page.projects-page').create({
    data: {
      heroTagline: 'Dự án',
      heroTitle: 'Dự Án Đã Hoàn Thành',
      heroDescription: 'Khám phá các dự án thiết kế và thi công nội thất thực tế',
      stats: [
        { number: '5000+', label: 'Dự án hoàn thành' },
        { number: '98%', label: 'Khách hàng hài lòng' },
        { number: '15+', label: 'Năm kinh nghiệm' },
      ],
      gridTitle: 'Các Dự Án Nổi Bật',
      ctaTitle: 'Muốn Có Dự Án Như Thế Này?',
      ctaDescription: 'Liên hệ ngay để được tư vấn và nhận báo giá miễn phí',
      seo: {
        metaTitle: 'Dự Án Nội Thất | Nội Thất Tuấn Vương',
        metaDescription: 'Xem các dự án thiết kế và thi công nội thất đã hoàn thành tại Nội Thất Tuấn Vương.',
        noIndex: false,
      },
    },
  });
  console.log('✅ Projects Page seeded');

  // Seed Products Page
  await strapi.documents('api::products-page.products-page').create({
    data: {
      heroTagline: 'Sản phẩm',
      heroTitle: 'Sản Phẩm Nội Thất Cao Cấp',
      heroDescription: 'Khám phá bộ sưu tập nội thất đa dạng với chất lượng hàng đầu',
      categoryShowcaseTitle: 'Mua Sắm Theo Danh Mục',
      ctaTitle: 'Cần Tư Vấn Chọn Sản Phẩm?',
      ctaDescription: 'Liên hệ ngay để được tư vấn miễn phí',
      seo: {
        metaTitle: 'Sản Phẩm Nội Thất | Nội Thất Tuấn Vương',
        metaDescription: 'Mua sản phẩm nội thất cao cấp: sofa, giường, tủ bếp. Bảo hành 5 năm.',
        noIndex: false,
      },
    },
  });
  console.log('✅ Products Page seeded');

  // Seed News Page
  await strapi.documents('api::news-page.news-page').create({
    data: {
      heroTagline: 'Blog',
      heroTitle: 'Tin Tức & Kiến Thức Nội Thất',
      heroDescription: 'Cập nhật xu hướng, kinh nghiệm và mẹo hay về thiết kế nội thất',
      gridTitle: 'Bài Viết Mới Nhất',
      ctaTitle: 'Cần Tư Vấn Thiết Kế?',
      ctaDescription: 'Liên hệ ngay để được tư vấn miễn phí từ đội ngũ chuyên gia',
      seo: {
        metaTitle: 'Tin Tức Nội Thất | Nội Thất Tuấn Vương',
        metaDescription: 'Cập nhật tin tức, xu hướng thiết kế nội thất mới nhất.',
        noIndex: false,
      },
    },
  });
  console.log('✅ News Page seeded');

  // Seed Video Page
  await strapi.documents('api::video-page.video-page').create({
    data: {
      heroTagline: 'Video',
      heroTitle: 'Video Nội Thất',
      heroDescription: 'Xem video review, hướng dẫn và tour tham quan các dự án',
      gridTitle: 'Video Mới Nhất',
      youtubeChannelUrl: 'https://youtube.com/@noithattuanvuong',
      youtubeCTATitle: 'Đăng Ký Kênh YouTube',
      youtubeCTADescription: 'Theo dõi kênh YouTube để nhận thông báo video mới nhất',
      seo: {
        metaTitle: 'Video Nội Thất | Nội Thất Tuấn Vương',
        metaDescription: 'Xem video review dự án nội thất, hướng dẫn và tour showroom.',
        noIndex: false,
      },
    },
  });
  console.log('✅ Video Page seeded');

  console.log('🎉 All data seeded successfully!');
  SEED DATA DISABLED */
};
