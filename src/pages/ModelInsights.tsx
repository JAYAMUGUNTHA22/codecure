import { BarChart3, Target, TrendingUp } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area,
} from "recharts";

const metrics = [
  { label: "Accuracy", value: "93.4%", icon: Target },
  { label: "Precision", value: "91.2%", icon: BarChart3 },
  { label: "Recall", value: "89.7%", icon: TrendingUp },
  { label: "F1 Score", value: "90.4%", icon: BarChart3 },
];

const rocData = Array.from({ length: 20 }, (_, i) => {
  const fpr = i / 19;
  const tpr = Math.min(1, fpr * 1.6 - fpr * fpr * 0.7 + 0.05);
  return { fpr: Math.round(fpr * 100) / 100, tpr: Math.round(tpr * 100) / 100 };
});

const confusionData = [
  { name: "True Positive", value: 423 },
  { name: "False Positive", value: 38 },
  { name: "False Negative", value: 47 },
  { name: "True Negative", value: 392 },
];

const models = [
  { name: "Random Forest", accuracy: 93.4, precision: 91.2, recall: 89.7 },
  { name: "XGBoost", accuracy: 94.1, precision: 92.5, recall: 90.3 },
  { name: "Neural Net", accuracy: 91.8, precision: 89.4, recall: 92.1 },
];

const ModelInsights = () => (
  <PageLayout>
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-5xl">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-3">
          <span className="gradient-text">Model Insights</span>
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Performance metrics, ROC curves, and model comparison for our toxicity prediction pipeline.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {metrics.map((m, i) => (
          <div key={m.label} className="glass-card rounded-xl p-5 text-center animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
            <m.icon className="w-5 h-5 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold gradient-text">{m.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        {/* ROC Curve */}
        <div className="glass-card rounded-xl p-6 animate-slide-up">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> ROC Curve (AUC = 0.96)
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={rocData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
              <XAxis dataKey="fpr" label={{ value: "FPR", position: "insideBottom", offset: -5, fill: "hsl(215 20% 55%)" }} stroke="hsl(215 20% 55%)" tick={{ fontSize: 11 }} />
              <YAxis label={{ value: "TPR", angle: -90, position: "insideLeft", fill: "hsl(215 20% 55%)" }} stroke="hsl(215 20% 55%)" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8 }} />
              <Area type="monotone" dataKey="tpr" stroke="hsl(174, 72%, 56%)" fill="hsl(174, 72%, 56%)" fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Confusion Matrix */}
        <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" /> Confusion Matrix
          </h3>
          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto mt-8">
            {confusionData.map((d) => {
              const isCorrect = d.name.startsWith("True");
              return (
                <div
                  key={d.name}
                  className={`rounded-xl p-5 text-center border ${
                    isCorrect ? "bg-safe/10 border-safe/30" : "bg-toxic/10 border-toxic/30"
                  }`}
                >
                  <p className={`text-2xl font-bold ${isCorrect ? "text-safe" : "text-toxic"}`}>{d.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{d.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Model Comparison */}
      <div className="glass-card rounded-xl p-6 animate-slide-up">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" /> Model Comparison
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={models} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
            <XAxis dataKey="name" stroke="hsl(215 20% 55%)" tick={{ fontSize: 12 }} />
            <YAxis domain={[80, 100]} stroke="hsl(215 20% 55%)" tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8 }} />
            <Bar dataKey="accuracy" fill="hsl(174, 72%, 56%)" radius={[4, 4, 0, 0]} name="Accuracy" />
            <Bar dataKey="precision" fill="hsl(160, 60%, 45%)" radius={[4, 4, 0, 0]} name="Precision" />
            <Bar dataKey="recall" fill="hsl(38, 92%, 50%)" radius={[4, 4, 0, 0]} name="Recall" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </PageLayout>
);

export default ModelInsights;
