import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';
import { requireServerRole } from '@inf/lib/auth';
import type { CampaignApplication, Proposal } from '@inf/types';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireServerRole(['influencer', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Unauthorized: Only authenticated influencers can submit proposals' },
      { status: auth.statusCode || 401 }
    );
  }

  try {
    const { id: campaignId } = await params;
    const campaign = serverDataStore.getCampaignById(campaignId);

    if (!campaign) {
      return NextResponse.json(
        {
          success: false,
          error: `Campaign with ID '${campaignId}' not found.`,
        },
        { status: 404 }
      );
    }

    const body = await request.json();
    const {
      proposedFixedFee,
      contentApproach,
      proposedTimeline,
      sampleLinks = [],
    } = body;

    // Strict validation: Fixed-fee only
    if (!proposedFixedFee || typeof proposedFixedFee !== 'number' || proposedFixedFee <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'A valid fixed fee greater than zero is required. Collaborations operate on fixed-fee compensation only.',
        },
        { status: 400 }
      );
    }

    if (!contentApproach || typeof contentApproach !== 'string' || contentApproach.trim().length < 10) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please provide a content approach of at least 10 characters.',
        },
        { status: 400 }
      );
    }

    const currentProfile = serverDataStore.getProfile();
    const applicationId = `app-${Date.now()}`;
    const proposalId = `prop-${Date.now()}`;

    const proposal: Proposal = {
      id: proposalId,
      applicationId,
      campaignId,
      influencerId: currentProfile.id,
      proposedFixedFee,
      currency: campaign.currency || 'INR',
      contentApproach: contentApproach.trim(),
      proposedTimeline: proposedTimeline || 'Within agreed campaign window',
      sampleLinks: Array.isArray(sampleLinks) ? sampleLinks : [],
      termsConfirmed: true,
      submittedAt: new Date().toISOString(),
    };

    const newApplication: CampaignApplication = {
      id: applicationId,
      influencerProfileId: currentProfile.id,
      campaignId,
      campaignTitle: campaign.title,
      clientName: campaign.clientName,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      proposal,
    };

    const result = serverDataStore.submitApplication(newApplication);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Fixed-fee proposal submitted successfully.',
        data: result.data,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process proposal submission.',
      },
      { status: 500 }
    );
  }
}

