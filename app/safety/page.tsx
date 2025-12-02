import LegalLayout from '@/components/layout/LegalLayout'
import { ShieldTick } from 'iconsax-react'

export const metadata = {
  title: 'Safety Tips - nabsta',
  description: 'Learn how to stay safe when buying and selling on nabsta.',
}

const tableOfContents = [
  { id: 'meeting', title: 'Meeting In Person' },
  { id: 'payment', title: 'Payment Safety' },
  { id: 'protecting', title: 'Protecting Your Information' },
  { id: 'buying', title: 'Buying Safely' },
  { id: 'selling', title: 'Selling Safely' },
  { id: 'reporting', title: 'Reporting Issues' },
  { id: 'emergency', title: 'Emergency Situations' },
  { id: 'contact', title: 'Contact Us' },
]

export default function SafetyTips() {
  return (
    <LegalLayout 
      title="Safety Tips" 
      subtitle="Your safety is our top priority. Follow these guidelines to have safe and successful transactions on nabsta."
      lastUpdated="December 2, 2024"
      icon={<ShieldTick size={28} className="text-white" variant="Bold" />}
      tableOfContents={tableOfContents}
    >
      <div className="legal-highlight">
        <p className="text-lg font-medium text-gray-800 mb-0">
          At nabsta, your safety is our top priority. While we work hard to create a secure platform, 
          it's important to take precautions when meeting people from the internet. Follow these guidelines 
          to have safe and successful transactions.
        </p>
      </div>

      <h2 id="meeting">Meeting In Person</h2>
      
      <h3>Choose Safe Meeting Locations</h3>
      <ul>
        <li><strong>Meet in public places:</strong> Coffee shops, shopping centers, and busy parking lots are ideal.</li>
        <li><strong>Police station "Safe Exchange Zones":</strong> Many police stations offer designated areas for online transactions with video surveillance.</li>
        <li><strong>Avoid private locations:</strong> Never meet at your home or the other person's home for the first transaction.</li>
        <li><strong>Meet during daylight:</strong> Schedule meetups during daytime hours when there are more people around.</li>
      </ul>

      <h3>Bring Someone With You</h3>
      <ul>
        <li>Whenever possible, bring a friend or family member to the meetup.</li>
        <li>If you must go alone, tell someone where you're going and when you expect to return.</li>
        <li>Share your live location with a trusted contact during the transaction.</li>
      </ul>

      <h3>Trust Your Instincts</h3>
      <ul>
        <li>If something feels off, don't proceed with the transaction.</li>
        <li>It's okay to cancel or reschedule if you're uncomfortable.</li>
        <li>Watch for red flags like pressure to meet quickly, requests to meet in isolated areas, or reluctance to answer questions.</li>
      </ul>

      <h2 id="payment">Payment Safety</h2>

      <h3>Secure Payment Methods</h3>
      <ul>
        <li><strong>Cash is king:</strong> For local transactions, cash is often the safest option.</li>
        <li><strong>Use trusted payment apps:</strong> Venmo, PayPal, Zelle, and Apple Pay offer some buyer/seller protections.</li>
        <li><strong>Avoid wire transfers:</strong> Never use wire transfers or gift cards as payment – these are common in scams.</li>
        <li><strong>Don't pay before seeing the item:</strong> Always inspect items in person before handing over money.</li>
      </ul>

      <h3>Avoiding Scams</h3>
      <ul>
        <li><strong>Too good to be true:</strong> If a deal seems too good to be true, it probably is.</li>
        <li><strong>Overpayment scams:</strong> Be wary of buyers who offer to pay more than your asking price.</li>
        <li><strong>Fake payment confirmations:</strong> Verify payments in your account before releasing items.</li>
        <li><strong>Shipping scams:</strong> Be cautious of requests to ship items, especially with unusual payment arrangements.</li>
      </ul>

      <h2 id="protecting">Protecting Your Information</h2>

      <h3>Personal Information</h3>
      <ul>
        <li><strong>Limit what you share:</strong> Don't share your home address, workplace, or daily routine.</li>
        <li><strong>Use in-app messaging:</strong> Keep conversations within nabsta rather than sharing personal phone numbers or emails.</li>
        <li><strong>Protect financial info:</strong> Never share bank account numbers, Social Security numbers, or credit card details.</li>
      </ul>

      <h3>Account Security</h3>
      <ul>
        <li>Use a strong, unique password for your nabsta account.</li>
        <li>Enable two-factor authentication if available.</li>
        <li>Log out of shared devices.</li>
        <li>Report any suspicious activity immediately.</li>
      </ul>

      <h2 id="buying">Buying Safely</h2>

      <h3>Before You Buy</h3>
      <ul>
        <li><strong>Research the item:</strong> Know the fair market value before making an offer.</li>
        <li><strong>Ask questions:</strong> Request additional photos, ask about condition, and clarify any details.</li>
        <li><strong>Check seller reviews:</strong> Look at the seller's ratings and feedback from previous transactions.</li>
        <li><strong>Verify authenticity:</strong> For branded items, ask for proof of authenticity.</li>
      </ul>

      <h3>During the Transaction</h3>
      <ul>
        <li><strong>Inspect thoroughly:</strong> Check the item carefully before paying.</li>
        <li><strong>Test electronics:</strong> Make sure electronic items power on and function properly.</li>
        <li><strong>Verify serial numbers:</strong> For high-value items, verify serial numbers haven't been reported stolen.</li>
        <li><strong>Get a receipt:</strong> For expensive items, ask for a written receipt.</li>
      </ul>

      <h2 id="selling">Selling Safely</h2>

      <h3>Creating Listings</h3>
      <ul>
        <li><strong>Be honest:</strong> Accurately describe your item's condition, including any flaws.</li>
        <li><strong>Use clear photos:</strong> Take well-lit photos that show the item from multiple angles.</li>
        <li><strong>Remove personal info:</strong> Make sure photos don't reveal your address or other personal details.</li>
        <li><strong>Price fairly:</strong> Research comparable items to set a reasonable price.</li>
      </ul>

      <h3>Communicating with Buyers</h3>
      <ul>
        <li>Keep all communication within the nabsta app.</li>
        <li>Be wary of buyers who want to move communication off-platform.</li>
        <li>Don't feel pressured to respond immediately or accept the first offer.</li>
        <li>Trust your judgment about potential buyers.</li>
      </ul>

      <h2 id="reporting">Reporting Issues</h2>

      <h3>When to Report</h3>
      <p>Report users or listings if you encounter:</p>
      <ul>
        <li>Suspected scams or fraudulent activity</li>
        <li>Prohibited items (weapons, drugs, counterfeit goods)</li>
        <li>Harassment or threatening behavior</li>
        <li>Fake profiles or impersonation</li>
        <li>Spam or misleading listings</li>
      </ul>

      <h3>How to Report</h3>
      <ul>
        <li>Tap the three dots (...) on any listing or profile</li>
        <li>Select "Report" and choose the appropriate reason</li>
        <li>Provide any additional details that might help our team</li>
        <li>For urgent safety concerns, contact local law enforcement</li>
      </ul>

      <h2 id="emergency">Emergency Situations</h2>
      <p>
        If you ever feel unsafe during a transaction or encounter criminal activity:
      </p>
      <ul>
        <li><strong>Leave immediately:</strong> Your safety is more important than any transaction.</li>
        <li><strong>Call 911:</strong> Contact local emergency services if you're in danger.</li>
        <li><strong>Report to nabsta:</strong> Let us know so we can take action against the user.</li>
        <li><strong>Document everything:</strong> Save messages, take photos, and note any details that might help authorities.</li>
      </ul>

      <h2 id="contact">Contact Us</h2>
      <p>
        If you have safety concerns or need to report an issue, please contact us immediately:
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:nidrosoft@outlook.com">nidrosoft@outlook.com</a></li>
        <li><strong>In-app:</strong> Use the Report feature on any listing or profile</li>
      </ul>
      <p>
        We take all reports seriously and will investigate promptly. Together, we can keep the nabsta 
        community safe for everyone.
      </p>
    </LegalLayout>
  )
}
