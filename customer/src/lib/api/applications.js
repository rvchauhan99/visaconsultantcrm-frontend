import { apiClient } from './client';

const IS_DEMO = process.env.NEXT_PUBLIC_ENABLE_STANDALONE_DEMO === 'true';

export const applicationsApi = {
  // POST /api/cases (Save Draft)
  async saveDraft(data) {
    try {
      const res = await apiClient.post('/cases', data);
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          id: 'draft_' + Math.random().toString(36).substring(2, 9),
          case_number: 'AV-2026-0892',
          visa_product_id: data.visa_product_id,
          stage: 'new',
          created_at: new Date().toISOString(),
          ...data
        };
      }
      throw error;
    }
  },

  // PATCH /api/cases/drafts/{draft_id}
  async updateDraft(draftId, data) {
    try {
      const res = await apiClient.patch(`/cases/drafts/${draftId}`, data);
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return { id: draftId, ...data, updated_at: new Date().toISOString() };
      }
      throw error;
    }
  },

  // GET /api/cases/drafts/{draft_id}
  async getDraft(draftId) {
    try {
      const res = await apiClient.get(`/cases/drafts/${draftId}`);
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          id: draftId,
          visa_product_id: 'prod_uae_tourist_30',
          stage: 'new',
          step: 2
        };
      }
      throw error;
    }
  },

  // POST /api/cases/drafts/{draft_id}/travelers
  async addTraveler(draftId, travelerData) {
    try {
      const res = await apiClient.post(`/cases/drafts/${draftId}/travelers`, travelerData);
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          id: 'trav_' + Math.random().toString(36).substring(2, 9),
          ...travelerData,
        };
      }
      throw error;
    }
  },

  // DELETE /api/cases/drafts/{draft_id}/travelers/{traveler_id}
  async removeTraveler(draftId, travelerId) {
    try {
      const res = await apiClient.delete(`/cases/drafts/${draftId}/travelers/${travelerId}`);
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return { success: true };
      }
      throw error;
    }
  },

  // POST /api/cases/checkout/cashfree/create-order
  async createCashfreeOrder(draftId) {
    try {
      const res = await apiClient.post('/cases/checkout/cashfree/create-order', {
        draft_id: draftId,
      });
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          payment_session_id: 'session_mock_' + Math.random().toString(36).substring(2, 9),
          order_id: 'order_cf_mock_' + Date.now(),
        };
      }
      throw error;
    }
  },

  // POST /api/cases/checkout/cashfree/verify
  async verifyCashfreeOrder(draftId, orderId) {
    try {
      const res = await apiClient.post('/cases/checkout/cashfree/verify', {
        draft_id: draftId,
        order_id: orderId,
      });
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          status: 'PAID',
          case_id: 'case_cf_' + Date.now(),
          case_number: 'AV-2026-' + Math.floor(1000 + Math.random() * 9000),
          message: 'Cashfree payment verified successfully',
        };
      }
      throw error;
    }
  },

  // POST /api/cases/checkout/create-order (Razorpay / Generic)
  async createPaymentOrder(draftId) {
    try {
      const res = await apiClient.post('/cases/checkout/create-order', {
        draft_id: draftId,
        outcome: 'success',
      });
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          order_id: 'order_mock_' + Math.random().toString(36).substring(2, 9),
          amount: 700000, // in paise
          currency: 'INR',
          key_id: 'rzp_test_mockKey123',
        };
      }
      throw error;
    }
  },

  // POST /api/cases/checkout
  async confirmPayment(data) {
    try {
      const res = await apiClient.post('/cases/checkout', data);
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          status: 'success',
          case_id: 'case_av_7729',
          case_number: 'AV-2026-7729',
          stage: 'docs_pending',
          payment_reference: 'pay_mock_' + Date.now(),
          message: 'Payment confirmed successfully',
        };
      }
      throw error;
    }
  },

  // GET /api/cases/{case_id}/status
  async getCaseStatus(caseId) {
    try {
      const res = await apiClient.get(`/cases/${caseId}/status`);
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          case_id: caseId,
          case_number: 'AV-2026-7729',
          country_name: 'United Arab Emirates',
          visa_title: '30 Days Single Entry Tourist E-Visa',
          stage: 'docs_pending',
          applicant_name: 'Rahul Sharma',
          passport_number: 'M182****',
          applied_at: new Date(Date.now() - 86400000).toISOString(),
          estimated_decision_at: new Date(Date.now() + 172800000).toISOString(),
          documents: [
            { id: 'doc_1', name: 'Passport Bio Page', status: 'verified', doc_key: 'passport_front' },
            { id: 'doc_2', name: 'Passport Last Page', status: 'verified', doc_key: 'passport_back' },
            { id: 'doc_3', name: 'Passport Size Photograph', status: 'pending_review', doc_key: 'photo_white_bg' }
          ],
          timeline: [
            { stage: 'new', label: 'Application Created', date: new Date(Date.now() - 86400000).toISOString(), completed: true },
            { stage: 'docs_pending', label: 'Documents & Verification', date: new Date().toISOString(), completed: true, current: true },
            { stage: 'ready_to_submit', label: 'Ready to Submit to Embassy', date: null, completed: false },
            { stage: 'submitted', label: 'Submitted to Government', date: null, completed: false },
            { stage: 'decision', label: 'Visa Decision', date: null, completed: false },
            { stage: 'closed', label: 'Delivered', date: null, completed: false }
          ]
        };
      }
      throw error;
    }
  },

  // POST /api/cases/{case_id}/documents/{doc_id}/resubmit
  async resubmitDocument(caseId, docId, data) {
    const res = await apiClient.post(`/cases/${caseId}/documents/${docId}/resubmit`, data);
    return res.data;
  },

  // GET /api/cases/my
  async getMyCases() {
    try {
      const res = await apiClient.get('/cases/my');
      return res.data?.items || res.data || [];
    } catch (error) {
      if (IS_DEMO) {
        return [
          {
            id: 'case_av_7729',
            case_number: 'AV-2026-7729',
            country_name: 'United Arab Emirates',
            country_flag: '🇦🇪',
            visa_title: '30 Days Single Entry Tourist E-Visa',
            stage: 'docs_pending',
            applicant_name: 'Rahul Sharma',
            created_at: new Date(Date.now() - 86400000).toISOString()
          }
        ];
      }
      throw error;
    }
  }
};
