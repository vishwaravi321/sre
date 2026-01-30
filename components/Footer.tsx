import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 border-t border-gray-800 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white dark:text-primary-500 text-xl font-bold mb-4">SRE Services</h3>
            <p className="text-gray-400 dark:text-gray-500 mb-4 max-w-md">
              Professional Site Reliability Engineering services tailored for
              MSME tech startups. Build scalable, reliable infrastructure
              without the overhead.
            </p>
          </div>

          <div>
            <h4 className="text-white dark:text-primary-500 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-primary-500 dark:hover:text-primary-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary-500 dark:hover:text-primary-400 transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary-500 dark:hover:text-primary-400 transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-500 dark:hover:text-primary-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white dark:text-primary-500 font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 dark:text-gray-500">
              <li>Email: contact@sreservices.com</li>
              <li>Phone: +1 (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8 text-center text-gray-400 dark:text-gray-500">
          <p>&copy; {new Date().getFullYear()} SRE Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

