import { HelpCircle, Phone, Mail, MessageSquare, FileQuestion } from 'lucide-react';

export default function Help() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center mb-6">
          <HelpCircle className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <Phone className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Helpline</h3>
            <p className="text-gray-700 mb-3">Call our toll-free helpline</p>
            <p className="text-blue-600 font-medium">1800-180-1961</p>
            <p className="text-sm text-gray-500 mt-1">Mon - Fri: 9 AM - 6 PM</p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <Mail className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h3>
            <p className="text-gray-700 mb-3">Send us your queries</p>
            <p className="text-blue-600 font-medium">support@incometax.gov.in</p>
            <p className="text-sm text-gray-500 mt-1">Response within 24 hours</p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <MessageSquare className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Live Chat</h3>
            <p className="text-gray-700 mb-3">Chat with our support team</p>
            <button className="text-blue-600 font-medium hover:text-blue-700">Start Chat</button>
            <p className="text-sm text-gray-500 mt-1">Available now</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center mb-6">
          <FileQuestion className="w-8 h-8 text-blue-600 mr-3" />
          <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
            <summary className="font-semibold text-gray-900 cursor-pointer">
              How do I apply for a new PAN card?
            </summary>
            <p className="mt-3 text-gray-700">
              Navigate to the PAN Services section from the sidebar and click on "New Application".
              Fill in all required details including your name, date of birth, and address. Submit
              the form and note down your application number for tracking.
            </p>
          </details>

          <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
            <summary className="font-semibold text-gray-900 cursor-pointer">
              What is the last date for filing income tax returns?
            </summary>
            <p className="mt-3 text-gray-700">
              For individual taxpayers, the last date for filing income tax returns for Assessment
              Year 2024-25 is July 31, 2024. Late filing is allowed with a penalty fee until December
              31, 2024.
            </p>
          </details>

          <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
            <summary className="font-semibold text-gray-900 cursor-pointer">
              Should I choose the old or new tax regime?
            </summary>
            <p className="mt-3 text-gray-700">
              The new tax regime offers lower tax rates but doesn't allow most deductions and
              exemptions. It's now the default regime from AY 2024-25. Choose the old regime if you
              have significant deductions under Section 80C, 80D, or HRA benefits. Use our Tax
              Calculator to compare both regimes.
            </p>
          </details>

          <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
            <summary className="font-semibold text-gray-900 cursor-pointer">
              How can I check my refund status?
            </summary>
            <p className="mt-3 text-gray-700">
              Go to the File Returns section in your dashboard. Your filed returns will show the
              refund amount if applicable. You can also track the processing status of your return.
              Refunds are typically processed within 20-45 days of successful verification.
            </p>
          </details>

          <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
            <summary className="font-semibold text-gray-900 cursor-pointer">
              How do I link Aadhaar with PAN?
            </summary>
            <p className="mt-3 text-gray-700">
              Update your Aadhaar number in your profile section. Ensure that the name and date of
              birth on both Aadhaar and PAN match exactly. The linking is mandatory and failure to
              link may result in your PAN becoming inoperative.
            </p>
          </details>

          <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
            <summary className="font-semibold text-gray-900 cursor-pointer">
              What are the different types of ITR forms?
            </summary>
            <p className="mt-3 text-gray-700">
              ITR-1 (Sahaj) is for salaried individuals with income up to ₹50 lakh. ITR-2 is for
              individuals and HUFs not having business income. ITR-3 is for individuals with business
              or professional income. ITR-4 (Sugam) is for presumptive income from business and
              profession.
            </p>
          </details>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Need More Help?</h3>
        <p className="text-gray-700 mb-4">
          Visit our comprehensive help center for detailed guides, video tutorials, and step-by-step
          instructions on all income tax related procedures.
        </p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Visit Help Center
        </button>
      </div>
    </div>
  );
}
