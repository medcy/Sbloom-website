import { redirect } from 'react-router';
import { requirePortalRole } from '@inf/guards';

export async function loader({ request, params }: { request: Request; params: { id?: string } }) {
  await requirePortalRole(request, ['client'], 'client');
  throw redirect(`/client/creators/${encodeURIComponent(params.id || '')}`);
}

export default function ClientDiscoveryRedirect() {
  return null;
}
