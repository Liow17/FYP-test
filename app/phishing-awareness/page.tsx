import Link from 'next/link';
import Quiz, { QuizQuestion } from '../components/Quiz';

const quizQuestions: QuizQuestion[] = [
  {
    question: 'What is phishing?',
    options: [
      'A type of computer virus',
      'A technique where attackers impersonate legitimate entities to steal sensitive information',
      'A method to encrypt data',
      'A type of firewall',
    ],
    correctAnswer: 1,
    explanation: 'Phishing is a social engineering attack where criminals disguise themselves as trustworthy sources to trick victims into revealing sensitive information like passwords or credit card numbers.',
  },
  {
    question: 'Which of the following is a common sign of a phishing email?',
    options: [
      'Generic greetings like "Dear Customer"',
      'Poor grammar and spelling errors',
      'Urgent language creating a sense of panic',
      'All of the above',
    ],
    correctAnswer: 3,
    explanation: 'Phishing emails often have multiple red flags including generic greetings, grammatical errors, and urgent language designed to make you act without thinking.',
  },
  {
    question: 'You receive an email claiming to be from your bank asking you to verify your account by clicking a link. What should you do?',
    options: [
      'Click the link immediately to secure your account',
      'Reply to the email with your account details',
      'Contact your bank directly using a phone number from their official website',
      'Forward the email to all your contacts',
    ],
    correctAnswer: 2,
    explanation: 'Never click links in suspicious emails. Instead, contact the organization directly using contact information from their official website, not from the email.',
  },
  {
    question: 'What should you check before entering sensitive information on a website?',
    options: [
      'The website has fancy graphics',
      'The URL starts with "https://" and shows a padlock icon',
      'The website loads quickly',
      'The website has many pop-up ads',
    ],
    correctAnswer: 1,
    explanation: 'Always verify that a website uses HTTPS (indicated by "https://" in the URL and a padlock icon). However, note that some phishing sites also use HTTPS, so this should be combined with other verification methods.',
  },
  {
    question: 'What is spear phishing?',
    options: [
      'Phishing that targets fish',
      'Phishing attacks that target specific individuals or organizations',
      'A type of antivirus software',
      'Phishing using spear-shaped cursors',
    ],
    correctAnswer: 1,
    explanation: 'Spear phishing is a targeted form of phishing where attackers customize their approach based on research about specific victims, making the attack more convincing.',
  },
  {
    question: 'If you accidentally click on a phishing link, what should you do first?',
    options: [
      'Ignore it and hope nothing happens',
      'Disconnect from the internet and run antivirus software',
      'Immediately change passwords for important accounts from a different device',
      'Delete your email account',
    ],
    correctAnswer: 2,
    explanation: 'If you click a phishing link, immediately change your passwords from a secure device, enable multi-factor authentication if not already active, and monitor your accounts for suspicious activity. Also report the incident to your IT department if it happened on a work device.',
  },
  {
    question: 'Which of these URLs is most likely to be legitimate for a PayPal login page?',
    options: [
      'http://paypal-security-check.com',
      'https://www.paypa1.com',
      'https://www.paypal.com',
      'https://secure-paypal-login.net',
    ],
    correctAnswer: 2,
    explanation: 'The legitimate PayPal domain is www.paypal.com. Phishers often use similar-looking domains with slight variations like using "1" instead of "l", or adding words like "security" or "secure".',
  },
];

export default function PhishingAwareness() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="mr-3">🎣</span>
            Phishing Awareness
          </h1>
          <p className="text-lg text-gray-700">
            Learn to identify and protect yourself from phishing attacks and social engineering threats.
          </p>
        </div>

        {/* Educational Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Phishing Attacks</h2>

          <div className="prose prose-indigo max-w-none">
            <p className="text-gray-700 mb-4">
              Phishing is one of the most common cyber threats today. Attackers use deceptive emails, messages, or websites
              that appear to come from legitimate sources to trick you into revealing sensitive information such as passwords,
              credit card numbers, or personal data.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Common Types of Phishing
            </h3>
            <div className="space-y-4 mb-6">
              <div className="bg-red-50 border-l-4 border-red-500 p-4">
                <h4 className="font-semibold text-red-900 mb-2">📧 Email Phishing</h4>
                <p className="text-red-800 text-sm">
                  Mass emails sent to many users pretending to be from banks, popular services, or trusted organizations.
                </p>
              </div>
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4">
                <h4 className="font-semibold text-orange-900 mb-2">🎯 Spear Phishing</h4>
                <p className="text-orange-800 text-sm">
                  Targeted attacks aimed at specific individuals or organizations, often using personalized information.
                </p>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                <h4 className="font-semibold text-yellow-900 mb-2">💬 SMS Phishing (Smishing)</h4>
                <p className="text-yellow-800 text-sm">
                  Phishing attacks delivered via text messages, often claiming to be from delivery services or banks.
                </p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
                <h4 className="font-semibold text-purple-900 mb-2">📞 Voice Phishing (Vishing)</h4>
                <p className="text-purple-800 text-sm">
                  Phone calls from attackers impersonating tech support, government agencies, or financial institutions.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Red Flags: How to Spot Phishing
            </h3>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">⚠️</span>
                  <span><strong>Urgent or threatening language:</strong> "Your account will be closed in 24 hours!"</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">⚠️</span>
                  <span><strong>Suspicious sender address:</strong> Look carefully at the email domain (e.g., "paypa1.com" instead of "paypal.com")</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">⚠️</span>
                  <span><strong>Generic greetings:</strong> "Dear Customer" instead of your actual name</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">⚠️</span>
                  <span><strong>Spelling and grammar errors:</strong> Professional organizations proofread their communications</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">⚠️</span>
                  <span><strong>Suspicious links:</strong> Hover over links to see the actual URL before clicking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">⚠️</span>
                  <span><strong>Unexpected attachments:</strong> Don't open attachments from unknown senders</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">⚠️</span>
                  <span><strong>Requests for sensitive information:</strong> Legitimate companies won't ask for passwords via email</span>
                </li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              How to Protect Yourself
            </h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">✓</span>
                  <span><strong>Verify the source:</strong> Contact organizations directly using official contact information</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">✓</span>
                  <span><strong>Check URLs carefully:</strong> Look for HTTPS and verify the exact domain name</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">✓</span>
                  <span><strong>Don't click suspicious links:</strong> Type the website address directly or use bookmarks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">✓</span>
                  <span><strong>Use multi-factor authentication:</strong> Adds an extra layer of security even if credentials are stolen</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">✓</span>
                  <span><strong>Keep software updated:</strong> Security patches protect against known vulnerabilities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">✓</span>
                  <span><strong>Report phishing attempts:</strong> Help protect others by reporting to your email provider or IT department</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">✓</span>
                  <span><strong>Trust your instincts:</strong> If something feels off, it probably is</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">💡 Remember:</h4>
              <p className="text-blue-800 text-sm">
                No legitimate organization will ask you to provide sensitive information via email, text, or phone.
                When in doubt, always verify through official channels before taking any action.
              </p>
            </div>
          </div>
        </div>

        {/* Example Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Example: Spotting a Phishing Email</h2>

          <div className="border-2 border-red-300 rounded-lg p-4 bg-red-50 mb-4">
            <div className="text-sm mb-2">
              <strong>From:</strong> security@paypa1-alerts.com
            </div>
            <div className="text-sm mb-2">
              <strong>Subject:</strong> URGENT: Verify Your Account Now!
            </div>
            <div className="border-t border-red-200 pt-3 mt-3">
              <p className="mb-2">Dear Customer,</p>
              <p className="mb-2">
                We have detected unusual activity on your account. Your account will be suspended in 24 hours
                unless you verify your identity immediately.
              </p>
              <p className="mb-2">
                Click here to verify: <span className="text-blue-600 underline">http://paypal-verify-account.com</span>
              </p>
              <p>Thank you for your cooperation.</p>
              <p className="mt-2">PayPal Security Team</p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-900 mb-3">🚩 Red Flags in This Email:</h4>
            <ul className="space-y-2 text-yellow-900 text-sm">
              <li>✗ Suspicious sender address: "paypa1-alerts.com" (uses number "1" instead of letter "l")</li>
              <li>✗ Generic greeting: "Dear Customer" instead of your name</li>
              <li>✗ Creates urgency: "24 hours" deadline to pressure quick action</li>
              <li>✗ Suspicious link: Domain doesn't match PayPal's official website</li>
              <li>✗ Threatening tone: Claims account will be suspended</li>
            </ul>
          </div>
        </div>

        {/* Quiz Section */}
        <div className="mb-8">
          <Quiz questions={quizQuestions} title="Test Your Knowledge: Phishing Awareness Quiz" />
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between items-center bg-white rounded-lg shadow-lg p-6">
          <Link
            href="/password-security"
            className="text-indigo-600 hover:text-indigo-800 font-medium"
          >
            ← Previous Module: Password Security
          </Link>
          <Link
            href="/"
            className="text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Back to Home →
          </Link>
        </div>
      </div>
    </div>
  );
}
