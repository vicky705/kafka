import { Controller, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { KafkaService } from 'src/kafka/kafka.service';
import { DbConsumerService } from './db-consumer.service';
import { WeatherData } from './dto/bulk-insert.dto';

@Controller()
export class DbConsumerController implements OnModuleInit, OnModuleDestroy {
  private logger = new Logger(DbConsumerController.name);
  private MAX_BUFFER = 10;
  private buffer: WeatherData[] = []
  constructor(
    private readonly dbConsumerService: DbConsumerService,
    private readonly kafkaService: KafkaService
  ) {}

  async onModuleInit() {
    await this.kafkaService.createConsumer({
      topic: 'weather',
      groupId: 'group-db',
      handler: async({data}) => {
        try{
          if(this.buffer.length >= this.MAX_BUFFER) {
            await this.dbConsumerService.bulkInsert({
              dataSet: this.buffer
            })
            this.logger.log("Data Inserted.")
            this.buffer = []
          }
          else {
            this.buffer.push(data)
          }
        }
        catch (error: any) {
          this.logger.error(error);
        }
      }
    })
  }

  async onModuleDestroy() {
    
  }

}
