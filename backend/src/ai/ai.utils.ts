export const VALID = ['low', 'medium', 'high'] as const;

export type Priority = (typeof VALID)[number];

export function normalizePriority(value: unknown): Priority {
    // 1. Jika bukan string, kembalikan medium
    if (typeof value !== 'string') {
        return 'medium';
    }

    // 2. Hapus spasi awal dan akhir, lalu ubah huruf menjadi kecil
    const text = value.trim().toLowerCase();

    // 3. Periksa apakah nilai termasuk dalam VALID
    return VALID.includes(text as Priority)
        ? (text as Priority)
        : 'medium';
}


// SOAL 5

export interface SuggestedPriority {
    priority: Priority;
    reason: string;
}

export function parseAiPriority(data: any): SuggestedPriority {
    // 1. Ambil teks jawaban model
    const content = data?.choices?.[0]?.message?.content;

    if (typeof content !== 'string') {
        throw new Error('Respons AI kosong');
    }

    // 2. Ubah teks JSON menjadi objek
    let parsed: any;

    try {
        parsed = JSON.parse(content);
    } catch {
        throw new Error('Respons AI tidak valid');
    }

    // 3. Bersihkan reason dan batasi maksimal 200 karakter
    const reason = typeof parsed?.reason === 'string'
        ? parsed.reason.trim().slice(0, 200)
        : '';

    return {
        priority: normalizePriority(parsed?.priority),
        reason: reason || 'Tidak ada alasan',
    };
}