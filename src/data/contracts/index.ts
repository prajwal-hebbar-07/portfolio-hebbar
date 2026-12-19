/* Every contract offer, keyed by its URL. Adding an offer here adds a page at /<key>.
   These pages are sent to clients directly and are never linked from the home page. */
import { auth } from './auth';
import { desktop } from './desktop';
import { ops } from './ops';
import { web } from './web';
import { mobile } from './mobile';

export const offers = { auth, desktop, ops, web, mobile };
