import { requirePortalRole } from '@inf/guards';
import Page from '@inf/pages/client/campaigns/[id]/page';

export async function loader({ request }: { request: Request }) {
  await requirePortalRole(request, ["client"], 'client');
  return null;
}

export default Page;
