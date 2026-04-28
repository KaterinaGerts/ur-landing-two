import type { Schema, Struct } from '@strapi/strapi';

export interface SharedAboutStat extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_stats';
  info: {
    displayName: 'about-stat';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedAboutValue extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_values';
  info: {
    displayName: 'about-value';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    iconKey: Schema.Attribute.Enumeration<['zap', 'target', 'users', 'award']> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedContactItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_contact_items';
  info: {
    displayName: 'contact-item';
  };
  attributes: {
    href: Schema.Attribute.String;
    line1: Schema.Attribute.String & Schema.Attribute.Required;
    line2: Schema.Attribute.String;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<
      ['phone', 'email', 'address', 'schedule']
    > &
      Schema.Attribute.Required;
  };
}

export interface SharedPricingPlan extends Struct.ComponentSchema {
  collectionName: 'components_shared_pricing_plans';
  info: {
    displayName: 'pricing-plan';
  };
  attributes: {
    features: Schema.Attribute.Component<'shared.pricing-plan-feature', true>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    popular: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    time: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedPricingPlanFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_pricing_plan_features';
  info: {
    displayName: 'pricing-plan-feature';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedPrivacySection extends Struct.ComponentSchema {
  collectionName: 'components_shared_privacy_sections';
  info: {
    displayName: 'privacy-section';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedServiceFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_service_features';
  info: {
    displayName: 'service-feature';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTag extends Struct.ComponentSchema {
  collectionName: 'components_shared_tags';
  info: {
    displayName: 'tag';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTeamMember extends Struct.ComponentSchema {
  collectionName: 'components_shared_team_members';
  info: {
    displayName: 'team-member';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTextParagraph extends Struct.ComponentSchema {
  collectionName: 'components_shared_text_paragraphs';
  info: {
    displayName: 'text-paragraph';
  };
  attributes: {
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.about-stat': SharedAboutStat;
      'shared.about-value': SharedAboutValue;
      'shared.contact-item': SharedContactItem;
      'shared.pricing-plan': SharedPricingPlan;
      'shared.pricing-plan-feature': SharedPricingPlanFeature;
      'shared.privacy-section': SharedPrivacySection;
      'shared.service-feature': SharedServiceFeature;
      'shared.tag': SharedTag;
      'shared.team-member': SharedTeamMember;
      'shared.text-paragraph': SharedTextParagraph;
    }
  }
}
