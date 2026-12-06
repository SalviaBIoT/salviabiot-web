export interface PageMetaDictionary {
  title: string;
  description: string;
  path: string;
}

export interface BriefDictionary {
  sectionCode: string;
  sectionTitle: string;
  sectionSubtitle: string;
  steps: {
    id: 1 | 2 | 3;
    short: string;
    title: string;
  }[];
  stepperAriaLabel: string;
  projectTypes: string[];
  altitudeRanges: string[];
  domainOptions: string[];
  connectivityOptions: string[];
  scaleOptions: string[];
  step1: {
    projectTypeLabel: string;
    orgLabel: string;
    orgPlaceholder: string;
    placeLabel: string;
    placePlaceholder: string;
    altitudeTitle: string;
    altitudeHint: string;
    exactAltitudeLabel: string;
    exactAltitudePlaceholder: string;
  };
  step2: {
    domainsLabel: string;
    connectivityLabel: string;
    scaleLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
  };
  step3: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailInvalidMsg: string;
    emailValidMsg: string;
    emailHintMsg: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneInvalidMsg: string;
    phoneReadyPrefix: string;
    phoneHintMsg: string;
    privacyStrong: string;
    privacyBody: string;
    privacyLinkLabel: string;
    privacyPath: string;
  };
  nav: {
    prev: string;
    next: string;
    stepOf: string;
    readyToSend: string;
  };
  sidebar: {
    title: string;
    statusError: string;
    statusReady: string;
    statusWaiting: string;
    emptyTitle: string;
    emptySubtitle: string;
    fixErrorPrefix: string;
    fixEmailField: string;
    fixPhoneField: string;
    fixErrorSuffix: string;
    goToStep3: string;
    returnChannelHintPrefix: string;
    returnChannelStep3: string;
    returnChannelHintSuffix: string;
    privacyHintPrefix: string;
    privacyHintSuffix: string;
    sendingLabel: string;
    submitLabel: string;
    openEmailClient: string;
    sendWhatsApp: string;
    copiedLabel: string;
    copyLabel: string;
    fallbackDefault: string;
    fallbackNetwork: string;
    sentWithCopy: string;
    sentNoCopy: string;
  };
  confirmation: {
    badgePrefix: string;
    thanksNamed: string;
    thanksAnon: string;
    registeredLead: string;
    registeredTrail: string;
    replyWithCopyPrefix: string;
    replyWithCopyMiddle: string;
    slaHighlight: string;
    replyNoCopyPrefix: string;
    scheduleCall: string;
    continueWhatsApp: string;
    createAnother: string;
    hideSummary: string;
    showSummary: string;
    summaryTitle: string;
    copiedShort: string;
    copyShort: string;
  };
  briefTextHeader: string;
  briefTextFooter: string;
}

export interface SiteDictionary {
  meta: {
    home: PageMetaDictionary;
    stations: PageMetaDictionary;
    intelligence: PageMetaDictionary;
    evidence: PageMetaDictionary;
    pilots: PageMetaDictionary;
    docs: PageMetaDictionary;
    team: PageMetaDictionary;
    privacy: PageMetaDictionary;
    terms: PageMetaDictionary;
  };
  brief: BriefDictionary;
  enViews: {
    home: {
      eyebrow: string;
      titleLead: string;
      titleAccent: string;
      subtitle: string;
      ctaPilot: string;
      ctaEvidence: string;
      cards: {
        code: string;
        title: string;
        body: string;
        linkLabel: string;
        to: string;
        accentClass: string;
      }[];
    };
    stations: {
      eyebrow: string;
      title: string;
      subtitle: string;
      rows: {
        name: string;
        status: string;
        domain: string;
        detail: string;
      }[];
    };
    evidence: {
      eyebrow: string;
      title: string;
      summary: string;
      downloadCta: string;
      interactiveCta: string;
      forensicTitle: string;
      findings: {
        label: string;
        detail: string;
      }[];
    };
    pilots: {
      eyebrow: string;
      title: string;
      body: string;
      emailPrefix: string;
      spanishCta: string;
    };
    intelligence: {
      eyebrow: string;
      title: string;
      subtitle: string;
      savia: {
        tag: string;
        title: string;
        bullets: string[];
      };
      mandarin: {
        tag: string;
        title: string;
        bullets: string[];
        cta: string;
      };
    };
    docs: {
      eyebrow: string;
      title: string;
      subtitle: string;
      glossaryTitle: string;
      glossary: {
        term: string;
        origin: string;
        meaning: string;
      }[];
      culturalTitle: string;
      culturalBody: string;
    };
    team: {
      eyebrow: string;
      title: string;
      subtitle: string;
      utpTitle: string;
      utpBody: string;
      noctuaTitle: string;
      noctuaBody: string;
    };
    privacy: {
      eyebrow: string;
      title: string;
      bindingNote: string;
      bindingLink: string;
      controllerLabel: string;
      controllerBody: string;
      purposeLabel: string;
      purposeBody: string;
      sovereigntyLabel: string;
      sovereigntyBody: string;
    };
    terms: {
      eyebrow: string;
      title: string;
      bindingNote: string;
      bindingLink: string;
      scopeLabel: string;
      scopeBody: string;
      licensesLabel: string;
      licensesBody: string;
      trademarksLabel: string;
      trademarksBody: string;
    };
  };
}
