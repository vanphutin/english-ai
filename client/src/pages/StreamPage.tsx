import { Link } from "react-router-dom";
import { Header, Button } from "../components/common";

export const StreamPage: React.FC = () => {
  const streamFeatures = [
    {
      id: "content",
      title: "Generate Content",
      description: "Create dynamic content with AI-powered generation",
      icon: "✨",
      path: "/stream/content",
      gradient: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
      borderColor: "border-purple-200 dark:border-purple-800",
    },
    {
      id: "evaluate",
      title: "Evaluate Translation",
      description: "Advanced translation quality assessment and scoring",
      icon: "🔍",
      path: "/stream/evaluate",
      gradient: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      borderColor: "border-blue-200 dark:border-blue-800",
    },
    {
      id: "vocabulary",
      title: "Generate Vocabulary",
      description: "Build comprehensive vocabulary sets intelligently",
      icon: "📚",
      path: "/stream/vocabulary",
      gradient: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
      borderColor: "border-emerald-200 dark:border-emerald-800",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-blue-900/20 dark:to-indigo-900/30">
      <Header title="Stream APIs" />

      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
            Stream Processing
          </div>

          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 dark:from-slate-100 dark:via-blue-100 dark:to-indigo-100 bg-clip-text text-transparent mb-6">
            Stream Features
          </h1>

          <p className="text-xl text-muted max-w-2xl mx-auto leading-relaxed">
            Powerful streaming APIs for content generation, translation
            evaluation, and vocabulary building
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {streamFeatures.map((feature, index) => (
            <div
              key={feature.id}
              className="group relative"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Background Glow */}
              <div
                className={`absolute -inset-0.5 bg-gradient-to-r ${feature.gradient} rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500`}
              ></div>

              {/* Card */}
              <div
                className={`relative h-full rounded-2xl ${feature.bgColor} backdrop-blur-sm border ${feature.borderColor} p-8 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl`}
              >
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-base mb-4 group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>

                <p className="text-muted mb-8 leading-relaxed">
                  {feature.description}
                </p>

                {/* Action Button */}
                <Link to={feature.path} className="block">
                  <Button
                    variant="primary"
                    className={`w-full bg-gradient-to-r ${feature.gradient} border-0 text-white font-semibold py-3 hover:shadow-lg hover:scale-[1.02] transition-all duration-300`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      Get Started
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 rounded-2xl bg-white/60 dark:bg-white/10 backdrop-blur-sm border border-white/20">
            <div className="text-3xl font-bold text-accent mb-2">99.9%</div>
            <div className="text-muted">Uptime</div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white/60 dark:bg-white/10 backdrop-blur-sm border border-white/20">
            <div className="text-3xl font-bold text-accent mb-2">&lt;100ms</div>
            <div className="text-muted">Response Time</div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white/60 dark:bg-white/10 backdrop-blur-sm border border-white/20">
            <div className="text-3xl font-bold text-accent mb-2">24/7</div>
            <div className="text-muted">Support</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-accent/10 to-indigo-500/10 border border-accent/20 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-base mb-4">
              Ready to get started?
            </h2>
            <p className="text-muted mb-6">
              Choose any feature above to begin your streaming journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                className="bg-gradient-to-r from-accent to-indigo-500 px-8"
              >
                View Documentation
              </Button>
              <Button variant="secondary" className="px-8">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
