export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-blue-900 to-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl font-bold mb-6">LOVEAGENT.IO</h1>
          <p className="text-2xl mb-4">All Knowing IT, Developer, Integrator, Estimator Agent</p>
          <p className="text-xl mb-8">For All Environments</p>
          <div className="flex gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold">
              Get Started
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Ecosystem</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="VR Worlds"
              description="Immersive virtual reality experiences with AI-powered NPCs"
            />
            <FeatureCard
              title="AI Agents"
              description="Intelligent agents for development, integration, and estimation"
            />
            <FeatureCard
              title="World Engine"
              description="Scalable world server with dynamic sharding"
            />
            <FeatureCard
              title="AI NPCs"
              description="NPCs with memory, personality, and natural conversation"
            />
            <FeatureCard
              title="Marketplace"
              description="Buy and sell worlds, assets, and creations"
            />
            <FeatureCard
              title="Development Studio"
              description="Create and build your own virtual worlds"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Build the Future?</h2>
          <p className="text-xl mb-8">Join the LOVEAGENT.IO ecosystem today</p>
          <button className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
            Sign Up Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 LOVEAGENT.IO. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
