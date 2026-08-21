import { describe, it, expect } from 'vitest';
import handler from '../../api/notebooklm.js';

describe('NotebookLM Backend API Route - Real Knowledge Retrieval', () => {
  const createMockReqRes = (body, method = 'POST') => {
    const req = { method, body };
    let responseData = null;
    let statusCode = 200;

    const res = {
      status: (code) => {
        statusCode = code;
        return res;
      },
      json: (data) => {
        responseData = data;
        return res;
      },
    };

    return { req, res, getResult: () => ({ statusCode, responseData }) };
  };

  it('rejects non-POST HTTP methods', async () => {
    const { req, res, getResult } = createMockReqRes({}, 'GET');
    await handler(req, res);
    const { statusCode, responseData } = getResult();
    expect(statusCode).toBe(405);
    expect(responseData.error).toBe('Method not allowed');
  });

  it('rejects empty query body', async () => {
    const { req, res, getResult } = createMockReqRes({});
    await handler(req, res);
    const { statusCode, responseData } = getResult();
    expect(statusCode).toBe(400);
    expect(responseData.error).toBe('Query is required');
  });

  it('retrieves Dopamine Nation knowledge for boredom queries', async () => {
    const { req, res, getResult } = createMockReqRes({ query: 'Kako prevazići dosadu u apstinenciji?' });
    await handler(req, res);
    const { statusCode, responseData } = getResult();
    expect(statusCode).toBe(200);
    expect(responseData.answer.content).toContain('Dosada je zapravo **akutni dopaminski deficit**');
    expect(responseData.answer.citations.length).toBeGreaterThan(0);
  });

  it('retrieves Focal Point focus strategy for task completion queries', async () => {
    const { req, res, getResult } = createMockReqRes({ query: 'Kako uraditi posao od početka do kraja sa tačnošću?' });
    await handler(req, res);
    const { statusCode, responseData } = getResult();
    expect(statusCode).toBe(200);
    expect(responseData.answer.content).toContain('Da bih mogao biti tačan i uraditi posao od početka do kraja.');
    expect(responseData.answer.citations).toContain('Focal Point: Strategic Productivity (Poglavlje 2)');
  });
});
