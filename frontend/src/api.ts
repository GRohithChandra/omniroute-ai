import { RoutedTicket, BackendHealthResponse, SamplePreset } from './types';

const API_BASE = import.meta.env.VITE_API_URL || '';

export async function routeComplaint(complaintText: string): Promise<RoutedTicket> {
  const endpoint = `${API_BASE}/api/route-complaint`;
  
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ complaint: complaintText }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || `Server responded with status ${res.status}`);
    }

    const data: RoutedTicket = await res.json();
    return {
      ...data,
      original_complaint: complaintText
    };
  } catch (err: any) {
    console.warn('API error, executing client-side resilience fallback:', err);
    return {
      id: `ORD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      detected_language: 'Unsupported',
      translated_text: complaintText,
      complaint_category: 'Shopping & Product Inquiry',
      routed_department: 'Escalation Cell & Manual Review',
      priority: 'Medium',
      priority_reason: 'Client-side network fallback triggered; routed for manual review.',
      sla_target: '< 12 Hours',
      confidence: 0.30,
      timestamp: new Date().toLocaleTimeString('en-GB'),
      source: 'fallback',
      original_complaint: complaintText
    };
  }
}

export async function checkBackendHealth(): Promise<BackendHealthResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchSamples(): Promise<SamplePreset[]> {
  try {
    const res = await fetch(`${API_BASE}/api/samples`);
    if (!res.ok) throw new Error('Samples fetch failed');
    const data = await res.json();
    return data;
  } catch {
    // E-Commerce default fallback
    return [
      {
        id: "SAMPLE-1",
        text: "मेरे बैंक खाते से ₹4,599 कट गए लेकिन ऑर्डर कन्फर्म नहीं हुआ और डिलीवरी पेंडिंग दिखा रहा है। तुरंत रिफंड करें!",
        label: "Hindi: Failed Payment Charge",
        category: "Payments & Refunds",
        language: "Hindi",
        flag: "🇮🇳",
        expectedDept: "Payments & Refunds Desk",
        expectedPriority: "Critical",
        sla: "< 1h SLA"
      },
      {
        id: "SAMPLE-2",
        text: "El teléfono que compré llegó con la pantalla completamente rota y la caja venía abierta. Necesito un reemplazo urgente.",
        label: "Spanish: Shattered Phone Screen",
        category: "Returns & Defective Goods",
        language: "Spanish",
        flag: "🇪🇸",
        expectedDept: "Returns & Quality Assurance",
        expectedPriority: "High",
        sla: "< 4h SLA"
      },
      {
        id: "SAMPLE-3",
        text: "Tracking says my parcel was delivered to my doorstep 2 hours ago, but there is no package outside! Please check with the courier driver immediately.",
        label: "English: Missing Delivered Parcel",
        category: "Shipping & Delivery",
        language: "English",
        flag: "🇬🇧",
        expectedDept: "Logistics & Delivery Cell",
        expectedPriority: "High",
        sla: "< 4h SLA"
      },
      {
        id: "SAMPLE-4",
        text: "Does the wireless noise-cancelling headphones come with an international manufacturer warranty and a USB-C charging cable?",
        label: "English: Warranty & Specs Question",
        category: "Shopping & Product Inquiry",
        language: "English",
        flag: "🇬🇧",
        expectedDept: "Customer Care & Shopping Assist",
        expectedPriority: "Low",
        sla: "< 24h SLA"
      },
      {
        id: "SAMPLE-5",
        text: "我的退款还没到账，已经过去十天了。",
        label: "Chinese: Delayed Refund (Fallback)",
        category: "Payments & Refunds",
        language: "Chinese",
        flag: "🇨🇳",
        expectedDept: "Escalation Cell & Manual Review",
        expectedPriority: "High",
        sla: "< 4h SLA"
      }
    ];
  }
}
