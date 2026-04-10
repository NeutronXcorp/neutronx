# Airtable Schema Design for NeutronX AI

**Document Version:** 1.0  
**Last Updated:** April 1, 2026  
**Status:** IN DEVELOPMENT  
**Platform:** NeutronX AI (BP V2.4)

---

## Executive Summary

This document specifies the complete Airtable schema for NeutronX AI's automated bid workflow. It defines 8 core tables, 100+ fields, relationships, and data validation rules that serve as the single source of truth for all bid operations.

---

## Airtable Architecture

### Database Design Principles

1. **Single Source of Truth** - All variable data lives in Airtable
2. **Normalized Schema** - No data duplication across tables
3. **Relationship-Based** - Tables linked via foreign keys
4. **Audit Trail** - All changes tracked with timestamps
5. **Real-Time Sync** - Dashboard DB pulls live data

### Table Hierarchy

```
Opportunities (SAM.gov data)
    ↓
Bids (Bid records created from opportunities)
    ↓
├─ Submissions (Bid submissions to platforms)
├─ Approvals (Approval workflow records)
├─ Team Members (Assigned team members)
├─ Quotes (Vendor quotes collected)
└─ Documents (Proposal documents)
```

---

## Core Tables

### 1. Opportunities Table

**Purpose:** Federal opportunities from SAM.gov, Grants.gov, and other platforms

**Record ID:** `recXXXXXXXXXXXXXX` (Airtable auto-generated)

| Field Name | Type | Required | Description |
|-----------|------|----------|-------------|
| Solicitation ID | Single line text | Yes | SAM.gov reference number |
| Title | Single line text | Yes | Opportunity title |
| Agency | Single select | Yes | Federal agency (DoD, GSA, EPA, etc.) |
| Opportunity Type | Single select | Yes | RFP, RFQ, RFI, IFB, IDIQ, BPA |
| NAICS Codes | Multiple select | No | Industry classification codes |
| Set-Asides | Multiple select | No | 8(a), HUBZone, Woman-Owned, etc. |
| Description | Long text | No | Full opportunity description |
| Award Amount | Number | Yes | Estimated award value in dollars |
| Deadline | Date | Yes | Bid submission deadline |
| POC Name | Single line text | No | Point of contact name |
| POC Email | Email | No | Point of contact email |
| POC Phone | Phone number | No | Point of contact phone |
| Platform | Single select | Yes | SAM.gov, Grants.gov, DoD DIBBS, etc. |
| URL | URL | Yes | Link to opportunity on platform |
| Posted Date | Date | Yes | Date opportunity was posted |
| Bid Status | Single select | No | Open, Closed, Awarded, Cancelled |
| Estimated Award Date | Date | No | When award decision expected |
| Incumbent Contractor | Single line text | No | Current contractor (if known) |
| Estimated Team Size | Number | No | Estimated number of team members |
| Complexity Level | Single select | No | Low, Medium, High, Critical |
| Win Probability (AI) | Number (0-100) | No | AI-calculated win score |
| Risk Level | Single select | No | Low, Medium, High, Critical |
| Compliance Requirements | Multiple select | No | Security clearance, ISO, etc. |
| Created | Date | Yes | When record created |
| Last Modified | Date | Yes | When record last updated |
| Source | Single select | Yes | SAM.gov API, Manual, Email, etc. |
| Linked Bids | Link to Bids | No | Related bid records |

**Validation Rules:**
- Solicitation ID must be unique
- Award Amount must be > 0
- Deadline must be in future
- Posted Date must be before Deadline

**Automation:**
- Auto-set Created date on record creation
- Auto-update Last Modified on any change
- Calculate Win Probability using AI
- Auto-create Bid record when "Bid Now" clicked

---

### 2. Bids Table

**Purpose:** Bid records created for opportunities the team decides to pursue

**Record ID:** `recXXXXXXXXXXXXXX`

| Field Name | Type | Required | Description |
|-----------|------|----------|-------------|
| Bid ID | Autonumber | Yes | Auto-generated bid number |
| Opportunity | Link to Opportunities | Yes | Reference to opportunity |
| Bid Type | Single select | Yes | Procurement, Construction, Energy, Grants, Services |
| Status | Single select | Yes | New, In Progress, Under Review, Submitted, Awarded, Lost |
| Bid Owner | Link to Team Members | Yes | Primary person responsible |
| Team Members | Multiple link to Team Members | Yes | All assigned team members |
| Estimated Bid Price | Currency | No | Internal cost estimate |
| Competitor Range Low | Currency | No | Estimated competitor minimum |
| Competitor Range High | Currency | No | Estimated competitor maximum |
| Win Probability | Number (0-100) | No | AI-calculated win score |
| Risk Level | Single select | No | Critical, High, Medium, Low |
| Risk Description | Long text | No | Description of identified risks |
| Compliance Checklist | Multiple select | No | Items verified for compliance |
| Documents | Multiple link to Documents | No | Proposal documents |
| Submissions | Multiple link to Submissions | No | All submissions for this bid |
| Approvals | Multiple link to Approvals | No | All approval records |
| Quotes | Multiple link to Quotes | No | All vendor quotes collected |
| Start Date | Date | Yes | When bid work started |
| Target Submission Date | Date | Yes | When bid should be submitted |
| Actual Submission Date | Date | No | When bid was actually submitted |
| Award Decision Date | Date | No | When award decision received |
| Notes | Long text | No | Internal notes and observations |
| Created | Date | Yes | When record created |
| Last Modified | Date | Yes | When record last updated |
| Jira Key | Single line text | No | Link to Jira story (e.g., BID-101) |

**Validation Rules:**
- Status must follow workflow (New → In Progress → Under Review → Submitted)
- Win Probability must be 0-100
- Estimated Bid Price must be > 0
- Team Members must include Bid Owner

**Automation:**
- Auto-set Created date on record creation
- Auto-update Last Modified on any change
- Auto-create Jira story when status = "In Progress"
- Auto-create 6 subtasks in Jira
- Auto-send email to Bid Owner

---

### 3. Submissions Table

**Purpose:** Track all bid submissions to platforms (SAM.gov, Grants.gov, etc.)

**Record ID:** `recXXXXXXXXXXXXXX`

| Field Name | Type | Required | Description |
|-----------|------|----------|-------------|
| Submission ID | Autonumber | Yes | Auto-generated submission number |
| Bid | Link to Bids | Yes | Reference to bid record |
| Platform | Single select | Yes | SAM.gov, Grants.gov, DoD DIBBS, FedConnect, etc. |
| Submission Status | Single select | Yes | Submitted, Under Review, Shortlisted, Awarded, Rejected, Withdrawn |
| Submitted By | Link to Team Members | Yes | Person who submitted bid |
| Submitted Date | Date | Yes | When bid was submitted |
| Confirmation Number | Single line text | No | Platform confirmation number |
| Submission URL | URL | No | Link to submission on platform |
| Submission Method | Single select | Yes | Online, Email, Mail, Hand-delivered |
| Submitted Documents | Multiple link to Documents | No | Documents included in submission |
| Submission Notes | Long text | No | Notes about submission |
| Award Status | Single select | No | Pending, Awarded, Rejected, Cancelled |
| Award Decision Date | Date | No | When award decision received |
| Award Amount | Currency | No | Amount if awarded |
| Award Letter URL | URL | No | Link to award letter |
| Rejection Reason | Single select | No | Non-responsive, Non-compliant, Price, Other |
| Rejection Details | Long text | No | Details of rejection |
| Follow-up Schedule | Multiple link to Follow-ups | No | Scheduled follow-ups |
| Created | Date | Yes | When record created |
| Last Modified | Date | Yes | When record last updated |

**Validation Rules:**
- Submission Status must follow workflow
- Submitted Date must be on or before deadline
- Submitted By must be a team member
- Platform must match opportunity platform

**Automation:**
- Auto-set Created date on record creation
- Auto-update Last Modified on any change
- Auto-send email notification when status changes
- Auto-create follow-up tasks
- Auto-update Jira story status

---

### 4. Approvals Table

**Purpose:** Track approval workflow for bids before submission

**Record ID:** `recXXXXXXXXXXXXXX`

| Field Name | Type | Required | Description |
|-----------|------|----------|-------------|
| Approval ID | Autonumber | Yes | Auto-generated approval number |
| Bid | Link to Bids | Yes | Reference to bid record |
| Approval Type | Single select | Yes | Document Review, Compliance Check, Budget Approval, Stakeholder Sign-off |
| Approver | Link to Team Members | Yes | Person responsible for approval |
| Status | Single select | Yes | Pending, Approved, Rejected, Returned for Revision |
| Approval Date | Date | No | When approval was given |
| Comments | Long text | No | Approver comments |
| Attachments | Multiple attachment | No | Supporting documents |
| Revision Requests | Long text | No | If rejected, what needs revision |
| Created | Date | Yes | When record created |
| Last Modified | Date | Yes | When record last updated |

**Validation Rules:**
- Status must follow workflow (Pending → Approved/Rejected)
- Approver must be a team member
- Approval Date must be after bid created

**Automation:**
- Auto-set Created date on record creation
- Auto-update Last Modified on any change
- Auto-send email to approver when created
- Auto-send reminder if pending > 24 hours
- Auto-update Jira story status when approved

---

### 5. Team Members Table

**Purpose:** All team members involved in bidding operations

**Record ID:** `recXXXXXXXXXXXXXX`

| Field Name | Type | Required | Description |
|-----------|------|----------|-------------|
| Name | Single line text | Yes | Full name |
| Email | Email | Yes | Work email address |
| Phone | Phone number | No | Work phone number |
| Title | Single line text | Yes | Job title |
| Entity | Single select | Yes | Company/organization (AAFUS, NeutronX, etc.) |
| Role | Single select | Yes | Bid Owner, Analyst, Procurement, Writer, Approver, Manager |
| Department | Single select | Yes | Sales, Operations, Finance, Legal, etc. |
| Manager | Link to Team Members | No | Direct manager |
| Expertise | Multiple select | No | DoD, Energy, Construction, Grants, etc. |
| Availability | Single select | Yes | Full-time, Part-time, Contractor |
| Active | Checkbox | Yes | Is team member active |
| Bids Assigned | Multiple link to Bids | No | Bids assigned to this person |
| Approvals Assigned | Multiple link to Approvals | No | Approvals assigned to this person |
| Submissions | Multiple link to Submissions | No | Submissions made by this person |
| Created | Date | Yes | When record created |
| Last Modified | Date | Yes | When record last updated |

**Validation Rules:**
- Email must be unique
- Name must not be empty
- Entity must be valid organization

**Automation:**
- Auto-set Created date on record creation
- Auto-update Last Modified on any change

---

### 6. Quotes Table

**Purpose:** Vendor quotes collected for bid pricing

**Record ID:** `recXXXXXXXXXXXXXX`

| Field Name | Type | Required | Description |
|-----------|------|----------|-------------|
| Quote ID | Autonumber | Yes | Auto-generated quote number |
| Bid | Link to Bids | Yes | Reference to bid record |
| Vendor | Single line text | Yes | Vendor name |
| Vendor Contact | Single line text | No | Vendor contact person |
| Vendor Email | Email | No | Vendor email address |
| Vendor Phone | Phone number | No | Vendor phone number |
| Item Description | Long text | Yes | What is being quoted |
| Quantity | Number | Yes | Quantity requested |
| Unit Price | Currency | Yes | Price per unit |
| Total Price | Currency | Yes | Total quote amount |
| Lead Time | Number | No | Days to deliver |
| Quote Date | Date | Yes | When quote was provided |
| Quote Expiration | Date | No | When quote expires |
| Quote Status | Single select | Yes | Received, Accepted, Rejected, Expired |
| Quote Document | Attachment | No | PDF or attachment of quote |
| Notes | Long text | No | Internal notes about quote |
| Created | Date | Yes | When record created |
| Last Modified | Date | Yes | When record last updated |

**Validation Rules:**
- Quantity must be > 0
- Unit Price must be > 0
- Quote Date must be recent (within 30 days)
- Vendor name must not be empty

**Automation:**
- Auto-calculate Total Price (Quantity × Unit Price)
- Auto-set Created date on record creation
- Auto-update Last Modified on any change

---

### 7. Documents Table

**Purpose:** All proposal and supporting documents

**Record ID:** `recXXXXXXXXXXXXXX`

| Field Name | Type | Required | Description |
|-----------|------|----------|-------------|
| Document ID | Autonumber | Yes | Auto-generated document number |
| Bid | Link to Bids | Yes | Reference to bid record |
| Document Type | Single select | Yes | Executive Summary, Technical Approach, Pricing, Past Performance, Compliance, Other |
| Document Name | Single line text | Yes | File name |
| Document File | Attachment | Yes | Actual document file |
| S3 URL | URL | No | CDN URL to S3 storage |
| Version | Number | Yes | Document version number |
| Author | Link to Team Members | Yes | Person who created document |
| Last Editor | Link to Team Members | No | Person who last edited |
| Status | Single select | Yes | Draft, In Review, Approved, Final, Submitted |
| Page Count | Number | No | Number of pages |
| Word Count | Number | No | Approximate word count |
| Compliance Verified | Checkbox | No | Has compliance been verified |
| Created | Date | Yes | When record created |
| Last Modified | Date | Yes | When record last updated |

**Validation Rules:**
- Document Name must not be empty
- Version must be > 0
- Author must be a team member

**Automation:**
- Auto-set Created date on record creation
- Auto-update Last Modified on any change
- Auto-upload to S3 and set URL
- Auto-increment version on edit

---

### 8. Follow-ups Table

**Purpose:** Track follow-up activities after submission

**Record ID:** `recXXXXXXXXXXXXXX`

| Field Name | Type | Required | Description |
|-----------|------|----------|-------------|
| Follow-up ID | Autonumber | Yes | Auto-generated follow-up number |
| Submission | Link to Submissions | Yes | Reference to submission |
| Follow-up Type | Single select | Yes | Status Check, Clarification Request, Additional Info, Award Notification |
| Scheduled Date | Date | Yes | When follow-up is scheduled |
| Completed Date | Date | No | When follow-up was completed |
| Assigned To | Link to Team Members | Yes | Person responsible |
| Status | Single select | Yes | Scheduled, In Progress, Completed, Cancelled |
| Notes | Long text | No | Follow-up notes |
| Outcome | Single select | No | No response, Awaiting decision, Additional info requested, Award received, Rejection received |
| Created | Date | Yes | When record created |
| Last Modified | Date | Yes | When record last updated |

**Validation Rules:**
- Scheduled Date must be in future
- Assigned To must be a team member
- Status must follow workflow

**Automation:**
- Auto-set Created date on record creation
- Auto-update Last Modified on any change
- Auto-send reminder email 1 day before scheduled date
- Auto-send notification when completed

---

## Relationships & Linking

### Link Diagram

```
Opportunities (1) ──→ (Many) Bids
                           ├─→ (Many) Submissions
                           ├─→ (Many) Approvals
                           ├─→ (Many) Quotes
                           └─→ (Many) Documents

Team Members (1) ──→ (Many) Bids (as Bid Owner)
                ├─→ (Many) Approvals (as Approver)
                ├─→ (Many) Submissions (as Submitted By)
                └─→ (Many) Documents (as Author)

Submissions (1) ──→ (Many) Follow-ups
```

### Referential Integrity

- Deleting an Opportunity cascades to delete all related Bids
- Deleting a Bid cascades to delete all related Submissions, Approvals, Quotes, Documents
- Deleting a Team Member prevents deletion if linked to active records
- Deleting a Submission cascades to delete all related Follow-ups

---

## Data Validation & Constraints

### Field-Level Validation

| Table | Field | Validation Rule |
|-------|-------|-----------------|
| Opportunities | Award Amount | Must be > 0 |
| Opportunities | Deadline | Must be in future |
| Bids | Win Probability | Must be 0-100 |
| Bids | Status | Must follow workflow |
| Submissions | Submitted Date | Must be ≤ deadline |
| Quotes | Unit Price | Must be > 0 |
| Quotes | Quantity | Must be > 0 |
| Documents | Version | Must be > 0 |
| Follow-ups | Scheduled Date | Must be in future |

### Workflow Validation

**Bid Status Workflow:**
```
New → In Progress → Under Review → Submitted → (Awarded/Lost)
```

**Submission Status Workflow:**
```
Submitted → Under Review → (Shortlisted/Rejected) → (Awarded/Cancelled)
```

**Approval Status Workflow:**
```
Pending → (Approved/Rejected) → (if Rejected: Pending again)
```

---

## Automation & Triggers

### Airtable Automations

**1. Create Bid from Opportunity**
- Trigger: User clicks "Bid Now" on opportunity
- Action: Create new Bid record
- Populate: Opportunity link, Bid Owner, Status = "New"

**2. Create Jira Story**
- Trigger: Bid Status changes to "In Progress"
- Action: Create Jira story via API
- Populate: Bid ID, Title, Team Members

**3. Email Notification on Status Change**
- Trigger: Submission Status changes
- Action: Send email to Bid Owner
- Include: Bid title, new status, next steps

**4. Create Follow-up Tasks**
- Trigger: Submission Status = "Submitted"
- Action: Create 3 Follow-up records
- Schedule: 7, 14, 21 days from submission

**5. Update Jira from Airtable**
- Trigger: Bid Status changes
- Action: Update Jira story status via API
- Sync: All field changes

---

## Data Import Strategy

### Initial Data Load

**Phase 1: Opportunities (Week 1)**
- Import 2,113 opportunities from SAM.gov API
- Set Source = "SAM.gov API"
- Calculate Win Probability using AI

**Phase 2: Historical Bids (Week 1)**
- Import 22 existing bids from spreadsheet
- Link to corresponding opportunities
- Set Status based on current state

**Phase 3: Team Members (Week 1)**
- Import 21 team members from HR system
- Assign to entities (AAFUS, NeutronX, etc.)
- Set managers and reporting structure

**Phase 4: Historical Submissions (Week 2)**
- Import 12 existing submissions
- Link to corresponding bids
- Set status based on current state

---

## Backup & Recovery

### Backup Strategy

- **Daily backup:** Airtable automatic backup (included)
- **Weekly export:** CSV export to S3
- **Monthly snapshot:** Full database snapshot

### Recovery Procedures

- **Data loss:** Restore from daily backup
- **Accidental deletion:** Restore from weekly export
- **Corruption:** Restore from monthly snapshot

---

## Performance Optimization

### Indexing Strategy

- Index Solicitation ID (Opportunities)
- Index Bid ID (Bids)
- Index Submission ID (Submissions)
- Index Email (Team Members)
- Index Status fields (all tables)

### Query Optimization

- Use linked records instead of lookups where possible
- Limit formula complexity
- Archive old records after 1 year
- Use views for filtering instead of formulas

---

## Security & Permissions

### Access Control

| Role | Opportunities | Bids | Submissions | Approvals | Team Members |
|------|---------------|------|-------------|-----------|--------------|
| Admin | Full | Full | Full | Full | Full |
| Manager | Read | Full | Full | Full | Read |
| Bid Owner | Read | Full | Full | Full | Read |
| Analyst | Read | Read | Read | Read | Read |
| Approver | Read | Read | Read | Full | Read |
| Viewer | Read | Read | Read | Read | Read |

### Data Sensitivity

- Pricing information: Restricted to Finance + Bid Owner
- Competitor analysis: Restricted to Management
- Team member data: Restricted to HR + Management
- All other data: Available to team

---

## Implementation Checklist

- [ ] Create 8 tables
- [ ] Define 100+ fields
- [ ] Set up relationships and linking
- [ ] Configure validation rules
- [ ] Create automation rules
- [ ] Set up access control
- [ ] Import initial data
- [ ] Test data integrity
- [ ] Train team on data entry
- [ ] Deploy to production

---

**Document Status:** Ready for implementation

**Next Review Date:** April 8, 2026

**Owner:** NeutronX AI Team
