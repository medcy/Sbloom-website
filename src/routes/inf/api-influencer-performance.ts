import * as handlers from '@inf/api/influencer/performance/route';
import { createApiHandlers } from '@inf/next-shims/server';

const api = createApiHandlers(handlers);
export const loader = api.loader;
export const action = api.action;
