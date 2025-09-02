import { Controller, Logger } from '@nestjs/common';
import { KafkaService } from './kafka.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class KafkaController {
  private logger = new Logger(KafkaService.name)
  constructor(private readonly kafkaService: KafkaService) {}
}
