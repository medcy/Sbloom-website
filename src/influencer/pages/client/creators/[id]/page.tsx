import React from 'react';
import { useLoaderData } from 'react-router';
import { CreatorDetailView } from '@inf/components/client/CreatorDetailView';
import type { CreatorPublicProfile, CampaignInvitation } from '@inf/types';

export interface ClientCreatorDetailLoaderData {
  initialProfile: CreatorPublicProfile | null;
  initialInvitations: CampaignInvitation[];
  initialError: { status: number; message: string } | null;
}

export default function ClientCreatorDetailPage() {
  const data = useLoaderData() as ClientCreatorDetailLoaderData;

  return (
    <CreatorDetailView
      initialProfile={data.initialProfile}
      initialInvitations={data.initialInvitations}
      initialError={data.initialError}
    />
  );
}
