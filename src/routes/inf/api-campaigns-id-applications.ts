import * as handlers from '@inf/api/campaigns/[id]/applications/route';
import { createApiHandlers } from '@inf/next-shims/server';

const api = createApiHandlers(handlers);
export const loader = api.loader;
export const action = api.action;
