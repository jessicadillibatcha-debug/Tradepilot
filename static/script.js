
// CURRENCY CONVERTER
async function convertCurrency() {
    const amount = document.getElementById("amount").value;
    const from = document.getElementById("fromCurrency").value;
    const to = document.getElementById("toCurrency").value;
    const result = document.getElementById("result");

    if (!amount || amount <= 0) {
        result.innerHTML = "Please enter a valid amount.";
        return;
    }

    result.innerHTML = "Converting...";

    try {
        const response = await fetch(
            `/convert?amount=${amount}&from=${from}&to=${to}`
        );
        const data = await response.json();

        if (!response.ok) throw new Error(data.error || "Conversion failed");

        const converted = data.rates[to];
        result.innerHTML = `${amount} ${from} = ${converted} ${to}`;
    } catch (error) {
        result.innerHTML = "Currency conversion failed. Try again.";
    }
}


// TARIFF ESTIMATION
function calculateTariff() {
    const value = parseFloat(document.getElementById("productValue").value);
    const rate = parseFloat(document.getElementById("tariffRate").value);
    const result = document.getElementById("tariffResult");

    if (isNaN(value) || isNaN(rate) || value < 0 || rate < 0) {
        result.innerHTML = "Please enter valid values.";
        return;
    }

    const tariff = value * rate / 100;
    const total = value + tariff;

    result.innerHTML = `
        Tariff Amount: ${tariff.toFixed(2)}<br>
        Total Amount: ${total.toFixed(2)}
    `;
}


// INVOICE GENERATION
function generateInvoice() {
    const seller = document.getElementById("seller").value;
    const buyer = document.getElementById("buyer").value;
    const invoiceNumber = document.getElementById("invoiceNumber").value;
    const item = document.getElementById("itemName").value;
    const quantity = parseFloat(document.getElementById("quantity").value);
    const price = parseFloat(document.getElementById("unitPrice").value);
    const result = document.getElementById("invoiceResult");

    if (!seller || !buyer || !invoiceNumber || !item ||
        isNaN(quantity) || isNaN(price) || quantity <= 0 || price < 0) {
        result.innerHTML = "Please fill all invoice details correctly.";
        return;
    }

    const total = quantity * price;

    result.innerHTML = `
        <h3>Commercial Invoice</h3>
        Exporter: ${seller}<br>
        Buyer: ${buyer}<br>
        Invoice Number: ${invoiceNumber}<br>
        Product: ${item}<br>
        Quantity: ${quantity}<br>
        Unit Price: ${price.toFixed(2)}<br>
        <strong>Total: ${total.toFixed(2)}</strong><br><br>
        <button onclick="window.print()">Print Invoice</button>
    `;
}


// EXPORT DOCUMENTATION
function generateDocuments() {
    const product = document.getElementById("docProduct").value;
    const destination = document.getElementById("destination").value;
    const shipping = document.getElementById("shippingMode").value;
    const result = document.getElementById("documentResult");

    if (!product || !destination || !shipping) {
        result.innerHTML = "Please fill all details.";
        return;
    }

    const documents = [
        "Commercial Invoice",
        "Packing List",
        "Shipping Bill / Export Declaration",
        "Certificate of Origin",
        shipping === "Air" ? "Airway Bill" : "Bill of Lading"
    ];

    result.innerHTML = `
        <h3>Export Document Checklist</h3>
        Product: ${product}<br>
        Destination: ${destination}<br>
        Shipping: ${shipping}<br><br>
        ${documents.map(doc =>
            `<label><input type="checkbox"> ${doc}</label><br>`
        ).join("")}
        <br><small>Illustrative checklist. Verify actual requirements.</small>
    `;
}


// AI EXPORT ASSISTANT - BASIC NLP PROTOTYPE
function askAssistant() {
    const question = document.getElementById("userQuestion").value
        .toLowerCase().trim();
    const result = document.getElementById("assistantResult");

    if (!question) {
        result.innerHTML = "Please enter your question.";
        return;
    }

    let answer = "";

    if (question.includes("document") || question.includes("paper")) {
        answer = "Common export documents include Commercial Invoice, Packing List, Shipping Bill, Certificate of Origin and transport documents. Requirements depend on the product and destination.";
    }
    else if (question.includes("invoice")) {
        answer = "A commercial invoice contains exporter details, buyer details, invoice number, product description, quantity, unit price and total value.";
    }
    else if (question.includes("tariff") || question.includes("tax") || question.includes("duty")) {
        answer = "Tariff is a tax imposed on imported goods. The rate depends on the product's HS code, destination country and applicable trade rules.";
    }
    else if (question.includes("currency") || question.includes("convert")) {
        answer = "TradePilot's Currency Converter helps convert an amount from one currency to another using exchange-rate data.";
    }
    else if (question.includes("export process") || question.includes("how to export")) {
        answer = "A basic export process includes finding a buyer, confirming product requirements, preparing documents, arranging shipment and completing customs procedures.";
    }
    else if (question.includes("export")) {
        answer = "Export means selling goods or services from one country to another. TradePilot helps with currency conversion, tariff estimation, invoices and documentation.";
    }
    else {
        answer = "Sorry, I couldn't understand your question. Try asking about export documents, invoices, tariffs, currency conversion or the export process.";
    }

    result.innerHTML = `<strong>Answer:</strong><br>${answer}`;
}
