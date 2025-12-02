import LegalLayout from '@/components/layout/LegalLayout'
import { Lock1 } from 'iconsax-react'

export const metadata = {
  title: 'Privacy Policy - nabsta',
  description: 'Learn how nabsta collects, uses, and protects your personal information.',
}

const tableOfContents = [
  { id: 'introduction', title: '1. Introduction' },
  { id: 'information-we-collect', title: '2. Information We Collect' },
  { id: 'how-we-use', title: '3. How We Use Your Information' },
  { id: 'how-we-share', title: '4. How We Share Your Information' },
  { id: 'data-retention', title: '5. Data Retention' },
  { id: 'data-security', title: '6. Data Security' },
  { id: 'your-rights', title: '7. Your Rights and Choices' },
  { id: 'childrens-privacy', title: "8. Children's Privacy" },
  { id: 'international', title: '9. International Data Transfers' },
  { id: 'california', title: '10. California Privacy Rights' },
  { id: 'changes', title: '11. Changes to This Policy' },
  { id: 'contact', title: '12. Contact Us' },
]

export default function PrivacyPolicy() {
  return (
    <LegalLayout 
      title="Privacy Policy" 
      subtitle="Your privacy matters to us. Learn how we collect, use, and protect your personal information."
      lastUpdated="December 2, 2024"
      icon={<Lock1 size={28} className="text-white" variant="Bold" />}
      tableOfContents={tableOfContents}
    >
      <h2 id="introduction">1. Introduction</h2>
      <p>
        Welcome to nabsta ("we," "our," or "us"). We are committed to protecting your privacy and ensuring 
        the security of your personal information. This Privacy Policy explains how we collect, use, disclose, 
        and safeguard your information when you use our mobile application and website (collectively, the "Service").
      </p>
      <p>
        By using nabsta, you agree to the collection and use of information in accordance with this policy. 
        If you do not agree with our policies and practices, please do not use our Service.
      </p>

      <h2 id="information-we-collect">2. Information We Collect</h2>
      
      <h3>2.1 Information You Provide to Us</h3>
      <p>We collect information you voluntarily provide when using our Service, including:</p>
      <ul>
        <li><strong>Account Information:</strong> Phone number, name, email address, profile photo, and location when you create an account.</li>
        <li><strong>Listing Information:</strong> Photos, descriptions, prices, and categories of items you list for sale.</li>
        <li><strong>Communications:</strong> Messages you send to other users through our in-app messaging system.</li>
        <li><strong>Transaction Information:</strong> Details about purchases and sales you make through the platform.</li>
        <li><strong>Feedback and Support:</strong> Information you provide when contacting our support team or leaving reviews.</li>
      </ul>

      <h3>2.2 Information Collected Automatically</h3>
      <p>When you use our Service, we automatically collect certain information, including:</p>
      <ul>
        <li><strong>Device Information:</strong> Device type, operating system, unique device identifiers, and mobile network information.</li>
        <li><strong>Location Data:</strong> With your permission, we collect precise location data to show you nearby listings and enable location-based features.</li>
        <li><strong>Usage Data:</strong> Information about how you interact with our Service, including pages viewed, features used, and time spent on the app.</li>
        <li><strong>Log Data:</strong> IP address, browser type, access times, and referring URLs.</li>
      </ul>

      <h3>2.3 Information from Third Parties</h3>
      <p>We may receive information about you from third parties, including:</p>
      <ul>
        <li>Social media platforms if you choose to link your account</li>
        <li>Identity verification services to help prevent fraud</li>
        <li>Analytics providers to help us understand app usage</li>
      </ul>

      <h2 id="how-we-use">3. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Provide, maintain, and improve our Service</li>
        <li>Process transactions and send related notifications</li>
        <li>Connect buyers and sellers in local communities</li>
        <li>Send you technical notices, updates, and support messages</li>
        <li>Respond to your comments, questions, and customer service requests</li>
        <li>Monitor and analyze trends, usage, and activities</li>
        <li>Detect, investigate, and prevent fraudulent transactions and abuse</li>
        <li>Personalize and improve your experience</li>
        <li>Send promotional communications (with your consent)</li>
      </ul>

      <h2 id="how-we-share">4. How We Share Your Information</h2>
      <p>We may share your information in the following circumstances:</p>
      <ul>
        <li><strong>With Other Users:</strong> Your profile information and listings are visible to other users. Messages are shared with the recipients.</li>
        <li><strong>Service Providers:</strong> We share information with vendors who help us operate our Service (hosting, analytics, customer support).</li>
        <li><strong>Legal Requirements:</strong> We may disclose information if required by law or in response to valid legal requests.</li>
        <li><strong>Safety:</strong> We may share information to protect the safety of our users, investigate fraud, or respond to security incidents.</li>
        <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets, your information may be transferred.</li>
      </ul>
      <p>We do not sell your personal information to third parties.</p>

      <h2 id="data-retention">5. Data Retention</h2>
      <p>
        We retain your personal information for as long as your account is active or as needed to provide you 
        with our Service. We may also retain and use your information to comply with legal obligations, resolve 
        disputes, and enforce our agreements. When you delete your account, we will delete or anonymize your 
        personal information within 30 days, except where we are required to retain it by law.
      </p>

      <h2 id="data-security">6. Data Security</h2>
      <p>
        We implement appropriate technical and organizational measures to protect your personal information 
        against unauthorized access, alteration, disclosure, or destruction. These measures include:
      </p>
      <ul>
        <li>Encryption of data in transit and at rest</li>
        <li>Regular security assessments and penetration testing</li>
        <li>Access controls and authentication requirements</li>
        <li>Employee training on data protection</li>
      </ul>
      <p>
        However, no method of transmission over the Internet or electronic storage is 100% secure. While we 
        strive to protect your information, we cannot guarantee absolute security.
      </p>

      <h2 id="your-rights">7. Your Rights and Choices</h2>
      <p>You have the following rights regarding your personal information:</p>
      <ul>
        <li><strong>Access:</strong> You can request a copy of the personal information we hold about you.</li>
        <li><strong>Correction:</strong> You can update or correct inaccurate information through your account settings.</li>
        <li><strong>Deletion:</strong> You can request deletion of your account and personal information.</li>
        <li><strong>Opt-Out:</strong> You can opt out of promotional communications at any time.</li>
        <li><strong>Location:</strong> You can disable location services through your device settings.</li>
        <li><strong>Data Portability:</strong> You can request a copy of your data in a portable format.</li>
      </ul>
      <p>
        To exercise these rights, please contact us at <a href="mailto:nidrosoft@outlook.com">nidrosoft@outlook.com</a>.
      </p>

      <h2 id="childrens-privacy">8. Children's Privacy</h2>
      <p>
        Our Service is not intended for children under 13 years of age. We do not knowingly collect personal 
        information from children under 13. If we discover that we have collected information from a child 
        under 13, we will delete it immediately. If you believe we may have information from a child under 13, 
        please contact us.
      </p>

      <h2 id="international">9. International Data Transfers</h2>
      <p>
        Your information may be transferred to and processed in countries other than your country of residence. 
        These countries may have different data protection laws. When we transfer your information, we ensure 
        appropriate safeguards are in place to protect your information.
      </p>

      <h2 id="california">10. California Privacy Rights</h2>
      <p>
        If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA):
      </p>
      <ul>
        <li>Right to know what personal information is collected, used, shared, or sold</li>
        <li>Right to delete personal information held by businesses</li>
        <li>Right to opt-out of the sale of personal information</li>
        <li>Right to non-discrimination for exercising your CCPA rights</li>
      </ul>

      <h2 id="changes">11. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you of any changes by posting the 
        new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this 
        Privacy Policy periodically for any changes.
      </p>

      <h2 id="contact">12. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy or our data practices, please contact us at:
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:nidrosoft@outlook.com">nidrosoft@outlook.com</a></li>
        <li><strong>Company:</strong> nabsta, Inc.</li>
      </ul>
    </LegalLayout>
  )
}
