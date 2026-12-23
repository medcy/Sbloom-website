import { requirePortalRole } from '@inf/guards';
import Page from '@inf/pages/collaborations/page';

export async function loader({ request }: { request: Request }) {
  await requirePortalRole(request, ["influencer"], 'influencer');
  return null;
}

export default Page;
