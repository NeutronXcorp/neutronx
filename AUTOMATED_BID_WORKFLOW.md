# Automated Bid Workflow - Complete System Design

**Document Version:** 1.0  
**Last Updated:** April 1, 2026  
**Status:** IN DEVELOPMENT  
**Platform:** NeutronX AI (BP V2.4)

---

## Executive Summary

This document defines the complete end-to-end automated bid workflow for NeutronX AI, integrating Jira task management, Airtable data persistence, HR/Team/Bid records, Atlassian suite capabilities, and full workflow automation. The system enables autonomous bid identification, research, assembly, approval, and submission while maintaining human-in-the-loop control for all outgoing communications and final submissions.

---

## Table of Contents

1. [Workflow Architecture](#workflow-architecture)
2. [Process Flow Stages](#process-flow-stages)
3. [Jira Integration & Task Structure](#jira-integration)
4. [Atlassian Suite Capabilities](#atlassian-suite)
5. [Airtable Schema Design](#airtable-schema)
6. [HR/Team/Bid Records Model](#records-model)
7. [Upgrade Requirements](#upgrades)
8. [Automated Execution Engine](#execution-engine)
9. [Implementation Timeline](#timeline)

---

## Workflow Architecture

### System Overview

The NeutronX AI automated bid workflow operates as a multi-stage pipeline with the following core components:

**Stage 1: Opportunity Discovery**
- SAM.gov API monitoring (daily sync)
- Watch List filtering (NAICS codes, agencies, keywords)
- Airtable Opportunities table population
- Morning Briefing alerts for new matches

**Stage 2: Opportunity Research & Analysis**
- LLM-powered RFP analysis
- Requirements extraction
- Win probability scoring
- Competitor analysis
- Risk assessment

**Stage 3: Team Assembly & Resource Planning**
- HR skill matching
- Team composition recommendations
- Vendor/subcontractor identification
- Quote request generation

**Stage 4: Bid Document Preparation**
- LLM proposal generation
- Technical section assembly
- Pricing section calculation
- Executive summary creation
- Document compilation

**Stage 5: Human Approval & Review**
- Approval Queue workflow
- Document review by stakeholders
- Edit-before-approve functionality
- Compliance verification

**Stage 6: Submission & Follow-up**
- SAM.gov/platform submission
- Submission tracking
- Automated follow-up scheduling
- Award notification handling

### Data Flow Architecture

```
SAM.gov API
    ↓
Airtable Opportunities Table
    ↓
tRPC Routers (Query Layer)
    ↓
Dashboard UI (Read-Only Views)
    ↓
Jira Tasks (Workflow Tracking)
    ↓
Email/Notifications (Outbound)
    ↓
Approval Queue (Human Gate)
    ↓
Submission (Final Action)
```

### Key Principles

1. **Airtable as Single Source of Truth** - All variable data stored in Airtable
2. **Dashboard DB for Workflow State** - Internal workflow tracking, approvals, history
3. **Human-in-the-Loop for Outbound** - All emails and submissions require approval
4. **Jira for Task Management** - All bid-related tasks tracked in Jira
5. **Automated Intelligence** - LLM-powered analysis at every stage
6. **Real-time Monitoring** - Live SAM.gov sync, opportunity alerts, status updates

---

## Process Flow Stages

### Stage 1: Opportunity Discovery

**Trigger:** Daily SAM.gov sync (8 AM UTC)

**Process:**
1. Query SAM.gov API for new opportunities
2. Filter by Watch List criteria (NAICS, agency, keywords)
3. Score opportunities using LLM (relevance, fit, priority)
4. Store in Airtable Opportunities table
5. Create Jira Epic for high-priority opportunities
6. Push alerts to Morning Briefing

**Output:**
- New opportunities in Airtable
- Jira Epic created
- Morning Briefing notification
- Email alert to team

**Data Stored:**
- Solicitation ID
- Agency
- Title
- Description
- Deadline
- Award Amount
- NAICS Codes
- Set-Asides
- POC Contact
- Source (SAM.gov, Grants.gov, etc.)
- Relevance Score (0-100)
- Priority (Critical, High, Medium, Low)

---

### Stage 2: Opportunity Research & Analysis

**Trigger:** User clicks "Bid Now" or automatic for high-priority opportunities

**Process:**
1. Fetch full RFP document from SAM.gov
2. LLM analysis:
   - Extract requirements
   - Identify key evaluation criteria
   - Assess win probability
   - Estimate optimal bid price
   - Identify competitor threats
   - Flag compliance risks
3. Store analysis in Airtable Bid Intelligence table
4. Create Jira Story for bid workflow
5. Populate Bid Pipeline with workflow stages

**Output:**
- Bid Intelligence record
- Jira Story with subtasks
- Bid Pipeline entry
- Risk assessment
- Competitor analysis

**Data Stored:**
- Requirements (technical, compliance, past performance)
- Win Probability (0-100)
- Optimal Bid Price (estimated)
- Competitor Range (low-high)
- Risk Factors (compliance, technical, schedule)
- Evaluation Criteria (weighted)
- Past Performance Requirements
- Subcontracting Goals

---

### Stage 3: Team Assembly & Resource Planning

**Trigger:** After opportunity research completion

**Process:**
1. Query HR Contractors table for skill matches
2. LLM team assembly recommendations
3. Identify subcontractors/teaming partners
4. Generate vendor RFQs
5. Send RFQs to vendors (requires approval)
6. Collect quotes
7. Aggregate pricing
8. Create Jira subtasks for team members

**Output:**
- Team composition plan
- Vendor RFQs (pending approval)
- Quote collection status
- Pricing aggregation
- Jira subtasks assigned to team

**Data Stored:**
- Team Members (primary + subcontractors)
- Vendor Quotes (with dates, prices)
- Equipment/Materials Pricing
- Labor Rates
- Overhead/Burden Rates
- Insurance Costs
- Contingency Reserves

---

### Stage 4: Bid Document Preparation

**Trigger:** After team assembly and quote collection

**Process:**
1. LLM generates proposal draft:
   - Technical approach
   - Pricing section
   - Executive summary
   - Past performance narrative
   - Compliance certifications
2. Compile documents into single PDF
3. Store in S3 storage
4. Create Approval Queue item
5. Notify approvers

**Output:**
- Proposal draft (PDF)
- S3 storage reference
- Approval Queue item
- Jira subtask marked "Ready for Review"

**Data Stored:**
- Document versions
- S3 URLs
- Document metadata (pages, size, format)
- Generation timestamp
- LLM model used
- Approval status

---

### Stage 5: Human Approval & Review

**Trigger:** Approval Queue item created

**Process:**
1. Approver reviews proposal
2. Edit-before-approve functionality
3. Compliance verification
4. Stakeholder sign-off
5. Final approval or rejection
6. If rejected: return to Stage 4 for revision
7. If approved: move to Stage 6

**Output:**
- Approval status (Approved/Rejected)
- Approver signature
- Approval timestamp
- Any modifications made
- Jira status update

**Data Stored:**
- Approval record
- Approver identity
- Approval timestamp
- Approval comments
- Document version approved
- Compliance checklist

---

### Stage 6: Submission & Follow-up

**Trigger:** Approval completion

**Process:**
1. User clicks "Submit Bid" (final human gate)
2. System submits to SAM.gov/platform
3. Record submission in Airtable Submissions table
4. Create Jira Task for follow-up
5. Schedule automated follow-ups:
   - 1 week: Check status
   - 2 weeks: Send inquiry email
   - 1 week before deadline: Escalation
6. Monitor for award notification
7. Update Bid Pipeline status

**Output:**
- Submission record
- Jira Task for follow-up
- Scheduled follow-ups
- Bid Pipeline status update
- Email notification to team

**Data Stored:**
- Submission ID
- Submission timestamp
- Platform (SAM.gov, etc.)
- Submission status (Submitted, Under Review, Awarded, Rejected)
- Award amount (if awarded)
- Award date
- Follow-up schedule
- Correspondence history

---

## Jira Integration & Task Structure

### Jira Hierarchy

```
Epic: [Opportunity] - [Agency] - [Award Amount]
  ├─ Story: Bid Workflow - [Solicitation ID]
  │   ├─ Subtask: Research & Analysis
  │   ├─ Subtask: Team Assembly
  │   ├─ Subtask: Quote Collection
  │   ├─ Subtask: Document Preparation
  │   ├─ Subtask: Approval Review
  │   └─ Subtask: Submission & Follow-up
  └─ Task: Follow-up [Week 1, Week 2, etc.]
```

### Jira Custom Fields

| Field | Type | Purpose |
|-------|------|---------|
| Solicitation ID | Text | SAM.gov reference |
| Agency | Dropdown | Federal agency |
| Award Amount | Number | Bid value |
| Win Probability | Number (0-100) | AI-calculated score |
| Airtable Bid ID | Link | Reference to Airtable record |
| Team Members | Multi-select | Assigned team |
| Deadline | Date | Submission deadline |
| Status | Dropdown | Current stage |
| Approval Status | Dropdown | Approved/Pending/Rejected |
| Submission Status | Dropdown | Submitted/Under Review/Awarded/Rejected |

### Jira Automation Rules

1. **Create Epic** - When new high-priority opportunity added to Airtable
2. **Create Story** - When "Bid Now" clicked
3. **Create Subtasks** - Auto-create 6 subtasks for each story
4. **Assign Team** - Auto-assign based on HR skill match
5. **Update Status** - Sync with Airtable bid status
6. **Trigger Notifications** - When subtask completed, move to next stage
7. **Create Follow-up Task** - When bid submitted, create follow-up tasks

---

## Atlassian Suite Capabilities

### Current Implementation

**Jira Core:**
- ✅ Epic/Story/Subtask hierarchy
- ✅ Custom fields for bid tracking
- ✅ Automation rules for workflow
- ✅ Dashboard for bid status
- ✅ Reports (burndown, velocity)

**Confluence:**
- ✅ Bid documentation wiki
- ✅ Process documentation
- ✅ Team knowledge base
- ✅ RFP analysis templates

### Recommended Upgrades

**Jira Service Management (JSM)**
- **Purpose:** Approval workflows, request queues
- **Use Case:** Approval Queue for bid documents
- **Cost:** ~$30/month for 10 agents
- **Benefit:** Dedicated approval workflow UI

**Jira Automation (Advanced)**
- **Purpose:** Complex workflow automation
- **Use Case:** Multi-step bid automation
- **Cost:** Included with Jira Cloud
- **Benefit:** Unlimited automation rules

**Confluence Advanced Search**
- **Purpose:** Full-text search across all bid docs
- **Use Case:** Find past proposals, templates
- **Cost:** Included with Confluence Cloud
- **Benefit:** Faster research

**Atlassian Marketplace Apps**
- **Slack Integration** - Bid alerts in Slack
- **GitHub Integration** - Version control for proposals
- **Zapier Integration** - Connect to external services

---

## Airtable Schema Design

### Tables Required

#### 1. Opportunities Table
| Field | Type | Purpose |
|-------|------|---------|
| Solicitation ID | Text (Primary) | Unique identifier |
| Agency | Link to Agencies | Federal agency |
| Title | Text | Opportunity title |
| Description | Long Text | Full RFP description |
| Deadline | Date | Submission deadline |
| Award Amount | Currency | Bid value |
| NAICS Codes | Multiple Select | Industry codes |
| Set-Asides | Multiple Select | 8(a), HUBZone, etc. |
| Source | Single Select | SAM.gov, Grants.gov, etc. |
| POC Name | Text | Point of contact |
| POC Email | Email | Contact email |
| POC Phone | Phone | Contact phone |
| Relevance Score | Number (0-100) | AI-calculated fit |
| Priority | Single Select | Critical/High/Medium/Low |
| Status | Single Select | New/Active/Bid Won/Bid Lost |
| Created Date | Created Time | When added |
| Last Modified | Last Modified Time | When updated |

#### 2. Bids Table
| Field | Type | Purpose |
|-------|------|---------|
| Bid ID | Text (Primary) | Unique identifier |
| Opportunity | Link to Opportunities | Related opportunity |
| Bid Type | Single Select | Procurement/Construction/Energy/Grants/Services |
| Win Probability | Number (0-100) | AI-calculated score |
| Optimal Bid Price | Currency | LLM-estimated price |
| Competitor Range Low | Currency | Estimated competitor low |
| Competitor Range High | Currency | Estimated competitor high |
| Team Members | Link to Team Members | Assigned team |
| Subcontractors | Link to Vendors | Teaming partners |
| Status | Single Select | Research/Team Assembly/Quote Collection/Document Prep/Approval/Submitted/Awarded/Lost |
| Approval Status | Single Select | Pending/Approved/Rejected |
| Submission Status | Single Select | Draft/Submitted/Under Review/Awarded/Rejected |
| Submission Date | Date | When submitted |
| Award Date | Date | When awarded |
| Award Amount | Currency | Actual award value |
| Jira Story ID | Text | Link to Jira |
| Documents | Attachments | Proposal PDFs |
| S3 URLs | Text | Storage references |
| Created Date | Created Time | When created |
| Last Modified | Last Modified Time | When updated |

#### 3. Team Members Table
| Field | Type | Purpose |
|-------|------|---------|
| Email | Email (Primary) | Unique identifier |
| Name | Text | Full name |
| Title | Text | Job title |
| Entity | Single Select | Organization |
| Role | Single Select | CEO/CFO/COO/BOA/Manager/Analyst |
| Skills | Multiple Select | Technical skills |
| Licenses | Multiple Select | Professional licenses |
| Active Bids | Link to Bids | Current bids |
| Bids Won | Number | Total awards |
| Bid Value | Currency | Total value submitted |
| Status | Single Select | Active/Inactive/On Leave |
| Approval Authority | Checkbox | Can approve bids |
| Created Date | Created Time | When added |

#### 4. Vendors Table
| Field | Type | Purpose |
|-------|------|---------|
| Vendor ID | Text (Primary) | Unique identifier |
| Company Name | Text | Legal name |
| Contact Name | Text | Primary contact |
| Email | Email | Contact email |
| Phone | Phone | Contact phone |
| DUNS Number | Text | Federal ID |
| NAICS Codes | Multiple Select | Services offered |
| Certifications | Multiple Select | 8(a), Woman-Owned, etc. |
| Past Performance | Long Text | Historical data |
| Quote History | Link to Quotes | Previous quotes |
| Status | Single Select | Active/Inactive |
| Last Quote Date | Date | Most recent quote |
| Average Lead Time | Number | Days to quote |
| Created Date | Created Time | When added |

#### 5. Quotes Table
| Field | Type | Purpose |
|-------|------|---------|
| Quote ID | Text (Primary) | Unique identifier |
| Bid | Link to Bids | Related bid |
| Vendor | Link to Vendors | Vendor providing quote |
| Item | Text | What's being quoted |
| Quantity | Number | Units |
| Unit Price | Currency | Price per unit |
| Total Price | Currency | Total cost |
| Lead Time | Number | Days to delivery |
| Quote Date | Date | When quoted |
| Expiration Date | Date | Quote validity |
| Status | Single Select | Pending/Received/Accepted/Rejected |
| Created Date | Created Time | When created |

#### 6. Submissions Table
| Field | Type | Purpose |
|-------|------|---------|
| Submission ID | Text (Primary) | Unique identifier |
| Bid | Link to Bids | Related bid |
| Platform | Single Select | SAM.gov/Grants.gov/etc. |
| Submitted By | Link to Team Members | Who submitted |
| Submission Date | Date | When submitted |
| Submission Status | Single Select | Submitted/Under Review/Awarded/Rejected |
| Award Amount | Currency | If awarded |
| Award Date | Date | When awarded |
| Follow-up Schedule | Text | Scheduled follow-ups |
| Last Follow-up | Date | Most recent follow-up |
| Correspondence | Long Text | Email history |
| Created Date | Created Time | When created |

#### 7. Approvals Table
| Field | Type | Purpose |
|-------|------|---------|
| Approval ID | Text (Primary) | Unique identifier |
| Bid | Link to Bids | Bid being approved |
| Approver | Link to Team Members | Who approves |
| Document | Attachments | Proposal PDF |
| Status | Single Select | Pending/Approved/Rejected |
| Approval Date | Date | When approved |
| Comments | Long Text | Approver feedback |
| Compliance Checklist | Multiple Select | Compliance items verified |
| Created Date | Created Time | When created |

#### 8. Risk Events Table
| Field | Type | Purpose |
|-------|------|---------|
| Risk ID | Text (Primary) | Unique identifier |
| Bid | Link to Bids | Related bid |
| Risk Type | Single Select | Compliance/Technical/Schedule/Market |
| Description | Long Text | Risk details |
| Probability | Number (0-100) | Likelihood |
| Impact | Number (0-100) | Severity |
| Mitigation | Long Text | Risk response |
| Status | Single Select | Open/Mitigated/Closed |
| Created Date | Created Time | When identified |

---

## HR/Team/Bid Records Model

### HR Contractors Table

| Field | Type | Purpose |
|-------|------|---------|
| Contractor ID | Text (Primary) | Unique identifier |
| Name | Text | Full name |
| Company | Text | Employer |
| Skills | Multiple Select | Technical expertise |
| Licenses | Multiple Select | Professional certifications |
| Hourly Rate | Currency | Labor cost |
| Availability | Single Select | Full-time/Part-time/Contract |
| Past Projects | Link to Bids | Previous work |
| Performance Rating | Number (0-5) | Quality score |
| Status | Single Select | Active/Inactive |
| Created Date | Created Time | When added |

### Team Assignments Table

| Field | Type | Purpose |
|-------|------|---------|
| Assignment ID | Text (Primary) | Unique identifier |
| Bid | Link to Bids | Related bid |
| Team Member | Link to Team Members | Assigned person |
| Role | Single Select | Lead/Technical/Pricing/Compliance |
| Start Date | Date | Assignment start |
| End Date | Date | Assignment end |
| Status | Single Select | Assigned/Active/Completed |
| Created Date | Created Time | When assigned |

### Bid Health Scoring Table

| Field | Type | Purpose |
|-------|------|---------|
| Score ID | Text (Primary) | Unique identifier |
| Bid | Link to Bids | Related bid |
| Overall Score | Number (0-100) | Composite score |
| Win Probability | Number (0-100) | Win likelihood |
| Compliance Score | Number (0-100) | Regulatory compliance |
| Team Readiness | Number (0-100) | Team capability |
| Document Quality | Number (0-100) | Proposal quality |
| Pricing Competitiveness | Number (0-100) | Price vs. competitors |
| Risk Level | Single Select | Critical/High/Medium/Low |
| Last Updated | Last Modified Time | When calculated |

---

## Upgrade Requirements

### Required Upgrades

| Component | Current | Required | Reason | Cost |
|-----------|---------|----------|--------|------|
| **Jira** | Core | Service Management | Approval workflows | $30/mo |
| **Confluence** | Cloud | Advanced | Full-text search | Included |
| **Airtable** | Pro | Enterprise | API limits, automation | $50/mo |
| **Resend** | Free | Pro | Email volume | $20/mo |
| **AWS** | Basic | Advanced | S3 storage, compute | $100/mo |
| **Manus LLM** | Standard | Advanced | Higher token limits | $50/mo |
| **GitHub** | Free | Pro | Private repos, CI/CD | $21/mo |
| **Slack** | Free | Pro | Unlimited history | $8/user/mo |

### Total Monthly Cost: ~$270/month

### Implementation Priority

1. **Phase 1 (Week 1):** Jira Service Management + Airtable Enterprise
2. **Phase 2 (Week 2):** AWS Advanced + Manus LLM Advanced
3. **Phase 3 (Week 3):** GitHub Pro + Slack Pro
4. **Phase 4 (Week 4):** Resend Pro + Confluence Advanced

---

## Automated Execution Engine

### Core Components

**1. Opportunity Monitor (Runs Daily 8 AM UTC)**
- Query SAM.gov API
- Filter by Watch List
- Score opportunities
- Create Airtable records
- Create Jira Epics
- Send alerts

**2. Analysis Engine (Triggered on "Bid Now")**
- Fetch RFP document
- LLM analysis (requirements, win probability, pricing)
- Create Bid record
- Create Jira Story
- Create Approval Queue item

**3. Team Assembly Engine (Triggered after analysis)**
- Query HR Contractors
- LLM team recommendations
- Generate vendor RFQs
- Send RFQs (requires approval)
- Collect quotes
- Aggregate pricing

**4. Document Generation Engine (Triggered after quotes)**
- LLM proposal generation
- Compile sections
- Generate PDF
- Store in S3
- Create Approval Queue item

**5. Approval Workflow (Human gate)**
- Display Approval Queue
- Allow edits
- Collect approvals
- Update Jira status

**6. Submission Engine (Triggered on user approval)**
- Submit to SAM.gov/platform
- Record submission
- Create follow-up tasks
- Schedule automated follow-ups

**7. Follow-up Monitor (Runs daily)**
- Check submission status
- Send follow-up emails (requires approval)
- Update Bid Pipeline
- Create escalation tasks

---

## Implementation Timeline

### Week 1: Foundation
- [ ] Upgrade Jira to Service Management
- [ ] Upgrade Airtable to Enterprise
- [ ] Create all Airtable tables
- [ ] Configure Jira custom fields
- [ ] Set up Jira automation rules

### Week 2: Integration
- [ ] Wire Airtable to tRPC routers
- [ ] Create Jira API integration
- [ ] Build Approval Queue UI
- [ ] Implement email notifications
- [ ] Test end-to-end flow

### Week 3: Automation
- [ ] Build Opportunity Monitor
- [ ] Build Analysis Engine
- [ ] Build Team Assembly Engine
- [ ] Build Document Generation Engine
- [ ] Test all engines

### Week 4: Deployment
- [ ] Deploy to production
- [ ] Run pilot with Lorna's submissions
- [ ] Gather feedback
- [ ] Make adjustments
- [ ] Go live

---

## Next Steps

1. **Approve upgrade requirements** - Confirm budget and timeline
2. **Create Jira Service Management instance** - Set up approval workflows
3. **Upgrade Airtable to Enterprise** - Enable advanced automation
4. **Design Approval Queue UI** - Create human-in-the-loop interface
5. **Build tRPC routers** - Connect to Jira API
6. **Implement automation engines** - Build all 7 core components

---

**Document Status:** Ready for review and approval

**Next Review Date:** April 8, 2026

**Owner:** NeutronX AI Team
