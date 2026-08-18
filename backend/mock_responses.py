"""
OmniRoute AI (E-Commerce Edition) - Pre-Generated Mock Dataset & Resilient Cache
Provides Tier-2 mock insurance tailored for E-Commerce triage.
"""
import re

MOCK_RESPONSES = {
    # Hindi - Critical Payment / Refund
    "मेरे बैंक खाते से ₹4,599 कट गए लेकिन ऑर्डर कन्फर्म नहीं हुआ और डिलीवरी पेंडिंग दिखा रहा है। तुरंत रिफंड करें!": {
        "detected_language": "Hindi",
        "translated_text": "₹4,599 was deducted from my bank account, but the order is not confirmed and shows delivery pending. Please refund immediately!",
        "complaint_category": "Payments & Refunds",
        "priority": "Critical",
        "priority_reason": "Direct financial deduction without confirmed order creation (high financial risk).",
        "sla_target": "< 1 Hour",
        "confidence": 0.97,
        "source": "mock"
    },
    # Hindi - General Payment variation
    "मेरा पैसा दो बार कट गया है।": {
        "detected_language": "Hindi",
        "translated_text": "My payment was deducted twice for the same order.",
        "complaint_category": "Payments & Refunds",
        "priority": "Critical",
        "priority_reason": "Duplicate transaction charge on customer account.",
        "sla_target": "< 1 Hour",
        "confidence": 0.96,
        "source": "mock"
    },
    # Spanish - High Priority Damaged Goods / Returns
    "El teléfono que compré llegó con la pantalla completamente rota y la caja venía abierta. Necesito un reemplazo urgente.": {
        "detected_language": "Spanish",
        "translated_text": "The phone I bought arrived with the screen completely shattered and the box was open. I need an urgent replacement.",
        "complaint_category": "Returns & Defective Goods",
        "priority": "High",
        "priority_reason": "Expensive electronics arrived physically damaged upon unboxing.",
        "sla_target": "< 4 Hours",
        "confidence": 0.95,
        "source": "mock"
    },
    # Spanish - Technical / App glitch during checkout
    "Mi aplicación se cierra cuando intento pagar con tarjeta de crédito.": {
        "detected_language": "Spanish",
        "translated_text": "My application crashes when I try to pay with credit card at checkout.",
        "complaint_category": "Payments & Refunds",
        "priority": "High",
        "priority_reason": "Checkout blocker preventing order completion.",
        "sla_target": "< 4 Hours",
        "confidence": 0.92,
        "source": "mock"
    },
    # English - High Priority Missing Delivery
    "Tracking says my parcel was delivered to my doorstep 2 hours ago, but there is no package outside! Please check with the courier driver immediately.": {
        "detected_language": "English",
        "translated_text": "Tracking says my parcel was delivered to my doorstep 2 hours ago, but there is no package outside! Please check with the courier driver immediately.",
        "complaint_category": "Shipping & Delivery",
        "priority": "High",
        "priority_reason": "Package marked delivered but missing (potential courier misplacement or theft).",
        "sla_target": "< 4 Hours",
        "confidence": 0.96,
        "source": "mock"
    },
    # English - Account Security / Fraud
    "I received an OTP for an unauthorized purchase of $850 on my saved card and cannot log into my account.": {
        "detected_language": "English",
        "translated_text": "I received an OTP for an unauthorized purchase of $850 on my saved card and cannot log into my account.",
        "complaint_category": "Account Security & Fraud",
        "priority": "Critical",
        "priority_reason": "Suspected account takeover and fraudulent unauthorized charge attempt.",
        "sla_target": "< 30 Minutes",
        "confidence": 0.98,
        "source": "mock"
    },
    # English - Medium Priority Size Exchange
    "The winter jacket I received is size Large instead of Medium. How do I exchange it for the correct size?": {
        "detected_language": "English",
        "translated_text": "The winter jacket I received is size Large instead of Medium. How do I exchange it for the correct size?",
        "complaint_category": "Returns & Defective Goods",
        "priority": "Medium",
        "priority_reason": "Incorrect size received; standard exchange workflow.",
        "sla_target": "< 12 Hours",
        "confidence": 0.91,
        "source": "mock"
    },
    # English - Low Priority Product / Shopping Inquiry
    "Does the wireless noise-cancelling headphones come with an international manufacturer warranty and a USB-C charging cable?": {
        "detected_language": "English",
        "translated_text": "Does the wireless noise-cancelling headphones come with an international manufacturer warranty and a USB-C charging cable?",
        "complaint_category": "Shopping & Product Inquiry",
        "priority": "Low",
        "priority_reason": "Pre-purchase product specification and warranty question.",
        "sla_target": "< 24 Hours",
        "confidence": 0.94,
        "source": "mock"
    },
    # Chinese - Unsupported Language Fallback
    "我的退款还没到账，已经过去十天了。": {
        "detected_language": "Unsupported",
        "translated_text": "My refund has not arrived, it has already been ten days.",
        "complaint_category": "Payments & Refunds",
        "priority": "High",
        "priority_reason": "Refund delayed past standard timeline (triage safe harbor for unsupported language).",
        "sla_target": "< 4 Hours",
        "confidence": 0.40,
        "source": "mock"
    }
}

def normalize_text(text: str) -> str:
    """Normalize text by stripping whitespace and punctuation for fuzzy matching."""
    if not text:
        return ""
    text = text.strip().lower()
    text = re.sub(r'[\s\.,!?;:।]+', ' ', text)
    return text.strip()

_NORMALIZED_CACHE = {
    normalize_text(k): v for k, v in MOCK_RESPONSES.items()
}

def get_mock_response(complaint_text: str):
    """Lookup mock response by exact, normalized or substring match."""
    if not complaint_text:
        return None
    
    if complaint_text in MOCK_RESPONSES:
        return dict(MOCK_RESPONSES[complaint_text])
    
    norm = normalize_text(complaint_text)
    if norm in _NORMALIZED_CACHE:
        return dict(_NORMALIZED_CACHE[norm])
    
    for key, val in MOCK_RESPONSES.items():
        norm_key = normalize_text(key)
        if norm_key in norm or (len(norm) > 15 and norm in norm_key):
            return dict(val)
            
    return None
