// XState-like state machine for page transitions
// All transition logic for the Obys Agency site

export type PageSection =
  | 'preloader'
  | 'intro'
  | 'hero-work-0'
  | 'hero-work-1'
  | 'hero-work-2'
  | 'about'
  | 'portfolio'
  | 'contact';

export type SiteEvent =
  | { type: 'PRELOADER_COMPLETE' }
  | { type: 'ENTER_WORK' }
  | { type: 'NEXT_WORK_SLIDE' }
  | { type: 'PREV_WORK_SLIDE' }
  | { type: 'GO_TO_SLIDE'; slide: number }
  | { type: 'ENTER_ABOUT' }
  | { type: 'ENTER_PORTFOLIO' }
  | { type: 'ENTER_CONTACT' }
  | { type: 'TOGGLE_MENU' }
  | { type: 'LOGO_SPREAD' }
  | { type: 'LOGO_SHRINK' }
  | { type: 'SET_SCROLL'; scrollY: number };

export type SiteContext = {
  currentSection: PageSection;
  previousSection: PageSection;
  currentWorkSlide: number;
  menuOpen: boolean;
  logoSpread: boolean;
  preloaderDone: boolean;
  headerVisible: boolean;
  rawScroll: number;
};

export const initialState: SiteContext = {
  currentSection: 'preloader',
  previousSection: 'preloader',
  currentWorkSlide: 0,
  menuOpen: false,
  logoSpread: false,
  preloaderDone: false,
  headerVisible: false,
  rawScroll: 0,
};

export function transition(state: SiteContext, event: SiteEvent): SiteContext {
  switch (event.type) {
    case 'PRELOADER_COMPLETE':
      return {
        ...state,
        preloaderDone: true,
        currentSection: 'intro',
        headerVisible: true,
      };

    case 'ENTER_WORK':
      return {
        ...state,
        currentSection: 'hero-work-0',
      };

    case 'NEXT_WORK_SLIDE': {
      const nextSlide = (state.currentWorkSlide + 1) % 3;
      return {
        ...state,
        currentWorkSlide: nextSlide,
        currentSection: `hero-work-${nextSlide}` as PageSection,
      };
    }

    case 'PREV_WORK_SLIDE': {
      const prevSlide = (state.currentWorkSlide - 1 + 3) % 3;
      return {
        ...state,
        currentWorkSlide: prevSlide,
        currentSection: `hero-work-${prevSlide}` as PageSection,
      };
    }

    case 'GO_TO_SLIDE':
      return {
        ...state,
        currentWorkSlide: event.slide,
        currentSection: `hero-work-${event.slide}` as PageSection,
      };

    case 'ENTER_ABOUT':
      return { ...state, currentSection: 'about' };

    case 'ENTER_PORTFOLIO':
      return { ...state, currentSection: 'portfolio' };

    case 'ENTER_CONTACT':
      return { ...state, currentSection: 'contact' };

    case 'TOGGLE_MENU':
      return { ...state, menuOpen: !state.menuOpen };

    case 'LOGO_SPREAD':
      return { ...state, logoSpread: true };

    case 'LOGO_SHRINK':
      return { ...state, logoSpread: false };

    case 'SET_SCROLL':
      return { ...state, rawScroll: event.scrollY };

    default:
      return state;
  }
}
