#!/bin/bash
# Se placer dans le répertoire du projet
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo "=================================================="
echo " 📡 Lancement - Horizon Telecom Churn Prediction"
echo " 🌐 Accessible sur : http://127.0.0.1:5000"
echo "=================================================="

# Exécution avec le Python du venv
./venv/bin/python app.py
