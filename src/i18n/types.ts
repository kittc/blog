export interface UIStrings {
  nav: {
    home: string;
    posts: string;
    notes: string;
    tags: string;
    about: string;
    archives: string;
    search: string;
  };
  post: {
    publishedAt: string;
    updatedAt: string;
    share: string;
    shareCopied: string;
    shareCopyFailed: string;
    tagLabel: string;
    backToTop: string;
    goBack: string;
    editPage: string;
    previousPost: string;
    nextPost: string;
  };
  pagination: {
    prev: string;
    next: string;
    /** Current page template, e.g. "第 {{page}} 页" */
    page: string;
  };
  home: {
    socialLinks: string;
    featured: string;
    recentPosts: string;
    allPosts: string;
  };
  footer: {
    copyright: string;
    allRightsReserved: string;
  };
  pages: {
    tagTitle: string;
    tagDesc: string;

    tagsTitle: string;
    tagsDesc: string;

    postsTitle: string;
    postsDesc: string;

    notesTitle: string;
    notesDesc: string;
    notesEmpty: string;
    notesTagDesc: string;

    archivesTitle: string;
    archivesDesc: string;

    searchTitle: string;
    searchDesc: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    searchPlaceholder: string;
    noResults: string;
    goToPreviousPage: string;
    goToNextPage: string;
  };
  compose: {
    open: string;
    title: string;
    close: string;
    bodyLabel: string;
    bodyPlaceholder: string;
    tagsLabel: string;
    tagsPlaceholder: string;
    hint: string;
    publish: string;
    cancel: string;
    clear: string;
    hide: string;
    empty: string;
    copiedFallback: string;
  };
  composePost: {
    open: string;
    title: string;
    close: string;
    titleLabel: string;
    titlePlaceholder: string;
    descLabel: string;
    descPlaceholder: string;
    tagsLabel: string;
    tagsPlaceholder: string;
    slugLabel: string;
    slugPlaceholder: string;
    bodyLabel: string;
    bodyPlaceholder: string;
    write: string;
    preview: string;
    previewEmpty: string;
    draft: string;
    hint: string;
    publish: string;
    cancel: string;
    clear: string;
    hide: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyBody: string;
    copiedFallback: string;
  };
  notFound: {
    title: string;
    message: string;
    goHome: string;
  };
}
