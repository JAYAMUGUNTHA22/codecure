import { Database, FileText, Layers } from "lucide-react";
import PageLayout from "@/components/PageLayout";

const datasets = [
  {
    name: "Tox21",
    icon: Database,
    size: "~8,000 compounds",
    features: "12 toxicity endpoints, molecular fingerprints, physicochemical properties",
    purpose: "Primary dataset for training toxicity prediction models. Covers nuclear receptor and stress response pathways.",
    color: "primary",
  },
  {
    name: "ZINC250k",
    icon: Layers,
    size: "~250,000 molecules",
    features: "SMILES strings, drug-likeness scores (QED), synthetic accessibility (SAS), logP",
    purpose: "Used for molecular generation and augmenting training data with diverse chemical space coverage.",
    color: "accent",
  },
  {
    name: "ChEMBL",
    icon: FileText,
    size: "2M+ bioactivity records",
    features: "Target activity, ADMET properties, assay data, compound structures",
    purpose: "Supplementary dataset for cross-validation and expanding the model's chemical domain applicability.",
    color: "warning",
  },
];

const Datasets = () => (
  <PageLayout>
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-3">
          <span className="gradient-text">Dataset Information</span>
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Overview of the datasets used to train and validate our toxicity prediction models.
        </p>
      </div>

      <div className="space-y-6">
        {datasets.map((ds, i) => (
          <div
            key={ds.name}
            className="glass-card rounded-xl p-6 md:p-8 hover:border-primary/30 transition-all animate-slide-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <ds.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-1 font-['Space_Grotesk']">{ds.name}</h2>
                <div className="flex flex-wrap gap-3 mb-3">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{ds.size}</span>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><span className="text-foreground font-medium">Features:</span> {ds.features}</p>
                  <p><span className="text-foreground font-medium">Purpose:</span> {ds.purpose}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </PageLayout>
);

export default Datasets;
