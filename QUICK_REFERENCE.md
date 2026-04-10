# NeutronX AI - Quick Reference Guide
## Team Management & Quick Bid Add

---

## Quick Access

| Feature | Location | Badge | Purpose |
|---------|----------|-------|---------|
| **Team Management** | Sidebar → OPERATIONS | 21 | View all team members organized by company |
| **Quick Bid Add** | Sidebar → OPERATIONS | MANUAL | Rapidly add bid opportunities manually |
| **Submission Tracker** | Sidebar → OPERATIONS | TRACK | Track all submissions across platforms |
| **Bid Pipeline** | Sidebar → OPERATIONS | 12 | Monitor active bid workflows in real-time |

---

## Team Management at a Glance

### Organizations
- **AAFUS** - 8 members (American Acorn Foundation US)
- **Eyex** - 1 member (Energy solutions)
- **GYROTECH** - 1 member (Technology)
- **NeutronX** - 10 members (Primary bidding org)
- **PRAI** - 1 member (Procurement & research)

### Key People
- **Lorna Ceasar** - CFO at AAFUS, COO at NeutronX (track her submissions via Submission Tracker)
- **Christopher Marshall** - CEO (AAFUS, Eyex, GYROTECH)
- **Valentin Saitarli** - President/Treasurer (NeutronX, PRAI)

### Member Card Info
```
Name: Lorna Ceasar
Title: CFO
Company: AAFUS
Active Bids: 0
Bids Won: 0
Bid Value: $0.0M
Actions: Submit Bids | Approve Documents | Manage Team | View Financials
```

---

## Quick Bid Add Workflow

### Step 1: Extract Details
```
1. Paste URL (sam.gov/opp/123456)
2. Click "Extract Details"
3. System auto-fills:
   - Solicitation Number
   - Agency
   - Title
   - Deadline
   - Value
```

### Step 2: Manual Entry (if needed)
```
1. Fill in fields manually:
   - Solicitation Number
   - Agency
   - Title
   - Deadline
   - Value
   - Bid Type
```

### Step 3: Add to Pipeline
```
1. Review data
2. Click "Add to Pipeline"
3. Bid appears in Bid Pipeline
4. Assign to team member
```

### Supported Platforms
- SAM.gov
- GSA eBuy
- DoD DIBBS
- FedConnect
- Grants.gov

### Bid Types
- Procurement
- Construction
- Energy
- Grants
- Services

---

## Submission Tracker Filters

### Filter by Platform
**All Platforms** → Select: SAM.gov | GSA eBuy | DoD DIBBS | FedConnect | Grants.gov | Other

### Filter by Status
**All Statuses** → Select: Draft | Submitted | Under Review | Awarded | Rejected

### Filter by Submitter (FOR LORNA)
**All Submitters** → Select: Lorna Ceasar (or any team member)

### Search
Type in search box to find by:
- Bid title
- Solicitation number
- Agency name

### Dashboard Stats
- **Total Submissions:** 12
- **Awarded:** 0
- **Under Review:** 7
- **Shortlisted:** 0
- **Award Value:** $0.0M
- **Win Rate:** 0.0%

---

## Bid Pipeline Stages

```
INTAKE
  ↓
AI RESEARCH (AI engine analyzing)
  ↓
VENDOR SOURCING (Finding partners)
  ↓
DOCUMENT ASSEMBLY (Building proposal)
  ↓
COMPLIANCE REVIEW (Checking requirements)
  ↓
SUBMITTED (Ready for submission)
  ↓
[Submission Status: Awaiting Award | Awarded | Rejected]
```

### Health Score Interpretation
- **0-40:** Low (needs attention)
- **40-70:** Medium (on track)
- **70-100:** High (strong bid)

### Submission Status Badges
- **Blue** = Awaiting Award (Under Review)
- **Green** = Awarded
- **Red** = Rejected

---

## Common Tasks

### Track Lorna's Submissions
1. Go to **Submission Tracker**
2. Click **All Submitters** dropdown
3. Select **Lorna Ceasar**
4. View all her submissions

### Add a New Bid
1. Go to **Quick Bid Add**
2. Paste opportunity URL
3. Click **Extract Details**
4. Review and click **Add to Pipeline**
5. Bid appears in **Bid Pipeline**

### Monitor Bid Progress
1. Go to **Bid Pipeline**
2. Find bid by title or ID
3. Check current stage and health score
4. See submission status if submitted

### View Team Members
1. Go to **Team Management**
2. Find organization (AAFUS, NeutronX, etc.)
3. See all members in that organization
4. Click member card for details

### Search Submissions
1. Go to **Submission Tracker**
2. Type in search box (title, solicitation #, agency)
3. Results filter in real-time

---

## Data Flow

```
AIRTABLE (Source Data)
  ├─ Opportunities
  ├─ Team Members
  └─ Submissions
       ↓
DASHBOARD DB (Processing)
  ├─ Workflow State
  ├─ Submission Tracking
  └─ AI Analysis
       ↓
UI (Display)
  ├─ Team Management
  ├─ Quick Bid Add
  ├─ Submission Tracker
  └─ Bid Pipeline
```

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Command palette (search) |
| `Ctrl+/` | Help |
| `Esc` | Close dialog |

---

## Status Meanings

| Status | Meaning | Next Step |
|--------|---------|-----------|
| **Draft** | Prepared, not submitted | Submit when ready |
| **Submitted** | Sent to agency | Wait for review |
| **Under Review** | Agency evaluating | Monitor for updates |
| **Shortlisted** | Selected for next phase | Prepare for next step |
| **Awarded** | Bid won | Execute contract |
| **Rejected** | Not selected | Analyze feedback |

---

## Tips & Tricks

✅ **Always verify extracted data** - Check dates and values are correct
✅ **Use full URLs** - Complete URLs extract better than shortened ones
✅ **Assign immediately** - Assign bids to team members right after adding
✅ **Monitor deadlines** - Check Bid Pipeline regularly for approaching deadlines
✅ **Track Lorna's bids** - Use Submitter filter in Submission Tracker
✅ **Refresh regularly** - Click Refresh in Bid Pipeline for latest status
✅ **Check health scores** - Low scores need attention and resources

---

## Support

**Questions?** Check USER_GUIDE.md for detailed documentation
**Issues?** Contact your NeutronX AI administrator
**Recommendations?** Check AI Bid Advisor for insights

---

**Last Updated:** April 1, 2026
**Version:** 1.0
