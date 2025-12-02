import LegalLayout from '@/components/layout/LegalLayout'
import { DocumentText } from 'iconsax-react'

export const metadata = {
  title: 'Terms of Service - nabsta',
  description: 'Read the terms and conditions for using the nabsta marketplace.',
}

const tableOfContents = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'eligibility', title: '2. Eligibility' },
  { id: 'account', title: '3. Account Registration' },
  { id: 'conduct', title: '4. User Conduct' },
  { id: 'prohibited', title: '5. Prohibited Items' },
  { id: 'listings', title: '6. Listings and Transactions' },
  { id: 'fees', title: '7. Fees' },
  { id: 'ip', title: '8. Intellectual Property' },
  { id: 'privacy', title: '9. Privacy' },
  { id: 'disclaimers', title: '10. Disclaimers' },
  { id: 'liability', title: '11. Limitation of Liability' },
  { id: 'indemnification', title: '12. Indemnification' },
  { id: 'disputes', title: '13. Dispute Resolution' },
  { id: 'termination', title: '14. Termination' },
  { id: 'governing-law', title: '15. Governing Law' },
  { id: 'severability', title: '16. Severability' },
  { id: 'contact', title: '17. Contact Us' },
]

export default function TermsOfService() {
  return (
    <LegalLayout 
      title="Terms of Service" 
      subtitle="Please read these terms carefully before using nabsta. By using our service, you agree to be bound by these terms."
      lastUpdated="December 2, 2024"
      icon={<DocumentText size={28} className="text-white" variant="Bold" />}
      tableOfContents={tableOfContents}
    >
      <h2 id="acceptance">1. Acceptance of Terms</h2>
      <p>
        Welcome to nabsta! These Terms of Service ("Terms") govern your access to and use of the nabsta mobile 
        application, website, and services (collectively, the "Service"). By accessing or using our Service, 
        you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our Service.
      </p>
      <p>
        We may modify these Terms at any time. Your continued use of the Service after any changes indicates 
        your acceptance of the modified Terms.
      </p>

      <h2 id="eligibility">2. Eligibility</h2>
      <p>To use nabsta, you must:</p>
      <ul>
        <li>Be at least 18 years old or the age of majority in your jurisdiction</li>
        <li>Have the legal capacity to enter into a binding agreement</li>
        <li>Not be prohibited from using the Service under applicable laws</li>
        <li>Provide accurate and complete registration information</li>
      </ul>
      <p>
        By using nabsta, you represent and warrant that you meet all eligibility requirements.
      </p>

      <h2 id="account">3. Account Registration</h2>
      <p>
        To access certain features of our Service, you must create an account. When creating an account, you agree to:
      </p>
      <ul>
        <li>Provide accurate, current, and complete information</li>
        <li>Maintain and promptly update your account information</li>
        <li>Keep your account credentials secure and confidential</li>
        <li>Notify us immediately of any unauthorized access to your account</li>
        <li>Accept responsibility for all activities that occur under your account</li>
      </ul>
      <p>
        We reserve the right to suspend or terminate accounts that violate these Terms or for any other reason 
        at our sole discretion.
      </p>

      <h2 id="conduct">4. User Conduct</h2>
      <p>When using nabsta, you agree NOT to:</p>
      <ul>
        <li>Violate any applicable laws, regulations, or third-party rights</li>
        <li>Post false, misleading, or fraudulent content</li>
        <li>List prohibited items (see Section 5)</li>
        <li>Harass, threaten, or intimidate other users</li>
        <li>Use the Service for any illegal purpose</li>
        <li>Attempt to circumvent any security features</li>
        <li>Scrape, crawl, or use automated means to access the Service</li>
        <li>Interfere with or disrupt the Service or servers</li>
        <li>Impersonate any person or entity</li>
        <li>Collect or store personal information about other users without consent</li>
        <li>Use the Service to send spam or unsolicited messages</li>
        <li>Engage in price manipulation or shill bidding</li>
      </ul>

      <h2 id="prohibited">5. Prohibited Items</h2>
      <p>The following items are strictly prohibited from being listed on nabsta:</p>
      <ul>
        <li>Illegal drugs, controlled substances, and drug paraphernalia</li>
        <li>Weapons, firearms, ammunition, and explosives</li>
        <li>Stolen property or items with removed serial numbers</li>
        <li>Counterfeit goods or items infringing intellectual property</li>
        <li>Adult content, pornography, or sexually explicit material</li>
        <li>Hazardous materials and recalled products</li>
        <li>Live animals (except as permitted by local laws)</li>
        <li>Human remains or body parts</li>
        <li>Items promoting hate, violence, or discrimination</li>
        <li>Personal information or identity documents</li>
        <li>Prescription medications and medical devices</li>
        <li>Alcohol and tobacco products (where prohibited)</li>
      </ul>
      <p>
        We reserve the right to remove any listing and suspend accounts that violate these prohibitions.
      </p>

      <h2 id="listings">6. Listings and Transactions</h2>
      <h3>6.1 Creating Listings</h3>
      <p>When creating a listing, you agree to:</p>
      <ul>
        <li>Provide accurate descriptions and photos of items</li>
        <li>Set fair and honest prices</li>
        <li>Only list items you have the right to sell</li>
        <li>Respond to inquiries in a timely manner</li>
        <li>Honor the terms of any agreed-upon transaction</li>
      </ul>

      <h3>6.2 Transactions</h3>
      <p>
        nabsta is a platform that connects buyers and sellers. We are not a party to any transaction between 
        users. All transactions are conducted directly between users, and you are solely responsible for:
      </p>
      <ul>
        <li>Verifying the identity of other users</li>
        <li>Inspecting items before purchase</li>
        <li>Arranging safe meeting locations</li>
        <li>Completing payment and delivery</li>
        <li>Resolving any disputes with other users</li>
      </ul>

      <h2 id="fees">7. Fees</h2>
      <p>
        nabsta is currently free to use for listing and browsing items. We reserve the right to introduce fees 
        for certain features or services in the future. Any fees will be clearly communicated before they apply.
      </p>

      <h2 id="ip">8. Intellectual Property</h2>
      <h3>8.1 Our Content</h3>
      <p>
        The Service and its original content, features, and functionality are owned by nabsta and are protected 
        by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, 
        sell, or lease any part of our Service without our written permission.
      </p>

      <h3>8.2 Your Content</h3>
      <p>
        You retain ownership of content you post on nabsta. By posting content, you grant us a non-exclusive, 
        worldwide, royalty-free license to use, display, reproduce, and distribute your content in connection 
        with operating and promoting the Service.
      </p>

      <h2 id="privacy">9. Privacy</h2>
      <p>
        Your privacy is important to us. Please review our <a href="/privacy">Privacy Policy</a> to understand 
        how we collect, use, and protect your information.
      </p>

      <h2 id="disclaimers">10. Disclaimers</h2>
      <p>
        THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR 
        IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE.
      </p>
      <p>
        WE DO NOT ENDORSE, GUARANTEE, OR ASSUME RESPONSIBILITY FOR ANY LISTINGS, PRODUCTS, OR SERVICES 
        ADVERTISED BY USERS. WE ARE NOT RESPONSIBLE FOR THE CONDUCT OF ANY USER.
      </p>

      <h2 id="liability">11. Limitation of Liability</h2>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, NABSTA SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, 
        SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR GOODWILL, ARISING 
        FROM YOUR USE OF THE SERVICE.
      </p>
      <p>
        OUR TOTAL LIABILITY FOR ANY CLAIMS ARISING FROM YOUR USE OF THE SERVICE SHALL NOT EXCEED THE AMOUNT 
        YOU PAID US, IF ANY, IN THE PAST 12 MONTHS.
      </p>

      <h2 id="indemnification">12. Indemnification</h2>
      <p>
        You agree to indemnify, defend, and hold harmless nabsta, its officers, directors, employees, and 
        agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising 
        from your use of the Service, your violation of these Terms, or your violation of any rights of 
        another party.
      </p>

      <h2 id="disputes">13. Dispute Resolution</h2>
      <p>
        Any disputes arising from these Terms or your use of the Service shall be resolved through binding 
        arbitration in accordance with the rules of the American Arbitration Association. You agree to waive 
        your right to a jury trial and to participate in class action lawsuits.
      </p>

      <h2 id="termination">14. Termination</h2>
      <p>
        We may terminate or suspend your account and access to the Service immediately, without prior notice 
        or liability, for any reason, including if you breach these Terms. Upon termination, your right to 
        use the Service will immediately cease.
      </p>

      <h2 id="governing-law">15. Governing Law</h2>
      <p>
        These Terms shall be governed by and construed in accordance with the laws of the State of California, 
        United States, without regard to its conflict of law provisions.
      </p>

      <h2 id="severability">16. Severability</h2>
      <p>
        If any provision of these Terms is found to be unenforceable, the remaining provisions will continue 
        in full force and effect.
      </p>

      <h2 id="contact">17. Contact Us</h2>
      <p>
        If you have any questions about these Terms, please contact us at:
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:nidrosoft@outlook.com">nidrosoft@outlook.com</a></li>
        <li><strong>Company:</strong> nabsta, Inc.</li>
      </ul>
    </LegalLayout>
  )
}
