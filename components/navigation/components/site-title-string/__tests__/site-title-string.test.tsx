import { usePathname } from 'next/navigation';
import { SiteTitleString } from '../site-title-string';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { useCalendar } from '../../../../../store/calendar/context';
import { SessionProvider } from 'next-auth/react';

jest.mock('../../../../../store/calendar/context');
jest.mock('next/navigation');

describe('SiteTitleString', () => {
  describe('GIVEN: the user has scrolled .', () => {
    describe('WHEN: clicks the title', () => {
      it('THEN: the user returns to the top of the page.', () => {
        (useCalendar as jest.Mock).mockReturnValue({ currentDate: '' });
        (usePathname as jest.Mock).mockReturnValue('/');
        const scrollToSpy = jest.fn();
        window.scrollTo = scrollToSpy;

        render(
          <SessionProvider session={null}>
            <SiteTitleString fontColor={'whatever'} gradientStart={'whatever'} />
          </SessionProvider>,
        );

        act(() => {
          Object.defineProperty(window, 'scrollY', {
            value: 100,
            writable: true,
            configurable: true,
          });
          fireEvent.scroll(window);
        });

        fireEvent.click(screen.getByText('House'));

        expect(scrollToSpy).toHaveBeenCalledTimes(1);
        expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
      });
    });
  });
});
