// app/privacy-policy/page.tsx
import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <div className="prose prose-lg max-w-none">
        <h1 className="text-3xl font-bold text-green-800 mb-6">Privacy Policy for Citizen Jaivik</h1>
        
        <p className="text-sm text-gray-600 mb-8"><strong>Last Updated: June 2025</strong></p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Introduction</h2>
          <p className="mb-4">
            Citizen Jaivik operates a mobile application that connects customers with local organic vegetable suppliers. 
            We are committed to protecting your privacy and being transparent about how we handle your information.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Information We Collect</h2>
          
          <h3 className="text-xl font-semibold text-green-600 mb-3">Order Information</h3>
          <p className="mb-4">When you place an order through our app, we collect:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Your name</li>
            <li>Delivery address</li>
            <li>Phone number</li>
            <li>Email address</li>
            <li>Order details (vegetables requested, quantity, preferences)</li>
          </ul>

          <h3 className="text-xl font-semibold text-green-600 mb-3">Technical Information</h3>
          <p className="mb-4">Our app may automatically collect:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Device type and operating system</li>
            <li>App usage data (which features you use)</li>
            <li>Error logs and crash reports</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">How We Use Your Information</h2>
          <p className="mb-4">We use your information only to:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Process and fulfill your vegetable orders</li>
            <li>Send order confirmations and updates via email</li>
            <li>Contact you about your delivery</li>
            <li>Improve our app performance and user experience</li>
            <li>Send you promotional offers (only if you agree)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">How We Handle Your Data</h2>
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
            <p className="font-semibold text-green-800">Important: We do not store your personal information on our servers.</p>
          </div>
          
          <p className="mb-4">Here&apos;s how our simple process works:</p>
          <ol className="list-decimal pl-6 mb-4">
            <li>You fill out your order details in the app</li>
            <li>Your order information is sent directly to us via email</li>
            <li>We process your order and arrange delivery</li>
            <li>We delete your information after delivery is completed</li>
          </ol>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Information Sharing</h2>
          <p className="mb-4">We only share your information with:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Our delivery partners (only name, address, and phone number for delivery purposes)</li>
            <li>Payment processors (if using online payment)</li>
          </ul>
          <p className="mb-4">We never sell or rent your personal information to third parties.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Data Security</h2>
          <p className="mb-4">Even though we don&apos;t store data long-term, we protect your information by:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Using secure email transmission</li>
            <li>Limiting access to order information to authorized personnel only</li>
            <li>Deleting customer information after order completion</li>
            <li>Using secure payment processors for transactions</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Your Rights</h2>
          <p className="mb-4">You have the right to:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Know what information we have about you</li>
            <li>Request correction of your information</li>
            <li>Ask us to delete your information</li>
            <li>Opt-out of promotional communications</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Children&apos;s Privacy</h2>
          <p className="mb-4">
            Our service is suitable for all ages. However, we recommend that children under 13 use our app 
            with parental supervision when placing orders.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Data Retention</h2>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Order Information:</strong> Deleted within 30 days after successful delivery</li>
            <li><strong>Email Communications:</strong> Kept only for customer service purposes</li>
            <li><strong>Technical Data:</strong> Kept for 90 days to improve app performance</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Contact Information</h2>
          <p className="mb-4">If you have any questions about this Privacy Policy or your data, please contact us:</p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <p className="font-semibold">Citizen Jaivik</p>
            <p>Email: privacy@citizenagriculture.in</p>
            <p>Phone: 7352569099</p>
            <p>Website: https://citizenagriculture.in</p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Simple Summary</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">What we do:</h3>
              <ul className="list-disc pl-4 text-sm">
                <li>Collect your order details to deliver vegetables</li>
                <li>Send order information via email to process your request</li>
                <li>Delete your information after delivery</li>
                <li>Protect your data during the process</li>
              </ul>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <h3 className="font-semibold text-red-800 mb-2">What we don&apos;t do:</h3>
              <ul className="list-disc pl-4 text-sm">
                <li>Store your personal information permanently</li>
                <li>Sell your information to others</li>
                <li>Use your data for purposes other than vegetable delivery</li>
                <li>Keep your information longer than necessary</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="border-t pt-6 mt-8 text-sm text-gray-600">
          <p><strong>Effective Date:</strong> June 2025</p>
          <p><strong>Version:</strong> 1.0</p>
          <p className="mt-2">For any privacy concerns, email us at: Rk.remo12345@gmail.com</p>
        </div>
      </div>
    </div>
  );
}