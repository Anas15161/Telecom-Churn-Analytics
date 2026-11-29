# 📡 Système Intelligent de Prédiction du Churn Client - Horizon Telecom

<p align="center">
  <img src="project PFEdd/static/horizon_logo.png" alt="Horizon Telecom Logo" width="220">
</p>

Ce dépôt contient la solution complète et industrielle de prédiction du **Churn (attrition client)** développée pour l'opérateur **Horizon Telecom**. En s'appuyant sur des algorithmes d'apprentissage automatique (Machine Learning), cette application permet d'anticiper la perte de clients afin d'orchestrer des campagnes de fidélisation ciblées et proactives.

---

## 🎯 Problématique & Objectifs Métier

Le **Churn** (taux d'attrition) représente un défi financier majeur dans le secteur des télécommunications. Acquérir un nouveau client coûte en moyenne **5 à 7 fois plus cher** que d'en retenir un existant. 

L'objectif de ce projet est de :
1. Analyser les facteurs déterminants menant à la résiliation des clients.
2. Concevoir un modèle prédictif fiable **sans fuite de données**, optimisé pour maximiser la détection des clients sur le départ (**Recall Churn**) malgré le déséquilibre des classes.
3. Mettre à disposition des décideurs une **interface Web moderne et interactive** pour tester les profils de clients en temps réel (unitaire ou par lot).

---

## ⚙️ Architecture & Pipeline de Données (Zéro Fuite de Données)

Le projet respecte la méthodologie standard **CRISP-DM** et une séparation stricte **avant** tout prétraitement :

```mermaid
flowchart TD
    A[Dataset Brut Kaggle: 7 043 Clients] --> B[Exploration & Nettoyage des Données - EDA]
    B --> C["Split Stratifié Préalable (train_test_split 80% / 20%)"]
    C --> D1["Train (80% - 5 634): LabelEncoder + SelectKBest + StandardScaler (fit)"]
    C --> D2["Test Isolé (20% - 1 409): Transform uniquement (intact)"]
    D1 --> E["Équilibrage SMOTEENN sur Train uniquement"]
    E --> F[Entraînement des Modèles & Validation Croisée 5-Fold sans fuite]
    D2 --> G{Évaluation sur Test Isolé 20%}
    F --> G
    G -->|"Random Forest: Recall 78.9% | ROC-AUC 0.833"| I[Sauvegarde du Modèle - Pickle]
    I --> J[Serveur Web Flask API]
    J --> K[Interface Web HTML5/CSS3/JS]
    K --> L[Prédiction Unitaire & Analyse Batch]
```

---

## 🚀 Fonctionnalités de l'Application

* **Formulaire Prédictif Interactif (Unitaire) :** Permet de simuler le profil d'un client (ancienneté, charges mensuelles, services souscrits) pour connaître instantanément son risque de résiliation.
* **Barre Latérale de Démonstration :** Intègre 15 profils clients réels issus du dataset pour tester l'application en un seul clic.
* **Analyse Batch (Fichiers CSV/Excel) :** Permet de charger un fichier de centaines de clients et d'obtenir en sortie un tableau récapitulatif avec les statuts de prédiction mis en valeur par des badges de couleur.
* **Exportation des Résultats :** Téléchargement direct au format CSV des prédictions batch analysées.
* **Analyse Comparative des Modèles :** Page dédiée détaillant les avantages, inconvénients et métriques de chaque modèle de classification évalué.

---

## 📊 Performances du Modèle

Nous avons entraîné et comparé 5 modèles de Machine Learning sur un **jeu de test isolé de 20 % (1 409 clients réels)**, après avoir séparé les données **avant** tout prétraitement. Pour corriger le déséquilibre de classe initial (73,5 % fidèles vs 26,5 % churn), **SMOTEENN** a été appliqué **uniquement sur le jeu d'entraînement (80 %)** afin d'éviter toute fuite de données :

* **Sans SMOTEENN (Baseline Random Forest sur test isolé) :** Exactitude **79,49 %**, Précision **65,02 %**, Recall Churn **49,20 %**, F1-Score **56,01 %**, ROC-AUC **0,8362**.
* **Avec SMOTEENN sur le Train uniquement (Random Forest déployé) :** Recall Churn **78,88 %** (+29,7 pts), Exactitude **73,95 %**, F1-Score **61,65 %**, ROC-AUC **0,8332** (confirmé en validation croisée 5-fold sans fuite : ROC-AUC **0,8343 ± 0,0119**).

### Tableau Comparatif des Modèles (Test isolé 20 %, n = 1 409 — SMOTEENN sur Train uniquement)

| Modèle | Exactitude (Accuracy) | Rappel Churn (Recall) | Précision (Precision) | F1-Score | ROC AUC | Indice Kappa |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Régression Logistique | 71,89 % | 82,89 % | 48,29 % | 61,02 % | 0,8324 | 0,4135 |
| Arbre de Décision | 72,75 % | 81,28 % | 49,19 % | 61,29 % | 0,8176 | 0,4216 |
| **Random Forest (Champion)** | **73,95 %** | **78,88 %** | **50,60 %** | **61,65 %** | **0,8332** | **0,4332** |
| SVM (Noyau Linéaire) | 72,18 % | 80,48 % | 48,55 % | 60,56 % | 0,8303 | 0,4104 |
| Gradient Boosting | 72,46 % | 80,75 % | 48,87 % | 60,89 % | 0,8367 | 0,4156 |

### Visualisations clés

<p align="center">
  <img src="images/figure14_confusion_matrices.png" alt="Matrices de Confusion" width="700">
  <br><i>Figure 1 : Matrices de Confusion des modèles évalués sur le jeu de test isolé (20 %, n = 1 409)</i>
</p>

### Facteurs Influents (Feature Importance)

L'importance des variables extraite du modèle Random Forest montre que les facteurs critiques du désabonnement sont :
1. **Type de contrat (`Contract`, 32,2 %) :** Les abonnements au mois le mois sont fortement exposés au churn.
2. **Ancienneté (`tenure`, 14,5 %) :** Plus un client est installé chez l'opérateur, plus sa fidélité est élevée.
3. **Support & Sécurité (`TechSupport` 13,2 %, `OnlineSecurity` 11,3 %) :** L'absence d'assistance technique et de sécurité en ligne augmente le risque de départ.
4. **Charges (`MonthlyCharges` 11,1 %, `TotalCharges` 9,0 %) :** Les frais mensuels élevés incitent les utilisateurs à comparer la concurrence.

<p align="center">
  <img src="images/figure17_facteurs_determinants.png" alt="Importance des Variables Random Forest" width="700">
  <br><i>Figure 2 : Facteurs déterminants du Churn (Feature Importance du Random Forest)</i>
</p>

---

## 🖥️ Aperçu de l'Interface Web

Le projet propose une interface moderne et fluide, animée avec Vanilla CSS et JavaScript.

<p align="center">
  <img src="images/screenshot_prediction_individuelle.png" alt="Interface Individuelle" width="450">
  <img src="images/screenshot_prediction_groupe.png" alt="Interface Batch" width="450">
  <br><i>Figure 3 : Formulaire de simulation client (gauche) et interface d'analyse batch (droite)</i>
</p>

---

## 📁 Structure du Répertoire

* `project PFEdd/` : **Dossier de production principal** de l'application Flask (incluant l'onglet comparaison et l'optimisation des scripts).
* `project PFE/` : Version baseline/prototype de l'application.
* `images/` : Graphiques d'analyse de données (EDA) et de performance du modèle.
* `INSTRUCTIONS.md` : Guide d'installation et de lancement local pas-à-pas.
* `rapport_projetComplet.pdf` : Rapport académique complet du PFE.
* `Scripts_Parole_Churn_Telecom.pdf` : Notes et scripts de soutenance de projet.
* `QnA_Jury_Churn_Telecom.pdf` : Préparation aux questions-réponses du jury.

---

## 🛠️ Installation et Lancement

Pour lancer l'application de production (`project PFEdd`) sur votre machine :

### 1. Activer l'environnement et installer les dépendances
Ouvrez un terminal dans le dossier `project PFEdd` :
```bash
# Se déplacer dans le répertoire de production
cd "project PFEdd"

# Créer un environnement virtuel
python3 -m venv env

# Activer l'environnement
source env/bin/activate  # Sur Windows: env\Scripts\activate

# Installer les packages requis
pip install -r requirements.txt
```

### 2. Démarrer le serveur de développement Flask
```bash
python app.py
```
Accédez ensuite à l'adresse suivante dans votre navigateur web : **[http://127.0.0.1:5000](http://127.0.0.1:5000)**.

---

## 👥 Auteurs
* **Anas Haddou** - *Data Scientist & Développeur Lead*
* **Mohamed Amine Tayek** - *Data Scientist & Analyste*

*Projet de Fin d'Études réalisé dans le cadre du diplôme d'Ingénieur en Data Science.*
