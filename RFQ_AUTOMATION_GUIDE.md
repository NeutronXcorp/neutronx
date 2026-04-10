# RFQ Automation & Vendor Management Guide

**Document Version:** 1.0  
**Last Updated:** April 1, 2026  
**Status:** IN DEVELOPMENT  
**Platform:** NeutronX AI (BP V2.4)

---

## RFQ Automation Overview

The RFQ (Request for Quote) automation system identifies required items and services from RFPs, finds matching vendors, generates professional RFQ emails, sends them to vendors, tracks responses, compares quotes, and recommends the best option. All outgoing communications require user approval before sending.

---

## RFQ Workflow Steps

### Step 1: Parse RFP for Required Items

The system automatically extracts required items and services from the RFP document.

**Process:**
1. Extract RFP text using OCR if needed
2. Identify item descriptions and quantities
3. Extract specifications and requirements
4. Categorize items (Materials, Labor, Services)
5. Estimate quantities needed
6. Create item list with specifications

**Implementation:**

```typescript
// server/services/rfpParser.ts

export async function parseRequiredItems(rfpText: string): Promise<RequiredItem[]> {
  // Use LLM to extract items
  const response = await invokeLLM({
    messages: [
      {
        role: 'system',
        content: `You are a procurement specialist. Extract all required items and services from the RFP.
        
For each item, provide:
- Item description
- Quantity (if specified)
- Unit of measurement
- Specifications
- Category (Materials, Labor, Services)

Return as JSON array.`,
      },
      {
        role: 'user',
        content: `Extract items from this RFP:\n\n${rfpText}`,
      },
    ],
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'required_items',
        strict: true,
        schema: {
          type: 'object',
          properties: {
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  description: { type: 'string' },
                  quantity: { type: 'number' },
                  unit: { type: 'string' },
                  specifications: { type: 'string' },
                  category: { type: 'string', enum: ['Materials', 'Labor', 'Services'] },
                },
                required: ['description', 'category'],
              },
            },
          },
          required: ['items'],
        },
      },
    },
  });
  
  return JSON.parse(response.choices[0].message.content).items;
}
```

### Step 2: Find Matching Vendors

The system searches the vendor database for vendors that can supply the required items.

**Process:**
1. Search vendor database by category
2. Filter by certifications (if required)
3. Filter by availability
4. Filter by lead time
5. Rank by price and performance
6. Select top 3-5 vendors

**Implementation:**

```typescript
// server/services/vendorMatcher.ts

export async function findMatchingVendors(
  items: RequiredItem[],
  ctx: Context
): Promise<MatchedVendor[]> {
  const matchedVendors: MatchedVendor[] = [];
  
  for (const item of items) {
    // Get standing quotes for this item
    const quotes = await ctx.airtable.base('Standing Quotes').select({
      filterByFormula: `AND(
        {Item Description} = '${item.description}',
        {Active} = TRUE()
      )`,
    }).all();
    
    // Get vendor info
    const vendors = await Promise.all(
      quotes.map(async quote => {
        const vendor = await ctx.airtable.base('Vendors').find(
          quote.fields['Vendor'][0]
        );
        
        return {
          vendorId: vendor.id,
          vendorName: vendor.fields['Vendor Name'],
          email: vendor.fields['Email'],
          phone: vendor.fields['Phone'],
          quoteId: quote.id,
          unitPrice: quote.fields['Unit Price'],
          leadTime: quote.fields['Lead Time'],
          minimumQuantity: quote.fields['Minimum Quantity'],
          onTimeRate: vendor.fields['On-Time Rate'],
          qualityRating: vendor.fields['Quality Rating'],
        };
      })
    );
    
    // Sort by score (price + lead time + quality)
    const scored = vendors.map(v => ({
      ...v,
      score: calculateVendorScore(v),
    })).sort((a, b) => b.score - a.score);
    
    matchedVendors.push({
      item,
      vendors: scored.slice(0, 3), // Top 3 vendors
    });
  }
  
  return matchedVendors;
}

function calculateVendorScore(vendor: any): number {
  const priceScore = Math.max(0, 100 - (vendor.unitPrice / 100));
  const leadTimeScore = Math.max(0, 100 - vendor.leadTime);
  const qualityScore = vendor.qualityRating * 20;
  const onTimeScore = vendor.onTimeRate;
  
  return (priceScore * 0.4 + leadTimeScore * 0.3 + qualityScore * 0.2 + onTimeScore * 0.1);
}
```

### Step 3: Generate RFQ Emails

The system generates professional RFQ emails with specifications and deadline.

**Email Template:**

```html
Subject: Request for Quote - {{item_description}}

Dear {{vendor_contact_name}},

We are requesting a quote for the following item/service:

**Item Description:** {{item_description}}
**Quantity:** {{quantity}} {{unit}}
**Specifications:** {{specifications}}
**Needed By:** {{deadline}}

**Scope of Work:**
{{scope_details}}

**Requirements:**
- Delivery by {{deadline}}
- FOB {{fob_location}}
- Payment terms: {{payment_terms}}

Please provide:
1. Unit price
2. Total price for {{quantity}} units
3. Lead time
4. Any applicable discounts for volume orders
5. Warranty information
6. Delivery options

Please reply with your quote by {{quote_deadline}} ({{days_until_deadline}} days).

If you have any questions, please contact:
{{contact_name}}
{{contact_email}}
{{contact_phone}}

Thank you,
{{company_name}}
```

**Implementation:**

```typescript
// server/services/rfqEmailGenerator.ts

export async function generateRFQEmail(
  item: RequiredItem,
  vendor: MatchedVendor,
  bid: Bid,
  deadline: Date
): Promise<RFQEmail> {
  const daysUntilDeadline = Math.ceil(
    (deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );
  
  const html = `
    <h2>Request for Quote</h2>
    <p>Dear ${vendor.vendorName},</p>
    
    <p>We are requesting a quote for the following item/service:</p>
    
    <table border="1" cellpadding="10">
      <tr>
        <td><strong>Item Description</strong></td>
        <td>${item.description}</td>
      </tr>
      <tr>
        <td><strong>Quantity</strong></td>
        <td>${item.quantity} ${item.unit}</td>
      </tr>
      <tr>
        <td><strong>Specifications</strong></td>
        <td>${item.specifications}</td>
      </tr>
      <tr>
        <td><strong>Needed By</strong></td>
        <td>${deadline.toLocaleDateString()}</td>
      </tr>
    </table>
    
    <p><strong>Project Details:</strong></p>
    <p>Agency: ${bid.opportunity.agency}</p>
    <p>Solicitation: ${bid.opportunity.solicitationNumber}</p>
    
    <p><strong>Quote Requirements:</strong></p>
    <ul>
      <li>Unit price</li>
      <li>Total price for ${item.quantity} units</li>
      <li>Lead time</li>
      <li>Volume discounts (if applicable)</li>
      <li>Warranty information</li>
      <li>Delivery options</li>
    </ul>
    
    <p><strong>Please reply by ${new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()} (${daysUntilDeadline} days)</strong></p>
    
    <p>If you have questions, please contact:</p>
    <p>
      ${bid.company.contactName}<br>
      ${bid.company.email}<br>
      ${bid.company.phone}
    </p>
  `;
  
  return {
    vendorId: vendor.vendorId,
    vendorEmail: vendor.email,
    subject: `Request for Quote - ${item.description}`,
    html,
    itemDescription: item.description,
    quantity: item.quantity,
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  };
}
```

### Step 4: Send RFQ Emails (User Approval Required)

The system prepares RFQ emails and waits for user approval before sending.

**Process:**
1. Generate all RFQ emails
2. Display preview to user
3. Wait for user approval
4. Send emails
5. Create RFQ records
6. Track responses

**Implementation:**

```typescript
// server/routers/rfq.ts

export const rfqRouter = router({
  // Prepare RFQs for approval
  prepareRFQs: protectedProcedure
    .input(z.object({
      bidId: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      const bid = await ctx.db.bids.findFirst({
        where: { id: input.bidId },
        include: { opportunity: true },
      });
      
      const rfp = await ctx.db.rfpDocuments.findFirst({
        where: { opportunityId: bid.opportunityId },
      });
      
      // Parse items
      const items = await parseRequiredItems(rfp.rawText);
      
      // Find vendors
      const matchedVendors = await findMatchingVendors(items, ctx);
      
      // Generate emails
      const rfqEmails = await Promise.all(
        matchedVendors.flatMap(mv =>
          mv.vendors.map(v =>
            generateRFQEmail(mv.item, v, bid, rfp.deadline)
          )
        )
      );
      
      // Create approval request
      const approvalRequest = await ctx.db.approvalRequests.create({
        data: {
          type: 'RFQ_SEND',
          bidId: input.bidId,
          requestedBy: ctx.user.id,
          content: JSON.stringify(rfqEmails),
          status: 'pending',
        },
      });
      
      return {
        approvalRequestId: approvalRequest.id,
        rfqEmails,
        itemCount: items.length,
        vendorCount: rfqEmails.length,
      };
    }),
  
  // Send approved RFQs
  sendApprovedRFQs: protectedProcedure
    .input(z.object({
      approvalRequestId: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      const approval = await ctx.db.approvalRequests.findFirst({
        where: { id: input.approvalRequestId },
      });
      
      if (approval.status !== 'approved') {
        throw new Error('Approval request not approved');
      }
      
      const rfqEmails = JSON.parse(approval.content);
      
      // Send emails
      const results = await Promise.all(
        rfqEmails.map(email =>
          sendEmail({
            to: email.vendorEmail,
            subject: email.subject,
            html: email.html,
          })
        )
      );
      
      // Create RFQ records
      const rfqs = await Promise.all(
        rfqEmails.map(email =>
          ctx.db.rfqs.create({
            data: {
              bidId: approval.bidId,
              vendorId: email.vendorId,
              itemDescription: email.itemDescription,
              quantity: email.quantity,
              deadline: email.deadline,
              status: 'sent',
              sentAt: new Date(),
              emailContent: email.html,
            },
          })
        )
      );
      
      return { success: true, count: rfqs.length };
    }),
});
```

### Step 5: Track Responses

The system monitors vendor responses and tracks quote status.

**Process:**
1. Monitor email inbox for responses
2. Parse quote information
3. Create quote records
4. Update RFQ status
5. Send reminders for overdue quotes
6. Track response rate

**Implementation:**

```typescript
// server/jobs/rfqResponseTracker.ts

export async function trackRFQResponses(ctx: Context) {
  // Get pending RFQs
  const pendingRFQs = await ctx.db.rfqs.findMany({
    where: { status: 'sent' },
  });
  
  for (const rfq of pendingRFQs) {
    // Check for responses
    const emails = await checkEmailForResponses(rfq.vendorEmail);
    
    if (emails.length > 0) {
      // Parse quote from email
      const quote = await parseQuoteFromEmail(emails[0]);
      
      // Create quote record
      await ctx.db.quotes.create({
        data: {
          rfqId: rfq.id,
          vendorId: rfq.vendorId,
          unitPrice: quote.unitPrice,
          totalPrice: quote.totalPrice,
          leadTime: quote.leadTime,
          discounts: quote.discounts,
          warranty: quote.warranty,
          terms: quote.terms,
          receivedAt: new Date(),
        },
      });
      
      // Update RFQ status
      await ctx.db.rfqs.update({
        where: { id: rfq.id },
        data: { status: 'responded' },
      });
    }
    
    // Send reminder if overdue
    if (new Date() > rfq.deadline) {
      await sendReminderEmail(rfq.vendorEmail, rfq);
    }
  }
}
```

### Step 6: Compare Quotes

The system analyzes received quotes and recommends the best option.

**Comparison Criteria:**
- Total price
- Lead time
- Volume discounts
- Payment terms
- Warranty
- Vendor rating
- On-time delivery rate

**Implementation:**

```typescript
// server/routers/rfq.ts

export const rfqRouter = router({
  compareQuotes: publicProcedure
    .input(z.object({
      rfqId: z.string(),
    }))
    .query(async ({ input, ctx }) => {
      const rfq = await ctx.db.rfqs.findFirst({
        where: { id: input.rfqId },
        include: { quotes: { include: { vendor: true } } },
      });
      
      // Score each quote
      const scoredQuotes = rfq.quotes.map(quote => ({
        ...quote,
        score: calculateQuoteScore(quote),
      }));
      
      // Sort by score
      const sorted = scoredQuotes.sort((a, b) => b.score - a.score);
      
      // Calculate savings
      const bestPrice = sorted[0].totalPrice;
      const averagePrice = sorted.reduce((sum, q) => sum + q.totalPrice, 0) / sorted.length;
      const savings = averagePrice - bestPrice;
      
      return {
        rfq,
        quotes: sorted,
        bestPrice,
        averagePrice,
        savings,
        savingsPercent: (savings / averagePrice) * 100,
        recommendation: sorted[0],
      };
    }),
});

function calculateQuoteScore(quote: Quote): number {
  // Normalize scores to 0-100
  const priceScore = Math.max(0, 100 - (quote.totalPrice / 10000));
  const leadTimeScore = Math.max(0, 100 - quote.leadTime);
  const vendorScore = quote.vendor.qualityRating * 20;
  const onTimeScore = quote.vendor.onTimeRate;
  
  // Weighted average
  return (
    priceScore * 0.40 +
    leadTimeScore * 0.30 +
    vendorScore * 0.20 +
    onTimeScore * 0.10
  );
}
```

### Step 7: Create Purchase Order

The system generates a purchase order for the selected vendor.

**PO Template:**

```
PURCHASE ORDER

PO Number: {{po_number}}
Date: {{date}}
Vendor: {{vendor_name}}

Bill To:
{{company_name}}
{{address}}

Ship To:
{{delivery_address}}

Item Description: {{item_description}}
Quantity: {{quantity}}
Unit: {{unit}}
Unit Price: {{unit_price}}
Total Price: {{total_price}}

Delivery Date: {{delivery_date}}
Payment Terms: {{payment_terms}}

Special Instructions:
{{special_instructions}}

Authorized By: {{authorized_by}}
```

**Implementation:**

```typescript
// server/routers/rfq.ts

export const rfqRouter = router({
  createPurchaseOrder: protectedProcedure
    .input(z.object({
      quoteId: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      const quote = await ctx.db.quotes.findFirst({
        where: { id: input.quoteId },
        include: { rfq: { include: { bid: true } }, vendor: true },
      });
      
      // Generate PO
      const po = await ctx.db.purchaseOrders.create({
        data: {
          poNumber: generatePONumber(),
          quoteId: input.quoteId,
          vendorId: quote.vendorId,
          bidId: quote.rfq.bidId,
          itemDescription: quote.rfq.itemDescription,
          quantity: quote.rfq.quantity,
          unitPrice: quote.unitPrice,
          totalPrice: quote.totalPrice,
          deliveryDate: quote.leadTime ? addDays(new Date(), quote.leadTime) : null,
          paymentTerms: quote.terms,
          status: 'pending',
          createdBy: ctx.user.id,
        },
      });
      
      // Send PO to vendor
      await sendEmail({
        to: quote.vendor.email,
        subject: `Purchase Order ${po.poNumber}`,
        html: generatePOEmail(po),
      });
      
      return po;
    }),
});
```

---

## Vendor Management

### Vendor Performance Tracking

The system tracks vendor performance metrics including on-time delivery, quality, and responsiveness.

**Metrics Tracked:**
- Total orders
- Total spend
- On-time deliveries
- Late deliveries
- Quality issues
- Response time
- Overall rating

### Vendor Rating System

Vendors are rated on a 1-5 scale based on performance metrics.

**Rating Calculation:**
- 5 stars: 95%+ on-time, 0 quality issues, <2 hour response time
- 4 stars: 85-95% on-time, <5% quality issues, <4 hour response time
- 3 stars: 75-85% on-time, 5-10% quality issues, <8 hour response time
- 2 stars: 60-75% on-time, 10-20% quality issues, <24 hour response time
- 1 star: <60% on-time, >20% quality issues, >24 hour response time

---

## Testing

### Unit Tests

```typescript
describe('RFQ Router', () => {
  it('should parse required items from RFP', async () => {
    const items = await parseRequiredItems(rfpText);
    expect(items.length).toBeGreaterThan(0);
    expect(items[0]).toHaveProperty('description');
    expect(items[0]).toHaveProperty('category');
  });
  
  it('should find matching vendors', async () => {
    const vendors = await findMatchingVendors(items, ctx);
    expect(vendors.length).toBeGreaterThan(0);
    expect(vendors[0].vendors.length).toBeGreaterThan(0);
  });
  
  it('should generate RFQ email', async () => {
    const email = await generateRFQEmail(item, vendor, bid, deadline);
    expect(email.subject).toContain('Request for Quote');
    expect(email.html).toContain(item.description);
  });
  
  it('should compare quotes and recommend best', async () => {
    const comparison = await trpc.rfq.compareQuotes.query({ rfqId });
    expect(comparison.recommendation).toBeDefined();
    expect(comparison.savingsPercent).toBeGreaterThan(0);
  });
});
```

---

**Document Status:** Ready for implementation

**Next Review Date:** April 1, 2026

**Owner:** NeutronX AI Team
