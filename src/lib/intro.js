/**
 * The 3D opening screen of the homepage. It shows on a fresh visit to "/", not when
 * someone follows a link to a section ("/#contact") or comes back within the same visit.
 */
let seen = false;

export const shouldShowIntro = () => !seen && window.location.pathname === '/' && !window.location.hash;

export const markIntroSeen = () => {
  seen = true;
};

/** Tells the expertise section which side was picked in the intro. */
export const EXPERTISE_EVENT = 'rubix:expertise';
