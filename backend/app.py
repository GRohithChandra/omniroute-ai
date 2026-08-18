import os
import re
import json
import uuid
import datetime
from typing import Dict, Any
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Load local environment variables
load_dotenv()

from mock_responses import get_mock_response

app = Flask(__name__)

# Configure CORS
cors_origins_env = os.getenv("CORS_ORIGINS", "*")
origins = [orig.strip() for orig in cors_origins_env.split(",") if orig.strip()]
CORS(app, resources={r"/api/*": {"origins": origins if origins else "*"}})

# E-Commerce Domain Constants
ALLOWED_LANGUAGES = {"English", "Hindi", "Spanish", "Unsupported"}
ALLOWED_CATEGORIES = {
    "Payments & Refunds",
    "Shipping & Delivery",
    "Returns & Defective Goods",
    "Account Security & Fraud",
    "Shopping & Product Inquiry"
}
ALLOWED_PRIORITIES = {"Critical", "High", "Medium", "Low"}

ROUTING_MAP = {
    "Payments & Refunds": "Payments & Refunds Desk",
    "Shipping & Delivery": "Logistics & Delivery Cell",
    "Returns & Defective Goods": "Returns & Quality Assurance",
    "Account Security & Fraud": "Trust, Safety & Security",
    "Shopping & Product Inquiry": "Customer Care & Shopping Assist",
}
MANUAL_REVIEW_DEPT = "Escalation Cell & Manual Review"

# E-Commerce Battle-Tested Gemini Prompt with Priority Reasoning & SLA Estimation
GEMINI_PROMPT_TEMPLATE = """You are an expert E-Commerce Customer Complaint Triage Engine.
Your job is to analyze a customer complaint, translate it to English, classify the exact e-commerce issue, evaluate its business/customer impact to determine its PRIORITY with explicit justification, and return EXACTLY this JSON structure.

Return this JSON ONLY, nothing else:
{
  "detected_language": "English" | "Hindi" | "Spanish" | "Unsupported",
  "translated_text": "Clear English translation or original if already English",
  "complaint_category": "Payments & Refunds" | "Shipping & Delivery" | "Returns & Defective Goods" | "Account Security & Fraud" | "Shopping & Product Inquiry",
  "priority": "Critical" | "High" | "Medium" | "Low",
  "priority_reason": "Concise 1-sentence explanation of why this priority level was assigned based on financial risk, customer distress, or severity.",
  "sla_target": "< 1 Hour" | "< 4 Hours" | "< 12 Hours" | "< 24 Hours",
  "confidence": 0.0 to 1.0
}

STRICT E-COMMERCE RULES:

1. LANGUAGE DETECTION:
   - Detect English, Hindi, or Spanish correctly.
   - For ANY other language (e.g. Chinese, German, Russian, French) -> set detected_language to "Unsupported".

2. TRANSLATION:
   - Provide clean, standardized English translation preserving order numbers, prices, and specifics.

3. CATEGORY TAXONOMY:
   - "Payments & Refunds": Money debited without order confirmation, duplicate payment, refund delays, invoice issues, checkout payment failures.
   - "Shipping & Delivery": Package marked delivered but missing, delayed courier, driver issues, wrong delivery address.
   - "Returns & Defective Goods": Damaged/broken item upon delivery, counterfeit/fake product, wrong size/color exchange, return pickup delay.
   - "Account Security & Fraud": Unauthorized purchases, OTP/login issues, hacked account, stolen gift card/voucher balance.
   - "Shopping & Product Inquiry": Pre-purchase queries, warranty specs, coupon code question, general stock availability.

4. DYNAMIC PRIORITY REASONING:
   - "Critical" (SLA: "< 1 Hour"): Direct financial loss (unauthorized transaction, payment debited but order missing), account takeover, urgent fraud risk.
   - "High" (SLA: "< 4 Hours"): Expensive broken/defective goods on unboxing, parcel marked delivered but stolen/missing, urgent refund delay > 7 days.
   - "Medium" (SLA: "< 12 Hours"): Standard size/color replacement, return label question, minor tracking delay.
   - "Low" (SLA: "< 24 Hours"): Pre-purchase questions, product specifications, discount inquiry.

5. CONFIDENCE SCORING:
   - 0.9-1.0: Clear, definitive complaint.
   - 0.7-0.89: Minor ambiguity.
   - 0.0-0.64: Unclear or low confidence.

Complaint text:
{{complaint_text}}
"""

def generate_ticket_id() -> str:
    """Generate clean e-commerce ticket ID like ORD-A1B2C3."""
    short_code = uuid.uuid4().hex[:6].upper()
    return f"ORD-{short_code}"

def extract_json(raw_text: str) -> Dict[str, Any]:
    """Clean markdown backticks or surrounding text to parse JSON safely."""
    raw_text = raw_text.strip()
    if raw_text.startswith("```json"):
        raw_text = raw_text[7:]
    elif raw_text.startswith("```"):
        raw_text = raw_text[3:]
    if raw_text.endswith("```"):
        raw_text = raw_text[:-3]
    raw_text = raw_text.strip()
    
    json_match = re.search(r'\{.*\}', raw_text, re.DOTALL)
    if json_match:
        raw_text = json_match.group(0)
        
    return json.loads(raw_text)

def call_gemini_api(complaint_text: str, api_key: str) -> Dict[str, Any]:
    """
    Tier 1: Call Google Gemini Flash API with structured JSON output.
    """
    prompt = GEMINI_PROMPT_TEMPLATE.replace("{{complaint_text}}", complaint_text)
    
    from google import genai
    from google.genai import types
    client = genai.Client(api_key=api_key)
    
    # Try latest models in priority order
    model_candidates = ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-2.5-flash-lite', 'gemini-2.5-flash']
    last_err = None
    for mod in model_candidates:
        try:
            response = client.models.generate_content(
                model=mod,
                contents=prompt,
                config=types.GenerateContentConfig(
                    temperature=0.1,
                    response_mime_type='application/json'
                )
            )
            return extract_json(response.text)
        except Exception as e_mod:
            last_err = e_mod
            continue
            
    if last_err:
        raise last_err

def apply_deterministic_routing(data: Dict[str, Any], complaint_text: str, source: str) -> Dict[str, Any]:
    """
    Applies strict deterministic business rules for E-Commerce:
    - Rule 1: Gemini decides category; backend decides department via ROUTING_MAP.
    - Rule 2: Escalation Cell / Manual Review triggered if Unsupported language or confidence < 0.65.
    - Rule 3: Enforces valid SLA targets.
    """
    raw_lang = data.get("detected_language", "Unsupported")
    detected_language = raw_lang if raw_lang in ALLOWED_LANGUAGES else "Unsupported"
    
    translated_text = data.get("translated_text", "").strip() or complaint_text
    
    raw_category = data.get("complaint_category", "Shopping & Product Inquiry")
    complaint_category = raw_category if raw_category in ALLOWED_CATEGORIES else "Shopping & Product Inquiry"
    
    raw_priority = data.get("priority", "Medium")
    priority = raw_priority if raw_priority in ALLOWED_PRIORITIES else "Medium"
    
    priority_reason = data.get("priority_reason", "").strip()
    if not priority_reason:
        if priority == "Critical":
            priority_reason = "High financial loss or security risk detected."
        elif priority == "High":
            priority_reason = "Product damage or missing package blocker."
        elif priority == "Medium":
            priority_reason = "Standard exchange or return inquiry."
        else:
            priority_reason = "General informational inquiry."

    # SLA targets based on priority
    sla_map = {
        "Critical": "< 1 Hour",
        "High": "< 4 Hours",
        "Medium": "< 12 Hours",
        "Low": "< 24 Hours"
    }
    sla_target = data.get("sla_target", sla_map.get(priority, "< 12 Hours"))
    
    try:
        confidence = float(data.get("confidence", 0.75))
        confidence = max(0.0, min(1.0, round(confidence, 2)))
    except (ValueError, TypeError):
        confidence = 0.50

    # Deterministic Business Routing Rules
    if detected_language == "Unsupported":
        routed_department = MANUAL_REVIEW_DEPT
        if confidence > 0.5:
            confidence = 0.40
        priority_reason = "Unsupported language detected; human multilingual triage required."
    elif confidence < 0.65:
        routed_department = MANUAL_REVIEW_DEPT
        priority_reason = "Low classification confidence (< 65%); escalated for manual inspection."
    else:
        routed_department = ROUTING_MAP.get(complaint_category, MANUAL_REVIEW_DEPT)

    now = datetime.datetime.now().strftime("%H:%M:%S")
    ticket_id = generate_ticket_id()

    return {
        "id": ticket_id,
        "detected_language": detected_language,
        "translated_text": translated_text,
        "complaint_category": complaint_category,
        "routed_department": routed_department,
        "priority": priority,
        "priority_reason": priority_reason,
        "sla_target": sla_target,
        "confidence": confidence,
        "timestamp": now,
        "source": source
    }

def tier3_heuristic_fallback(complaint_text: str) -> Dict[str, Any]:
    """Tier 3 Heuristic Fallback for E-Commerce domain."""
    text_lower = complaint_text.lower()
    
    # Financial keywords
    if any(k in text_lower for k in ["कट गए", "रिफंड", "refund", "charged", "debited", "pago", "money", "tarjeta", "₹", "$"]):
        cat = "Payments & Refunds"
        prio = "Critical"
        reason = "Potential payment deduction or pending refund."
        sla = "< 1 Hour"
        conf = 0.85
    # Shipping keywords
    elif any(k in text_lower for k in ["tracking", "parcel", "delivery", "courier", "doorstep", "driver", "paquete", "entrega"]):
        cat = "Shipping & Delivery"
        prio = "High"
        reason = "Courier or delivery status issue."
        sla = "< 4 Hours"
        conf = 0.80
    # Damaged goods / returns
    elif any(k in text_lower for k in ["rota", "broken", "damaged", "shattered", "defect", "exchange", "size", "return", "reemplazo"]):
        cat = "Returns & Defective Goods"
        prio = "High"
        reason = "Damaged or incorrect item exchange request."
        sla = "< 4 Hours"
        conf = 0.82
    # Account security
    elif any(k in text_lower for k in ["otp", "unauthorized", "hacked", "fraud", "stolen", "login"]):
        cat = "Account Security & Fraud"
        prio = "Critical"
        reason = "Account security or unauthorized transaction report."
        sla = "< 1 Hour"
        conf = 0.90
    else:
        cat = "Shopping & Product Inquiry"
        prio = "Low"
        reason = "General shopping or product inquiry."
        sla = "< 24 Hours"
        conf = 0.60

    # Language heuristic
    if re.search(r'[\u0900-\u097F]', complaint_text):
        lang = "Hindi"
    elif any(k in text_lower for k in ["el ", "la ", "mi ", "no me ", "llegó", "necesito", "gracias"]):
        lang = "Spanish"
    elif re.search(r'[\u4e00-\u9fff]', complaint_text):
        lang = "Unsupported"
    else:
        lang = "English"

    return {
        "detected_language": lang,
        "translated_text": complaint_text,
        "complaint_category": cat,
        "priority": prio,
        "priority_reason": reason,
        "sla_target": sla,
        "confidence": conf
    }

@app.route("/api/health", methods=["GET"])
def health():
    gemini_key = os.getenv("GEMINI_API_KEY", "").strip()
    return jsonify({
        "status": "healthy",
        "service": "OmniRoute AI E-Commerce Triage Backend",
        "version": "2.0.0",
        "gemini_configured": bool(gemini_key),
        "supported_languages": list(ALLOWED_LANGUAGES),
        "departments": list(ROUTING_MAP.values()) + [MANUAL_REVIEW_DEPT]
    })

@app.route("/api/samples", methods=["GET"])
def get_samples():
    samples = [
        {
            "id": "SAMPLE-1",
            "text": "मेरे बैंक खाते से ₹4,599 कट गए लेकिन ऑर्डर कन्फर्म नहीं हुआ और डिलीवरी पेंडिंग दिखा रहा है। तुरंत रिफंड करें!",
            "label": "Hindi: Failed Payment Charge",
            "category": "Payments & Refunds",
            "language": "Hindi",
            "flag": "🇮🇳",
            "expectedDept": "Payments & Refunds Desk",
            "expectedPriority": "Critical",
            "sla": "< 1h SLA"
        },
        {
            "id": "SAMPLE-2",
            "text": "El teléfono que compré llegó con la pantalla completamente rota y la caja venía abierta. Necesito un reemplazo urgente.",
            "label": "Spanish: Shattered Phone Screen",
            "category": "Returns & Defective Goods",
            "language": "Spanish",
            "flag": "🇪🇸",
            "expectedDept": "Returns & Quality Assurance",
            "expectedPriority": "High",
            "sla": "< 4h SLA"
        },
        {
            "id": "SAMPLE-3",
            "text": "Tracking says my parcel was delivered to my doorstep 2 hours ago, but there is no package outside! Please check with the courier driver immediately.",
            "label": "English: Missing Delivered Parcel",
            "category": "Shipping & Delivery",
            "language": "English",
            "flag": "🇬🇧",
            "expectedDept": "Logistics & Delivery Cell",
            "expectedPriority": "High",
            "sla": "< 4h SLA"
        },
        {
            "id": "SAMPLE-4",
            "text": "Does the wireless noise-cancelling headphones come with an international manufacturer warranty and a USB-C charging cable?",
            "label": "English: Warranty & Specs Question",
            "category": "Shopping & Product Inquiry",
            "language": "English",
            "flag": "🇬🇧",
            "expectedDept": "Customer Care & Shopping Assist",
            "expectedPriority": "Low",
            "sla": "< 24h SLA"
        },
        {
            "id": "SAMPLE-5",
            "text": "我的退款还没到账，已经过去十天了。",
            "label": "Chinese: Delayed Refund (Fallback)",
            "category": "Payments & Refunds",
            "language": "Chinese",
            "flag": "🇨🇳",
            "expectedDept": "Escalation Cell & Manual Review",
            "expectedPriority": "High",
            "sla": "< 4h SLA"
        }
    ]
    return jsonify(samples)

@app.route("/api/route-complaint", methods=["POST"])
def route_complaint():
    """
    Main E-Commerce triage endpoint with Three-Tier Resilience.
    """
    body = request.get_json(silent=True) or {}
    complaint_text = body.get("complaint", "").strip()
    
    if not complaint_text:
        return jsonify({
            "error": "Complaint text is required",
            "fallback_department": MANUAL_REVIEW_DEPT,
            "id": generate_ticket_id(),
            "timestamp": datetime.datetime.now().strftime("%H:%M:%S")
        }), 400

    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    result_data = None
    execution_source = "fallback"

    # Tier 1: Try Gemini API
    if api_key:
        try:
            result_data = call_gemini_api(complaint_text, api_key)
            execution_source = "gemini"
        except Exception as e:
            app.logger.warning(f"Tier 1 (Gemini) failed: {e}. Falling back to Tier 2 mock cache.")

    # Tier 2: Pre-Generated E-Commerce Mock Dataset
    if result_data is None:
        mock_hit = get_mock_response(complaint_text)
        if mock_hit:
            result_data = mock_hit
            execution_source = "mock"

    # Tier 3: Deterministic Fallback
    if result_data is None:
        result_data = tier3_heuristic_fallback(complaint_text)
        execution_source = "fallback"

    final_ticket = apply_deterministic_routing(result_data, complaint_text, execution_source)
    return jsonify(final_ticket), 200

if __name__ == "__main__":
    port = int(os.getenv("FLASK_PORT", 5000))
    debug = bool(int(os.getenv("FLASK_DEBUG", 0)))
    print(f"[OmniRoute AI] Starting E-Commerce Triage Server on port {port}...")
    app.run(host="0.0.0.0", port=port, debug=debug)
