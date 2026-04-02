# 🧪 ToxiPredict AI – Drug Toxicity Prediction System

## 📌 Overview

ToxiPredict AI is a machine learning-powered web application designed to predict the toxicity of chemical compounds. The system analyzes molecular descriptors and SMILES representations to classify compounds as **toxic or non-toxic**, helping reduce risks and costs in early-stage drug development.

---

## 🚀 Features

* 🔍 Predict drug toxicity using ML models
* 🧬 Input via **SMILES string** or dataset upload (CSV)
* 📊 Feature importance analysis (key molecular properties)
* 📈 Visualization of molecular properties vs toxicity
* 🌐 Interactive web interface for real-time predictions
* 📁 Dataset insights and model performance metrics

---

## 🧠 Datasets Used

* **Tox21 Dataset**

  * ~12,000 chemical compounds
  * Toxicity assay results
  * Widely used benchmark dataset

* **ZINC250k Molecular Dataset** *(Optional)*

  * ~250,000 drug-like molecules
  * SMILES representations
  * Includes logP, QED, SAS properties

* **ChEMBL Dataset (Optional)**

  * Bioactivity and pharmacological data
  * Used for feature enhancement

---

## ⚙️ Tech Stack

* **Frontend:** React, Tailwind CSS
* **Backend:** Flask / FastAPI
* **Machine Learning:** Scikit-learn / TensorFlow
* **Visualization:** Chart.js / Recharts
* **Chemistry Tools:** RDKit

---

## 🧪 Machine Learning Workflow

1. Data preprocessing and cleaning
2. Molecular descriptor extraction (RDKit)
3. Feature engineering
4. Model training (Random Forest / XGBoost / Neural Network)
5. Model evaluation (Accuracy, Precision, Recall, ROC Curve)
6. Feature importance analysis

---

## 🖥️ Application Structure

```
├── frontend/        # React UI

├── backend/         # Flask/FastAPI server

├── model/           # Trained ML model (.pkl)

├── data/            # Datasets

├── notebooks/       # Model training notebooks

└── README.md
```

---

## ▶️ How to Run

### 1. Clone Repository

```bash
git clone https://github.com/your-username/toxipredict-ai.git
cd toxipredict-ai
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 📊 Output Example

* Prediction: **Toxic / Non-Toxic**
* Confidence Score: **85%**
* Key Features: logP, molecular weight, hydrogen bond donors

---

## 🎯 Use Cases

* Early-stage drug discovery
* Pharmaceutical research
* Toxicity risk assessment
* AI in healthcare and chemistry

---

## 🔮 Future Improvements

* Real-time molecule visualization
* Multi-model comparison
* Prediction history tracking
* PDF report generation

---

