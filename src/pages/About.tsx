import { FlaskConical, Heart, Github, Mail } from "lucide-react";
import PageLayout from "@/components/PageLayout";

const About = () => (
  <PageLayout>
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-3xl">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-3">
          <span className="gradient-text">About ToxiPredict AI</span>
        </h1>
      </div>

      <div className="glass-card rounded-xl p-8 space-y-6 animate-slide-up">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center glow-primary">
            <FlaskConical className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold font-['Space_Grotesk']">Our Mission</h2>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          ToxiPredict AI aims to accelerate drug discovery by providing fast, reliable toxicity predictions using machine learning. Over 90% of drug candidates fail in clinical trials — many due to unforeseen toxicity. Our platform helps researchers identify toxic compounds early, saving time, resources, and lives.
        </p>

        <div className="border-t border-border/50 pt-6">
          <h3 className="font-semibold mb-3">How It Works</h3>
          <ol className="space-y-3 text-muted-foreground text-sm">
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0">1</span>
              Input a SMILES string or upload molecular descriptor data in CSV format.
            </li>
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0">2</span>
              Our ML pipeline extracts features and runs prediction through Random Forest & XGBoost ensemble.
            </li>
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0">3</span>
              View toxicity prediction with confidence score and feature importance breakdown.
            </li>
          </ol>
        </div>

        <div className="border-t border-border/50 pt-6">
          <h3 className="font-semibold mb-3">Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            {["React", "Tailwind CSS", "TypeScript", "Recharts", "Python", "Flask/FastAPI", "Scikit-learn", "XGBoost"].map((t) => (
              <span key={t} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">{t}</span>
            ))}
          </div>
        </div>

        <div className="border-t border-border/50 pt-6 text-center">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
            Built with <Heart className="w-4 h-4 text-toxic" /> for safer drug development
          </p>
        </div>
      </div>
    </div>
  </PageLayout>
);

export default About;
