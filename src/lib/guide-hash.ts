const guideHash = '#how-it-works';
const openedInApp = 'guide-opened-in-app';

export const isGuideHash = () => window.location.hash === guideHash;

export const openGuide = () => {
  window.location.hash = guideHash;
};

export const closeGuide = () => {
  // After a visit that started on the guide, going back would leave the app.
  if (window.history.state === openedInApp) return window.history.back();
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
  window.dispatchEvent(new Event('hashchange'));
};

export const watchGuideHash = (onChange: () => void) => {
  const handleChange = () => {
    if (isGuideHash()) window.history.replaceState(openedInApp, '');
    onChange();
  };
  window.addEventListener('hashchange', handleChange);
  return () => window.removeEventListener('hashchange', handleChange);
};
