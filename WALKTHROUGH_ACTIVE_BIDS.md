# NeutronX AI — Active Bids & Manual Submissions Walk-Through

This guide shows you how to view all active bids, track manual submissions, and monitor bid status in real-time.

---

## 🎯 Quick Navigation Map

| Page | Purpose | URL | Access |
|------|---------|-----|--------|
| **Dashboard** | Real-time overview of all operations | `/dashboard` | Main hub |
| **Bid Pipeline** | All bids organized by stage | `/bid-pipeline` | Core tracking |
| **Submission Tracker** | Manual & SAM.gov bid submissions | `/submission-tracker` | Manual entries |
| **Quick Bid Add** | Add manual bids from URLs | `/quick-bid-add` | Data entry |
| **Bid Health Scoring** | AI-powered bid quality analysis | `/bid-health-scoring` | Intelligence |
| **Command Center** | Real-time AI bidding operations | `/command-center` | Morning briefing |
| **Energy Bids** | Energy sector opportunities | `/energy-bids` | Vertical focus |
| **Federal Data Hub** | USAspending, Regulations, Data.gov | `/federal-data-hub` | Research |

---

## 📊 1. DASHBOARD — Real-Time Overview

**Location:** Click "Dashboard" in the left sidebar or navigate to `/dashboard`

### What You See:
- **Engine Status** — "ENGINE ACTIVE" indicator with agent count
- **Critical Alerts** — Red alerts requiring immediate action
- **Active Bids Summary** — Total count, win rate, average score
- **Pipeline Health** — Bids by stage (Opportunity → Proposal → Submitted)
- **Team Status** — Who's online, current assignments
- **Market Intelligence** — Competitive landscape and trends

### Key Metrics:
```
🏛️ 3 AGENTS ACTIVE
📊 5 BIDS DUE TODAY
💰 $1.2B PIPELINE VALUE
```

### Actions:
- Click any bid card to drill into details
- Click "View All" to see complete pipeline
- Use filters to narrow by agency, status, or team member

---

## 🔄 2. BID PIPELINE — Organized by Stage

**Location:** Left sidebar → "Bid Pipeline" or `/bid-pipeline`

### Pipeline Stages (Left to Right):
1. **Opportunity** — New opportunities identified
2. **Kickoff** — Bid kickoff meeting scheduled
3. **Proposal** — Proposal in development
4. **Review** — Internal review/approval
5. **Submitted** — Bid submitted to agency
6. **Awarded** — Contract won

### How to Use:
1. **Drag & Drop** — Move bids between stages as they progress
2. **Click Bid Card** — View full details, attachments, team members
3. **Filter by Agency** — Top dropdown to filter by federal agency
4. **Search** — Use search box to find specific bids by solicitation number

### Color Coding:
- 🟢 **Green** — On track, no issues
- 🟡 **Yellow** — At risk, needs attention
- 🔴 **Red** — Critical, immediate action needed

---

## 📋 3. SUBMISSION TRACKER — Manual & Automated Bids

**Location:** Left sidebar → "Submission Tracker" or `/submission-tracker`

### What This Shows:
All bids that have been **submitted** to federal agencies, including:
- ✅ Manual bids added via QuickBidAdd
- ✅ Bids synced from Airtable (daily at 8 AM UTC)
- ✅ SAM.gov submissions (auto-tracked)

### Columns:
| Column | Meaning |
|--------|---------|
| **Platform** | 🏛️ SAM.gov, 📋 Manual, 📦 GSA eBuy, etc. |
| **Solicitation #** | Federal solicitation number (e.g., FA7014-24-Q-0001) |
| **Agency** | Department/agency (e.g., Air Force, EPA, VA) |
| **Title** | Opportunity name/title |
| **Status** | Submitted, Under Review, Awarded, Rejected, etc. |
| **Submitted** | Date/time bid was submitted |
| **Award Amount** | Contract value if awarded |

### Status Meanings:
- 🔵 **Submitted** — Bid received by agency
- 🟡 **Under Review** — Agency evaluating proposals
- 🟣 **Shortlisted** — Made it to competitive range
- 🟢 **Awarded** — Contract won!
- 🔴 **Rejected** — Not selected
- ⚪ **Draft** — Not yet submitted

### Key Features:

#### **Sync Buttons** (Top Right):
```
[Sync from SAM.gov] [Sync from Airtable]
```
- **Sync from SAM.gov** — Pull latest submissions from SAM.gov API
- **Sync from Airtable** — Manually trigger daily Airtable sync (runs auto at 8 AM UTC)

#### **Filters** (Top Left):
- **Platform Filter** — Show only SAM.gov, Manual, GSA eBuy, etc.
- **Status Filter** — Show only Submitted, Awarded, Rejected, etc.
- **Search** — Find by solicitation number, agency, or title

#### **View Details:**
1. Click any row to expand full bid details
2. See submission email, vendor contacts, notes
3. View tracking URL (if available)
4. See submission timestamp

---

## ➕ 4. QUICK BID ADD — Adding Manual Bids

**Location:** Left sidebar → "Quick Bid Add" or `/quick-bid-add`

### Step-by-Step Workflow:

#### **Step 1: Extract Opportunity Details**
```
1. Paste SAM.gov opportunity URL
   Example: https://sam.gov/opp/fa7014-24-q-0001/view

2. Click "Extract Details"
   → System auto-parses: Solicitation #, Agency, Deadline, POC
```

#### **Step 2: Review Auto-Populated Fields**
The system extracts:
- ✅ Solicitation Number
- ✅ Agency Name
- ✅ Opportunity Title
- ✅ Deadline
- ✅ Point of Contact
- ✅ Set-aside (if applicable)

#### **Step 3: Add Manual Information**
Fill in your submission details:
- **Submission Email** — Your company email used to submit
- **Submission Time** — When you submitted (auto-filled with current time)
- **Vendor Contacts** — Team members involved
- **Notes** — Internal notes (e.g., "Teaming with ABC Corp")

#### **Step 4: Save to Airtable**
```
Click "Save Bid"
↓
Bid saved to Airtable
↓
Auto-synced to SubmissionTracker (next day at 8 AM UTC)
↓
Appears in Bid Pipeline
```

### Example Workflow:
```
1. Paste: https://sam.gov/opp/fa7014-24-q-0001/view
2. Click "Extract Details"
3. System shows:
   - Solicitation: FA7014-24-Q-0001
   - Agency: Department of the Air Force
   - Title: "AI-Powered Logistics Optimization System"
   - Deadline: 2026-04-15 14:00 EST
   - POC: John Smith (john.smith@af.mil)

4. You add:
   - Submission Email: bids@company.com
   - Submission Time: 2026-04-15 13:45 EST
   - Vendor Contacts: Alice (PM), Bob (Tech Lead)
   - Notes: "Teaming with NextGen AI for ML components"

5. Click "Save Bid"
6. ✅ Saved! Appears in SubmissionTracker tomorrow
```

---

## 🎯 5. BID HEALTH SCORING — AI-Powered Quality Analysis

**Location:** Left sidebar → "Bid Health Scoring" or `/bid-health-scoring`

### What It Shows:
AI-generated quality score (0-100) for each bid:
- 🟢 **90-100** — Excellent, high win probability
- 🟡 **70-89** — Good, needs minor improvements
- 🔴 **Below 70** — At risk, needs significant work

### Scoring Factors:
- Compliance with RFQ requirements
- Technical approach quality
- Pricing competitiveness
- Past performance relevance
- Team capability alignment

### How to Use:
1. Click any bid to see detailed score breakdown
2. View specific recommendations for improvement
3. Track score changes over time
4. Identify bids at risk of rejection

---

## 🌅 6. COMMAND CENTER — Morning Briefing

**Location:** Left sidebar → "Command Center" or `/command-center`

### What You See:
Real-time snapshot of all critical operations:

#### **Section 1: Critical Alerts** 🚨
- Bids due today
- Bids at risk (health score < 70)
- Overdue actions
- Compliance issues

#### **Section 2: Actions** 📌
- Pending approvals
- Tasks assigned to you
- Deadlines approaching

#### **Section 3: Pipeline Health** 📊
- Bids by stage
- Win rate trends
- Average proposal time

#### **Section 4: Market Intel** 🔍
- Competitive activity
- Agency trends
- Opportunity pipeline

#### **Section 5: Federal Data** 🏛️
- Top USAspending opportunities
- Regulatory alerts
- Data.gov updates

#### **Section 6: Team Status** 👥
- Who's online
- Current assignments
- Availability

---

## 🔍 7. FEDERAL DATA HUB — Research & Intelligence

**Location:** Left sidebar → "Federal Data Hub" or `/federal-data-hub`

### Tabs Available:

#### **USAspending** 💰
- All federal contract awards
- Filter by agency, NAICS code, award amount
- View awardee details, contract history

#### **Regulations.gov** 📜
- Federal regulatory notices
- Public comment periods
- Agency rulemaking activity

#### **Data.gov** 📊
- Open government datasets
- Research data, statistics
- API access to federal data

#### **Analytics** 📈
- Federal spending trends
- Agency budget analysis
- Opportunity pipeline forecasts

---

## 🔄 8. AUTOMATED DAILY SYNC WORKFLOW

### How Manual Bids Get Tracked Automatically:

```
Timeline:
├─ You add bid via QuickBidAdd
│  └─ Saved to Airtable immediately
│
├─ Daily at 8 AM UTC
│  └─ Scheduler runs: syncAirtableToBidSubmissions()
│     ├─ Fetches all bids from Airtable
│     ├─ Checks for duplicates (by submission ID)
│     ├─ Adds new bids to bidSubmissions table
│     └─ Logs: "Synced 5 new, skipped 2 existing"
│
├─ Bids appear in SubmissionTracker
│  └─ Shows platform, agency, status, award amount
│
└─ You can also manually trigger sync
   └─ Click "Sync from Airtable" button anytime
```

### Sync Status Indicators:
- ✅ **Green** — Last sync successful
- 🟡 **Yellow** — Sync pending or in progress
- 🔴 **Red** — Sync failed (check logs)

---

## 📊 9. VIEWING ACTIVE BIDS — Summary

### To See All Active Bids:
1. **Dashboard** → See overview + top bids
2. **Bid Pipeline** → See all bids organized by stage
3. **Submission Tracker** → See all submitted bids
4. **Bid Health Scoring** → See quality analysis

### To See Manual Bids Specifically:
1. Go to **Submission Tracker** (`/submission-tracker`)
2. Filter by Platform = "Manual" (or "Other")
3. See all manually-entered bids with status
4. Click "Sync from Airtable" to pull latest from Airtable

### To Add New Manual Bids:
1. Go to **Quick Bid Add** (`/quick-bid-add`)
2. Paste SAM.gov URL
3. Click "Extract Details"
4. Add submission info
5. Click "Save Bid"
6. ✅ Bid saved to Airtable
7. Next day at 8 AM UTC → Auto-synced to SubmissionTracker

---

## 🎯 10. KEY ACTIONS CHECKLIST

- [ ] Visit Dashboard to see real-time overview
- [ ] Check Bid Pipeline for all active opportunities
- [ ] Review Submission Tracker for submitted bids
- [ ] Add a manual bid via Quick Bid Add
- [ ] Trigger Airtable sync to see new bids appear
- [ ] Check Bid Health Scoring for quality analysis
- [ ] Review Command Center morning briefing
- [ ] Explore Federal Data Hub for research

---

## 📞 Support & Troubleshooting

### Bid Not Appearing in Submission Tracker?
1. Check if it was saved to Airtable (QuickBidAdd success message)
2. Click "Sync from Airtable" button to manually trigger sync
3. Wait until next 8 AM UTC for automatic sync
4. Check server logs for sync errors

### Sync Failed?
1. Verify Airtable API token is configured
2. Check that Airtable base ID and table ID are correct
3. Ensure database connection is active
4. Review server logs: `.manus-logs/devserver.log`

### Need to Change Sync Time?
Edit `server/jobs/airtableSyncScheduler.ts`:
```typescript
// Current: 8 AM UTC daily
'0 0 8 * * *'

// Change to 6 AM UTC:
'0 0 6 * * *'

// Change to 2 PM UTC:
'0 0 14 * * *'
```

---

## 📚 Related Pages

- **BidPipeline.tsx** — Kanban-style bid tracking
- **SubmissionTracker.tsx** — Submission history & status
- **QuickBidAdd.tsx** — Manual bid entry form
- **airtableSyncScheduler.ts** — Automated sync job
- **opportunities.ts** — Backend sync procedures

---

**Last Updated:** March 31, 2026
**Version:** NeutronX AI BP V2.4
