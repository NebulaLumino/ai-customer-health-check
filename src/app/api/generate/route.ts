import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { customerName, product, contractValue, usageData, supportHistory, relationshipNotes, executiveSponsor, contractTimeline } = await req.json();
    if (!customerName?.trim() || !product?.trim()) {
      return NextResponse.json({ error: "Customer name and product are required." }, { status: 400 });
    }
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are a Customer Success expert specializing in QBR preparation, customer health assessments, and executive relationship management. Generate comprehensive, customer-facing health check reports.` },
        {
          role: "user",
          content: `Generate a comprehensive customer health check report for a Quarterly Business Review (QBR) with ${customerName}:

**Product:** ${product}
**Contract Value (ARR/MRR):** ${contractValue || "Not specified"}
**Usage Data:** ${usageData || "DAU trends, feature adoption, session data"}
**Support History:** ${supportHistory || "Ticket summary, CSAT scores"}
**Relationship Notes:** ${relationshipNotes || "QBR history, key milestones, blockers"}
**Executive Sponsor:** ${executiveSponsor || "Not specified"}
**Contract Timeline:** ${contractTimeline || "Renewal approaching, expansion opportunity"}

Generate a full-page QBR health check document including:

## Account Overview
- Company background
- Product(s) in use
- Contract value and term
- Account team

## Value Delivered (This Quarter)
- Key outcomes achieved
- ROI highlights
- Customer milestones enabled

## Usage Trends
Quarter-over-quarter analysis:
- Adoption trends (visual description)
- Key features used / not used
- Engagement patterns

## Risk Factors
- 🔴 Active risks requiring attention
- 🟡 Watch items for next quarter
- ⚠️ Historical issues now resolved

## Relationship Health
- Executive sponsor engagement quality
- QBR cadence and participation
- Champion and coach status
- Expansion readiness

## Strategic Value Assessment
- Competitive positioning (are they using us vs. competitors?)
- Strategic importance to our portfolio
- Reference/checkable status

## Recommended Next Steps
Tailored action items for:
- This quarter's QBR agenda
- Customer success team (next 30/60/90 days)
- Product/engineering (if feature requests)
- Executive engagement plan

## Customer Questions to Anticipate
Top 5 likely questions from the customer and recommended responses.

## Success Plan Summary
One-paragraph strategic success plan for this account.

Format as a professional customer-facing document with ### headers. Make it suitable for direct sharing with the customer.`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.7,
    });
    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Generation failed." }, { status: 500 });
  }
}
