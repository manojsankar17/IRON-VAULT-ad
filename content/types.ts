export type NavItem = {
  readonly label: string;
  readonly href: `#${string}`;
};

export type OpeningHours = {
  readonly days: string;
  readonly hours: string;
};

export type SiteContact = {
  readonly addressLines: readonly string[];
  readonly phone: string;
  readonly phoneNote: string;
  readonly email: string;
  readonly emailNote: string;
  readonly whatsappLabel: string;
  readonly hours: readonly OpeningHours[];
};

export type SiteConfig = {
  readonly name: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly description: string;
  readonly demo: {
    readonly label: string;
    readonly badgeLabel: string;
    readonly notice: string;
    readonly shortNotice: string;
    readonly footer: string;
  };
  readonly nav: readonly NavItem[];
  readonly contact: SiteContact;
};
