import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="bg-gray-50">
      <section className="text-gray-700 body-font relative py-20 px-4">
        <div className="container mx-auto flex flex-wrap lg:flex-nowrap gap-8">
          {/* Map Section */}
          <div className="lg:w-2/3 w-full bg-gray-300 rounded-lg overflow-hidden relative shadow-xl">
            <iframe
              title="map"
              width="100%"
              height="100%"
              className="absolute inset-0 opacity-80"
              src="https://www.google.com/maps/embed?pb=!1m21!1m12!1m3!1d115156.50338489962!2d85.01462448051488!3d25.583616921151616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m6!3e2!4m3!3m2!1d25.58364!2d85.097026!4m0!5e0!3m2!1sen!2sin!4v1745582055996!5m2!1sen!2sin"
            />
            <div className="relative p-6 bg-white bg-opacity-80 backdrop-blur-md flex flex-col md:flex-row justify-between">
              <div className="mb-4 md:mb-0 md:w-1/2">
                <h2 className="text-gray-900 font-bold text-sm">ADDRESS</h2>
                <p className="text-sm">Citizen Credit Society, Patna, Bihar</p>
              </div>
              <div className="md:w-1/2">
                <h2 className="text-gray-900 font-bold text-sm">EMAIL</h2>
                <Link href="mailto:example@email.com" className="text-indigo-600 text-sm">
                  example@email.com
                </Link>
                <h2 className="text-gray-900 font-bold text-sm mt-4">PHONE</h2>
                <p className="text-sm">+91 9031656686</p>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="lg:w-1/3 w-full bg-white shadow-xl rounded-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Get in Touch</h2>
            <p className="text-sm text-gray-600 mb-6">
              We&apos;d love to hear from you! Whether you have a question about our
              products, delivery, or anything else — our team is ready to
              answer all your queries.
            </p>

            <form>
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-md"
              >
                Send Message
              </button>
            </form>

            <p className="text-xs text-gray-500 mt-4">
              Your information is safe with us. We do not share your details
              with anyone.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
