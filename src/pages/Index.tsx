import { Link } from "react-router-dom";
import { FlaskConical, Zap, ShieldCheck, BarChart3, ArrowRight, Atom, Brain, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/PageLayout";

const features = [
  {
    icon: Brain,
    title: "ML-Powered Predictions",
    description: "Advanced Random Forest & XGBoost models trained on Tox21 dataset for accurate toxicity classification.",
  },
  {
    icon: Atom,
    title: "SMILES Input Support",
    description: "Enter molecular SMILES strings or upload CSV files with molecular descriptors for batch analysis.",
  },
  {
    icon: BarChart3,
    title: "Explainable AI",
    description: "Visualize feature importance and understand which molecular properties drive toxicity predictions.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Scoring",
    description: "Get confidence-scored predictions with clear toxic/non-toxic classification and risk assessment.",
  },
];

const Index = () => {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* BG effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto px-4 py-24 md:py-36 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              AI-Powered Drug Safety Analysis
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 font-['Space_Grotesk']">
              AI-Based Drug{" "}
              <span className="gradient-text">Toxicity Prediction</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Reduce drug development failure rates with machine learning. Predict compound toxicity from molecular descriptors with explainable AI insights.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="glow-primary text-base px-8">
                <Link to="/predict">
                  <FlaskConical className="w-5 h-5 mr-2" />
                  Try Prediction
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base px-8">
                <Link to="/datasets">
                  <Activity className="w-5 h-5 mr-2" />
                  View Dataset Info
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all duration-300 group animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-primary transition-all">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-24">
        <div className="glass-card rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Space_Grotesk']">
              Ready to predict drug safety?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Upload your molecular data and get instant toxicity predictions powered by state-of-the-art ML models.
            </p>
            <Button asChild size="lg" className="glow-primary">
              <Link to="/predict">
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
