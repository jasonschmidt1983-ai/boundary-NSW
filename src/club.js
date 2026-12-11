// Club settings for this Boundary deployment: Blind Cricket NSW.
// Each value can also be overridden with a VITE_ variable at build time.
const env = import.meta.env;

const name = env.VITE_CLUB_NAME || 'Blind Cricket NSW';

export const club = {
  // Must match the club's row in public.workspaces (see supabase/schema.sql).
  workspaceId: env.VITE_WORKSPACE_ID || 'e3c9c186-f0c2-45b4-a2ee-bd803b51e5f5',
  name,
  // Short team name used in fixture labels, e.g. "NSW v VIC".
  shortName: env.VITE_CLUB_SHORT_NAME || 'NSW',
  // Two letters shown in the round team badge.
  initials: env.VITE_CLUB_INITIALS || 'BC',
  // Public address of this app, used in calendar entries.
  appUrl: env.VITE_APP_URL || 'https://jasonschmidt1983-ai.github.io/boundary-NSW/',
  // Club logo files in public/brands/ (full logo with words, and the mark on its own).
  // Leave empty until the club supplies them; the app then shows the club name instead.
  logo: env.VITE_CLUB_LOGO || 'brands/nsw/logo.png',
  shield: env.VITE_CLUB_SHIELD || 'brands/nsw/shield.png',
};

export const clubPossessive = /s$/i.test(name) ? `${name}'` : `${name}'s`;
