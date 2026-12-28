export interface InquiryInput {
  name: string;
  phone: string;
  message: string;
}

export interface InquiryRecord extends InquiryInput {
  id: string;
  createdAt: string;
  locale: 'ru' | 'uz' | 'en';
}

export interface InquiryValidationErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function validateInquiry(
  input: InquiryInput,
  messages: { nameRequired: string; phoneInvalid: string; messageRequired: string }
): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const trimmedName = input.name.trim();
  const digitsOnly = input.phone.replace(/\D/g, '');
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = messages.nameRequired;
  }

  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = messages.phoneInvalid;
  }

  if (trimmedMessage.length < 5) {
    errors.message = messages.messageRequired;
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function calculateTimerProgress(remainingSeconds: number, totalSeconds: number): number {
  if (totalSeconds <= 0) {
    return 0;
  }
  const clamped = Math.min(totalSeconds, Math.max(0, remainingSeconds));
  return Math.round(((totalSeconds - clamped) / totalSeconds) * 1000) / 10;
}

export interface MacroShare {
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
  totalGrams: number;
}

export function calculateMacroShares(protein: number, carbs: number, fat: number): MacroShare {
  const safeProtein = Math.max(0, protein);
  const safeCarbs = Math.max(0, carbs);
  const safeFat = Math.max(0, fat);
  const totalGrams = Math.round((safeProtein + safeCarbs + safeFat) * 10) / 10;

  if (totalGrams === 0) {
    return { proteinPct: 0, carbsPct: 0, fatPct: 0, totalGrams: 0 };
  }

  const proteinPct = Math.round((safeProtein / totalGrams) * 1000) / 10;
  const fatPct = Math.round((safeFat / totalGrams) * 1000) / 10;
  const carbsPct = Math.round((100 - proteinPct - fatPct) * 10) / 10;

  return { proteinPct, carbsPct, fatPct, totalGrams };
}

export function scaleNutritionValue(basePer100g: number, grams: number): number {
  if (grams <= 0 || basePer100g <= 0) {
    return 0;
  }
  const scaled = (basePer100g * grams) / 100;
  return Math.round(scaled * 10) / 10;
}

export function parseSavedInquiries(raw: string | null): InquiryRecord[] {
  if (!raw) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((item): item is InquiryRecord => {
      if (typeof item !== 'object' || item === null) {
        return false;
      }
      const record = item as Record<string, unknown>;
      return (
        typeof record.id === 'string' &&
        typeof record.name === 'string' &&
        typeof record.phone === 'string' &&
        typeof record.message === 'string' &&
        typeof record.createdAt === 'string' &&
        (record.locale === 'ru' || record.locale === 'uz' || record.locale === 'en')
      );
    });
  } catch {
    return [];
  }
}
