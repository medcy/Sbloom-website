import { requirePortalRole } from '@inf/guards';
import Page from '@inf/pages/client/campaigns/page';

export async function loader({ request }: { request: Request }) {
  await requirePortalRole(request, ["client"], 'client');
  return null;
}

export default Page;
