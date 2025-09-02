import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Producer } from 'kafkajs';
import { KafkaService } from 'src/kafka/kafka.service';

@Injectable()
export class ProducerService implements OnModuleInit, OnModuleDestroy {
    private intervalRef: NodeJS.Timeout;
    private logger = new Logger(ProducerService.name);
    constructor(
        private readonly kafkaService: KafkaService
    ){}

    async onModuleInit() {
        await this.kafkaService.ensureTopic("weather", 2);
        await this.kafkaService.createProducer({id: 'weather-producer-1'});
        this.startProducing()
        this.logger.log("Producer service initialized");
    }

    async onModuleDestroy() {
        clearInterval(this.intervalRef)
        this.logger.log("Producer service destroyed");
    }

    private startProducing () {
        this.intervalRef = setInterval(async () => { 
            const dataSet = this.generateTemperatureData();
            const resion = Math.floor(Math.random() * 2);
            console.log({resion})
            await this.kafkaService.sendMessage('weather-producer-1', 'weather', dataSet, resion );
        }, 1000)
    }

    // Simulate random temperature generation
    private generateTemperatureData() {
        const temperature = (Math.random() * 10 + 25).toFixed(2);
        return {
            temperature: `${temperature}°C`,
            timestamp: new Date().toISOString(),
        };
    }
}
