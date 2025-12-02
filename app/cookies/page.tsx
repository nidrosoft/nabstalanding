import LegalLayout from '@/components/layout/LegalLayout'
import { Setting4 } from 'iconsax-react'

export const metadata = {
  title: 'Cookie Policy - nabsta',
  description: 'Learn how nabsta uses cookies and similar technologies.',
}

const tableOfContents = [
  { id: 'what-are-cookies', title: '1. What Are Cookies?' },
  { id: 'how-we-use', title: '2. How We Use Cookies' },
  { id: 'types', title: '3. Types of Cookies We Use' },
  { id: 'third-party', title: '4. Third-Party Cookies' },
  { id: 'mobile', title: '5. Mobile App Technologies' },
  { id: 'managing', title: '6. Managing Your Preferences' },
  { id: 'do-not-track', title: '7. Do Not Track' },
  { id: 'updates', title: '8. Updates to This Policy' },
  { id: 'contact', title: '9. Contact Us' },
]

export default function CookiePolicy() {
  return (
    <LegalLayout 
      title="Cookie Policy" 
      subtitle="We use cookies and similar technologies to improve your experience. Learn how we use them and how you can control them."
      lastUpdated="December 2, 2024"
      icon={<Setting4 size={28} className="text-white" variant="Bold" />}
      tableOfContents={tableOfContents}
    >
      <h2 id="what-are-cookies">1. What Are Cookies?</h2>
      <p>
        Cookies are small text files that are stored on your device (computer, tablet, or mobile phone) when 
        you visit a website or use an application. They are widely used to make websites and apps work more 
        efficiently, provide a better user experience, and give us information about how you use our Service.
      </p>

      <h2 id="how-we-use">2. How We Use Cookies</h2>
      <p>nabsta uses cookies and similar technologies for the following purposes:</p>

      <h3>2.1 Essential Cookies</h3>
      <p>
        These cookies are necessary for the Service to function properly. They enable core functionality such as:
      </p>
      <ul>
        <li>User authentication and secure login</li>
        <li>Session management</li>
        <li>Security features and fraud prevention</li>
        <li>Load balancing to ensure the Service remains available</li>
      </ul>
      <p>
        <strong>These cookies cannot be disabled</strong> as they are essential for the Service to work.
      </p>

      <h3>2.2 Performance and Analytics Cookies</h3>
      <p>
        These cookies help us understand how visitors interact with our Service by collecting and reporting 
        information anonymously. They help us:
      </p>
      <ul>
        <li>Measure and analyze traffic and usage patterns</li>
        <li>Understand which pages and features are most popular</li>
        <li>Identify and fix errors or issues</li>
        <li>Test new features and improvements</li>
      </ul>

      <h3>2.3 Functionality Cookies</h3>
      <p>
        These cookies allow us to remember choices you make and provide enhanced, personalized features:
      </p>
      <ul>
        <li>Remember your login details</li>
        <li>Store your preferences (language, location, etc.)</li>
        <li>Customize the Service based on your past interactions</li>
        <li>Remember items you've viewed or saved</li>
      </ul>

      <h3>2.4 Targeting and Advertising Cookies</h3>
      <p>
        These cookies may be set through our Service by advertising partners. They may be used to:
      </p>
      <ul>
        <li>Build a profile of your interests</li>
        <li>Show you relevant advertisements on other websites</li>
        <li>Limit the number of times you see an advertisement</li>
        <li>Measure the effectiveness of advertising campaigns</li>
      </ul>

      <h2 id="types">3. Types of Cookies We Use</h2>
      <table className="w-full border-collapse border border-gray-200 my-4">
        <thead>
          <tr className="bg-gray-50">
            <th className="border border-gray-200 p-3 text-left">Cookie Type</th>
            <th className="border border-gray-200 p-3 text-left">Purpose</th>
            <th className="border border-gray-200 p-3 text-left">Duration</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-200 p-3">Session Cookies</td>
            <td className="border border-gray-200 p-3">Maintain your session while using the app</td>
            <td className="border border-gray-200 p-3">Until browser closes</td>
          </tr>
          <tr>
            <td className="border border-gray-200 p-3">Authentication Cookies</td>
            <td className="border border-gray-200 p-3">Keep you logged in</td>
            <td className="border border-gray-200 p-3">30 days</td>
          </tr>
          <tr>
            <td className="border border-gray-200 p-3">Preference Cookies</td>
            <td className="border border-gray-200 p-3">Remember your settings</td>
            <td className="border border-gray-200 p-3">1 year</td>
          </tr>
          <tr>
            <td className="border border-gray-200 p-3">Analytics Cookies</td>
            <td className="border border-gray-200 p-3">Understand usage patterns</td>
            <td className="border border-gray-200 p-3">2 years</td>
          </tr>
        </tbody>
      </table>

      <h2 id="third-party">4. Third-Party Cookies</h2>
      <p>
        Some cookies are placed by third-party services that appear on our pages. We use the following 
        third-party services that may set cookies:
      </p>
      <ul>
        <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
        <li><strong>Firebase:</strong> For app functionality and crash reporting</li>
        <li><strong>Cloudflare:</strong> For security and performance optimization</li>
      </ul>
      <p>
        We do not control these third-party cookies. Please refer to the respective privacy policies of 
        these providers for more information.
      </p>

      <h2 id="mobile">5. Mobile App Technologies</h2>
      <p>
        In our mobile application, we use similar technologies to cookies, including:
      </p>
      <ul>
        <li><strong>Device Identifiers:</strong> Unique identifiers assigned to your device</li>
        <li><strong>Local Storage:</strong> Data stored locally on your device</li>
        <li><strong>SDKs:</strong> Software development kits from third-party providers</li>
      </ul>
      <p>
        These technologies serve similar purposes to cookies and are subject to the same policies.
      </p>

      <h2 id="managing">6. Managing Your Cookie Preferences</h2>
      <h3>6.1 Browser Settings</h3>
      <p>
        Most web browsers allow you to control cookies through their settings. You can:
      </p>
      <ul>
        <li>View what cookies are stored on your device</li>
        <li>Delete all or specific cookies</li>
        <li>Block all cookies or only third-party cookies</li>
        <li>Set preferences for certain websites</li>
      </ul>
      <p>
        Please note that blocking or deleting cookies may impact your experience and some features may 
        not function properly.
      </p>

      <h3>6.2 Mobile Device Settings</h3>
      <p>
        On mobile devices, you can manage tracking and advertising preferences through:
      </p>
      <ul>
        <li><strong>iOS:</strong> Settings → Privacy → Tracking</li>
        <li><strong>Android:</strong> Settings → Google → Ads</li>
      </ul>

      <h3>6.3 Opt-Out Links</h3>
      <p>You can opt out of certain third-party cookies using these links:</p>
      <ul>
        <li><a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics Opt-Out</a></li>
        <li><a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance Opt-Out</a></li>
        <li><a href="https://www.networkadvertising.org/choices/" target="_blank" rel="noopener noreferrer">Network Advertising Initiative Opt-Out</a></li>
      </ul>

      <h2 id="do-not-track">7. Do Not Track</h2>
      <p>
        Some browsers have a "Do Not Track" feature that signals to websites that you do not want your 
        online activity tracked. Currently, there is no industry standard for how companies should respond 
        to Do Not Track signals. At this time, we do not respond to Do Not Track signals.
      </p>

      <h2 id="updates">8. Updates to This Policy</h2>
      <p>
        We may update this Cookie Policy from time to time to reflect changes in our practices or for 
        operational, legal, or regulatory reasons. We will notify you of any material changes by posting 
        the updated policy on this page with a new "Last updated" date.
      </p>

      <h2 id="contact">9. Contact Us</h2>
      <p>
        If you have any questions about our use of cookies or this Cookie Policy, please contact us at:
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:nidrosoft@outlook.com">nidrosoft@outlook.com</a></li>
        <li><strong>Company:</strong> nabsta, Inc.</li>
      </ul>
    </LegalLayout>
  )
}
