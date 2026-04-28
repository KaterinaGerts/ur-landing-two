const STRAPI_BASE_URL = import.meta.env.VITE_STRAPI_URL ?? 'http://localhost:1337';

type LeadPayload = {
  name: string;
  phone: string;
  telegram: string;
  task: string;
  source: string;
};

type ContactItem = {
  type: 'phone' | 'email' | 'address' | 'schedule';
  title: string;
  line1: string;
  line2?: string;
  href?: string;
  order?: number;
};

export type ContactsPageContent = {
  heroTitle: string;
  heroSubtitle: string;
  successTitle: string;
  submitButtonText: string;
  loadingButtonText: string;
  telegramTitle: string;
  telegramSubtitle: string;
  telegramUrl: string;
  contactItems: ContactItem[];
};

type AboutValue = {
  iconKey: 'zap' | 'target' | 'users' | 'award';
  title: string;
  description: string;
};

type AboutStat = {
  value: string;
  label: string;
};

type AboutTeamMember = {
  name: string;
  role: string;
};

type AboutStoryParagraph = {
  text: string;
  order?: number;
};

export type AboutPageContent = {
  title: string;
  subtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  valuesTitle: string;
  values: AboutValue[];
  stats: AboutStat[];
  teamTitle: string;
  team: AboutTeamMember[];
  seoTitle: string;
  seoDescription: string;
};

export async function sendLeadToStrapi(payload: LeadPayload) {
  const response = await fetch(`${STRAPI_BASE_URL}/api/lead-submissions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      data: payload,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Strapi request failed: ${response.status} ${message}`);
  }

  return response.json();
}

export async function getContactsPageContent(locale?: string): Promise<ContactsPageContent | null> {
  const localeQuery = locale ? `&locale=${encodeURIComponent(locale)}` : '';
  const response = await fetch(
    `${STRAPI_BASE_URL}/api/contacts-page?populate[contactItems][populate]=*&publicationState=live${localeQuery}`,
  );

  if (!response.ok) {
    throw new Error(`Strapi request failed: ${response.status}`);
  }

  const json = (await response.json()) as {
    data?: {
      heroTitle?: string;
      heroSubtitle?: string;
      successTitle?: string;
      submitButtonText?: string;
      loadingButtonText?: string;
      telegramTitle?: string;
      telegramSubtitle?: string;
      telegramUrl?: string;
      contactItems?: ContactItem[];
    } | null;
  };

  if (!json.data) {
    return null;
  }

  const contactItems = Array.isArray(json.data.contactItems)
    ? [...json.data.contactItems].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : [];

  return {
    heroTitle: json.data.heroTitle ?? '',
    heroSubtitle: json.data.heroSubtitle ?? '',
    successTitle: json.data.successTitle ?? '',
    submitButtonText: json.data.submitButtonText ?? '',
    loadingButtonText: json.data.loadingButtonText ?? '',
    telegramTitle: json.data.telegramTitle ?? '',
    telegramSubtitle: json.data.telegramSubtitle ?? '',
    telegramUrl: json.data.telegramUrl ?? '',
    contactItems,
  };
}

export async function getAboutPageContent(locale: string): Promise<AboutPageContent | null> {
  const response = await fetch(
    `${STRAPI_BASE_URL}/api/about-page?locale=${encodeURIComponent(locale)}&publicationState=live`,
  );

  if (!response.ok) {
    throw new Error(`Strapi request failed: ${response.status}`);
  }

  const json = (await response.json()) as {
    data?: {
      title?: string;
      subtitle?: string;
      storyTitle?: string;
      storyParagraphs?: AboutStoryParagraph[];
      valuesTitle?: string;
      values?: AboutValue[];
      stats?: AboutStat[];
      teamTitle?: string;
      team?: AboutTeamMember[];
      seoTitle?: string;
      seoDescription?: string;
    } | null;
  };

  if (!json.data) {
    return null;
  }

  const storyParagraphs = Array.isArray(json.data.storyParagraphs)
    ? [...json.data.storyParagraphs]
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((item) => item.text)
        .filter(Boolean)
    : [];

  return {
    title: json.data.title ?? '',
    subtitle: json.data.subtitle ?? '',
    storyTitle: json.data.storyTitle ?? '',
    storyParagraphs,
    valuesTitle: json.data.valuesTitle ?? '',
    values: Array.isArray(json.data.values) ? json.data.values : [],
    stats: Array.isArray(json.data.stats) ? json.data.stats : [],
    teamTitle: json.data.teamTitle ?? '',
    team: Array.isArray(json.data.team) ? json.data.team : [],
    seoTitle: json.data.seoTitle ?? '',
    seoDescription: json.data.seoDescription ?? '',
  };
}
