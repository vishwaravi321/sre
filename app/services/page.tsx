import {
  ServerIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  ClockIcon,
  RocketLaunchIcon,
  CpuChipIcon,
  CloudIcon,
  CommandLineIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: ServerIcon,
      title: "Infrastructure Setup & Management",
      description:
        "Design and implement robust cloud infrastructure using best practices. We handle everything from initial setup to ongoing management.",
      features: [
        "Cloud architecture design",
        "Infrastructure as Code (IaC)",
        "Multi-cloud and hybrid solutions",
        "Cost optimization",
      ],
    },
    {
      icon: ChartBarIcon,
      title: "Monitoring & Observability",
      description:
        "Comprehensive monitoring solutions that give you visibility into your systems' health, performance, and availability.",
      features: [
        "Real-time metrics and dashboards",
        "Log aggregation and analysis",
        "Distributed tracing",
        "Custom alerting rules",
      ],
    },
    {
      icon: ShieldCheckIcon,
      title: "Reliability Engineering",
      description:
        "Implement SLOs, error budgets, and reliability practices to ensure your services meet your business requirements.",
      features: [
        "SLO/SLI definition and tracking",
        "Chaos engineering",
        "Incident management",
        "Post-mortem analysis",
      ],
    },
    {
      icon: ClockIcon,
      title: "24/7 On-Call Support",
      description:
        "Round-the-clock monitoring and incident response to ensure your systems stay operational when it matters most.",
      features: [
        "24/7 monitoring coverage",
        "Rapid incident response",
        "Escalation procedures",
        "Status page management",
      ],
    },
    {
      icon: RocketLaunchIcon,
      title: "Scalability Consulting",
      description:
        "Plan for growth with expert guidance on scaling your infrastructure, applications, and teams effectively.",
      features: [
        "Capacity planning",
        "Performance testing",
        "Auto-scaling strategies",
        "Architecture reviews",
      ],
    },
    {
      icon: CpuChipIcon,
      title: "Performance Optimization",
      description:
        "Identify bottlenecks and optimize your systems for better performance, reduced latency, and lower costs.",
      features: [
        "Performance profiling",
        "Database optimization",
        "Caching strategies",
        "CDN configuration",
      ],
    },
    {
      icon: CloudIcon,
      title: "DevOps & CI/CD",
      description:
        "Streamline your development workflow with modern CI/CD pipelines and DevOps practices.",
      features: [
        "CI/CD pipeline setup",
        "Automated testing",
        "Deployment strategies",
        "GitOps implementation",
      ],
    },
    {
      icon: CommandLineIcon,
      title: "Automation & Tooling",
      description:
        "Build custom tools and automation to reduce manual work and improve operational efficiency.",
      features: [
        "Script development",
        "API integrations",
        "Workflow automation",
        "Custom tooling",
      ],
    },
  ];

  return (
    <div className="bg-white dark:bg-black">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Comprehensive Site Reliability Engineering services tailored for
            MSME tech startups. From infrastructure to monitoring, we've got you
            covered.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-8 hover:shadow-xl transition"
              >
                <service.icon className="h-12 w-12 text-primary-600 dark:text-primary-500 mb-4" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700 dark:text-gray-300">
                      <span className="text-primary-600 dark:text-primary-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing/Engagement Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Flexible Engagement Models
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Choose the engagement model that works best for your startup
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-black p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Project-Based
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                One-time projects for specific infrastructure needs or migrations.
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 mb-6">
                <li>• Fixed-scope engagements</li>
                <li>• Infrastructure setup</li>
                <li>• Migration projects</li>
                <li>• Architecture reviews</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-black p-8 rounded-lg shadow-lg border-2 border-primary-600 dark:border-primary-500">
              <div className="bg-primary-600 dark:bg-primary-700 text-white -mt-8 -mx-8 mb-6 py-2 text-center rounded-t-lg">
                <span className="font-semibold">Most Popular</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Retainer Model
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Ongoing monthly engagement with dedicated hours for continuous
                support and improvements.
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 mb-6">
                <li>• Monthly retainer hours</li>
                <li>• Priority support</li>
                <li>• Regular reviews</li>
                <li>• Proactive improvements</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-black p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Managed Services
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Full-service management of your SRE needs with 24/7 support.
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 mb-6">
                <li>• Complete infrastructure management</li>
                <li>• 24/7 monitoring & support</li>
                <li>• On-call coverage</li>
                <li>• SLA guarantees</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Let's discuss which services and engagement model work best for your
            startup.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition shadow-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}

