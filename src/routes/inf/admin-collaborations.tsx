import { requirePortalRole } from '@inf/guards';
import Page from '@inf/pages/admin/collaborations/page';

export async function loader({ request }: { request: Request }) {
  await requirePortalRole(request, ["admin"], 'admin');
  return null;
}

export default Page;
