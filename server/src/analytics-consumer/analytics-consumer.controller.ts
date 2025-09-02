import { Controller, Logger, OnModuleInit } from '@nestjs/common';
import { AnalyticsConsumerService } from './analytics-consumer.service';
import { KafkaService } from 'src/kafka/kafka.service';

@Controller()
export class AnalyticsConsumerController implements OnModuleInit {
  private logger = new Logger(AnalyticsConsumerController.name);
  constructor(
    private readonly analyticsConsumerService: AnalyticsConsumerService,
    private readonly kafkaService: KafkaService
  ) {}

  async onModuleInit() {
    this.startAnalytics()
  }

  private async startAnalytics() {
    await this.kafkaService.createConsumer({
      topic: 'weather',
      groupId: 'group-logger',
      handler: async({data, topic, partition}) => {
        this.logger.log(`C1 -> Data Recieved: ${JSON.stringify(data)} from topic: ${topic} partition: ${partition}`);
      }
    })

    await this.kafkaService.createConsumer({
      topic: 'weather',
      groupId: 'group-logger',
      handler: async({data, topic, partition}) => {
        this.logger.log(`C2 -> Data Recieved: ${JSON.stringify(data)} from topic: ${topic} partition: ${partition}`);
      }
    })
  }
}
