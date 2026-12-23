import { requirePortalRole } from '@inf/guards';
import { serverDataStore } from '@inf/lib/serverDataStore';
import Page, { type ClientCreatorDetailLoaderData } from '@inf/pages/client/creators/[id]/page';

export async function loader({
  request,
  params,
}: {
  request: Request;
  params: { id?: string };
}): Promise<ClientCreatorDetailLoaderData> {
  const { session } = await requirePortalRole(request, ['client', 'admin'], 'client');
  const id = params.id || '';
  const requestingOrganizationId =
    session.role === 'client' ? session.organizationId : undefined;

  const profile = serverDataStore.getCreatorPublicProfile(id, requestingOrganizationId);
  if (!profile) {
    return {
      initialProfile: null,
      initialInvitations: [],
      initialError: {
        status: 404,
        message: 'Creator profile not found or unavailable.',
      },
    };
  }

  const invitations = requestingOrganizationId
    ? serverDataStore.getClientInvitations(requestingOrganizationId, id)
    : [];

  return {
    initialProfile: profile,
    initialInvitations: invitations,
    initialError: null,
  };
}

export default Page;
