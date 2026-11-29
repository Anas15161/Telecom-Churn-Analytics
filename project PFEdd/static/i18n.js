// Internationalization (i18n) Engine for Horizon Telecom Churn Prediction
const translations = {
  fr: {
    // Navigation & General
    nav_model_comp: "Comparatif Modèles",
    nav_methodology: "Méthodologie",
    nav_presentation: "Présentation du Projet",
    nav_back_app: "Retour à l'App",
    nav_tech_details: "Détails Techniques",
    footer_text: "© 2024 Horizon Telecom - Direction Data Science & IA",

    // Home - Sidebar
    sidebar_title: "Exemples du Dataset",
    sidebar_subtitle: "Cliquez pour tester un client type",
    customer_prefix: "Client #",
    months_suffix: "mois",

    // Home - Main Header
    main_title: "Prédiction de Résiliation Client",
    btn_single: "Analyse Individuelle",
    btn_batch: "Analyse par Lot (Batch)",

    // Form Labels
    lbl_senior: "Senior Citizen (Retraité) :",
    lbl_dependents: "Personnes à charge :",
    lbl_tenure: "Ancienneté (mois) :",
    lbl_security: "Sécurité en ligne :",
    lbl_backup: "Sauvegarde en ligne :",
    lbl_device: "Protection de l'appareil :",
    lbl_support: "Support technique :",
    lbl_contract: "Type de Contrat :",
    lbl_monthly: "Charges mensuelles (DH) :",
    lbl_total: "Charges totales (DH) :",
    opt_no: "Non",
    opt_yes: "Oui",
    opt_no_internet: "Pas d'internet",
    opt_month: "Mensuel (Month-to-month)",
    opt_one_year: "Un an (One year)",
    opt_two_year: "Deux ans (Two year)",
    btn_predict: "Calculer la Prédiction",

    // Single Prediction Result
    res_churn_title: "Client à Fort Risque de Churn",
    res_loyal_title: "Client Susceptible de Rester Fidèle",
    gauge_churn_risk: "Risque Churn",
    lbl_loyal_prob: "Probabilité Fidélité :",
    lbl_churn_prob: "Probabilité Churn :",
    rec_title: "Action Métier Recommandée :",
    risk_level_prefix: "Niveau de Risque : ",

    // Batch CSV Upload
    upload_drag: "Cliquez ou glissez un fichier CSV ici",
    upload_none: "Aucun fichier sélectionné",
    btn_run_batch: "Lancer l'Analyse Batch",

    // Batch KPIs
    kpi_analyzed: "Clients Analysés",
    kpi_churn_risk: "Clients en Risque Churn",
    kpi_loyal: "Clients Fidèles",
    kpi_mrr_risk: "Revenu Mensuel à Risque",

    // Batch Charts & Table
    chart_global_title: "Répartition Globale du Churn",
    chart_contract_title: "Churn par Type de Contrat",
    chart_loyal_label: "Clients Fidèles",
    chart_churn_label: "Clients en Churn",
    contract_m: "Mensuel",
    contract_1y: "1 An",
    contract_2y: "2 Ans",
    table_results_title: "Détail des Prédictions Individuelles",
    btn_download_csv: "Télécharger CSV avec Prédictions",
    badge_churn: "Churn",
    badge_loyal: "Fidèle",

    // Comparaison Page
    comp_title: "Analyse Comparative des Modèles",
    comp_subtitle: "Évaluation empirique des algorithmes de Machine Learning pour la prédiction du Churn",
    benchmark_title: "Benchmark des Performances Algorithmiques",
    benchmark_desc: "Comparaison des modèles entraînés après équilibrage par <strong>SMOTEENN sur le jeu d'entraînement uniquement</strong> et évalués <strong>sans fuite de données sur un jeu de test isolé (20 %, n = 1 409)</strong>. Pour la rétention client, le <strong>Recall Churn</strong> (capacité à détecter les clients sur le départ) et le <strong>ROC-AUC</strong> sont les critères clés.",
    kpi_champion: "Champion :",
    kpi_recall: "Recall Churn :",
    kpi_roc: "ROC-AUC :",
    kpi_f1: "F1-Score :",

    tag_baseline: "Modèle Linéaire",
    tag_tree: "Arbre de Décision",
    tag_champion: "🏆 NOTRE CHOIX FINAL",
    tag_deep: "Deep Learning",

    model_lr_title: "Régression Logistique",
    model_lr_desc: "Utilisée comme <strong>Baseline</strong>. C'est le point de départ idéal pour comprendre la relation linéaire entre les variables et le churn.",
    model_dt_title: "Arbres de Décision",
    model_dt_desc: "Un modèle qui segmente les données en suivant des règles logiques (Si... Alors...). Très utile pour la visualisation.",
    model_rf_title: "Random Forest (Forêt d'Arbres Décisionnels)",
    model_rf_desc: "Une collection d'arbres de décision qui votent pour la meilleure prédiction (Ensemble Learning). C'est l'algorithme que nous avons déployé.",
    model_nn_title: "Réseaux de Neurones",
    model_nn_desc: "Inspirés du cerveau humain, ils sont capables d'apprendre des motifs extrêmement abstraits.",

    h_pros: "Avantages",
    h_cons: "Inconvénients",
    choice_why_title: "Pourquoi le Random Forest pour Horizon Telecom ?",
    choice_why_desc: "Nous avons choisi le <strong>Random Forest</strong> car il offre le meilleur équilibre sur le jeu de test isolé (20 %, sans fuite de données) entre <strong>Accuracy (74.0%, vs 79.5% sans rééchantillonnage)</strong>, <strong>Recall Churn (78.9%, contre 49.2% sans SMOTEENN)</strong>, <strong>ROC-AUC (0.83)</strong> et <strong>interprétabilité métier</strong>. Le Random Forest permet d'extraire l'importance des variables de manière fiable tout en restant robuste.",

    // Bullets for comparison
    lr_pro_1: "Simple et rapide à entraîner.",
    lr_pro_2: "Interprétation directe des coefficients.",
    lr_con_1: "Échoue à capturer les relations non-linéaires complexes.",
    lr_con_2: "Sensible aux valeurs aberrantes (outliers).",

    dt_pro_1: "Facile à expliquer visuellement.",
    dt_pro_2: "Gère nativement les variables catégorielles.",
    dt_con_1: "Tendance élevée au <strong>surapprentissage</strong> (overfitting).",
    dt_con_2: "Instable : une petite modification des données change tout l'arbre.",

    rf_pro_1: "<strong>Meilleure accuracy (74.0%)</strong> post-SMOTEENN et Recall Churn élevé (<strong>78.9%</strong>, ROC-AUC <strong>0.83</strong>) sur test isolé.",
    rf_pro_2: "Réduit drastiquement l'overfitting grâce au bagging.",
    rf_pro_3: "Permet d'extraire la Feature Importance (variables décisives).",
    rf_con_1: "Plus complexe et lourd en mémoire (modèle .pkl).",
    rf_con_2: "L'interprétation visuelle individuelle nécessite des outils spécifiques.",

    nn_pro_1: "Puissance inégalée sur d'énormes volumes de données.",
    nn_pro_2: "Adapté pour les données non structurées (images, son, texte).",
    nn_con_1: "\"Boîte noire\" : très difficile d'expliquer pourquoi un client part.",
    nn_con_2: "Nécessite beaucoup plus de données et de puissance de calcul.",

    // Details / Methodology Page
    details_title: "Détails du Projet - Telecom Churn Prediction",
    nav_intro: "Introduction",
    nav_data: "Analyse des Données",
    nav_prep: "Prétraitement",
    nav_balance: "Équilibrage (SMOTE)",
    nav_models: "Modélisation",
    nav_results: "Résultats Finaux",

    phase_1: "Phase 1",
    phase_2: "Phase 2",
    phase_3: "Phase 3",
    phase_4: "Phase 4",
    phase_5: "Phase 5",
    phase_6: "Phase 6",

    intro_title: "Introduction du Projet",
    intro_desc: "Ce projet vise à prédire le taux de désabonnement (Churn) des clients de Horizon Telecom en utilisant des techniques avancées d'apprentissage automatique. L'objectif est d'identifier les profils à risque pour permettre des actions de fidélisation proactives.",
    kpi_lines: "Lignes de données",
    kpi_vars: "Variables initiales",
    kpi_main_algo: "Algorithme Principal",

    data_title: "Exploration & Nettoyage",
    data_desc_1: "Analyse approfondie de la structure des données et traitement des valeurs manquantes. La colonne <code>TotalCharges</code> a été convertie en format numérique et les espaces vides ont été gérés.",
    data_desc_2: "Nous avons observé un déséquilibre des classes : environ 26% de Churn contre 74% de clients fidèles.",

    prep_title: "Prétraitement & Pipeline (Sans Fuite de Données)",
    prep_desc_1: "Séparation préalable <code>train_test_split</code> (80 % / 20 % stratifié) <strong>avant</strong> tout prétraitement. <code>LabelEncoder</code>, <code>SelectKBest</code> et <code>StandardScaler</code> sont ajustés (<code>fit</code>) uniquement sur le jeu d'entraînement, puis appliqués (<code>transform</code>) au jeu de test isolé.",
    prep_desc_2: "Les 10 caractéristiques les plus pertinentes ont été sélectionnées via <code>SelectKBest</code> sur le jeu d'entraînement uniquement.",

    balance_title: "Équilibrage avec SMOTEENN (Train uniquement)",
    balance_desc: "Pour corriger le déséquilibre des classes sans fuite de données, SMOTEENN est appliqué exclusivement sur le jeu d'entraînement (X_train, y_train). Le jeu de test isolé (20 %, 1 409 clients) reste intact afin de garantir une évaluation réaliste, faisant passer le rappel (Recall) Churn de 49.2% à 78.9%.",

    models_title: "Comparaison des Modèles",
    models_desc: "Plusieurs algorithmes ont été testés et optimisés via <code>RandomizedSearchCV</code> :",
    model_li_1: "<strong>Logistic Regression :</strong> Modèle de base (Baseline).",
    model_li_2: "<strong>Decision Tree :</strong> Bonne interprétabilité mais tendance au surapprentissage.",
    model_li_3: "<strong>Random Forest :</strong> Meilleur compromis entre précision et généralisation.",
    model_li_4: "<strong>Gradient Boosting :</strong> Hautes performances mais plus lent à entraîner.",

    results_title: "Résultats & Conclusion",
    results_desc_1: "Évalué sans fuite de données sur un jeu de test isolé (20 %, 1 409 clients), le modèle Random Forest atteint un rappel Churn de 78.9% (contre 49.2% sans SMOTEENN) et un ROC-AUC de 0.83.",
    results_desc_2: "Le modèle est sauvegardé sous format <code>.pkl</code> pour une utilisation en temps réel dans cette application Flask."
  },
  en: {
    // Navigation & General
    nav_model_comp: "Model Comparison",
    nav_methodology: "Methodology",
    nav_presentation: "Project Showcase",
    nav_back_app: "Back to App",
    nav_tech_details: "Technical Details",
    footer_text: "© 2024 Horizon Telecom - Data Science & AI Division",

    // Home - Sidebar
    sidebar_title: "Dataset Examples",
    sidebar_subtitle: "Click to test a sample customer",
    customer_prefix: "Customer #",
    months_suffix: "months",

    // Home - Main Header
    main_title: "Customer Churn Prediction",
    btn_single: "Individual Analysis",
    btn_batch: "Batch Analysis (CSV)",

    // Form Labels
    lbl_senior: "Senior Citizen :",
    lbl_dependents: "Dependents :",
    lbl_tenure: "Tenure (months) :",
    lbl_security: "Online Security :",
    lbl_backup: "Online Backup :",
    lbl_device: "Device Protection :",
    lbl_support: "Tech Support :",
    lbl_contract: "Contract Type :",
    lbl_monthly: "Monthly Charges (MAD) :",
    lbl_total: "Total Charges (MAD) :",
    opt_no: "No",
    opt_yes: "Yes",
    opt_no_internet: "No internet service",
    opt_month: "Month-to-month",
    opt_one_year: "One year",
    opt_two_year: "Two year",
    btn_predict: "Run Prediction",

    // Single Prediction Result
    res_churn_title: "Customer at High Churn Risk",
    res_loyal_title: "Customer Likely to Remain Loyal",
    gauge_churn_risk: "Churn Risk",
    lbl_loyal_prob: "Loyalty Probability:",
    lbl_churn_prob: "Churn Probability:",
    rec_title: "Recommended Business Action:",
    risk_level_prefix: "Risk Level: ",

    // Batch CSV Upload
    upload_drag: "Click or drag a CSV file here",
    upload_none: "No file selected",
    btn_run_batch: "Run Batch Analysis",

    // Batch KPIs
    kpi_analyzed: "Analyzed Customers",
    kpi_churn_risk: "Customers at Churn Risk",
    kpi_loyal: "Loyal Customers",
    kpi_mrr_risk: "Monthly Revenue at Risk",

    // Batch Charts & Table
    chart_global_title: "Overall Churn Distribution",
    chart_contract_title: "Churn by Contract Type",
    chart_loyal_label: "Loyal Customers",
    chart_churn_label: "Churn Customers",
    contract_m: "Monthly",
    contract_1y: "1 Year",
    contract_2y: "2 Years",
    table_results_title: "Detailed Individual Predictions",
    btn_download_csv: "Download CSV with Predictions",
    badge_churn: "Churn",
    badge_loyal: "Loyal",

    // Comparaison Page
    comp_title: "Comparative Model Analysis",
    comp_subtitle: "Empirical evaluation of Machine Learning algorithms for customer churn prediction",
    benchmark_title: "Algorithmic Performance Benchmark",
    benchmark_desc: "Comparison of models trained with <strong>SMOTEENN on the training set only</strong> and evaluated <strong>without data leakage on an isolated test set (20%, n = 1,409)</strong>. For customer retention, <strong>Churn Recall</strong> (detecting departing customers) and <strong>ROC-AUC</strong> are the key criteria.",
    kpi_champion: "Champion:",
    kpi_recall: "Churn Recall:",
    kpi_roc: "ROC-AUC:",
    kpi_f1: "F1-Score:",

    tag_baseline: "Linear Model",
    tag_tree: "Decision Tree",
    tag_champion: "🏆 OUR FINAL CHOICE",
    tag_deep: "Deep Learning",

    model_lr_title: "Logistic Regression",
    model_lr_desc: "Used as the <strong>Baseline</strong>. This is the ideal starting point to understand linear relationships between features and churn.",
    model_dt_title: "Decision Trees",
    model_dt_desc: "A model that splits data following logical rules (If... Then...). Very intuitive for visual explanation.",
    model_rf_title: "Random Forest (Decision Tree Ensemble)",
    model_rf_desc: "A collection of decision trees voting for the best prediction (Ensemble Learning). This is the algorithm we deployed.",
    model_nn_title: "Neural Networks",
    model_nn_desc: "Inspired by the human brain, capable of learning complex non-linear patterns.",

    h_pros: "Advantages",
    h_cons: "Disadvantages",
    choice_why_title: "Why Random Forest for Horizon Telecom?",
    choice_why_desc: "We selected <strong>Random Forest</strong> because it achieves the best trade-off on the isolated 20% test set (zero data leakage) between <strong>Accuracy (74.0%, vs 79.5% baseline)</strong>, <strong>Churn Recall (78.9%, up from 49.2% without SMOTEENN)</strong>, <strong>ROC-AUC (0.83)</strong>, and <strong>business explainability</strong>. Random Forest reliably extracts feature importances while remaining resilient to noise.",

    // Bullets for comparison
    lr_pro_1: "Simple and quick to train.",
    lr_pro_2: "Direct interpretation of coefficients.",
    lr_con_1: "Fails to capture complex non-linear relationships.",
    lr_con_2: "Sensitive to outliers.",

    dt_pro_1: "Easy to visualize and interpret.",
    dt_pro_2: "Handles categorical features naturally.",
    dt_con_1: "High tendency to <strong>overfit</strong>.",
    dt_con_2: "Sensitive to slight dataset modifications.",

    rf_pro_1: "<strong>Highest post-SMOTEENN accuracy (74.0%)</strong> with strong Churn Recall (<strong>78.9%</strong>, ROC-AUC <strong>0.83</strong>) on isolated test data.",
    rf_pro_2: "Drastically reduces overfitting via bagging.",
    rf_pro_3: "Extracts feature importance (key churn drivers).",
    rf_con_1: "More complex and heavier in memory (.pkl model).",
    rf_con_2: "Individual visual interpretation requires specific tools.",

    nn_pro_1: "Unmatched power on massive datasets.",
    nn_pro_2: "Suitable for unstructured data (images, audio, text).",
    nn_con_1: "\"Black box\": difficult to explain why a customer churns.",
    nn_con_2: "Requires significantly more data and compute power.",

    // Details / Methodology Page
    details_title: "Project Details - Telecom Churn Prediction",
    nav_intro: "Introduction",
    nav_data: "Data Exploration",
    nav_prep: "Preprocessing",
    nav_balance: "Balancing (SMOTE)",
    nav_models: "Modeling",
    nav_results: "Final Results",

    phase_1: "Phase 1",
    phase_2: "Phase 2",
    phase_3: "Phase 3",
    phase_4: "Phase 4",
    phase_5: "Phase 5",
    phase_6: "Phase 6",

    intro_title: "Project Introduction",
    intro_desc: "This project aims to predict customer churn for Horizon Telecom using advanced Machine Learning techniques. The goal is to proactively detect at-risk customers to trigger effective retention campaigns.",
    kpi_lines: "Dataset Rows",
    kpi_vars: "Initial Features",
    kpi_main_algo: "Primary Algorithm",

    data_title: "Exploration & Cleaning",
    data_desc_1: "In-depth analysis of data structure and missing values handling. The <code>TotalCharges</code> column was converted to numerical format and empty string artifacts were imputed.",
    data_desc_2: "We identified significant class imbalance: approximately 26% Churn versus 74% Loyal customers.",

    prep_title: "Preprocessing & Pipeline (Zero Data Leakage)",
    prep_desc_1: "Performed stratified <code>train_test_split</code> (80% / 20%) <strong>before</strong> any preprocessing. <code>LabelEncoder</code>, <code>SelectKBest</code>, and <code>StandardScaler</code> are fitted on the training set only, then applied to the isolated test set.",
    prep_desc_2: "The 10 most influential features were selected using <code>SelectKBest</code> on the training set only.",

    balance_title: "Balancing with SMOTEENN (Train Only)",
    balance_desc: "To resolve class imbalance without data leakage, SMOTEENN is applied exclusively to the training split (X_train, y_train). The isolated 20% test set (1,409 customers) remains untouched for realistic evaluation, boosting Churn Recall from 49.2% to 78.9%.",

    models_title: "Model Comparison",
    models_desc: "Multiple algorithms were benchmarked and fine-tuned using <code>RandomizedSearchCV</code>:",
    model_li_1: "<strong>Logistic Regression :</strong> Baseline model.",
    model_li_2: "<strong>Decision Tree :</strong> High interpretability but prone to overfitting.",
    model_li_3: "<strong>Random Forest :</strong> Best trade-off between accuracy and generalization.",
    model_li_4: "<strong>Gradient Boosting :</strong> High accuracy but slower training.",

    results_title: "Results & Conclusion",
    results_desc_1: "Evaluated without data leakage on an isolated 20% test set (1,409 real customers), Random Forest achieves 78.9% Churn Recall (up from 49.2% without SMOTEENN) and 0.83 ROC-AUC.",
    results_desc_2: "The production model is serialized as a <code>.pkl</code> artifact for real-time inference in this Flask web application."
  }
};

// Main function to switch language
function setLanguage(lang) {
  if (!translations[lang]) lang = 'fr';
  localStorage.setItem('preferred_lang', lang);
  document.cookie = `lang=${lang};path=/;max-age=31536000`;
  document.documentElement.lang = lang;

  // Update switcher buttons UI
  document.querySelectorAll('.lang-btn').forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Translate all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      // Check if it should preserve HTML or text
      if (el.getAttribute('data-i18n-html') === 'true' || translations[lang][key].includes('<')) {
        el.innerHTML = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Translate titles
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (translations[lang][key]) {
      el.title = translations[lang][key];
    }
  });

  // Translate dynamic recommendations and risk badge if present
  const recEl = document.getElementById('recText');
  if (recEl) {
    const recText = recEl.getAttribute(`data-${lang}`);
    if (recText) recEl.textContent = recText;
  }

  const riskBadge = document.getElementById('riskBadge');
  if (riskBadge) {
    const riskText = riskBadge.getAttribute(`data-${lang}`);
    if (riskText) riskBadge.textContent = riskText;
  }

  // Update sidebar customer list suffix if present
  document.querySelectorAll('.ex-details').forEach(el => {
    const raw = el.textContent;
    if (lang === 'en') {
      el.textContent = raw.replace(' mois', ' months');
    } else {
      el.textContent = raw.replace(' months', ' mois');
    }
  });

  document.querySelectorAll('.ex-label').forEach(el => {
    const raw = el.textContent;
    if (lang === 'en') {
      el.textContent = raw.replace('Client #', 'Customer #');
    } else {
      el.textContent = raw.replace('Customer #', 'Client #');
    }
  });

  // Dispatch custom event for charts or other components to update
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

// Auto-run on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('preferred_lang') || 'fr';
  setLanguage(savedLang);
});
