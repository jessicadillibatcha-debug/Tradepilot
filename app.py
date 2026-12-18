
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)


# HOME PAGE
@app.route("/")
def home():
    return render_template("home.html")


# DASHBOARD
@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


# CURRENCY CONVERTER
@app.route("/currency")
def currency():
    return render_template("currency.html")


# TARIFF ESTIMATION
@app.route("/tariff")
def tariff():
    return render_template("tariff.html")


# INVOICE GENERATOR
@app.route("/invoice")
def invoice():
    return render_template("invoice.html")


# EXPORT DOCUMENTATION
@app.route("/documents")
def documents():
    return render_template("documents.html")


# AI EXPORT ASSISTANT
@app.route("/assistant")
def assistant():
    return render_template("assistant.html")


# CURRENCY CONVERSION API
@app.route("/convert")
def convert():
    amount = request.args.get("amount")
    from_currency = request.args.get("from")
    to_currency = request.args.get("to")

    try:
        response = requests.get(
            "https://api.frankfurter.app/latest",
            params={
                "amount": amount,
                "from": from_currency,
                "to": to_currency
            },
            timeout=15
        )

        response.raise_for_status()
        return jsonify(response.json())

    except Exception as error:
        return jsonify({"error": str(error)}), 500


if __name__ == "__main__":
    app.run(debug=True)
