import Link from "next/link";
import { 
  ServerIcon, 
  ChartBarIcon, 
  ShieldCheckIcon,
  ClockIcon,
  RocketLaunchIcon,
  CheckCircleIcon
} from "@heroicons/react/24/outline";

export default function Home() {
  const features = [
    {
      icon: ServerIcon,
      title: "Infrastructure Management",
      description: "Comprehensive monitoring and management of your cloud infrastructure.",
    },
    {
      icon: ChartBarIcon,
      title: "Performance Optimization",
      description: "Data-driven insights to optimize your system's performance and costs.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Reliability & Security",
      description: "Ensure your systems are secure, reliable, and always available.",
    },
    {
      icon: ClockIcon,
      title: "24/7 Monitoring",
      description: "Round-the-clock monitoring and incident response for peace of mind.",
    },
    {
      icon: RocketLaunchIcon,
      title: "Scalability Planning",
      description: "Plan and implement scalable solutions that grow with your business.",
    },
    {
      icon: CheckCircleIcon,
      title: "Best Practices",
      description: "Industry best practices and DevOps methodologies from day one.",
    },
  ];

  const benefits = [
    "No need to hire expensive SRE teams",
    "Pay-as-you-scale pricing model",
    "Focus on your product, not infrastructure",
    "Reduce downtime and improve reliability",
    "Access to enterprise-grade tools and expertise",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              SRE as a Service
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Professional Site Reliability Engineering for MSME Tech Startups.
              Build reliable, scalable infrastructure without the overhead.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition shadow-lg"
              >
                Get Started
              </Link>
              <Link
                href="/services"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 rounded-lg font-semibold text-lg transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive SRE services tailored for growing tech startups
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg hover:shadow-lg transition border border-gray-200 dark:border-gray-800"
              >
                <feature.icon className="h-12 w-12 text-primary-600 dark:text-primary-500 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose SRE as a Service?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                For MSME tech startups, building and maintaining an in-house SRE
                team can be cost-prohibitive. Our service model gives you access
                to expert Site Reliability Engineering without the overhead.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-primary-600 dark:text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300 text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white dark:bg-black p-8 rounded-lg shadow-lg border border-gray-200 dark:border-gray-800">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Perfect For Startups Who:
              </h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-500 mr-2">•</span>
                  Need reliable infrastructure but can't afford a full SRE team
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-500 mr-2">•</span>
                  Want to focus on product development, not ops
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-500 mr-2">•</span>
                  Are scaling rapidly and need expert guidance
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-500 mr-2">•</span>
                  Want enterprise-grade reliability on a startup budget
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Build Reliable Infrastructure?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Let's discuss how we can help your startup achieve better reliability
            and scalability.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition shadow-lg"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}

