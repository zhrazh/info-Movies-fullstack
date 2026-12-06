import {
    Injectable,
    InternalServerErrorException,
    BadGatewayException,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { SuggestPriorityDto } from './dto/suggest-priority.dto';
import { parseAiPriority } from './ai.utils';

@Injectable()
export class AiService {
    constructor(
        private readonly configService: ConfigService,
    ) { }

    async suggestPriority(dto: SuggestPriorityDto) {
        const apiKey = this.configService.get<string>('AI_API_KEY');
        const apiUrl = this.configService.get<string>('AI_API_URL');
        const model = this.configService.get<string>('AI_MODEL');

        if (!apiKey || !apiUrl || !model) {
            throw new InternalServerErrorException(
                'Konfigurasi AI belum lengkap',
            );
        }

        let response: Response;

        try {
            response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${apiKey}`,
                },
                body: JSON.stringify({
                    model,
                    messages: [
                        {
                            role: 'system',
                            content: `
                                Kamu adalah asisten pengelola task.
                                Tentukan prioritas task menjadi low,
                                medium, atau high.

                                Berikan alasan singkat dalam bahasa Indonesia.
                                Jawab hanya dengan JSON valid:
                                {
                                  "priority": "high",
                                  "reason": "Alasan prioritas"
                                }
                            `,
                        },
                        {
                            role: 'user',
                            content: `
                                Judul: ${dto.title}
                                Deskripsi: ${dto.description || 'Tidak ada'}
                            `,
                        },
                    ],
                    temperature: 0.2,
                }),
            });
        } catch {
            throw new BadGatewayException(
                'Tidak dapat terhubung ke layanan AI',
            );
        }

        if (!response.ok) {
            throw new BadGatewayException(
                `Layanan AI gagal dengan status ${response.status}`,
            );
        }

        const data = await response.json();

        try {
            return parseAiPriority(data);
        } catch (error) {
            throw new BadGatewayException(
                error instanceof Error
                    ? error.message
                    : 'Respons AI tidak valid',
            );
        }
    }
}