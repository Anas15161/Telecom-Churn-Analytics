import warnings
import pandas as pd
from flask import Flask, render_template, request, send_file
import pickle
from sklearn.preprocessing import LabelEncoder, StandardScaler
import os

warnings.filterwarnings("ignore")

app = Flask(__name__)

def preprocess_new_data(df, label_encoders, scaler):
    # Normalize common boolean/binary columns to string classes expected by label_encoders ('No'/'Yes')
    binary_map = {0: 'No', 1: 'Yes', '0': 'No', '1': 'Yes', '0.0': 'No', '1.0': 'Yes'}
    for col in ['SeniorCitizen', 'Dependents']:
        if col in df.columns:
            df[col] = df[col].replace(binary_map)

    for col, le in label_encoders.items():
        if col in df.columns:
            df[col] = le.transform(df[col].astype(str))
    
    # Scale only the columns the scaler was trained on
    if hasattr(scaler, 'feature_names_in_') and len(scaler.feature_names_in_) == 10:
        df[scaler.feature_names_in_] = scaler.transform(df[scaler.feature_names_in_])
    else:
        numeric_cols = ['tenure', 'MonthlyCharges', 'TotalCharges']
        df[numeric_cols] = scaler.transform(df[numeric_cols])
    
    # Ensure columns are in the exact order the model expects
    expected_cols = ['SeniorCitizen', 'Dependents', 'tenure', 'OnlineSecurity', 'OnlineBackup', 
                     'DeviceProtection', 'TechSupport', 'Contract', 'MonthlyCharges', 'TotalCharges']
    return df[expected_cols]

with open('models/label_encoders_and_scaler.pkl', 'rb') as f:
    label_encoders, scaler = pickle.load(f)
model = pickle.load(open('models/random_forest_model.pkl', 'rb'))

@app.route('/')
def home():
    try:
        df_examples = pd.read_csv('data/data-predect.csv').head(15)
        examples = df_examples.to_dict(orient='records')
    except Exception as e:
        print(f"Error loading examples: {e}")
        examples = []
    return render_template('home.html', examples=examples)

@app.route('/details')
def details():
    return render_template('details.html')

@app.route('/comparaison')
def comparaison():
    return render_template('comparaison.html')

@app.route('/presentation')
def presentation():
    return render_template('presentation.html')

@app.route('/predict', methods=['POST'])
def predict():
    global model
    try:
        df_examples = pd.read_csv('data/data-predect.csv').head(15)
        examples = df_examples.to_dict(orient='records')
    except:
        examples = []

    if 'file_csv' in request.files and request.files['file_csv'].filename != '':
        try:
            file_csv = pd.read_csv(request.files['file_csv'])
            if len(file_csv) > 200:
                file_csv = file_csv.head(200)
            colonnes_a_garder = ['SeniorCitizen', 'Dependents', 'tenure', 'OnlineSecurity', 'OnlineBackup', 'DeviceProtection', 'TechSupport', 'Contract', 'MonthlyCharges', 'TotalCharges']
            file_csv = file_csv[colonnes_a_garder]
            df = file_csv.copy()
            cust_transformed = preprocess_new_data(file_csv, label_encoders, scaler)
            predictions = model.predict(cust_transformed)
            probas = model.predict_proba(cust_transformed)

            df['Churn Probability'] = [f"{round(p[1]*100, 1)}%" for p in probas]
            df['Churn Prediction'] = ['Not Churn' if pred == 0 else 'Churn' for pred in predictions]
            df.to_csv('predicted_data.csv', index=False)

            total_clients = int(len(df))
            churn_count = int((predictions == 1).sum())
            loyal_count = int(total_clients - churn_count)
            churn_rate = round((churn_count / total_clients) * 100, 1) if total_clients > 0 else 0.0
            loyal_rate = round(100.0 - churn_rate, 1)
            mrr_at_risk = round(float(df.loc[df['Churn Prediction'] == 'Churn', 'MonthlyCharges'].sum()), 2)
            total_mrr = round(float(df['MonthlyCharges'].sum()), 2)

            contract_types = ['Month-to-month', 'One year', 'Two year']
            churn_by_contract = [int(((df['Contract'] == c) & (df['Churn Prediction'] == 'Churn')).sum()) for c in contract_types]
            loyal_by_contract = [int(((df['Contract'] == c) & (df['Churn Prediction'] == 'Not Churn')).sum()) for c in contract_types]

            batch_stats = {
                'total': total_clients,
                'churn_count': churn_count,
                'loyal_count': loyal_count,
                'churn_rate': churn_rate,
                'loyal_rate': loyal_rate,
                'mrr_at_risk': f"{mrr_at_risk:,.2f} DH",
                'mrr_at_risk_en': f"{mrr_at_risk:,.2f} MAD",
                'total_mrr': f"{total_mrr:,.2f} DH",
                'contract_labels_fr': ['Mensuel', '1 An', '2 Ans'],
                'contract_labels_en': ['Monthly', '1 Year', '2 Years'],
                'contract_labels': ['Mensuel', '1 An', '2 Ans'],
                'churn_by_contract': churn_by_contract,
                'loyal_by_contract': loyal_by_contract
            }

            table_html = df.to_html(classes='table table-bordered table-hover', index=False)
            return render_template('home.html', table=table_html, examples=examples, download_available=True, batch_stats=batch_stats, active_tab='batch')
        except Exception as e:
            table_html = f"<h1><em style='color:red'>Error:</em> {str(e)}</h1>"
            return render_template('home.html', table=table_html, examples=examples, active_tab='batch')
    else:
        try:
            contract = request.form['contract']
            onlinesecurity = request.form['onlinesecurity']
            techsupport = request.form['techsupport']
            onlinebackup = request.form['onlinebackup']
            tenure = float(request.form['tenure'])
            monthlycharges = float(request.form['monthlycharges'])
            totalcharges = float(request.form['totalcharges'])
            seniorcitizen = request.form['SeniorCitizen']
            dependents = request.form['Dependents']
            deviceprotection = request.form['DeviceProtection']
            cust = {
                'SeniorCitizen': [seniorcitizen],
                'Dependents': [dependents],
                'tenure': [tenure],
                'OnlineSecurity': [onlinesecurity],
                'OnlineBackup': [onlinebackup],
                'DeviceProtection': [deviceprotection],
                'TechSupport': [techsupport],
                'Contract': [contract],
                'MonthlyCharges': [monthlycharges],
                'TotalCharges': [totalcharges]
            }
            input_data = pd.DataFrame(cust)
            cust_transformed = preprocess_new_data(input_data, label_encoders, scaler)
            prediction = int(model.predict(cust_transformed)[0])
            probas = model.predict_proba(cust_transformed)[0]
            churn_proba = round(float(probas[1]) * 100, 1)
            loyal_proba = round(float(probas[0]) * 100, 1)

            if churn_proba >= 65:
                risk_level_fr = "Élevé"
                risk_level_en = "High"
                risk_color = "#e30613"
                rec_fr = "Risque critique de désabonnement. Proposer immédiatement une offre de fidélisation ciblée (remise sur contrat annuel ou service technique inclus)."
                rec_en = "Critical churn risk. Immediately offer a targeted retention proposal (annual contract discount or included technical support)."
            elif churn_proba >= 35:
                risk_level_fr = "Modéré"
                risk_level_en = "Moderate"
                risk_color = "#f39c12"
                rec_fr = "Risque modéré. Recommander un suivi régulier et promouvoir des services de sécurité ou de sauvegarde pour renforcer l'adhésion."
                rec_en = "Moderate risk. Recommend regular check-ins and promote security or backup services to improve retention."
            else:
                risk_level_fr = "Faible"
                risk_level_en = "Low"
                risk_color = "#27ae60"
                rec_fr = "Client fidèle et satisfait. Opportunité favorable pour proposer des options supérieures (upselling)."
                rec_en = "Loyal and satisfied customer. Favorable opportunity to offer service upgrades (upselling)."

            result_data = {
                'prediction': prediction,
                'churn_proba': churn_proba,
                'loyal_proba': loyal_proba,
                'risk_level': risk_level_fr,
                'risk_level_fr': risk_level_fr,
                'risk_level_en': risk_level_en,
                'risk_color': risk_color,
                'recommendation': rec_fr,
                'recommendation_fr': rec_fr,
                'recommendation_en': rec_en
            }
        except Exception as e: 
            prediction = f"<h1><em style='color:red'>Error:</em> {str(e)}</h1>"
            result_data = {'prediction': prediction, 'error': str(e)}

        return render_template('home.html', prediction=prediction, result_data=result_data, examples=examples, active_tab='single')

@app.route('/download')
def download():
    path = "predicted_data.csv"
    if os.path.exists(path):
        return send_file(path, as_attachment=True)
    return "File not found", 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
