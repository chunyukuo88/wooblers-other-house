import { handleShare } from '../utils';
import { trackEvent, GA_EVENTS } from '@/analytics';
import {
  setUpAbortedSharing,
  setUpCookies,
  setUpNavigatorClipboardWriteText,
  setUpNavigatorError,
  setUpNavigatorShare,
  setUpWindowLocation,
} from './fixtures';

jest.mock('../../../../../app/analytics');

beforeEach(() => {
  (trackEvent as jest.Mock).mockImplementationOnce(jest.fn());
});
afterEach(() => jest.clearAllMocks());

describe('handleShare()', () => {
  describe('SCENARIOS: Tracking', () => {
    const href = 'https://www.example.com';
    describe('WHEN: the user is able to share via the navigator share method', () => {
      it('THEN: tracks that action', async () => {
        await setUpWindowLocation(href);
        await setUpNavigatorShare();

        await handleShare();

        expect(trackEvent).toHaveBeenCalledTimes(1);
        expect(trackEvent).toHaveBeenCalledWith(GA_EVENTS.SHARING.SHARE_NATIVE);
      });
    });
    describe('WHEN: the user is able to share via the navigator clipboard method', () => {
      it('THEN: tracks that action', async () => {
        await setUpWindowLocation(href);
        await setUpNavigatorClipboardWriteText();

        await handleShare();

        expect(trackEvent).toHaveBeenCalledTimes(1);
        expect(trackEvent).toHaveBeenCalledWith(GA_EVENTS.SHARING.SHARE_CLIPBOARD);
      });
    });
    describe('WHEN: album sharing fails', () => {
      it('THEN: tracking reports that failure', async () => {
        await setUpWindowLocation(href);
        setUpNavigatorError();

        await handleShare();

        expect(trackEvent).toHaveBeenCalledTimes(1);
        expect(trackEvent).toHaveBeenCalledWith(GA_EVENTS.SHARING.SHARE_FAILED);
      });
    });
    describe('WHEN: user initiates sharing but then aborts it', () => {
      it('THEN: sends no further tracking', async () => {
        await setUpWindowLocation(href);
        setUpAbortedSharing();

        await handleShare();

        expect(trackEvent).not.toHaveBeenCalled();
      });
    });
  });
});
