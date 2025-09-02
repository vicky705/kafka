import { Module } from '@nestjs/common';
import { DbConsumerService } from './db-consumer.service';
import { DbConsumerController } from './db-consumer.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DBConsumer, DbConsumerSchema } from './schema/db-consumer.schema';
import { KafkaModule } from 'src/kafka/kafka.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      {name: DbConsumerSchema.name, schema: DBConsumer}
    ]),
    KafkaModule
  ],
  controllers: [DbConsumerController],
  providers: [DbConsumerService],
})
export class DbConsumerModule {}
