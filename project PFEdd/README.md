# 📡 Telecom Customer Churn Prediction - Horizon Telecom

![Horizon Telecom](static/horizon_logo.png)

## 📝 Présentation du Projet
Ce projet vise à développer une solution intelligente et industrielle pour la prédiction de la perte de clients (Churn) pour **Horizon Telecom**. En utilisant des algorithmes d'apprentissage automatique, l'application identifie les clients susceptibles de résilier leur contrat, permettant ainsi à l'entreprise de prendre des mesures préventives ciblées.

## 🚀 Fonctionnalités Clés
- **Prédiction Individuelle :** Formulaire interactif pour tester un client spécifique.
- **Analyse par Lot (Batch) :** Importation de fichiers CSV/Excel pour traiter des centaines de clients simultanément.
- **Menu des Exemples :** Sidebar dynamique permettant de charger des profils réels du dataset pour démonstration.
- **Exportation des Résultats :** Téléchargement des prédictions au format CSV.
- **Documentation Intégrée :** Page détaillée expliquant le pipeline Data Science (EDA, SMOTEENN, Modélisation).

## 🛠️ Stack Technique
- **Backend :** Flask (Python 3.14)
- **Machine Learning :** Scikit-Learn (Random Forest, SMOTEENN)
- **Frontend :** HTML5, CSS3 (Flexbox/Animations), JavaScript (Vanilla)
- **Data :** Pandas, NumPy, Pickle

## 📋 Installation et Lancement

1. **Cloner le projet :**
   ```bash
   git clone <url-du-repo>
   cd "Telecom-Churn-Analytics"
   ```

2. **Activer l'environnement virtuel :**
   ```bash
   source venv/bin/activate
   ```

3. **Installer les dépendances :**
   ```bash
   pip install -r requirements.txt
   ```

4. **Lancer le serveur :**
   ```bash
   python app.py
   ```
   L'application sera accessible sur `http://127.0.0.1:5000`.

## 🧠 Pipeline de Données (Sans Fuite de Données)
Le projet suit une méthodologie rigoureuse garantissant **zéro fuite de données (data leakage)** :
1. **Analyse Exploratoire (EDA) :** Visualisation des corrélations et du déséquilibre des classes (73,5 % fidèles / 26,5 % churn sur 7 043 clients).
2. **Nettoyage & Séparation préalable (`train_test_split`) :** Découpage stratifié **80 % entraînement (5 634) / 20 % test isolé (1 409)** *avant* toute transformation.
3. **Prétraitement & Sélection (Train uniquement) :** `LabelEncoder`, `SelectKBest` (10 variables) et `StandardScaler` ajustés (`fit`) exclusivement sur le train, puis appliqués (`transform`) au test.
4. **Équilibrage (Train uniquement) :** Application de **SMOTEENN** exclusivement sur le jeu d'entraînement ; le jeu de test isolé reste intact pour une évaluation réaliste.
5. **Modélisation & Évaluation :** Comparaison de modèles (Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, SVM) sur le jeu de test isolé de 20 % (1 409 clients réels) :
   - **Random Forest (sans SMOTEENN — baseline) :** Accuracy **79,5 %**, Recall Churn **49,2 %**, ROC-AUC **0,836**.
   - **Random Forest (avec SMOTEENN sur train uniquement — déployé) :** Recall Churn **78,9 %** (+29,7 pts), Accuracy **74,0 %**, F1-Score **61,7 %**, ROC-AUC **0,833** (confirmé en validation croisée 5-fold sans fuite : ROC-AUC **0,834 ± 0,012**).

## 👥 Auteurs
- **Anas Haddou**
- **Amine Tayek**

---
*Développé pour la Direction Data Science & Stratégie Client de Horizon Telecom.*
