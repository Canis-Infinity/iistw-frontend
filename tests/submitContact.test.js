import { describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import { submitContact } from '@/components/ContactForm/submitContact';

vi.mock('axios', () => ({ default: { post: vi.fn() } }));

describe('submitContact', () => {
  it('accepts a saved message without claiming email delivery', async () => {
    axios.post.mockResolvedValueOnce({ status: 200, data: { savedContact: { _id: '123' } } });
    await expect(submitContact({ message: 'Hello' })).resolves.toBeUndefined();
  });

  it.each([
    { status: 200, data: { message: 'OK' } },
    { status: 202, data: { savedContact: { _id: '123' } } },
  ])('rejects an unconfirmed response ($status)', async (response) => {
    axios.post.mockResolvedValueOnce(response);
    await expect(submitContact({ message: 'Hello' })).rejects.toThrow('not confirmed');
  });

  it('propagates network failures to the error toast', async () => {
    axios.post.mockRejectedValueOnce(new Error('timeout'));
    await expect(submitContact({ message: 'Hello' })).rejects.toThrow('timeout');
  });
});
