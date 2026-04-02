import { useState } from "react";
import { FlaskConical, Upload, Loader2, CheckCircle, AlertTriangle, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PageLayout from "@/components/PageLayout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface PredictionResult {
  prediction: "Toxic" | "Non-Toxic";
  confidence: number;
  features: { name: string; importance: number }[];
}

const mockPredict = (): Promise<PredictionResult> =>
  new Promise((resolve) => {
    setTimeout(() => {
      const isToxic = Math.random() > 0.5;
      resolve({
        prediction: isToxic ? "Toxic" : "Non-Toxic",
        confidence: Math.round((70 + Math.random() * 28) * 100) / 100,
        features: [
          { name: "logP", importance: 0.28 },
          { name: "Mol Weight", importance: 0.22 },
          { name: "HBD", importance: 0.16 },
          { name: "HBA", importance: 0.13 },
          { name: "TPSA", importance: 0.11 },
          { name: "QED", importance: 0.06 },
          { name: "SAS", importance: 0.04 },
        ],
      });
    }, 2000);
  });

const Predict = () => {
  const [smiles, setSmiles] = useState("");
  const [logP, setLogP] = useState("");
  const [qed, setQed] = useState("");
  const [sas, setSas] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [fileName, setFileName] = useState("");

  const handlePredict = async () => {
    if (!smiles && !fileName) return;
    setLoading(true);
    setResult(null);
    const res = await mockPredict();
    setResult(res);
    setLoading(false);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const isToxic = result?.prediction === "Toxic";

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-5xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-3">
            <span className="gradient-text">Toxicity Prediction</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Enter a SMILES string or upload a CSV with molecular descriptors to predict drug toxicity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="glass-card rounded-xl p-6 space-y-6 animate-slide-up">
            <div>
              <Label className="text-sm font-medium mb-2 block">SMILES String</Label>
              <Input
                placeholder="e.g. CC(=O)Oc1ccccc1C(=O)O"
                value={smiles}
                onChange={(e) => setSmiles(e.target.value)}
                className="bg-secondary/50 border-border/50 focus:border-primary"
              />
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border/50" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-card px-2 text-muted-foreground">OR upload CSV</span>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Upload CSV File</Label>
              <label className="flex flex-col items-center gap-2 border-2 border-dashed border-border/50 rounded-xl p-6 cursor-pointer hover:border-primary/40 transition-colors">
                <Upload className="w-8 h-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {fileName || "Click to upload molecular descriptor CSV"}
                </span>
                <input type="file" accept=".csv" className="hidden" onChange={handleFile} />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">logP</Label>
                <Input placeholder="2.1" value={logP} onChange={(e) => setLogP(e.target.value)} className="bg-secondary/50 border-border/50 text-sm" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">QED</Label>
                <Input placeholder="0.7" value={qed} onChange={(e) => setQed(e.target.value)} className="bg-secondary/50 border-border/50 text-sm" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">SAS</Label>
                <Input placeholder="3.2" value={sas} onChange={(e) => setSas(e.target.value)} className="bg-secondary/50 border-border/50 text-sm" />
              </div>
            </div>

            <Button onClick={handlePredict} disabled={loading || (!smiles && !fileName)} className="w-full glow-primary" size="lg">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <FlaskConical className="w-4 h-4 mr-2" />
                  Run Prediction
                </>
              )}
            </Button>
          </div>

          {/* Results Panel */}
          <div className="space-y-6 animate-slide-up" style={{ animationDelay: "150ms" }}>
            {!result && !loading && (
              <div className="glass-card rounded-xl p-12 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                <FlaskConical className="w-12 h-12 text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground">Enter data and run prediction to see results here.</p>
              </div>
            )}

            {loading && (
              <div className="glass-card rounded-xl p-12 flex flex-col items-center justify-center h-full min-h-[300px]">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground">Analyzing molecular structure...</p>
              </div>
            )}

            {result && (
              <>
                {/* Prediction Card */}
                <div className={`rounded-xl p-6 border animate-slide-up ${isToxic ? "border-toxic/30 bg-toxic/5" : "border-safe/30 bg-safe/5"}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${isToxic ? "bg-toxic/20 glow-toxic" : "bg-safe/20 glow-safe"}`}>
                      {isToxic ? (
                        <AlertTriangle className="w-7 h-7 text-toxic" />
                      ) : (
                        <CheckCircle className="w-7 h-7 text-safe" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Prediction Result</p>
                      <p className={`text-2xl font-bold ${isToxic ? "text-toxic" : "text-safe"}`}>
                        {result.prediction}
                      </p>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="text-sm text-muted-foreground">Confidence</p>
                      <p className={`text-2xl font-bold ${isToxic ? "text-toxic" : "text-safe"}`}>
                        {result.confidence}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feature Importance */}
                <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Feature Importance</h3>
                  </div>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={result.features} layout="vertical" margin={{ left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
                      <XAxis type="number" stroke="hsl(215 20% 55%)" tick={{ fontSize: 12 }} />
                      <YAxis type="category" dataKey="name" stroke="hsl(215 20% 55%)" tick={{ fontSize: 12 }} width={80} />
                      <Tooltip
                        contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8 }}
                        labelStyle={{ color: "hsl(210 40% 96%)" }}
                      />
                      <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                        {result.features.map((_, i) => (
                          <Cell key={i} fill={`hsl(174, ${72 - i * 6}%, ${56 - i * 4}%)`} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Predict;
