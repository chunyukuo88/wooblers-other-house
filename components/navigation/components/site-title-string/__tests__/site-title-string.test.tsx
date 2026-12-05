import { SiteTitleString } from '../site-title-string';
import { fireEvent, render } from '@testing-library/react';
import { useCalendar } from '../../../../../store/calendar/context';
import { SessionProvider } from 'next-auth/react';

jest.mock('../../../../../store/calendar/context');

describe('SiteTitleString', () => {
  describe('GIVEN: the user has scrolled .', () => {
    describe('WHEN: clicks the title', () => {
      it('THEN: the user returns to the top of the page.', async () => {
        (useCalendar as jest.Mock).mockReturnValue({ currentDate: '' });
        const scrollToSpy = jest.fn();
        global.scrollTo = scrollToSpy;

        const { container, debug } = render(
          <SessionProvider session={null}>
            <SiteTitleString fontColor={'whatever'} gradientStart={'whatever'} />
          </SessionProvider>,
        );

        const element = container.querySelector('.woh__site-title-string')!;

        fireEvent.scroll(element, { target: { scrollTop: 500 } });
        fireEvent.click(element);

        expect(scrollToSpy).toHaveBeenCalledTimes(1);
      });
    });
  });
});
