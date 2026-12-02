import { apiClient } from './client';

const IS_DEMO = process.env.NEXT_PUBLIC_ENABLE_STANDALONE_DEMO === 'true';

export const leadsApi = {
  // POST /api/crm/leads
  async submitLead(data) {
    try {
      const res = await apiClient.post('/crm/leads', data);
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        return {
          id: 'lead_' + Math.random().toString(36).substring(2, 9),
          status: 'NEW',
          created_at: new Date().toISOString(),
          message: 'Lead captured successfully',
          ...data,
        };
      }
      throw error;
    }
  },

  // Instant Callback Request Helper
  async requestInstantCallback({ fullName = 'Portal Visitor', phoneNumber, countryCode = 'CH', countryName = 'Switzerland', currentStep = 'hero' }) {
    return this.submitLead({
      full_name: fullName,
      phone: phoneNumber,
      country_interest: countryName,
      country_code: countryCode,
      source: 'instant_callback_widget',
      notes: `User requested callback from ${countryName} page at step: ${currentStep}`,
    });
  },
};
