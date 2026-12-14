import { useSyncExternalStore } from 'react';

// Below this width the phone layouts are used; the desktop layouts need the sidebar plus a readable content column.
const query = window.matchMedia('(max-width: 959px)');

const subscribe = (onChange) => {
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

export const useIsMobile = () => useSyncExternalStore(subscribe, () => query.matches);
