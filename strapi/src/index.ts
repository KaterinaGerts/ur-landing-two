export default {
  register() {},

  async bootstrap({ strapi }) {
    const now = new Date().toISOString()
    const isUniqueConstraintError = (error: unknown) => {
      if (!(error instanceof Error)) return false
      return error.message.includes('must be unique')
    }

    const ensureSingleLocale = async (
      uid: string,
      locale: 'ru' | 'en',
      data: Record<string, unknown>,
    ) => {
      const count = await strapi.db.query(uid).count({ where: { locale } })
      if (count > 0) return
      try {
        await strapi.entityService.create(uid, {
          data: {
            ...data,
            locale,
            publishedAt: now,
          },
        })
      } catch (error) {
        if (!isUniqueConstraintError(error)) {
          throw error
        }
      }
    }

    const ensureCollectionLocale = async (
      uid: string,
      locale: 'ru' | 'en',
      items: Record<string, unknown>[],
    ) => {
      const count = await strapi.db.query(uid).count({ where: { locale } })
      if (count > 0) return
      for (const item of items) {
        try {
          await strapi.entityService.create(uid, {
            data: {
              ...item,
              locale,
              publishedAt: now,
            },
          })
        } catch (error) {
          if (!isUniqueConstraintError(error)) {
            throw error
          }
        }
      }
    }

    await ensureSingleLocale('api::home-page.home-page', 'ru', {
      title: 'UR Dev — Разработка сайтов нового поколения',
      subtitle: 'Быстро. Красиво. SEO-ready. Под ключ.',
      seoTitle: 'UR Dev — Разработка сайтов нового поколения',
      seoDescription:
        'UR Dev — разработка сайтов любой сложности. От лендинга за 1 день до масштабных платформ.',
    })
    await ensureSingleLocale('api::home-page.home-page', 'en', {
      title: 'UR Dev — Next Generation Web Development',
      subtitle: 'Fast. Beautiful. SEO-ready. Turnkey.',
      seoTitle: 'UR Dev — Next Generation Web Development',
      seoDescription:
        'UR Dev — web development of any complexity. From landing page in 1 day to large-scale platforms.',
    })

    await ensureSingleLocale('api::about-page.about-page', 'ru', {
      title: 'О нас',
      subtitle: 'UR Dev — разработка сайтов нового поколения',
      storyTitle: 'Наша история',
      storyParagraphs: [
        {
          text: 'UR Dev начала свой путь в 2020 году как небольшая команда энтузиастов.',
          order: 1,
        },
        {
          text: 'За 5 лет мы выросли в полноценную студию и запустили более 50 проектов.',
          order: 2,
        },
      ],
      valuesTitle: 'Наши ценности',
      values: [
        { iconKey: 'zap', title: 'Скорость', description: 'Запускаем проекты быстро.' },
        { iconKey: 'target', title: 'Качество', description: 'Фокус на результате.' },
      ],
      stats: [
        { value: '50+', label: 'Проектов' },
        { value: '5', label: 'Лет на рынке' },
      ],
      teamTitle: 'Команда',
      team: [
        { name: 'Александр', role: 'CEO & Founder' },
        { name: 'Мария', role: 'Lead Designer' },
      ],
      seoTitle: 'О нас — UR Dev',
      seoDescription: 'UR Dev — команда профессионалов в разработке сайтов.',
    })
    await ensureSingleLocale('api::about-page.about-page', 'en', {
      title: 'About',
      subtitle: 'UR Dev - next generation web development',
      storyTitle: 'Our story',
      storyParagraphs: [
        { text: 'UR Dev started in 2020 as a small team of enthusiasts.', order: 1 },
        { text: 'In five years we launched over 50 projects.', order: 2 },
      ],
      valuesTitle: 'Our values',
      values: [
        { iconKey: 'zap', title: 'Speed', description: 'We launch projects quickly.' },
        { iconKey: 'target', title: 'Quality', description: 'We focus on outcome.' },
      ],
      stats: [
        { value: '50+', label: 'Projects' },
        { value: '5', label: 'Years on market' },
      ],
      teamTitle: 'Team',
      team: [
        { name: 'Alexander', role: 'CEO & Founder' },
        { name: 'Maria', role: 'Lead Designer' },
      ],
      seoTitle: 'About — UR Dev',
      seoDescription: 'UR Dev — a team of professional web developers.',
    })

    await ensureSingleLocale('api::contacts-page.contacts-page', 'ru', {
      heroTitle: 'Контакты',
      heroSubtitle:
        'Готовы обсудить ваш проект? Оставьте заявку или свяжитесь с нами напрямую',
      successTitle: 'Спасибо! Мы свяжемся с вами в ближайшее время.',
      submitButtonText: 'Отправить',
      loadingButtonText: 'Отправка...',
      telegramTitle: 'Telegram',
      telegramSubtitle: '@urdev',
      telegramUrl: 'https://t.me/urdev',
      contactItems: [
        { type: 'phone', title: 'Телефон', line1: '+7 (999) 999-99-99', href: 'tel:+79999999999' },
        { type: 'email', title: 'Email', line1: 'hello@urdev.ru', href: 'mailto:hello@urdev.ru' },
        { type: 'address', title: 'Адрес', line1: 'Москва, Россия' },
      ],
    })
    await ensureSingleLocale('api::contacts-page.contacts-page', 'en', {
      heroTitle: 'Contacts',
      heroSubtitle: 'Ready to discuss your project? Leave a request or contact us directly',
      successTitle: 'Thank you! We will contact you soon.',
      submitButtonText: 'Submit',
      loadingButtonText: 'Sending...',
      telegramTitle: 'Telegram',
      telegramSubtitle: '@urdev',
      telegramUrl: 'https://t.me/urdev',
      contactItems: [
        { type: 'phone', title: 'Phone', line1: '+7 (999) 999-99-99', href: 'tel:+79999999999' },
        { type: 'email', title: 'Email', line1: 'hello@urdev.ru', href: 'mailto:hello@urdev.ru' },
        { type: 'address', title: 'Address', line1: 'Moscow, Russia' },
      ],
    })

    await ensureSingleLocale('api::pricing-page.pricing-page', 'ru', {
      title: 'Цены',
      subtitle: 'Прозрачное ценообразование без скрытых платежей',
      seoTitle: 'Цены — UR Dev',
      seoDescription: 'Стоимость разработки сайтов в UR Dev.',
      popularLabel: 'Популярное',
      orderButtonText: 'Заказать',
      customTitle: 'Нужен индивидуальный расчёт?',
      customSubtitle: 'Каждый проект уникален. Мы подготовим точную смету.',
      customButtonText: 'Получить расчёт',
      plans: [
        {
          name: 'Лендинг',
          price: 'от 50 000 ₽',
          time: '1-5 дней',
          popular: false,
          order: 1,
          features: [{ text: 'Уникальный дизайн' }, { text: 'Адаптивная вёрстка' }],
        },
        {
          name: 'Корпоративный',
          price: 'от 100 000 ₽',
          time: '7-14 дней',
          popular: true,
          order: 2,
          features: [{ text: 'До 10 страниц' }, { text: 'SEO-оптимизация' }],
        },
      ],
    })
    await ensureSingleLocale('api::pricing-page.pricing-page', 'en', {
      title: 'Pricing',
      subtitle: 'Transparent pricing without hidden fees',
      seoTitle: 'Pricing — UR Dev',
      seoDescription: 'Website development pricing at UR Dev.',
      popularLabel: 'Popular',
      orderButtonText: 'Order',
      customTitle: 'Need a custom quote?',
      customSubtitle: 'Every project is unique. We will prepare an accurate estimate.',
      customButtonText: 'Get a quote',
      plans: [
        {
          name: 'Landing Page',
          price: 'from $500',
          time: '1-5 days',
          popular: false,
          order: 1,
          features: [{ text: 'Unique design' }, { text: 'Responsive layout' }],
        },
        {
          name: 'Corporate',
          price: 'from $1000',
          time: '7-14 days',
          popular: true,
          order: 2,
          features: [{ text: 'Up to 10 pages' }, { text: 'SEO optimization' }],
        },
      ],
    })

    await ensureSingleLocale('api::privacy-page.privacy-page', 'ru', {
      title: 'Политика конфиденциальности',
      seoTitle: 'Политика конфиденциальности — UR Dev',
      updatedLabel: 'Последнее обновление: январь 2025',
      sections: [
        { title: '1. Общие положения', text: 'Мы бережно относимся к персональным данным.' },
        { title: '2. Контакты', text: 'По вопросам политики: hello@urdev.ru' },
      ],
    })
    await ensureSingleLocale('api::privacy-page.privacy-page', 'en', {
      title: 'Privacy Policy',
      seoTitle: 'Privacy Policy — UR Dev',
      updatedLabel: 'Last updated: January 2025',
      sections: [
        { title: '1. General Provisions', text: 'We treat personal data responsibly.' },
        { title: '2. Contacts', text: 'Privacy questions: hello@urdev.ru' },
      ],
    })

    await ensureSingleLocale('api::blog-page.blog-page', 'ru', {
      title: 'Блог',
      subtitle: 'Полезные материалы о разработке и продвижении сайтов',
      seoTitle: 'Блог — UR Dev',
      seoDescription: 'Блог UR Dev о разработке сайтов, дизайне и SEO.',
    })
    await ensureSingleLocale('api::blog-page.blog-page', 'en', {
      title: 'Blog',
      subtitle: 'Useful materials about development, design, and promotion',
      seoTitle: 'Blog — UR Dev',
      seoDescription: 'UR Dev blog about web development, design and SEO.',
    })

    await ensureSingleLocale('api::cases-page.cases-page', 'ru', {
      title: 'Кейсы',
      subtitle: 'Реальные проекты с измеримыми результатами',
      seoTitle: 'Кейсы — UR Dev',
      seoDescription: 'Реальные проекты UR Dev с результатами.',
    })
    await ensureSingleLocale('api::cases-page.cases-page', 'en', {
      title: 'Cases',
      subtitle: 'Real projects with measurable results',
      seoTitle: 'Case Studies — UR Dev',
      seoDescription: 'Real UR Dev projects with measurable outcomes.',
    })

    await ensureSingleLocale('api::service-page.service-page', 'ru', {
      title: 'Услуги',
      subtitle: 'Разработка и дизайн под бизнес-задачи',
      seoTitle: 'Услуги — UR Dev',
      seoDescription: 'Услуги UR Dev: от лендингов до сложных платформ.',
    })
    await ensureSingleLocale('api::service-page.service-page', 'en', {
      title: 'Services',
      subtitle: 'Development and design for business goals',
      seoTitle: 'Services — UR Dev',
      seoDescription: 'UR Dev services: from landing pages to complex platforms.',
    })

    await ensureCollectionLocale('api::service-item.service-item', 'ru', [
      {
        title: 'Разработка лендингов',
        slug: 'landing-ru',
        description: 'Продающие одностраничные сайты для быстрого запуска.',
        iconKey: 'layout',
        price: 'от 50 000 ₽',
        timeline: '1-5 дней',
        order: 1,
        features: [{ text: 'Уникальный дизайн' }, { text: 'Форма захвата лидов' }],
      },
      {
        title: 'Корпоративные сайты',
        slug: 'corporate-ru',
        description: 'Представительские сайты компаний.',
        iconKey: 'building2',
        price: 'от 100 000 ₽',
        timeline: '7-14 дней',
        order: 2,
        features: [{ text: 'До 10 страниц' }, { text: 'SEO-оптимизация' }],
      },
    ])
    await ensureCollectionLocale('api::service-item.service-item', 'en', [
      {
        title: 'Landing Page Development',
        slug: 'landing-en',
        description: 'High-converting single-page websites.',
        iconKey: 'layout',
        price: 'from $500',
        timeline: '1-5 days',
        order: 1,
        features: [{ text: 'Unique design' }, { text: 'Lead capture form' }],
      },
      {
        title: 'Corporate Websites',
        slug: 'corporate-en',
        description: 'Representative company websites.',
        iconKey: 'building2',
        price: 'from $1000',
        timeline: '7-14 days',
        order: 2,
        features: [{ text: 'Up to 10 pages' }, { text: 'SEO optimization' }],
      },
    ])

    await ensureCollectionLocale('api::case-item.case-item', 'ru', [
      {
        title: 'Кейс: Aurora Fintech',
        slug: 'aurora-fintech-ru',
        niche: 'Финтех',
        task: 'Запустить продуктовый лендинг',
        solution: 'Дизайн + фронтенд + аналитика',
        timeline: '14 дней',
        growth: '+320% конверсии',
        order: 1,
        tags: [{ label: 'E-commerce' }, { label: 'Premium' }],
      },
    ])
    await ensureCollectionLocale('api::case-item.case-item', 'en', [
      {
        title: 'Case: Aurora Fintech',
        slug: 'aurora-fintech-en',
        niche: 'Fintech',
        task: 'Launch product landing',
        solution: 'Design + frontend + analytics',
        timeline: '14 days',
        growth: '+320% conversion',
        order: 1,
        tags: [{ label: 'E-commerce' }, { label: 'Premium' }],
      },
    ])

    await ensureCollectionLocale('api::blog-post.blog-post', 'ru', [
      {
        title: 'Сколько стоит разработка сайта в 2025 году',
        slug: 'website-cost-2025-ru',
        excerpt: 'Разбираем факторы ценообразования.',
        content: '<p>Контент статьи...</p>',
        publishedLabel: '15 января 2025',
        readTime: '5 мин',
        order: 1,
        tags: [{ label: 'Цены' }, { label: 'Обучение' }],
      },
    ])
    await ensureCollectionLocale('api::blog-post.blog-post', 'en', [
      {
        title: 'How Much Does Website Development Cost in 2025?',
        slug: 'website-cost-2025-en',
        excerpt: 'Pricing factors explained.',
        content: '<p>Article content...</p>',
        publishedLabel: 'January 15, 2025',
        readTime: '5 min',
        order: 1,
        tags: [{ label: 'Pricing' }, { label: 'Education' }],
      },
    ])

    const publicRole = await strapi.db
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'public' } })

    if (publicRole) {
      const publicActions = [
        'api::home-page.home-page.find',
        'api::home-page.home-page.findOne',
        'api::about-page.about-page.find',
        'api::about-page.about-page.findOne',
        'api::contacts-page.contacts-page.find',
        'api::contacts-page.contacts-page.findOne',
        'api::pricing-page.pricing-page.find',
        'api::pricing-page.pricing-page.findOne',
        'api::privacy-page.privacy-page.find',
        'api::privacy-page.privacy-page.findOne',
        'api::blog-page.blog-page.find',
        'api::blog-page.blog-page.findOne',
        'api::cases-page.cases-page.find',
        'api::cases-page.cases-page.findOne',
        'api::service-page.service-page.find',
        'api::service-page.service-page.findOne',
        'api::blog-post.blog-post.find',
        'api::blog-post.blog-post.findOne',
        'api::case-item.case-item.find',
        'api::case-item.case-item.findOne',
        'api::service-item.service-item.find',
        'api::service-item.service-item.findOne',
        'api::lead-submission.lead-submission.create',
      ]

      for (const action of publicActions) {
        const existingPermission = await strapi.db
          .query('plugin::users-permissions.permission')
          .findOne({
            where: { action },
          })

        if (!existingPermission) {
          await strapi.db.query('plugin::users-permissions.permission').create({
            data: {
              action,
              role: publicRole.id,
              enabled: true,
            },
          })
        }
      }
    }
  },
}
