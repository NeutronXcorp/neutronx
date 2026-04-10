# Jira Workflow Specification for NeutronX AI

**Document Version:** 1.0  
**Last Updated:** April 1, 2026  
**Status:** IN DEVELOPMENT  
**Platform:** NeutronX AI (BP V2.4)

---

## Executive Summary

This document specifies the complete Jira integration for NeutronX AI's automated bid workflow. It defines the Epic/Story/Subtask hierarchy, custom fields, automation rules, and API integration points that enable end-to-end bid tracking and management within Jira Service Management.

---

## Jira Architecture Overview

### Hierarchy Structure

The NeutronX AI Jira workflow uses a three-level hierarchy to organize bid work:

**Level 1: Epic** - Represents a single federal opportunity  
**Level 2: Story** - Represents the bid workflow for that opportunity  
**Level 3: Subtasks** - Represent individual workflow stages

### Example Hierarchy

```
Epic: DoD Satellite Communications Infrastructure (SCAR Increment 2)
├─ Story: BID-2026-0847 - Bid Workflow
│  ├─ Subtask: Research & Analysis
│  ├─ Subtask: Team Assembly
│  ├─ Subtask: Quote Collection
│  ├─ Subtask: Document Preparation
│  ├─ Subtask: Approval Review
│  └─ Subtask: Submission & Follow-up
└─ Task: Follow-up - Week 1 Check-in
```

---

## Jira Project Configuration

### Project Setup

**Project Key:** `BID`  
**Project Type:** Team-managed (Jira Cloud)  
**Project Lead:** NeutronX Operations  
**Visibility:** Private (team only)

### Issue Types

| Issue Type | Purpose | Parent | Workflow |
|-----------|---------|--------|----------|
| Epic | Federal opportunity | None | Opportunity → Active → Bid Won/Lost |
| Story | Bid workflow | Epic | New → In Progress → Done |
| Subtask | Workflow stage | Story | To Do → In Progress → Done |
| Task | Follow-up action | Epic | To Do → In Progress → Done |
| Bug | System issue | None | New → In Progress → Done |

---

## Custom Fields

### Bid-Specific Fields

| Field Name | Type | Required | Purpose |
|-----------|------|----------|---------|
| Solicitation ID | Text | Yes | SAM.gov reference number |
| Agency | Dropdown | Yes | Federal agency (DoD, GSA, etc.) |
| Award Amount | Number | Yes | Bid value in dollars |
| Win Probability | Number (0-100) | No | AI-calculated win score |
| Airtable Bid ID | Link | No | Reference to Airtable record |
| Team Members | Multi-select | No | Assigned team members |
| Deadline | Date | Yes | Bid submission deadline |
| Bid Type | Dropdown | Yes | Procurement/Construction/Energy/Grants/Services |
| Status | Dropdown | Yes | Current workflow stage |
| Approval Status | Dropdown | No | Pending/Approved/Rejected |
| Submission Status | Dropdown | No | Submitted/Under Review/Awarded/Rejected |
| NAICS Codes | Multi-select | No | Industry classification codes |
| Set-Asides | Multi-select | No | 8(a), HUBZone, Woman-Owned, etc. |
| Estimated Bid Price | Number | No | Internal cost estimate |
| Competitor Range Low | Number | No | Estimated competitor minimum |
| Competitor Range High | Number | No | Estimated competitor maximum |
| Risk Level | Dropdown | No | Critical/High/Medium/Low |
| Compliance Checklist | Multi-select | No | Compliance items verified |
| Documents | Link | No | S3 storage references |

### Field Mapping to Airtable

| Jira Field | Airtable Table | Airtable Field |
|-----------|----------------|----------------|
| Solicitation ID | Opportunities | Solicitation ID |
| Agency | Opportunities | Agency |
| Award Amount | Opportunities | Award Amount |
| Win Probability | Bids | Win Probability |
| Airtable Bid ID | Bids | Bid ID |
| Team Members | Team Members | Email |
| Deadline | Opportunities | Deadline |
| Bid Type | Bids | Bid Type |
| Status | Bids | Status |
| Approval Status | Approvals | Status |
| Submission Status | Submissions | Submission Status |

---

## Workflow States

### Epic Workflow

```
New → Active → Bid Won → Closed
   ↘ Bid Lost ↗
```

**Transitions:**
- **New → Active:** When "Bid Now" clicked
- **Active → Bid Won:** When submission awarded
- **Active → Bid Lost:** When submission rejected or deadline passed
- **Bid Won/Lost → Closed:** After 30 days

### Story Workflow

```
New → In Progress → Under Review → Done
   ↘ Blocked ↗
```

**Transitions:**
- **New → In Progress:** When first subtask started
- **In Progress → Under Review:** When approval queue created
- **Under Review → Done:** When approved and submitted
- **Any → Blocked:** If compliance issue found

### Subtask Workflow

```
To Do → In Progress → Done
     ↘ Blocked ↗
```

**Transitions:**
- **To Do → In Progress:** When work starts
- **In Progress → Done:** When work completed
- **Any → Blocked:** If dependencies not met

---

## Automation Rules

### Rule 1: Create Epic for High-Priority Opportunities

**Trigger:** New record in Airtable Opportunities table with Priority = "Critical" or "High"

**Actions:**
1. Create Jira Epic
2. Set Epic name: `[Agency] - [Title] - $[Award Amount]`
3. Set Solicitation ID field
4. Set Award Amount field
5. Set Deadline field
6. Notify team in Slack

**Example:** `DoD - Satellite Communications Infrastructure - $5.2M`

---

### Rule 2: Create Story When "Bid Now" Clicked

**Trigger:** User clicks "Bid Now" on opportunity

**Actions:**
1. Create Jira Story under Epic
2. Set Story name: `BID-[ID] - Bid Workflow`
3. Create 6 subtasks (see Rule 3)
4. Set initial status to "New"
5. Assign to bid owner
6. Create Airtable Bid record
7. Notify bid owner

---

### Rule 3: Auto-Create 6 Subtasks for Each Story

**Trigger:** Story created

**Actions:** Create subtasks in order:
1. **Research & Analysis**
   - Description: Analyze RFP, extract requirements, assess win probability
   - Assigned to: Bid analyst
   - Estimated time: 4 hours

2. **Team Assembly**
   - Description: Identify team members, subcontractors, teaming partners
   - Assigned to: HR manager
   - Estimated time: 3 hours

3. **Quote Collection**
   - Description: Send RFQs to vendors, collect quotes, aggregate pricing
   - Assigned to: Procurement
   - Estimated time: 5 hours

4. **Document Preparation**
   - Description: Generate proposal, compile documents, create PDF
   - Assigned to: Proposal writer
   - Estimated time: 6 hours

5. **Approval Review**
   - Description: Submit for approval, collect stakeholder sign-off
   - Assigned to: Approver
   - Estimated time: 2 hours

6. **Submission & Follow-up**
   - Description: Submit bid, create follow-up schedule, monitor status
   - Assigned to: Bid owner
   - Estimated time: 1 hour

---

### Rule 4: Update Status Based on Subtask Progress

**Trigger:** Subtask status changes

**Actions:**
- When subtask 1 marked "Done" → Story status = "In Progress"
- When subtask 5 marked "Done" → Story status = "Under Review"
- When subtask 6 marked "Done" → Story status = "Done"

---

### Rule 5: Create Follow-up Task When Bid Submitted

**Trigger:** Submission Status field = "Submitted"

**Actions:**
1. Create Task: "Follow-up - Week 1 Check-in"
2. Set due date: 7 days from submission
3. Assign to: Bid owner
4. Link to Epic
5. Create additional tasks:
   - Week 2 check-in (14 days)
   - Week 3 check-in (21 days)
   - Pre-deadline escalation (7 days before deadline)

---

### Rule 6: Sync Jira Status to Airtable

**Trigger:** Story status changes

**Actions:**
1. Update Airtable Bids table Status field
2. Update Airtable Bids table Last Modified time
3. If status = "Done", update Submission Status in Airtable

---

### Rule 7: Create Slack Notification on Status Change

**Trigger:** Story status changes

**Actions:**
1. Send Slack message to #bids channel
2. Message format: `[Bid ID] - [Title] moved to [Status]`
3. Include link to Jira story
4. Include win probability and deadline

---

### Rule 8: Escalate Overdue Subtasks

**Trigger:** Subtask due date passed

**Actions:**
1. Change subtask status to "Blocked"
2. Add comment: "This subtask is overdue"
3. Send Slack notification to assignee
4. Notify story owner

---

### Rule 9: Auto-Close Epic After Award Decision

**Trigger:** 30 days after submission status = "Awarded" or "Rejected"

**Actions:**
1. Change Epic status to "Closed"
2. Archive story and subtasks
3. Create summary report
4. Move to archive project

---

## Jira API Integration

### Integration Points

**1. Create Epic (via API)**
```
POST /rest/api/3/issues
{
  "fields": {
    "project": {"key": "BID"},
    "issuetype": {"name": "Epic"},
    "summary": "[Agency] - [Title] - $[Amount]",
    "customfield_10001": "Solicitation ID",
    "customfield_10002": 5000000,
    "customfield_10003": "2026-04-30",
    "customfield_10004": "Critical"
  }
}
```

**2. Create Story (via API)**
```
POST /rest/api/3/issues
{
  "fields": {
    "project": {"key": "BID"},
    "issuetype": {"name": "Story"},
    "parent": {"key": "BID-100"},
    "summary": "BID-2026-0847 - Bid Workflow",
    "customfield_10005": "recDBx24UVCpnEfe5",
    "customfield_10006": ["lorna.ceasar@neutronx.bid"]
  }
}
```

**3. Create Subtask (via API)**
```
POST /rest/api/3/issues
{
  "fields": {
    "project": {"key": "BID"},
    "issuetype": {"name": "Subtask"},
    "parent": {"key": "BID-101"},
    "summary": "Research & Analysis",
    "assignee": {"emailAddress": "analyst@neutronx.bid"},
    "timeestimate": 14400
  }
}
```

**4. Update Issue Status (via API)**
```
POST /rest/api/3/issues/BID-101/transitions
{
  "transition": {"id": "11"},
  "fields": {
    "customfield_10007": "In Progress"
  }
}
```

### Webhook Integration

**Webhook URL:** `https://neutronx.bid/api/jira/webhook`

**Events to Monitor:**
- Issue created
- Issue updated
- Issue transitioned
- Comment added
- Attachment added

**Payload Processing:**
1. Extract issue key, type, status
2. Update Airtable corresponding record
3. Send Slack notification
4. Trigger downstream automation

---

## Jira Dashboard Configuration

### Executive Dashboard

**Widgets:**
1. **Active Bids** - Count of stories in "In Progress" status
2. **Bid Pipeline** - Chart of bids by stage
3. **Win Rate** - Percentage of awarded vs. submitted
4. **Revenue Pipeline** - Sum of award amounts for "Bid Won" epics
5. **Upcoming Deadlines** - List of bids due in next 7 days
6. **Team Workload** - Subtasks assigned per team member

### Operational Dashboard

**Widgets:**
1. **My Assigned Subtasks** - Personalized task list
2. **Blocked Issues** - Any issues with "Blocked" status
3. **Overdue Items** - Tasks past due date
4. **Recent Activity** - Latest Jira updates
5. **Approval Queue** - Pending approvals
6. **Follow-up Schedule** - Upcoming follow-ups

---

## Jira Service Management (JSM) Configuration

### Request Types

**Request Type 1: New Bid Submission**
- **Queue:** Bid Management
- **Form Fields:**
  - Opportunity title
  - Agency
  - Deadline
  - Estimated value
  - Team members
- **Automation:** Creates Epic and Story

**Request Type 2: Approval Request**
- **Queue:** Approvals
- **Form Fields:**
  - Bid ID
  - Document attachment
  - Compliance checklist
- **Automation:** Creates approval task in Jira

**Request Type 3: Vendor RFQ**
- **Queue:** Procurement
- **Form Fields:**
  - Bid ID
  - Item description
  - Quantity
  - Vendor contact
- **Automation:** Sends RFQ email (requires approval)

### Approval Workflow (JSM)

**Step 1: Submission**
- Approver receives request
- Can view proposal PDF
- Can add comments

**Step 2: Review**
- Approver checks compliance
- Can request changes
- Can approve or reject

**Step 3: Approval**
- If approved: Update Jira story status
- If rejected: Return to document prep
- Send notification to bid owner

---

## Reporting & Analytics

### Standard Reports

**1. Bid Pipeline Report**
- Shows bids by stage
- Includes win probability
- Shows deadline urgency

**2. Team Workload Report**
- Shows subtasks per team member
- Shows time estimates vs. actual
- Identifies overloaded team members

**3. Win Rate Report**
- Shows awarded vs. submitted
- Shows revenue by agency
- Shows revenue by bid type

**4. Velocity Report**
- Shows completed subtasks per week
- Shows average time per stage
- Identifies bottlenecks

### Custom Reports (via API)

**1. Daily Briefing Report**
- Critical bids due today
- Bids in approval queue
- Overdue follow-ups
- Team capacity

**2. Weekly Executive Report**
- New opportunities
- Bids submitted
- Awards received
- Pipeline value

---

## Integration with Airtable

### Bi-directional Sync

**Jira → Airtable:**
- Story status → Bids table Status field
- Subtask completion → Airtable workflow stage
- Approval status → Approvals table
- Submission status → Submissions table

**Airtable → Jira:**
- New opportunity → Create Epic
- Bid record update → Update Story fields
- Approval completion → Update Story status
- Submission → Create follow-up tasks

### API Endpoints

**Create Jira Epic from Airtable:**
```
POST /api/jira/create-epic
{
  "opportunityId": "rec123",
  "agency": "DoD",
  "title": "Satellite Communications",
  "amount": 5200000,
  "deadline": "2026-04-30"
}
```

**Update Airtable from Jira:**
```
POST /api/airtable/update-bid
{
  "bidId": "rec456",
  "jiraKey": "BID-101",
  "status": "In Progress",
  "approvalStatus": "Pending"
}
```

---

## Implementation Checklist

- [ ] Create Jira project "BID"
- [ ] Configure issue types (Epic, Story, Subtask, Task)
- [ ] Create custom fields (20 fields total)
- [ ] Set up workflows (Epic, Story, Subtask)
- [ ] Create automation rules (9 rules)
- [ ] Configure Jira Service Management
- [ ] Set up request types (3 types)
- [ ] Create dashboards (2 dashboards)
- [ ] Configure webhooks
- [ ] Build API integrations
- [ ] Test end-to-end workflow
- [ ] Train team on Jira usage
- [ ] Deploy to production

---

## Next Steps

1. **Upgrade to Jira Service Management** - Required for approval workflows
2. **Create Jira project** - Set up BID project
3. **Configure custom fields** - Add all 20 fields
4. **Build automation rules** - Implement all 9 rules
5. **Test with pilot bid** - Use Lorna's submissions
6. **Deploy to production** - Go live with full automation

---

**Document Status:** Ready for implementation

**Next Review Date:** April 8, 2026

**Owner:** NeutronX AI Team
