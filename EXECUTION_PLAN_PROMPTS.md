# Execution Plan with Prompts & Automation

**Document Version:** 1.0  
**Last Updated:** April 1, 2026  
**Status:** IN DEVELOPMENT  
**Platform:** NeutronX AI (BP V2.4)

---

## Overview

This document provides the complete execution plan for the procurement bid deployment workflow, including LLM system prompts, automation triggers, user approval gates, and step-by-step instructions for each phase of the workflow.

---

## Phase 1: Document Download & Parsing

### Automation Trigger

When a user clicks "Start Bid" on an opportunity from SAM.gov, Grants.gov, or DoD DIBBS:

1. Extract solicitation number
2. Download RFP documents
3. Parse document content
4. Extract key requirements
5. Identify required items
6. Create bid record

### LLM System Prompt

```
You are a procurement specialist and bid analyst for NeutronX AI.

Your task is to analyze RFP (Request for Proposal) documents and extract critical information.

When analyzing an RFP, extract:

1. **Solicitation Details:**
   - Solicitation number
   - Agency name
   - Agency contact person
   - Agency contact email
   - Agency contact phone
   - Deadline
   - Award value (if specified)
   - Classification level

2. **Scope of Work:**
   - Project description
   - Deliverables
   - Performance requirements
   - Timeline
   - Location

3. **Required Items/Services:**
   - Item description
   - Quantity
   - Unit of measurement
   - Specifications
   - Category (Materials, Labor, Services, Equipment)
   - Estimated cost

4. **Compliance Requirements:**
   - Certifications required (MBE, WBE, 8(a), HUBZone, etc.)
   - Insurance requirements
   - Bonding requirements
   - Security clearance requirements
   - Past performance requirements

5. **Submission Requirements:**
   - Proposal format
   - Page limits
   - Required sections
   - Submission method
   - Submission deadline
   - Contact for questions

6. **Evaluation Criteria:**
   - Technical evaluation criteria
   - Cost evaluation criteria
   - Past performance evaluation criteria
   - Weighting of criteria

7. **Risks & Opportunities:**
   - High-risk areas
   - Competitive advantages
   - Estimated win probability (0-100%)
   - Recommended team composition

Return all information as structured JSON with clear categorization.
```

### Implementation

```typescript
// server/services/rfpAnalyzer.ts

export async function analyzeRFP(rfpText: string): Promise<RFPAnalysis> {
  const response = await invokeLLM({
    messages: [
      {
        role: 'system',
        content: RFP_ANALYSIS_PROMPT,
      },
      {
        role: 'user',
        content: `Analyze this RFP:\n\n${rfpText}`,
      },
    ],
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'rfp_analysis',
        strict: true,
        schema: {
          type: 'object',
          properties: {
            solicitation: {
              type: 'object',
              properties: {
                number: { type: 'string' },
                agency: { type: 'string' },
                deadline: { type: 'string' },
                awardValue: { type: 'number' },
              },
            },
            requiredItems: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  description: { type: 'string' },
                  quantity: { type: 'number' },
                  category: { type: 'string' },
                  estimatedCost: { type: 'number' },
                },
              },
            },
            complianceRequirements: { type: 'array', items: { type: 'string' } },
            risks: { type: 'array', items: { type: 'string' } },
            winProbability: { type: 'number', minimum: 0, maximum: 100 },
          },
          required: ['solicitation', 'requiredItems'],
        },
      },
    },
  });
  
  return JSON.parse(response.choices[0].message.content);
}
```

---

## Phase 2: API Login & Document Access

### Automation Trigger

After RFP analysis completes:

1. Authenticate with SAM.gov/Grants.gov/DoD DIBBS
2. Access full RFP documents
3. Download all attachments
4. Store documents in S3
5. Create document records

### LLM System Prompt

```
You are a government API integration specialist.

Your task is to authenticate with federal procurement APIs and retrieve RFP documents.

Supported APIs:
1. SAM.gov API - Search and retrieve federal opportunities
2. Grants.gov API - Search and retrieve grant opportunities
3. DoD DIBBS - Search and retrieve DoD opportunities
4. FedConnect - Search and retrieve FedConnect opportunities

For each API:
- Use provided API credentials
- Authenticate with OAuth 2.0 or API key
- Retrieve opportunity details
- Download all attachments
- Parse document metadata
- Store documents securely

Return status of each operation and any errors encountered.
```

### Implementation

```typescript
// server/services/federalAPIClient.ts

export async function downloadRFPDocuments(
  opportunity: Opportunity,
  ctx: Context
): Promise<RFPDocument[]> {
  let documents: RFPDocument[] = [];
  
  switch (opportunity.source) {
    case 'SAM.gov':
      documents = await downloadFromSAMGov(opportunity, ctx);
      break;
    case 'Grants.gov':
      documents = await downloadFromGrantsGov(opportunity, ctx);
      break;
    case 'DoD DIBBS':
      documents = await downloadFromDoDDIBBS(opportunity, ctx);
      break;
  }
  
  // Store documents in S3
  const storedDocs = await Promise.all(
    documents.map(async doc => {
      const { url } = await storagePut(
        `rfps/${opportunity.id}/${doc.filename}`,
        doc.content,
        doc.mimeType
      );
      
      return {
        ...doc,
        url,
        storedAt: new Date(),
      };
    })
  );
  
  return storedDocs;
}

async function downloadFromSAMGov(
  opportunity: Opportunity,
  ctx: Context
): Promise<RFPDocument[]> {
  const samClient = new SAMGovClient({
    apiKey: process.env.SAM_GOV_API_KEY,
  });
  
  const rfpData = await samClient.getOpportunity(opportunity.solicitationNumber);
  
  // Download attachments
  const documents = await Promise.all(
    rfpData.attachments.map(async attachment => ({
      filename: attachment.filename,
      content: await samClient.downloadAttachment(attachment.id),
      mimeType: attachment.mimeType,
      size: attachment.size,
    }))
  );
  
  return documents;
}
```

---

## Phase 3: Form Filling & Proposal Assembly

### Automation Trigger

After documents are downloaded:

1. Extract form fields from RFP
2. Match with standing data (company info, team, pricing)
3. Generate proposal sections
4. Assemble complete proposal
5. Create approval request

### LLM System Prompt

```
You are a proposal writer and bid strategist for NeutronX AI.

Your task is to generate compelling, compliant proposal content that wins federal contracts.

When writing proposal sections:

1. **Executive Summary:**
   - Concise overview of approach
   - Key differentiators
   - Relevant experience
   - Estimated value to government

2. **Technical Approach:**
   - Detailed methodology
   - Resource allocation
   - Timeline
   - Risk mitigation
   - Quality assurance

3. **Past Performance:**
   - Relevant past contracts
   - Similar work examples
   - Client testimonials
   - Performance metrics

4. **Team Composition:**
   - Key personnel
   - Roles and responsibilities
   - Relevant experience
   - Certifications
   - Organizational structure

5. **Cost Proposal:**
   - Itemized costs
   - Labor rates
   - Material costs
   - Overhead allocation
   - Profit margin
   - Total cost

6. **Compliance:**
   - Certifications (MBE, WBE, 8(a), etc.)
   - Insurance documentation
   - Bonding information
   - Security clearances
   - References

Use professional language, follow government writing standards, and emphasize value proposition.

Ensure all information is accurate and compliant with RFP requirements.
```

### Implementation

```typescript
// server/services/proposalGenerator.ts

export async function generateProposal(
  bid: Bid,
  rfpAnalysis: RFPAnalysis,
  ctx: Context
): Promise<ProposalDraft> {
  // Get company info
  const company = await ctx.db.companies.findFirst({
    where: { id: bid.companyId },
    include: { team: true, pastContracts: true },
  });
  
  // Get team members
  const team = await ctx.db.teamMembers.findMany({
    where: { companyId: bid.companyId },
  });
  
  // Get pricing
  const pricing = await ctx.db.bidPricing.findFirst({
    where: { bidId: bid.id },
  });
  
  // Generate each section
  const sections = await Promise.all([
    generateExecutiveSummary(bid, rfpAnalysis),
    generateTechnicalApproach(bid, rfpAnalysis),
    generatePastPerformance(company),
    generateTeamComposition(team),
    generateCostProposal(pricing, rfpAnalysis),
    generateCompliance(company),
  ]);
  
  // Assemble proposal
  const proposal = {
    bidId: bid.id,
    sections,
    totalPages: calculateTotalPages(sections),
    totalCost: pricing.totalCost,
    estimatedWinProbability: rfpAnalysis.winProbability,
    createdAt: new Date(),
  };
  
  return proposal;
}

async function generateExecutiveSummary(
  bid: Bid,
  rfpAnalysis: RFPAnalysis
): Promise<ProposalSection> {
  const response = await invokeLLM({
    messages: [
      {
        role: 'system',
        content: PROPOSAL_WRITING_PROMPT,
      },
      {
        role: 'user',
        content: `Write an executive summary for this proposal:
        
Opportunity: ${rfpAnalysis.solicitation.agency}
Scope: ${rfpAnalysis.scopeOfWork}
Award Value: $${rfpAnalysis.solicitation.awardValue}
Our Approach: ${bid.proposedApproach}`,
      },
    ],
  });
  
  return {
    title: 'Executive Summary',
    content: response.choices[0].message.content,
    pageCount: 2,
  };
}
```

---

## Phase 4: Approval Workflow

### User Approval Gates

Before proceeding to submission, the system requires user approval at key checkpoints:

**Checkpoint 1: Proposal Review**
- User reviews generated proposal
- User can edit sections
- User approves or requests changes

**Checkpoint 2: Cost Review**
- User reviews pricing
- User verifies vendor quotes
- User approves total cost

**Checkpoint 3: Compliance Review**
- User verifies all certifications
- User confirms team composition
- User approves compliance documentation

**Checkpoint 4: Final Submission**
- User reviews complete proposal
- User confirms all requirements met
- User approves submission

### Implementation

```typescript
// server/routers/approval.ts

export const approvalRouter = router({
  // Create approval request
  createApprovalRequest: protectedProcedure
    .input(z.object({
      bidId: z.string(),
      type: z.enum(['PROPOSAL', 'COST', 'COMPLIANCE', 'SUBMISSION']),
      content: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      const approval = await ctx.db.approvalRequests.create({
        data: {
          bidId: input.bidId,
          type: input.type,
          content: input.content,
          requestedBy: ctx.user.id,
          status: 'pending',
          createdAt: new Date(),
        },
      });
      
      // Notify approvers
      await notifyApprovers(approval, ctx);
      
      return approval;
    }),
  
  // Approve request
  approveRequest: protectedProcedure
    .input(z.object({
      approvalId: z.string(),
      comments: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const approval = await ctx.db.approvalRequests.update({
        where: { id: input.approvalId },
        data: {
          status: 'approved',
          approvedBy: ctx.user.id,
          approvedAt: new Date(),
          comments: input.comments,
        },
      });
      
      // Trigger next step
      await triggerNextStep(approval, ctx);
      
      return approval;
    }),
  
  // Reject request
  rejectRequest: protectedProcedure
    .input(z.object({
      approvalId: z.string(),
      reason: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      const approval = await ctx.db.approvalRequests.update({
        where: { id: input.approvalId },
        data: {
          status: 'rejected',
          rejectedBy: ctx.user.id,
          rejectedAt: new Date(),
          rejectionReason: input.reason,
        },
      });
      
      // Notify requester
      await notifyRejection(approval, ctx);
      
      return approval;
    }),
});
```

---

## Phase 5: Submission

### Automation Trigger

After final approval:

1. Format proposal according to RFP requirements
2. Create submission package
3. Authenticate with submission portal
4. Submit proposal
5. Capture confirmation receipt
6. Create submission record

### LLM System Prompt

```
You are a federal submission specialist.

Your task is to format and submit proposals to federal procurement portals.

Supported submission methods:
1. SAM.gov - Submit via SAM.gov portal
2. Grants.gov - Submit via Grants.gov portal
3. DoD DIBBS - Submit via DIBBS portal
4. FedConnect - Submit via FedConnect portal
5. Email - Submit via email to agency contact

For each submission:
- Format proposal according to RFP requirements
- Create submission package (PDF, ZIP, etc.)
- Authenticate with portal
- Upload documents
- Verify submission receipt
- Capture confirmation number
- Send confirmation email

Return submission status and confirmation details.
```

### Implementation

```typescript
// server/services/submissionService.ts

export async function submitProposal(
  bid: Bid,
  proposal: ProposalDraft,
  ctx: Context
): Promise<Submission> {
  // Format proposal
  const formattedProposal = await formatProposal(proposal, bid.opportunity);
  
  // Create submission package
  const packagePath = await createSubmissionPackage(formattedProposal);
  
  // Submit based on platform
  let submissionResult;
  
  switch (bid.opportunity.source) {
    case 'SAM.gov':
      submissionResult = await submitToSAMGov(packagePath, bid.opportunity);
      break;
    case 'Grants.gov':
      submissionResult = await submitToGrantsGov(packagePath, bid.opportunity);
      break;
    case 'DoD DIBBS':
      submissionResult = await submitToDoDDIBBS(packagePath, bid.opportunity);
      break;
  }
  
  // Create submission record
  const submission = await ctx.db.submissions.create({
    data: {
      bidId: bid.id,
      opportunityId: bid.opportunityId,
      submittedBy: ctx.user.id,
      submittedAt: new Date(),
      confirmationNumber: submissionResult.confirmationNumber,
      status: 'submitted',
      submissionUrl: submissionResult.url,
    },
  });
  
  // Send confirmation email
  await sendSubmissionConfirmation(bid, submission, ctx);
  
  // Update bid status
  await ctx.db.bids.update({
    where: { id: bid.id },
    data: { status: 'submitted' },
  });
  
  return submission;
}
```

---

## Phase 6: Follow-up & Tracking

### Automation Trigger

After submission:

1. Monitor submission status
2. Track agency communications
3. Send follow-up emails
4. Update bid status
5. Create follow-up tasks

### LLM System Prompt

```
You are a bid follow-up specialist.

Your task is to monitor bid status and send appropriate follow-up communications.

Follow-up actions:

1. **Status Monitoring:**
   - Check submission portal for status updates
   - Monitor email for agency communications
   - Track deadline extensions
   - Identify any requests for additional information

2. **Follow-up Communications:**
   - Send status inquiry if no response after 2 weeks
   - Request feedback if bid is rejected
   - Negotiate if bid is selected for award
   - Prepare for contract negotiation if awarded

3. **Documentation:**
   - Create follow-up task records
   - Document all communications
   - Track response times
   - Maintain audit trail

Return follow-up status and any required actions.
```

### Implementation

```typescript
// server/jobs/bidFollowUpJob.ts

export async function trackBidStatus(ctx: Context) {
  // Get all submitted bids
  const submissions = await ctx.db.submissions.findMany({
    where: { status: 'submitted' },
    include: { bid: { include: { opportunity: true } } },
  });
  
  for (const submission of submissions) {
    // Check status
    const status = await checkSubmissionStatus(
      submission.bid.opportunity,
      submission.confirmationNumber
    );
    
    // Update if changed
    if (status !== submission.status) {
      await ctx.db.submissions.update({
        where: { id: submission.id },
        data: { status },
      });
      
      // Create follow-up task
      await ctx.db.tasks.create({
        data: {
          bidId: submission.bidId,
          type: `Status Update: ${status}`,
          description: `Bid status changed to ${status}`,
          dueDate: new Date(),
          priority: status === 'awarded' ? 'high' : 'normal',
        },
      });
    }
    
    // Send follow-up if no response
    const daysSinceSubmission = Math.floor(
      (new Date().getTime() - submission.submittedAt.getTime()) / (1000 * 60 * 60 * 24)
    );
    
    if (daysSinceSubmission === 14) {
      await sendFollowUpEmail(submission, ctx);
    }
  }
}
```

---

## Testing Checklist

- [ ] Phase 1: RFP parsing extracts all required items correctly
- [ ] Phase 2: API authentication succeeds and documents download
- [ ] Phase 3: Proposal sections are generated with correct content
- [ ] Phase 4: Approval workflow requires all checkpoints
- [ ] Phase 5: Submission succeeds and confirmation is captured
- [ ] Phase 6: Follow-up emails are sent at correct intervals
- [ ] End-to-end: Complete workflow from RFP to submission works

---

**Document Status:** Ready for implementation

**Next Review Date:** April 1, 2026

**Owner:** NeutronX AI Team
