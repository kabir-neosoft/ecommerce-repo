import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class SearchQueryPipe implements PipeTransform {
  transform(value: string): string {
    if (typeof value !== 'string') {
      throw new BadRequestException('Search query must be a string');
    }

    const normalizedValue = value.trim().replace(/\s+/g, ' ').toLowerCase();

    if (!normalizedValue) {
      throw new BadRequestException('Search query is required');
    }

    if (normalizedValue.length < 2) {
      throw new BadRequestException(
        'Search query must be at least 2 characters long',
      );
    }

    if (normalizedValue.length > 100) {
      throw new BadRequestException(
        'Search query must not exceed 100 characters',
      );
    }

    return normalizedValue;
  }
}
