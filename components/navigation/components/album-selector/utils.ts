import { trackEvent, GA_EVENTS } from '@/analytics';

export const updateUrl = (asQueryParams: string): void => {
  const newParams = new URLSearchParams(window.location.search);
  newParams.set('album', asQueryParams);
  const newUrl = `/?${newParams.toString()}`;
  window.history.replaceState(null, '', newUrl);
};

export const handleShare = async (): Promise<void> => {
  const url = window.location.href;
  try {
    if (navigator.share) {
      await navigator.share({ url });
      trackEvent(GA_EVENTS.SHARING.SHARE_NATIVE);
    } else {
      await navigator.clipboard.writeText(url);
      trackEvent(GA_EVENTS.SHARING.SHARE_CLIPBOARD);
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === 'Abort Error') {
      return;
    }
    trackEvent(GA_EVENTS.SHARING.SHARE_FAILED);
  }
};
