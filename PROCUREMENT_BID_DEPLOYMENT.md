# Procurement Bid Deployment Structure for NeutronX AI

**Document Version:** 1.0  
**Last Updated:** April 1, 2026  
**Status:** IN DEVELOPMENT  
**Platform:** NeutronX AI (BP V2.4)

---

## Executive Summary

This document specifies the complete procurement bid deployment structure for NeutronX AI. It defines the 5-step workflow for downloading documents, logging into APIs, accessing documents, filling out forms, and submitting proposals. It includes vendor pricing records, RFQ automation, and comprehensive execution plan with prompts and testing.

---

## Procurement Bid Deployment Overview

### 5-Step Workflow

The procurement bid deployment follows a structured 5-step process:

**Step 1: Download Documents**
- Retrieve RFP documents from SAM.gov, Grants.gov, or other platforms
- Extract key requirements and specifications
- Store in document management system
- Generate compliance checklist

**Step 2: Login to API**
- Authenticate with platform APIs (SAM.gov, Grants.gov, etc.)
- Retrieve bidder information
- Verify credentials and certifications
- Set up submission credentials

**Step 3: Access Documents**
- Access stored RFP documents
- Extract requirements and forms
- Identify required documents
- Generate document checklist

**Step 4: Fill Out Forms**
- Auto-populate forms with company information
- Fill out compliance sections
- Generate pricing sections
- Compile technical approach

**Step 5: Submit Proposals**
- Package all documents
- Verify compliance
- Get user approval
- Submit to platform
- Confirm receipt

---

## Step 1: Download Documents

### Document Sources

**SAM.gov**
- Federal procurement opportunities
- API: `https://api.sam.gov/opportunities/v2/search`
- Authentication: API key
- Rate limit: 10 requests/second

**Grants.gov**
- Federal grant opportunities
- API: `https://www.grants.gov/grantsportal/rest/opportunities/search`
- Authentication: API key
- Rate limit: 1 request/second

**DoD DIBBS**
- Department of Defense opportunities
- API: Custom SOAP/XML
- Authentication: Certificate-based
- Rate limit: 5 requests/second

**FedConnect**
- General Services Administration opportunities
- API: Manual download (no API)
- Authentication: Web portal
- Rate limit: Manual

### Document Download Process

**Trigger:** New opportunity posted on platform

**Workflow:**
1. Monitor platform for new opportunities matching criteria
2. Download RFP document (PDF, Word, Excel)
3. Extract text using OCR if needed
4. Parse document structure
5. Extract key sections:
   - Solicitation number
   - Agency name
   - Deadline
   - Award amount
   - Requirements
   - Forms required
   - Submission instructions
6. Store in document management system
7. Create compliance checklist
8. Notify team

**Implementation:**

```typescript
// server/routers/procurement.ts

export const procurementRouter = router({
  downloadRFP: protectedProcedure
    .input(z.object({
      opportunityId: z.string(),
      platform: z.enum(['sam.gov', 'grants.gov', 'dod-dibbs', 'fedconnect']),
    }))
    .mutation(async ({ input, ctx }) => {
      // 1. Fetch RFP from platform
      const rfp = await fetchRFPFromPlatform(input.opportunityId, input.platform);
      
      // 2. Extract text from PDF
      const extractedText = await extractTextFromPDF(rfp.documentUrl);
      
      // 3. Parse document structure
      const parsedDoc = await parseDocumentStructure(extractedText);
      
      // 4. Extract key sections
      const keyData = extractKeySections(parsedDoc);
      
      // 5. Store in database
      const stored = await ctx.db.rfpDocuments.create({
        data: {
          opportunityId: input.opportunityId,
          platform: input.platform,
          title: keyData.title,
          agency: keyData.agency,
          deadline: keyData.deadline,
          awardAmount: keyData.awardAmount,
          requirements: keyData.requirements,
          formsRequired: keyData.formsRequired,
          submissionInstructions: keyData.submissionInstructions,
          rawText: extractedText,
          documentUrl: rfp.documentUrl,
          downloadedAt: new Date(),
        },
      });
      
      // 6. Create compliance checklist
      const checklist = await createComplianceChecklist(keyData);
      
      // 7. Notify team
      await notifyTeam({
        title: `New RFP Downloaded: ${keyData.title}`,
        content: `RFP from ${keyData.agency} downloaded and ready for review`,
        bidId: input.opportunityId,
      });
      
      return stored;
    }),
});
```

### Airtable Schema for RFP Documents

| Field | Type | Description |
|-------|------|-------------|
| RFP ID | Autonumber | Auto-generated ID |
| Opportunity | Link | Reference to opportunity |
| Platform | Select | SAM.gov, Grants.gov, etc. |
| Title | Text | RFP title |
| Agency | Text | Federal agency |
| Deadline | Date | Submission deadline |
| Award Amount | Currency | Estimated award value |
| Requirements | Long text | Key requirements |
| Forms Required | Multiple select | Required forms (SF-33, SF-1449, etc.) |
| Submission Instructions | Long text | How to submit |
| Document URL | URL | Link to RFP document |
| Downloaded At | Date | When downloaded |
| Status | Select | Downloaded, Parsed, Reviewed, Ready |

---

## Step 2: Login to API

### Platform Authentication

**SAM.gov**
- Authentication type: API key
- Endpoint: `https://api.sam.gov/oauth/authorize`
- Credentials stored in: Environment variables
- Rate limit: 10 requests/second
- Timeout: 30 seconds

**Grants.gov**
- Authentication type: API key + XML signature
- Endpoint: `https://www.grants.gov/grantsportal/rest/opportunities/search`
- Credentials stored in: Environment variables
- Rate limit: 1 request/second
- Timeout: 60 seconds

**DoD DIBBS**
- Authentication type: Certificate-based
- Endpoint: Custom SOAP endpoint
- Credentials stored in: AWS Secrets Manager
- Rate limit: 5 requests/second
- Timeout: 45 seconds

### API Authentication Implementation

```typescript
// server/_core/platformAuth.ts

export async function authenticateWithPlatform(
  platform: 'sam.gov' | 'grants.gov' | 'dod-dibbs',
  credentials?: { username?: string; password?: string }
) {
  switch (platform) {
    case 'sam.gov':
      return authenticateSAMGov();
    case 'grants.gov':
      return authenticateGrantsGov();
    case 'dod-dibbs':
      return authenticateDoDDIBBS();
    default:
      throw new Error(`Unknown platform: ${platform}`);
  }
}

async function authenticateSAMGov() {
  const apiKey = process.env.SAM_GOV_API_KEY;
  if (!apiKey) throw new Error('SAM.gov API key not configured');
  
  // Test API key
  const response = await fetch('https://api.sam.gov/opportunities/v2/search', {
    headers: {
      'api_key': apiKey,
    },
  });
  
  if (!response.ok) {
    throw new Error(`SAM.gov authentication failed: ${response.statusText}`);
  }
  
  return {
    platform: 'sam.gov',
    authenticated: true,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
  };
}

async function authenticateGrantsGov() {
  const apiKey = process.env.GRANTS_GOV_API_KEY;
  if (!apiKey) throw new Error('Grants.gov API key not configured');
  
  // Test API key
  const response = await fetch('https://www.grants.gov/grantsportal/rest/opportunities/search', {
    headers: {
      'api_key': apiKey,
    },
  });
  
  if (!response.ok) {
    throw new Error(`Grants.gov authentication failed: ${response.statusText}`);
  }
  
  return {
    platform: 'grants.gov',
    authenticated: true,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
  };
}

async function authenticateDoDDIBBS() {
  const cert = process.env.DOD_DIBBS_CERT;
  const key = process.env.DOD_DIBBS_KEY;
  
  if (!cert || !key) {
    throw new Error('DoD DIBBS certificate not configured');
  }
  
  // Test certificate
  const response = await fetch('https://dibbs.dod.mil/api/opportunities', {
    cert,
    key,
  });
  
  if (!response.ok) {
    throw new Error(`DoD DIBBS authentication failed: ${response.statusText}`);
  }
  
  return {
    platform: 'dod-dibbs',
    authenticated: true,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
  };
}
```

### tRPC Procedure for API Login

```typescript
// server/routers/procurement.ts

export const procurementRouter = router({
  loginToPlatform: protectedProcedure
    .input(z.object({
      platform: z.enum(['sam.gov', 'grants.gov', 'dod-dibbs']),
    }))
    .mutation(async ({ input, ctx }) => {
      try {
        const auth = await authenticateWithPlatform(input.platform);
        
        // Store authentication status
        await ctx.db.platformAuth.create({
          data: {
            userId: ctx.user.id,
            platform: input.platform,
            authenticated: auth.authenticated,
            expiresAt: auth.expiresAt,
            lastAuthAt: new Date(),
          },
        });
        
        return {
          success: true,
          platform: input.platform,
          authenticated: auth.authenticated,
          expiresAt: auth.expiresAt,
        };
      } catch (error) {
        return {
          success: false,
          error: error.message,
        };
      }
    }),
});
```

---

## Step 3: Access Documents

### Document Access Workflow

**Trigger:** User clicks "Access Documents" on bid

**Workflow:**
1. Retrieve RFP document from storage
2. Extract forms and requirements
3. Generate document checklist
4. Identify missing documents
5. Create document templates
6. Display document access interface

### Document Access Implementation

```typescript
// server/routers/procurement.ts

export const procurementRouter = router({
  accessDocuments: protectedProcedure
    .input(z.object({
      bidId: z.string(),
    }))
    .query(async ({ input, ctx }) => {
      // 1. Get bid and RFP
      const bid = await ctx.db.bids.findFirst({
        where: { id: input.bidId },
        include: { opportunity: true },
      });
      
      const rfp = await ctx.db.rfpDocuments.findFirst({
        where: { opportunityId: bid.opportunityId },
      });
      
      // 2. Extract forms and requirements
      const forms = parseFormsFromRFP(rfp.rawText);
      const requirements = parseRequirementsFromRFP(rfp.rawText);
      
      // 3. Generate document checklist
      const checklist = generateDocumentChecklist(forms, requirements);
      
      // 4. Identify missing documents
      const existingDocs = await ctx.db.documents.findMany({
        where: { bidId: input.bidId },
      });
      
      const missingDocs = checklist.filter(
        item => !existingDocs.find(doc => doc.type === item.type)
      );
      
      // 5. Create document templates
      const templates = generateDocumentTemplates(forms);
      
      return {
        bid,
        rfp,
        forms,
        requirements,
        checklist,
        missingDocs,
        templates,
        existingDocs,
      };
    }),
});
```

---

## Step 4: Fill Out Forms

### Form Filling Workflow

**Trigger:** User clicks "Fill Out Forms" on bid

**Workflow:**
1. Retrieve form templates
2. Auto-populate with company information
3. Extract requirements from RFP
4. Generate compliance sections
5. Create pricing template
6. Compile technical approach
7. Display form filling interface

### Form Filling Implementation

```typescript
// server/routers/procurement.ts

export const procurementRouter = router({
  fillOutForms: protectedProcedure
    .input(z.object({
      bidId: z.string(),
      formType: z.enum(['sf33', 'sf1449', 'pricing', 'technical', 'compliance']),
    }))
    .mutation(async ({ input, ctx }) => {
      // 1. Get bid and company info
      const bid = await ctx.db.bids.findFirst({
        where: { id: input.bidId },
      });
      
      const company = await ctx.db.companies.findFirst({
        where: { id: ctx.user.companyId },
      });
      
      // 2. Get form template
      const template = getFormTemplate(input.formType);
      
      // 3. Auto-populate with company information
      const filledForm = autoPopulateForm(template, company, bid);
      
      // 4. Extract requirements from RFP
      const rfp = await ctx.db.rfpDocuments.findFirst({
        where: { opportunityId: bid.opportunityId },
      });
      
      const requirements = parseRequirementsFromRFP(rfp.rawText);
      
      // 5. Generate compliance sections
      const complianceSections = generateComplianceSections(requirements, company);
      
      // 6. Create pricing template
      const pricingTemplate = generatePricingTemplate(requirements);
      
      // 7. Compile technical approach
      const technicalApproach = compileTechnicalApproach(requirements, company);
      
      return {
        form: filledForm,
        requirements,
        complianceSections,
        pricingTemplate,
        technicalApproach,
      };
    }),
});
```

---

## Step 5: Submit Proposals

### Proposal Submission Workflow

**Trigger:** User clicks "Submit Proposal" on bid

**Workflow:**
1. Package all documents
2. Verify compliance
3. Generate submission package
4. Get user approval
5. Submit to platform
6. Confirm receipt
7. Create submission record
8. Notify team

### Proposal Submission Implementation

```typescript
// server/routers/procurement.ts

export const procurementRouter = router({
  submitProposal: protectedProcedure
    .input(z.object({
      bidId: z.string(),
      approverEmail: z.string().email(),
    }))
    .mutation(async ({ input, ctx }) => {
      // 1. Get bid and documents
      const bid = await ctx.db.bids.findFirst({
        where: { id: input.bidId },
        include: { documents: true },
      });
      
      // 2. Package all documents
      const submissionPackage = packageDocuments(bid.documents);
      
      // 3. Verify compliance
      const complianceCheck = verifyCompliance(bid, submissionPackage);
      
      if (!complianceCheck.compliant) {
        return {
          success: false,
          error: 'Compliance check failed',
          issues: complianceCheck.issues,
        };
      }
      
      // 4. Generate submission package
      const zipFile = await generateSubmissionPackage(submissionPackage);
      
      // 5. Get user approval
      const approvalRequest = await sendApprovalRequest({
        bidId: input.bidId,
        approverEmail: input.approverEmail,
        packageUrl: zipFile.url,
      });
      
      // Wait for approval (max 24 hours)
      const approval = await waitForApproval(approvalRequest.id, 24 * 60 * 60 * 1000);
      
      if (!approval.approved) {
        return {
          success: false,
          error: 'Approval rejected',
          reason: approval.reason,
        };
      }
      
      // 6. Submit to platform
      const submission = await submitToPlatform({
        bidId: input.bidId,
        packageUrl: zipFile.url,
        platform: bid.opportunity.platform,
      });
      
      // 7. Confirm receipt
      const receipt = await confirmSubmissionReceipt(submission.confirmationNumber);
      
      // 8. Create submission record
      const submissionRecord = await ctx.db.submissions.create({
        data: {
          bidId: input.bidId,
          platform: bid.opportunity.platform,
          status: 'submitted',
          submittedBy: ctx.user.id,
          submittedAt: new Date(),
          confirmationNumber: submission.confirmationNumber,
          packageUrl: zipFile.url,
        },
      });
      
      // 9. Notify team
      await notifyTeam({
        title: `Proposal Submitted: ${bid.opportunity.title}`,
        content: `Proposal submitted to ${bid.opportunity.platform}. Confirmation: ${submission.confirmationNumber}`,
        bidId: input.bidId,
      });
      
      return {
        success: true,
        submission: submissionRecord,
        confirmationNumber: submission.confirmationNumber,
      };
    }),
});
```

---

## Vendor Pricing & Standing Quotes

### Vendor Records

**Airtable Schema:**

| Field | Type | Description |
|-------|------|-------------|
| Vendor ID | Autonumber | Auto-generated ID |
| Vendor Name | Text | Company name |
| Contact Name | Text | Primary contact |
| Email | Email | Contact email |
| Phone | Phone | Contact phone |
| Address | Text | Business address |
| DUNS Number | Text | DUNS number |
| Certifications | Multiple select | MBE, WBE, 8(a), etc. |
| Industries | Multiple select | Energy, Construction, etc. |
| Average Lead Time | Number | Days to deliver |
| Payment Terms | Select | Net 30, Net 60, COD |
| Active | Checkbox | Is vendor active |
| Rating | Number (1-5) | Vendor rating |
| Last Quote Date | Date | Last quote provided |

### Standing Quotes

**Airtable Schema:**

| Field | Type | Description |
|-------|------|-------------|
| Quote ID | Autonumber | Auto-generated ID |
| Vendor | Link | Reference to vendor |
| Item Description | Text | What is being quoted |
| Unit | Select | Each, Box, Pallet, etc. |
| Unit Price | Currency | Price per unit |
| Minimum Quantity | Number | Minimum order quantity |
| Lead Time | Number | Days to deliver |
| Valid Until | Date | When quote expires |
| Notes | Long text | Special notes |
| Active | Checkbox | Is quote active |

### RFQ Automation

**Workflow:**
1. Identify required items/services
2. Find matching vendors
3. Generate RFQ email
4. Send to vendors
5. Track responses
6. Compare quotes
7. Select best quote
8. Create purchase order

---

## Comprehensive Execution Plan with Prompts

### Prompt 1: Download RFP

**System Prompt:**
```
You are a procurement specialist. Your task is to download and analyze the RFP document.

1. Download the RFP from the provided URL
2. Extract key information:
   - Solicitation number
   - Agency name
   - Deadline
   - Award amount
   - Requirements
   - Forms required
3. Create a compliance checklist
4. Identify any missing information
5. Recommend next steps

Provide your analysis in JSON format with the following structure:
{
  "solicitation_number": "...",
  "agency_name": "...",
  "deadline": "...",
  "award_amount": ...,
  "requirements": [...],
  "forms_required": [...],
  "compliance_checklist": [...],
  "missing_information": [...],
  "next_steps": [...]
}
```

### Prompt 2: Fill Out Forms

**System Prompt:**
```
You are a proposal writer. Your task is to fill out the RFP forms.

1. Review the form template
2. Auto-populate with company information
3. Fill out compliance sections
4. Generate pricing sections
5. Compile technical approach
6. Verify all required fields are filled

Provide your output in JSON format with the following structure:
{
  "form_type": "...",
  "filled_fields": {...},
  "compliance_sections": {...},
  "pricing_sections": {...},
  "technical_approach": "...",
  "missing_fields": [...],
  "validation_errors": [...]
}
```

### Prompt 3: Generate Quotes

**System Prompt:**
```
You are a procurement manager. Your task is to generate RFQs and collect quotes.

1. Identify required items/services
2. Find matching vendors
3. Generate RFQ emails
4. Send to vendors
5. Track responses
6. Compare quotes
7. Recommend best quote

Provide your output in JSON format with the following structure:
{
  "items_required": [...],
  "vendors_contacted": [...],
  "quotes_received": [...],
  "quote_comparison": {...},
  "recommended_vendor": "...",
  "total_cost": ...,
  "savings_vs_budget": ...
}
```

---

## Testing Plan

### Unit Tests

**Test 1: Download RFP**
```typescript
describe('Procurement Router - Download RFP', () => {
  it('should download RFP from SAM.gov', async () => {
    const result = await trpc.procurement.downloadRFP.mutate({
      opportunityId: 'test-123',
      platform: 'sam.gov',
    });
    
    expect(result).toBeDefined();
    expect(result.title).toBeDefined();
    expect(result.agency).toBeDefined();
    expect(result.deadline).toBeDefined();
  });
});
```

### Integration Tests

**Test 2: Full Workflow**
```typescript
describe('Procurement Workflow - End-to-End', () => {
  it('should complete full procurement workflow', async () => {
    // 1. Download RFP
    const rfp = await downloadRFP();
    expect(rfp).toBeDefined();
    
    // 2. Login to platform
    const auth = await loginToPlatform();
    expect(auth.authenticated).toBe(true);
    
    // 3. Access documents
    const docs = await accessDocuments();
    expect(docs.forms).toBeDefined();
    
    // 4. Fill out forms
    const filled = await fillOutForms();
    expect(filled.form).toBeDefined();
    
    // 5. Submit proposal
    const submission = await submitProposal();
    expect(submission.success).toBe(true);
  });
});
```

---

## Implementation Checklist

- [ ] Create procurement router with 5 procedures
- [ ] Implement document download from SAM.gov
- [ ] Implement API authentication
- [ ] Implement document access workflow
- [ ] Implement form filling workflow
- [ ] Implement proposal submission workflow
- [ ] Create Airtable schema for vendors and quotes
- [ ] Implement RFQ automation
- [ ] Create system prompts for LLM
- [ ] Write unit tests
- [ ] Write integration tests
- [ ] Deploy to production
- [ ] Test end-to-end workflow

---

**Document Status:** Ready for implementation

**Next Review Date:** April 1, 2026

**Owner:** NeutronX AI Team
