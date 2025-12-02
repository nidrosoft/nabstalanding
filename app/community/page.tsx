import LegalLayout from '@/components/layout/LegalLayout'
import { People } from 'iconsax-react'

export const metadata = {
  title: 'Community Guidelines - nabsta',
  description: 'Learn about the standards and expectations for the nabsta community.',
}

const tableOfContents = [
  { id: 'values', title: 'Our Core Values' },
  { id: 'encourage', title: 'What We Encourage' },
  { id: 'not-allowed', title: "What's Not Allowed" },
  { id: 'enforcement', title: 'Enforcement' },
  { id: 'reporting', title: 'Reporting Violations' },
  { id: 'together', title: 'Working Together' },
]

export default function CommunityGuidelines() {
  return (
    <LegalLayout 
      title="Community Guidelines" 
      subtitle="nabsta is built on trust, respect, and the shared goal of making local buying and selling easy and enjoyable."
      lastUpdated="December 2, 2024"
      icon={<People size={28} className="text-white" variant="Bold" />}
      tableOfContents={tableOfContents}
    >
      <div className="legal-highlight">
        <p className="text-lg font-medium text-gray-800 mb-0">
          These Community Guidelines outline the standards we expect from all 
          members of our community. By using nabsta, you agree to follow these guidelines.
        </p>
      </div>

      <h2 id="values">Our Core Values</h2>
      
      <h3>Trust</h3>
      <p>
        Trust is the foundation of our marketplace. Be honest in your listings, honor your commitments, 
        and treat every interaction as an opportunity to build your reputation.
      </p>

      <h3>Respect</h3>
      <p>
        Treat every member of our community with respect and dignity. We're all neighbors here, 
        and respectful interactions make nabsta better for everyone.
      </p>

      <h3>Safety</h3>
      <p>
        We prioritize the safety of our community. Follow our safety guidelines, report suspicious 
        activity, and look out for one another.
      </p>

      <h3>Authenticity</h3>
      <p>
        Be yourself. Use real photos, provide accurate descriptions, and represent yourself honestly. 
        Authenticity builds trust and leads to better transactions.
      </p>

      <h2 id="encourage">What We Encourage</h2>

      <h3>Creating Great Listings</h3>
      <ul>
        <li><strong>Clear, honest descriptions:</strong> Accurately describe your items, including any flaws or wear.</li>
        <li><strong>Quality photos:</strong> Use well-lit, clear photos that show the item from multiple angles.</li>
        <li><strong>Fair pricing:</strong> Research comparable items and price yours competitively.</li>
        <li><strong>Prompt responses:</strong> Reply to inquiries in a timely manner.</li>
        <li><strong>Accurate categories:</strong> List items in the appropriate category for easy discovery.</li>
      </ul>

      <h3>Positive Interactions</h3>
      <ul>
        <li><strong>Be courteous:</strong> Use polite language in all communications.</li>
        <li><strong>Be patient:</strong> Not everyone can respond immediately.</li>
        <li><strong>Be flexible:</strong> Work with buyers/sellers to find mutually convenient arrangements.</li>
        <li><strong>Honor commitments:</strong> If you agree to a price or meeting time, follow through.</li>
        <li><strong>Leave honest reviews:</strong> Help the community by sharing your experiences.</li>
      </ul>

      <h3>Building Community</h3>
      <ul>
        <li>Welcome new members and help them learn the ropes.</li>
        <li>Share tips and advice with fellow users.</li>
        <li>Report issues to help keep the community safe.</li>
        <li>Celebrate successful transactions and positive experiences.</li>
      </ul>

      <h2 id="not-allowed">What's Not Allowed</h2>

      <h3>Prohibited Content</h3>
      <ul>
        <li><strong>Illegal items:</strong> Drugs, weapons, stolen goods, and other illegal items.</li>
        <li><strong>Counterfeit goods:</strong> Fake or knockoff branded items.</li>
        <li><strong>Adult content:</strong> Sexually explicit material or services.</li>
        <li><strong>Hazardous materials:</strong> Items that pose safety risks.</li>
        <li><strong>Recalled products:</strong> Items that have been recalled for safety reasons.</li>
        <li><strong>Hate symbols:</strong> Items promoting hate, violence, or discrimination.</li>
      </ul>
      <p>
        See our <a href="/terms">Terms of Service</a> for a complete list of prohibited items.
      </p>

      <h3>Prohibited Behavior</h3>
      <ul>
        <li><strong>Harassment:</strong> Threatening, bullying, or intimidating other users.</li>
        <li><strong>Discrimination:</strong> Treating users differently based on race, gender, religion, or other protected characteristics.</li>
        <li><strong>Fraud:</strong> Scamming, deceiving, or misleading other users.</li>
        <li><strong>Spam:</strong> Posting repetitive, irrelevant, or promotional content.</li>
        <li><strong>Impersonation:</strong> Pretending to be someone else or creating fake accounts.</li>
        <li><strong>Price manipulation:</strong> Shill bidding or artificially inflating prices.</li>
        <li><strong>Off-platform transactions:</strong> Encouraging users to complete transactions outside nabsta to avoid safety features.</li>
      </ul>

      <h3>Listing Violations</h3>
      <ul>
        <li><strong>Misleading descriptions:</strong> Inaccurate or deceptive item descriptions.</li>
        <li><strong>Stolen photos:</strong> Using photos that aren't yours without permission.</li>
        <li><strong>Bait and switch:</strong> Advertising one item but selling another.</li>
        <li><strong>Duplicate listings:</strong> Posting the same item multiple times.</li>
        <li><strong>Wrong category:</strong> Intentionally miscategorizing items.</li>
      </ul>

      <h2 id="enforcement">Enforcement</h2>

      <h3>How We Enforce Guidelines</h3>
      <p>
        We use a combination of automated systems and human review to enforce these guidelines. 
        When violations are detected, we may take the following actions:
      </p>
      <ul>
        <li><strong>Warning:</strong> For minor or first-time violations, we may issue a warning.</li>
        <li><strong>Content removal:</strong> Listings or content that violate guidelines will be removed.</li>
        <li><strong>Temporary suspension:</strong> Repeated violations may result in temporary account suspension.</li>
        <li><strong>Permanent ban:</strong> Serious or repeated violations may result in permanent removal from nabsta.</li>
        <li><strong>Legal action:</strong> In cases of illegal activity, we may report to law enforcement.</li>
      </ul>

      <h3>Appeals</h3>
      <p>
        If you believe an enforcement action was made in error, you can appeal by contacting us at 
        <a href="mailto:nidrosoft@outlook.com">nidrosoft@outlook.com</a>. Please include:
      </p>
      <ul>
        <li>Your username</li>
        <li>Description of the action taken</li>
        <li>Why you believe it was incorrect</li>
        <li>Any supporting evidence</li>
      </ul>
      <p>
        We review all appeals and will respond within 5 business days.
      </p>

      <h2 id="reporting">Reporting Violations</h2>

      <h3>How to Report</h3>
      <p>
        If you see content or behavior that violates these guidelines, please report it:
      </p>
      <ul>
        <li><strong>In-app:</strong> Tap the three dots (...) on any listing or profile and select "Report."</li>
        <li><strong>Email:</strong> Send details to <a href="mailto:nidrosoft@outlook.com">nidrosoft@outlook.com</a></li>
      </ul>

      <h3>What to Include</h3>
      <ul>
        <li>Username of the person you're reporting</li>
        <li>Description of the violation</li>
        <li>Screenshots or other evidence (if available)</li>
        <li>Date and time of the incident</li>
      </ul>

      <h3>What Happens Next</h3>
      <p>
        Our team reviews all reports, typically within 24-48 hours. We may contact you for additional 
        information. For privacy reasons, we can't always share the outcome of our investigation, 
        but we take all reports seriously.
      </p>

      <h2 id="together">Working Together</h2>
      <p>
        These guidelines exist to protect our community and ensure nabsta remains a positive place 
        for everyone. By following these standards, you help create a marketplace where neighbors 
        can connect, trade, and build trust.
      </p>
      <p>
        We're always working to improve these guidelines. If you have suggestions or feedback, 
        please reach out to us at <a href="mailto:nidrosoft@outlook.com">nidrosoft@outlook.com</a>.
      </p>
      <p>
        Thank you for being part of the nabsta community!
      </p>
    </LegalLayout>
  )
}
