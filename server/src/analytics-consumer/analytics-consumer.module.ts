import { Module } from '@nestjs/common';
import { AnalyticsConsumerService } from './analytics-consumer.service';
import { AnalyticsConsumerController } from './analytics-consumer.controller';
import { KafkaModule } from 'src/kafka/kafka.module';

@Module({
  imports: [KafkaModule],
  controllers: [AnalyticsConsumerController],
  providers: [AnalyticsConsumerService],
})
export class AnalyticsConsumerModule {}
