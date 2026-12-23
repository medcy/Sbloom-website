import { redirect } from '@inf/next-shims/navigation';

export default async function ClientDiscoveryCreatorRedirectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/client/creators/${encodeURIComponent(id)}`);
}
