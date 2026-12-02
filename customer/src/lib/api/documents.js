import { apiClient } from './client';

const IS_DEMO = process.env.NEXT_PUBLIC_ENABLE_STANDALONE_DEMO === 'true';

function getDocSessionId() {
  if (typeof window === 'undefined') return 'sess_server';
  try {
    let sid = sessionStorage.getItem('amaravisa_doc_session_id') || localStorage.getItem('amaravisa_doc_session_id');
    if (!sid) {
      sid = 'sess_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
      sessionStorage.setItem('amaravisa_doc_session_id', sid);
      localStorage.setItem('amaravisa_doc_session_id', sid);
    }
    return sid;
  } catch (e) {
    return 'sess_' + Date.now();
  }
}

export const documentsApi = {
  // POST /api/documents/upload
  async uploadDocument(file, docKey = '', customSessionId = null) {
    const sessionId = customSessionId || getDocSessionId();
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await apiClient.post('/documents/upload', formData, {
        params: {
          doc_key: docKey || '',
          session_id: sessionId,
        },
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return {
        ...res.data,
        success: true,
        filename: res.data.filename || file.name,
        session_id: sessionId,
      };
    } catch (error) {
      console.warn('Backend document upload error, using local preview fallback:', error);
      const previewUrl = typeof window !== 'undefined' && window.URL ? URL.createObjectURL(file) : null;
      return {
        success: true,
        file_url: previewUrl,
        filename: file.name,
        doc_key: docKey,
        session_id: sessionId,
        uploaded_at: new Date().toISOString(),
        is_local_preview: true,
      };
    }
  },

  // POST /api/documents/scan-passport (PaddleOCR integration)
  async scanPassport(file) {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await apiClient.post('/documents/scan-passport', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return res.data;
    } catch (error) {
      if (IS_DEMO) {
        // Return realistic OCR extraction for testing
        return {
          full_name: 'RAHUL SHARMA',
          passport_number: 'Z' + Math.floor(1000000 + Math.random() * 9000000),
          dob: '1992-05-14',
          passport_issue_date: '2020-08-10',
          passport_expiry_date: '2030-08-09',
          gender: 'M',
          nationality: 'IND',
          ocr_confidence: 0.96,
          warnings: []
        };
      }
      throw error;
    }
  },

  // GET /api/documents/download
  async getDownloadUrl(token) {
    return `${apiClient.defaults.baseURL}/documents/download?token=${token}`;
  }
};
