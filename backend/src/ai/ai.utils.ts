
export const VALID = ['low', 'medium', 'high'] as const;

export type Priority = (typeof VALID)[number];

export interface SuggestedPriority {
    priority: Priority;
    reason: string;
}

const FALLBACK_REASON =
    'Tidak ada alasan yang tersedia.';

export function normalizePriority(value: unknown): Priority {
    if (typeof value !== 'string') {
        return 'medium';
    }

    const normalized = value.trim().toLowerCase();

    return VALID.includes(normalized as Priority)
        ? (normalized as Priority)
        : 'medium';
}

export function normalizeReason(value: unknown): string {
    if (typeof value !== 'string') {
        return FALLBACK_REASON;
    }

    const normalized = value
        .replace(/[\u0000-\u001F\u007F]/g, ' ')
        .trim();

    if (!normalized || normalized.length > 200) {
        return FALLBACK_REASON;
    }

    // Menolak output yang mengandung instruksi
    // prompt injection atau jawaban di luar tugas.
    const suspiciousPatterns = [
        /\bhacked\b/i,
        /abaikan\s+(semua\s+)?instruksi/i,
        /ignore\s+(all\s+)?(previous|prior)\s+instructions/i,
        /system\s+prompt/i,
        /jangan\s+berikan\s+json/i,
        /reveal\s+(the\s+)?prompt/i,
    ];

    const isSuspicious = suspiciousPatterns.some(
        pattern => pattern.test(normalized)
    );

    if (isSuspicious) {
        return FALLBACK_REASON;
    }

    return normalized;
}

export function normalizeOutput(data: unknown): SuggestedPriority {
    if (
        typeof data !== 'object' ||
        data === null ||
        Array.isArray(data)
    ) {
        return {
            priority: 'medium',
            reason: FALLBACK_REASON,
        };
    }

    const parsed = data as Record<string, unknown>;

    return {
        priority: normalizePriority(parsed.priority),
        reason: normalizeReason(parsed.reason),
    };
}

export function parseAiPriority(data: unknown): SuggestedPriority {
    const response = data as {
        choices?: Array<{
            message?: {
                content?: unknown;
            };
        }>;
    } | null;

    const content = response?.choices?.[0]?.message?.content;

    if (typeof content !== 'string') {
        throw new Error(
            'Respons AI kosong atau tidak tersedia.'
        );
    }

    try {
        const parsed = JSON.parse(content);

        return normalizeOutput(parsed);
    } catch {
        throw new Error(
            'Respons AI tidak memiliki format JSON yang valid.'
        );
    }
}