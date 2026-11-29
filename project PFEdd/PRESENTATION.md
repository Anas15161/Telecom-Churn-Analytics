# 📊 Présentation : Prédiction du Churn Telecom
**Horizon Telecom - Solution Machine Learning & Data Science**

---

## 🖥️ Slide 1 : Titre & Introduction
- **Sujet :** Système Intelligent de Prédiction de Résiliation Client.
- **Client :** Horizon Telecom.
- **Réalisé par :** Mohamed Maiski & Amine Tayek.
- **Domaine :** Data Science & Machine Learning.

---

## 🎯 Slide 2 : Contexte & Problématique
- **Le Churn :** Perte de clients au profit de la concurrence.
- **Impact :** Perte directe de revenus et coût d'acquisition élevé.
- **Défi :** Comment identifier proactivement les clients sur le départ ?

---

## 🏁 Slide 3 : Objectifs du Projet
- Développer un modèle prédictif **fiable** et **performant**.
- Fournir une interface **professionnelle** pour les décideurs.
- Permettre des analyses **individuelles** et **en masse** (Batch).

---

## 📊 Slide 4 : Analyse des Données (EDA)
- **Source :** Dataset Telecom (7 043 clients).
- **Variables :** Tenure, Monthly Charges, Contract Type, etc.
- **Observation :** Déséquilibre des classes (74% vs 26%).

---

## 🛠️ Slide 5 : Séparation & Préparation (Sans Fuite de Données)
- **Split préalable :** `train_test_split` stratifié **80 % Train / 20 % Test isolé (1 409 clients)** avant toute transformation.
- **Encodage & Sélection :** `LabelEncoder` et `SelectKBest` (10 variables) ajustés sur le **Train uniquement**.
- **Normalisation :** `StandardScaler` ajusté sur les variables numériques du **Train uniquement**.

---

## ⚖️ Slide 6 : Gestion du Déséquilibre
- **Technique :** Utilisation de **SMOTEENN sur le jeu d'entraînement uniquement**.
- **Méthode :** Suréchantillonnage (SMOTE) + Nettoyage (ENN), sans jamais toucher au jeu de test isolé (20 %).
- **Résultat :** Le rappel (*Recall*) sur la classe "Churn" passe de **49,2 %** (baseline) à **78,9 %**.

---

## 🧠 Slide 7 : Modélisation
- **Algorithmes testés :** 
  - Logistic Regression (Baseline).
  - Decision Tree.
  - **Random Forest (Champion).**
  - Gradient Boosting.

---

## 📈 Slide 8 : Résultats & Performances (Test isolé 20 %, n = 1 409)
- **Recall Churn :** **78,9 %** (contre 49,2 % sans SMOTEENN).
- **Accuracy :** **74,0 %** avec SMOTEENN (79,5 % en baseline sans rééchantillonnage).
- **F1-Score (Churn) :** **61,7 %**.
- **ROC AUC :** **0,83** (0,834 ± 0,012 en validation croisée 5-fold sans fuite).
- Évaluation rigoureuse **sans fuite de données**.

---

## 🚀 Slide 9 : Démo - Fonctionnalités Web
- **Interface :** Design moderne Rouge & Blanc (IAM).
- **Sidebar :** 15 exemples pour test immédiat.
- **Analyse Batch :** Import CSV/Excel + Exportation des résultats.
- **Documentation :** Page technique intégrée.

---

## 🏁 Slide 10 : Conclusion
- **Apport :** Outil d'aide à la décision stratégique.
- **Futur :** Intégration de modèles de Deep Learning ou NLP.
- **Fin :** Merci pour votre attention !
