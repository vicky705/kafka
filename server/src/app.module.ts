import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { KafkaModule } from './kafka/kafka.module';
import { ProducerModule } from './producer/producer.module';
import { DatabaseModule } from './database/database.module';
import { DbConsumerModule } from './db-consumer/db-consumer.module';
import { AnalyticsConsumerModule } from './analytics-consumer/analytics-consumer.module';

@Module({
  imports: [KafkaModule, ProducerModule, DatabaseModule, DbConsumerModule, AnalyticsConsumerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
