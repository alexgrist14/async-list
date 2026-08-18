import { Transform } from 'class-transformer';
import { ArrayMaxSize, ArrayNotEmpty, IsArray, IsUrl } from 'class-validator';
import { config } from '../../config';

const normalize = (value: unknown): unknown => {
  if (!Array.isArray(value)) {
    return value;
  }

  const cleaned = (value as unknown[])
    .map((item) => (typeof item === 'string' ? item.trim() : item))
    .filter((item) => item !== '');

  return [...new Set(cleaned)];
};

export class CreateJobDto {
  @Transform(({ value }) => normalize(value))
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMaxSize(config.maxUrlsPerJob)
  @IsUrl(
    { protocols: ['http', 'https'], require_protocol: true },
    { each: true, message: 'each value in urls must be a valid http(s) URL' },
  )
  urls: string[];
}
