import { Alert, Linking, Share } from 'react-native';

import { BUSINESS } from '../data/business';

export function whatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function upiPaymentUrl(amount: number, note = 'Semman Kiramam order'): string {
  const params: [string, string][] = [
    ['pa', BUSINESS.upiId],
    ['pn', BUSINESS.upiName],
    ['am', String(amount)],
    ['cu', 'INR'],
    ['tn', note],
  ];
  const query = params.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('&');
  return `upi://pay?${query}`;
}

export function mailToUrl(subject: string, body: string): string {
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Opens an external URL and surfaces a friendly alert when no app can handle it.
 * Returns true when the link was handed off to the OS.
 */
export async function openExternal(url: string, failureMessage: string): Promise<boolean> {
  try {
    await Linking.openURL(url);
    return true;
  } catch {
    Alert.alert('Unable to open link', failureMessage);
    return false;
  }
}

export async function shareProduct(title: string, message: string): Promise<boolean> {
  try {
    await Share.share({ title, message });
    return true;
  } catch {
    return false;
  }
}
