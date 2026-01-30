import Link from "next/link";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

export default function About() {
  const values = [
    {
      title: "Reliability First",
      description:
        "We prioritize system reliability and availability above all else. Your users deserve consistent, dependable services.",
    },
    {
      title: "Startup-Friendly",
      description:
        "We understand the unique challenges MSME startups face. Our solutions are designed to be cost-effective and scalable.",
    },
    {
      title: "Transparency",
      description:
        "Clear communication, regular updates, and full visibility into what we're doing and why.",
    },
    {
      title: "Continuous Improvement",
      description:
        "We don't just maintain your systems—we continuously improve them based on data and best practices.",
    },
  ];

  const expertise = [
    "Cloud Platforms (AWS, GCP, Azure)",
    "Container Orchestration (Kubernetes, Docker)",
    "Infrastructure as Code (Terraform, CloudFormation)",
    "Monitoring & Observability (Prometheus, Grafana, Datadog)",
    "CI/CD Pipelines (Jenkins, GitLab CI, GitHub Actions)",
    "Incident Management & Response",
    "Performance Optimization",
    "Security Best Practices",
  ];

  return (
    <div className="bg-white dark:bg-black">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            We're a team of experienced Site Reliability Engineers dedicated to
            helping MSME tech startups build reliable, scalable infrastructure.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                Building a reliable, scalable infrastructure is crucial for any
                tech startup, but hiring a full SRE team is often beyond the
                budget of MSME startups. That's where we come in.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                Our mission is to democratize access to enterprise-grade Site
                Reliability Engineering expertise. We provide professional SRE
                services tailored specifically for small and medium tech
                startups, allowing you to focus on what matters most—building
                your product.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Whether you're just starting out or scaling rapidly, we help you
                build infrastructure that's reliable, cost-effective, and ready
                to grow with your business.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-lg border border-gray-200 dark:border-gray-800">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Why We Exist
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-primary-600 dark:text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Many startups struggle with infrastructure reliability
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-primary-600 dark:text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Hiring full-time SRE teams is expensive for MSMEs
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-primary-600 dark:text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Founders and engineers need to focus on product development
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-primary-600 dark:text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Expert SRE knowledge should be accessible to all startups
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-black p-8 rounded-lg shadow-md hover:shadow-lg transition border border-gray-200 dark:border-gray-800"
              >
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Technologies and practices we specialize in
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg text-center hover:bg-gray-100 dark:hover:bg-gray-800 transition border border-gray-200 dark:border-gray-800"
              >
                <p className="text-gray-700 dark:text-gray-300 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Want to Work With Us?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Let's discuss how we can help your startup achieve better
            reliability and scalability.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition shadow-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

