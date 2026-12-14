import axios from 'axios';

export async function submitContact(formData) {
  const { status, data } = await axios.post(`${process.env.baseUrl}/api/contact`, formData, {
    timeout: 15000,
  });

  if (status !== 200 || !data?.savedContact?._id) {
    throw new Error('Contact submission was not confirmed');
  }
}
