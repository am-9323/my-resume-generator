import { Injectable } from '@nestjs/common';
import { hello } from '@resume/shared';

@Injectable()
export class AppService {
  getHello(): string {
    return `Hello World! (${hello})`;
  }
}
