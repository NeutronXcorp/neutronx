# Vendor Pricing & Standing Quotes Schema

**Document Version:** 1.0  
**Last Updated:** April 1, 2026  
**Status:** IN DEVELOPMENT  
**Platform:** NeutronX AI (BP V2.4)

---

## Vendor Management System

### Vendor Records - Airtable Schema

The vendor table stores all vendor information including contact details, certifications, and performance metrics.

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| Vendor ID | Autonumber | Auto-generated unique identifier | 1001 |
| Vendor Name | Text | Legal company name | Acme Construction Corp |
| Contact Name | Text | Primary contact person | John Smith |
| Email | Email | Primary contact email | john@acmecorp.com |
| Phone | Phone Number | Primary contact phone | (555) 123-4567 |
| Address | Text | Business address | 123 Main St, City, ST 12345 |
| City | Text | City | New York |
| State | Text | State | NY |
| ZIP | Text | ZIP code | 10001 |
| DUNS Number | Text | D-U-N-S number | 12-345-6789 |
| SAM.gov ID | Text | SAM.gov registration ID | 123456789 |
| Tax ID | Text | Federal Tax ID | 12-3456789 |
| Certifications | Multiple Select | Business certifications | MBE, WBE, 8(a), HUBZone |
| Industries | Multiple Select | Industry categories | Construction, Energy, IT |
| Average Lead Time | Number | Days to deliver | 14 |
| Payment Terms | Select | Payment terms | Net 30, Net 60, COD |
| Minimum Order | Currency | Minimum order amount | $5,000 |
| Active | Checkbox | Is vendor active | Yes |
| Preferred | Checkbox | Is preferred vendor | Yes |
| Rating | Number (1-5) | Overall vendor rating | 4.5 |
| Last Quote Date | Date | Last quote provided | 2026-03-28 |
| Last Order Date | Date | Last order placed | 2026-03-15 |
| Total Orders | Number | Total orders placed | 12 |
| Total Spend | Currency | Total amount spent | $125,000 |
| On-Time Rate | Percent | Percentage of on-time deliveries | 95% |
| Quality Rating | Number (1-5) | Quality of products/services | 4.8 |
| Notes | Long Text | Additional notes | Excellent service, responsive |
| Created Date | Date | When vendor was added | 2025-01-15 |
| Updated Date | Date | Last update | 2026-03-28 |

### Standing Quotes - Airtable Schema

The standing quotes table stores pre-negotiated pricing for common items and services.

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| Quote ID | Autonumber | Auto-generated unique identifier | 5001 |
| Vendor | Link | Reference to vendor record | Acme Construction Corp |
| Item Description | Text | What is being quoted | Steel Beams - Grade A |
| Category | Select | Item category | Materials, Labor, Services |
| Unit | Select | Unit of measurement | Each, Box, Pallet, Ton, Hour |
| Unit Price | Currency | Price per unit | $500 |
| Minimum Quantity | Number | Minimum order quantity | 10 |
| Maximum Quantity | Number | Maximum order quantity | 1000 |
| Lead Time | Number | Days to deliver | 7 |
| Valid From | Date | Quote start date | 2026-01-01 |
| Valid Until | Date | Quote expiration date | 2026-12-31 |
| Discount for Volume | Percent | Volume discount percentage | 10% |
| Discount Threshold | Number | Quantity threshold for discount | 100 |
| Shipping Included | Checkbox | Is shipping included | Yes |
| Warranty | Text | Warranty information | 1 year |
| Notes | Long Text | Special notes | FOB Destination, Net 30 |
| Active | Checkbox | Is quote active | Yes |
| Created Date | Date | When quote was created | 2026-01-01 |
| Updated Date | Date | Last update | 2026-03-28 |

### Vendor Performance Metrics

The vendor performance table tracks key metrics for each vendor.

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| Metric ID | Autonumber | Auto-generated unique identifier | 7001 |
| Vendor | Link | Reference to vendor record | Acme Construction Corp |
| Period | Select | Time period | Monthly, Quarterly, Annual |
| Year | Number | Year | 2026 |
| Month | Number | Month (1-12) | 3 |
| Total Orders | Number | Total orders in period | 5 |
| Total Spend | Currency | Total amount spent | $25,000 |
| On-Time Deliveries | Number | Number of on-time deliveries | 5 |
| Late Deliveries | Number | Number of late deliveries | 0 |
| Quality Issues | Number | Number of quality issues | 0 |
| On-Time Rate | Percent | Percentage on-time | 100% |
| Quality Rate | Percent | Percentage quality | 100% |
| Average Lead Time | Number | Average days to deliver | 6 |
| Response Time | Number | Average hours to respond | 2 |
| Rating | Number (1-5) | Overall rating for period | 5 |

---

## Standing Quotes Implementation

### Airtable Integration

```typescript
// server/routers/vendor.ts

export const vendorRouter = router({
  // Get all vendors
  getAllVendors: publicProcedure
    .query(async ({ ctx }) => {
      const vendors = await ctx.airtable.base('Vendors').select({
        filterByFormula: '{Active} = TRUE()',
      }).all();
      
      return vendors.map(record => ({
        id: record.id,
        ...record.fields,
      }));
    }),
  
  // Get standing quotes for vendor
  getStandingQuotes: publicProcedure
    .input(z.object({
      vendorId: z.string(),
    }))
    .query(async ({ input, ctx }) => {
      const quotes = await ctx.airtable.base('Standing Quotes').select({
        filterByFormula: `AND({Vendor} = '${input.vendorId}', {Active} = TRUE())`,
      }).all();
      
      return quotes.map(record => ({
        id: record.id,
        ...record.fields,
      }));
    }),
  
  // Get quotes by category
  getQuotesByCategory: publicProcedure
    .input(z.object({
      category: z.enum(['Materials', 'Labor', 'Services']),
    }))
    .query(async ({ input, ctx }) => {
      const quotes = await ctx.airtable.base('Standing Quotes').select({
        filterByFormula: `AND({Category} = '${input.category}', {Active} = TRUE())`,
      }).all();
      
      return quotes.map(record => ({
        id: record.id,
        ...record.fields,
      }));
    }),
  
  // Get best price for item
  getBestPrice: publicProcedure
    .input(z.object({
      itemDescription: z.string(),
      quantity: z.number(),
    }))
    .query(async ({ input, ctx }) => {
      const quotes = await ctx.airtable.base('Standing Quotes').select({
        filterByFormula: `AND({Item Description} = '${input.itemDescription}', {Active} = TRUE())`,
      }).all();
      
      // Calculate best price with volume discounts
      const bestQuote = quotes.reduce((best, current) => {
        const currentFields = current.fields;
        const bestFields = best.fields;
        
        let currentPrice = currentFields['Unit Price'];
        let bestPrice = bestFields['Unit Price'];
        
        // Apply volume discount if applicable
        if (input.quantity >= currentFields['Discount Threshold']) {
          currentPrice *= (1 - currentFields['Discount for Volume'] / 100);
        }
        if (input.quantity >= bestFields['Discount Threshold']) {
          bestPrice *= (1 - bestFields['Discount for Volume'] / 100);
        }
        
        return currentPrice < bestPrice ? current : best;
      });
      
      return {
        id: bestQuote.id,
        ...bestQuote.fields,
        totalCost: bestQuote.fields['Unit Price'] * input.quantity,
      };
    }),
  
  // Create new vendor
  createVendor: protectedProcedure
    .input(z.object({
      vendorName: z.string(),
      contactName: z.string(),
      email: z.string().email(),
      phone: z.string(),
      address: z.string(),
      dunsNumber: z.string(),
      certifications: z.array(z.string()).optional(),
      industries: z.array(z.string()).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const record = await ctx.airtable.base('Vendors').create({
        'Vendor Name': input.vendorName,
        'Contact Name': input.contactName,
        'Email': input.email,
        'Phone': input.phone,
        'Address': input.address,
        'DUNS Number': input.dunsNumber,
        'Certifications': input.certifications,
        'Industries': input.industries,
        'Active': true,
      });
      
      return {
        id: record.id,
        ...record.fields,
      };
    }),
  
  // Create standing quote
  createStandingQuote: protectedProcedure
    .input(z.object({
      vendorId: z.string(),
      itemDescription: z.string(),
      category: z.enum(['Materials', 'Labor', 'Services']),
      unit: z.string(),
      unitPrice: z.number(),
      minimumQuantity: z.number(),
      leadTime: z.number(),
      validUntil: z.date(),
    }))
    .mutation(async ({ input, ctx }) => {
      const record = await ctx.airtable.base('Standing Quotes').create({
        'Vendor': [input.vendorId],
        'Item Description': input.itemDescription,
        'Category': input.category,
        'Unit': input.unit,
        'Unit Price': input.unitPrice,
        'Minimum Quantity': input.minimumQuantity,
        'Lead Time': input.leadTime,
        'Valid Until': input.validUntil.toISOString().split('T')[0],
        'Active': true,
      });
      
      return {
        id: record.id,
        ...record.fields,
      };
    }),
});
```

---

## RFQ Automation

### RFQ Workflow

The RFQ (Request for Quote) automation workflow identifies required items, finds matching vendors, generates RFQ emails, sends them to vendors, tracks responses, and compares quotes.

**Workflow Steps:**

1. **Identify Required Items** - Parse RFP to identify items/services needed
2. **Find Matching Vendors** - Search vendor database for matching vendors
3. **Generate RFQ Email** - Create professional RFQ email with specifications
4. **Send to Vendors** - Send RFQ to vendors with deadline
5. **Track Responses** - Monitor vendor responses and deadlines
6. **Compare Quotes** - Analyze quotes and recommend best option
7. **Create Purchase Order** - Generate PO for selected vendor

### RFQ Implementation

```typescript
// server/routers/rfq.ts

export const rfqRouter = router({
  // Generate RFQ for bid
  generateRFQ: protectedProcedure
    .input(z.object({
      bidId: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      // 1. Get bid and RFP
      const bid = await ctx.db.bids.findFirst({
        where: { id: input.bidId },
        include: { opportunity: true },
      });
      
      const rfp = await ctx.db.rfpDocuments.findFirst({
        where: { opportunityId: bid.opportunityId },
      });
      
      // 2. Identify required items
      const requiredItems = parseRequiredItems(rfp.rawText);
      
      // 3. Find matching vendors
      const matchingVendors = await findMatchingVendors(requiredItems);
      
      // 4. Generate RFQ emails
      const rfqEmails = generateRFQEmails(requiredItems, matchingVendors, bid);
      
      // 5. Create RFQ records
      const rfqs = await Promise.all(
        rfqEmails.map(email =>
          ctx.db.rfqs.create({
            data: {
              bidId: input.bidId,
              vendorId: email.vendorId,
              itemDescription: email.itemDescription,
              quantity: email.quantity,
              deadline: addDays(new Date(), 3),
              status: 'pending',
              emailContent: email.content,
            },
          })
        )
      );
      
      // 6. Send RFQ emails (requires user approval)
      return {
        rfqs,
        rfqEmails,
        requiresApproval: true,
      };
    }),
  
  // Send RFQ emails (user-approved)
  sendRFQEmails: protectedProcedure
    .input(z.object({
      rfqIds: z.array(z.string()),
    }))
    .mutation(async ({ input, ctx }) => {
      const rfqs = await ctx.db.rfqs.findMany({
        where: { id: { in: input.rfqIds } },
      });
      
      // Send emails
      const results = await Promise.all(
        rfqs.map(rfq =>
          sendEmail({
            to: rfq.vendorEmail,
            subject: `Request for Quote - ${rfq.itemDescription}`,
            html: rfq.emailContent,
          })
        )
      );
      
      // Update status
      await ctx.db.rfqs.updateMany({
        where: { id: { in: input.rfqIds } },
        data: { status: 'sent', sentAt: new Date() },
      });
      
      return { success: true, count: results.length };
    }),
  
  // Track RFQ responses
  trackRFQResponses: publicProcedure
    .input(z.object({
      bidId: z.string(),
    }))
    .query(async ({ input, ctx }) => {
      const rfqs = await ctx.db.rfqs.findMany({
        where: { bidId: input.bidId },
        include: { vendor: true, quotes: true },
      });
      
      return rfqs.map(rfq => ({
        ...rfq,
        status: rfq.quotes.length > 0 ? 'responded' : rfq.status,
        responseRate: rfq.quotes.length > 0 ? 100 : 0,
      }));
    }),
  
  // Compare quotes
  compareQuotes: publicProcedure
    .input(z.object({
      rfqId: z.string(),
    }))
    .query(async ({ input, ctx }) => {
      const rfq = await ctx.db.rfqs.findFirst({
        where: { id: input.rfqId },
        include: { quotes: { include: { vendor: true } } },
      });
      
      // Sort by price
      const sortedQuotes = rfq.quotes.sort((a, b) => a.totalPrice - b.totalPrice);
      
      // Calculate savings
      const bestPrice = sortedQuotes[0].totalPrice;
      const averagePrice = sortedQuotes.reduce((sum, q) => sum + q.totalPrice, 0) / sortedQuotes.length;
      const savings = averagePrice - bestPrice;
      
      return {
        rfq,
        quotes: sortedQuotes,
        bestPrice,
        averagePrice,
        savings,
        savingsPercent: (savings / averagePrice) * 100,
      };
    }),
});
```

---

## Vendor Selection Criteria

### Scoring Matrix

Vendors are evaluated using a scoring matrix based on multiple criteria:

| Criteria | Weight | Scoring |
|----------|--------|---------|
| Price | 30% | Lowest price = 100 points |
| Lead Time | 20% | Fastest = 100 points |
| Quality Rating | 20% | Highest rating = 100 points |
| On-Time Rate | 15% | Highest rate = 100 points |
| Certifications | 10% | Has required certs = 100 points |
| Availability | 5% | In stock = 100 points |

### Vendor Selection Implementation

```typescript
// server/routers/vendor.ts

export function scoreVendor(
  vendor: Vendor,
  criteria: {
    price: number;
    leadTime: number;
    qualityRating: number;
    onTimeRate: number;
    certifications: string[];
    availability: boolean;
  }
): number {
  let score = 0;
  
  // Price score (lower is better)
  const priceScore = (1 - (criteria.price / 10000)) * 100;
  score += priceScore * 0.30;
  
  // Lead time score (lower is better)
  const leadTimeScore = Math.max(0, 100 - criteria.leadTime);
  score += leadTimeScore * 0.20;
  
  // Quality rating score
  score += criteria.qualityRating * 20 * 0.20;
  
  // On-time rate score
  score += criteria.onTimeRate * 0.15;
  
  // Certifications score
  const certScore = criteria.certifications.length > 0 ? 100 : 0;
  score += certScore * 0.10;
  
  // Availability score
  score += (criteria.availability ? 100 : 0) * 0.05;
  
  return Math.round(score);
}
```

---

## Standing Quotes Management

### Quarterly Quote Updates

Standing quotes should be updated quarterly to reflect market conditions and vendor pricing changes.

**Process:**
1. Generate list of all active standing quotes
2. Send update requests to vendors
3. Collect updated pricing
4. Update Airtable records
5. Notify team of significant changes
6. Archive old quotes

### Quote Expiration Management

Expired quotes are automatically marked as inactive and archived.

```typescript
// server/jobs/quoteExpirationJob.ts

export async function expireOldQuotes() {
  const today = new Date();
  
  // Find expired quotes
  const expiredQuotes = await airtable.base('Standing Quotes').select({
    filterByFormula: `AND({Valid Until} < '${today.toISOString().split('T')[0]}', {Active} = TRUE())`,
  }).all();
  
  // Mark as inactive
  await Promise.all(
    expiredQuotes.map(quote =>
      airtable.base('Standing Quotes').update(quote.id, {
        'Active': false,
      })
    )
  );
  
  // Archive to history
  await Promise.all(
    expiredQuotes.map(quote =>
      airtable.base('Quote History').create({
        'Quote ID': quote.id,
        'Vendor': quote.fields['Vendor'],
        'Item Description': quote.fields['Item Description'],
        'Unit Price': quote.fields['Unit Price'],
        'Valid Until': quote.fields['Valid Until'],
        'Archived Date': today.toISOString().split('T')[0],
      })
    )
  );
}
```

---

## Testing

### Unit Tests

```typescript
describe('Vendor Router', () => {
  it('should get all active vendors', async () => {
    const vendors = await trpc.vendor.getAllVendors.query();
    expect(vendors.length).toBeGreaterThan(0);
  });
  
  it('should get standing quotes for vendor', async () => {
    const quotes = await trpc.vendor.getStandingQuotes.query({
      vendorId: 'test-vendor-1',
    });
    expect(quotes.length).toBeGreaterThan(0);
  });
  
  it('should calculate best price with volume discount', async () => {
    const bestPrice = await trpc.vendor.getBestPrice.query({
      itemDescription: 'Steel Beams',
      quantity: 150,
    });
    expect(bestPrice.totalCost).toBeLessThan(75000);
  });
});

describe('RFQ Router', () => {
  it('should generate RFQ for bid', async () => {
    const rfq = await trpc.rfq.generateRFQ.mutate({
      bidId: 'test-bid-1',
    });
    expect(rfq.rfqs.length).toBeGreaterThan(0);
    expect(rfq.requiresApproval).toBe(true);
  });
});
```

---

**Document Status:** Ready for implementation

**Next Review Date:** April 1, 2026

**Owner:** NeutronX AI Team
