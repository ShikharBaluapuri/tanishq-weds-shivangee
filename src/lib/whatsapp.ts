export interface RsvpConfirmation {
  guest_name: string;
  attending: 'Joyfully Attending' | 'Regretfully Declining';
  guest_count: number;
  phone?: string;
  events_attending?: string[];
  dietary_notes?: string;
  event_notes?: string;
  rsvp_id?: string;
  side?: string;
  arrival_date?: string;
  arrival_time?: string;
  blessing_message?: string;
  submission_date?: string;
  submission_time?: string;
}

// Designated Wedding Organizer & Family Host Notification Number
export const ORGANIZER_NOTIFICATION_NUMBER = '919167166675';

// Canonical Routing Numbers
export const FAMILY_RECIPIENTS = {
  BALUAPURI: '919167166675',       // Baluapuri Family -> Designated Organizer (+91 9167166675)
  DEFAULT_FRIENDS: '919167166675', // Friends & Colleagues -> Designated Organizer (+91 9167166675)
  ORGANIZER: '919167166675',       // Primary Organizer (+91 9167166675)
  LEGACY_BALUAPURI: '919425006278',// Historical record reference only
  LEGACY_KUSHWAH: '918319433078'   // Historical record reference only
} as const;

export function normalizePhone(phone: string): string {
  if (typeof phone !== 'string' || !/^\+?[\d\s().-]+$/.test(phone.trim())) {
    throw new Error('Enter a valid phone number with country code.');
  }
  const digits = phone.replace(/\D/g, '');
  const normalized = !phone.trim().startsWith('+') && digits.length === 10 ? `91${digits}` : digits;
  if (!/^[1-9]\d{9,14}$/.test(normalized)) throw new Error('Enter a valid phone number with country code.');
  return normalized;
}

/**
 * Determine exact recipient phone based on selected guest affiliation.
 * Both Baluapuri Family and Friends & Colleagues route to the designated organizer: +91 9167166675
 */
export function getFamilyRecipient(side?: string, customFriendsRecipient?: string): string {
  if (customFriendsRecipient && (side || '').toLowerCase().includes('friend')) {
    try {
      return normalizePhone(customFriendsRecipient);
    } catch {
      // fallback to organizer number
    }
  }
  return ORGANIZER_NOTIFICATION_NUMBER;
}

/**
 * Formats the official luxury WhatsApp notification for the wedding organizer
 * Exactly matches the required specification from the Master Prompt
 */
export function formatFamilyNotificationMessage(rsvp: {
  guest_name: string;
  phone?: string;
  side?: string;
  attending: string;
  guest_count: number;
  events_attending?: string[];
  arrival_date?: string;
  arrival_time?: string;
  blessing_message?: string;
  rsvp_id?: string;
  submission_date?: string;
  submission_time?: string;
  created_at?: string;
}): string {
  const isAttending = rsvp.attending === 'Joyfully Attending';
  const attendanceText = isAttending ? 'Joyfully Attending' : 'Regretfully Declining';
  const events = isAttending && rsvp.events_attending && rsvp.events_attending.length > 0
    ? rsvp.events_attending.join(', ')
    : (isAttending ? 'All Wedding Functions' : 'None');

  let submittedAt = '';
  if (rsvp.submission_date && rsvp.submission_time) {
    submittedAt = `${rsvp.submission_date}, ${rsvp.submission_time}`;
  } else {
    submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'long', timeStyle: 'short' }) + ' IST';
  }

  const lines = [
    '🌸 NEW WEDDING RSVP 🌸',
    '',
    'Tanishq & Shivangee | 14–15 February 2027',
    '',
    `Guest Name: ${rsvp.guest_name.trim()}`,
    rsvp.phone ? `WhatsApp Number: ${rsvp.phone.trim()}` : null,
    `Guest Category: ${rsvp.side || 'Baluapuri Family'}`,
    `Attendance: ${attendanceText}`,
    `Number of Guests: ${rsvp.guest_count ?? 0}`,
    isAttending ? `Event Selection: ${events}` : null,
    rsvp.rsvp_id ? `RSVP Reference: ${rsvp.rsvp_id}` : null,
    `Submitted At: ${submittedAt}`
  ];

  if (rsvp.blessing_message && rsvp.blessing_message.trim()) {
    lines.push(`Blessing: "${rsvp.blessing_message.trim()}"`);
  }

  return lines.filter(Boolean).join('\n');
}

/**
 * Guest confirmation message for sharing with hosts via WhatsApp
 */
export function formatRsvpConfirmation(data: RsvpConfirmation): string {
  const isAttending = data.attending === 'Joyfully Attending';
  const attendanceText = isAttending 
    ? `Joyfully Attending (${data.guest_count} guest${data.guest_count === 1 ? '' : 's'})` 
    : 'Regretfully Declining';
  const events = isAttending && data.events_attending && data.events_attending.length > 0
    ? data.events_attending.join(', ')
    : (isAttending ? 'All Wedding Functions' : null);

  let submittedAt = '';
  if (data.submission_date && data.submission_time) {
    submittedAt = `${data.submission_date}, ${data.submission_time}`;
  } else {
    submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'long', timeStyle: 'short' }) + ' IST';
  }

  const lines = [
    '🌸 NEW WEDDING RSVP 🌸',
    '',
    'Tanishq & Shivangee | 14–15 February 2027',
    '',
    `Guest Name: ${data.guest_name.trim()}`,
    data.phone ? `WhatsApp Number: ${data.phone.trim()}` : null,
    `Guest Category: ${data.side || 'Baluapuri Family'}`,
    `Attendance: ${attendanceText}`,
    `Number of Guests: ${data.guest_count ?? 0}`,
    events ? `Event Selection: ${events}` : null,
    isAttending && data.arrival_date && data.arrival_date !== 'Not Attending'
      ? `Arrival: ${data.arrival_date}${data.arrival_time ? ' at ' + data.arrival_time : ''}`
      : null,
    data.blessing_message && data.blessing_message.trim()
      ? `Blessing: "${data.blessing_message.trim()}"`
      : null,
    data.rsvp_id ? `RSVP Reference: ${data.rsvp_id}` : null,
    `Submitted At: ${submittedAt}`
  ];

  return lines.filter(Boolean).join('\n');
}

export function createWhatsAppLink(phone: string, message: string): string {
  return `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(message)}`;
}

export function createWhatsAppWebhookLink(endpoint: string, phone: string, message: string): string {
  const url = new URL(endpoint);
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Webhook must use HTTPS without embedded credentials.');
  url.searchParams.set('phone', normalizePhone(phone));
  url.searchParams.set('text', message);
  return url.toString();
}
