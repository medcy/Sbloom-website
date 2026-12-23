import * as handlers from '@inf/api/client/proposals/route';
import { createApiHandlers } from '@inf/next-shims/server';

const api = createApiHandlers(handlers);
export const loader = api.loader;
export const action = api.action;
