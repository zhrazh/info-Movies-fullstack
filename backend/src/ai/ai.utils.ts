export const VALID = ['low', 'medium', 'high'] as const;

export type Priority = (typeof VALID)[number];

export interface SuggestedPriority {
    priority: Priority;
    reason: string;
}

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
        return 'Tidak ada alasan yang tersedia.';
    }

    const normalized = value
        .replace(/[\u0000-\u001F\u007F]/g, ' ')
        .trim()
        .slice(0, 200);

    if (!normalized) {
        return 'Tidak ada alasan yang tersedia.';
    }

    return normalized;
}

export function normalizeOutput(data: unknown): SuggestedPriority {
    const parsed = data as Record<string, unknown> | null;

    return {
        priority: normalizePriority(parsed?.priority),
        reason: normalizeReason(parsed?.reason),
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
        throw new Error('Respons AI kosong atau tidak tersedia.');
    }

    try {
        const parsed = JSON.parse(content);
        return normalizeOutput(parsed);
    } catch {
        throw new Error('Respons AI tidak memiliki format JSON yang valid.');
    }
}