import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Consumer, ConsumerRunConfig, Kafka, logLevel, Producer, ProducerConfig } from 'kafkajs';

type MessageHandler = (message: any) => Promise<void> | void;

interface CreateProducerOptions {
    id: string;
    config?: ProducerConfig;
}

interface CreateConsumerOptions {
    topic: string;
    groupId: string;
    handler: MessageHandler;
    fromBeginning?: boolean;
    runConfig?: ConsumerRunConfig;
    config?: ConsumerRunConfig;
}

@Injectable()
export class KafkaService implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(KafkaService.name);
    private producers: Map<string, Producer> = new Map();
    private consumers: Map<string, Consumer> = new Map();

    private kafka = new Kafka({
        clientId: "My-Kafka-App",
        brokers: ["localhost:9092"],
        // logLevel: logLevel.DEBUG,
    });

    async onModuleInit() {
        this.logger.log("Kafka service initialized");
    }

    async onModuleDestroy() {
        for(const [id, producer] of this.producers) {
            await producer.disconnect();
            this.logger.log(`Producer ${id} disconnected`);
        }

        for(const [key, Consumer] of this.consumers){
            await Consumer.disconnect();
            this.logger.log(`Consumer ${key} disconnected`);
        }
    }

    async createProducer({id, config}: CreateProducerOptions) {
        if(this.producers.has(id)){
            this.logger.log(`Producer ${id} already exists`);
            return this.producers.get(id);
        }

        const producer = this.kafka.producer(config);
        await producer.connect()
        this.producers.set(id, producer);
        this.logger.log(`Producer ${id} created`);
    }

    async sendMessage(producerId: string, topic: string, message: any, partition = 0) {
        const producer = this.producers.get(producerId);
        if(!producer) {
            this.logger.error(`Producer ${producerId} not found`);
            return;
        }
        await producer.send({
            topic,
            messages: [{
                value: JSON.stringify(message),
                partition
            }]
        })
        this.logger.debug(`Message sent to topic '${topic}' via producer '${producerId}'`)
    }

    async createConsumer(options: CreateConsumerOptions) {
        const { topic, groupId, handler, fromBeginning = false, runConfig, config } = options;
        const key = `${groupId}-${topic}-${Date.now()}`;
        
        if(this.consumers.has(key)){
            this.logger.warn(`Consumer ${key} already exists`);
            return;
        }

        const consumer = this.kafka.consumer({groupId, ...config})
        await consumer.connect();
        await consumer.subscribe({topic, fromBeginning});

        await consumer.run({
            eachMessage: async ({topic, partition, message}) => {
                try{
                    const value = message.value?.toString()
                    if(value){
                        const data = JSON.parse(value);
                        await handler({data, topic, partition});
                    }
                }
                catch (error: any){
                    this.logger.error(`Error processing message ${key}: ${error.message}`);
                }
            },
            ...runConfig
        });

        this.consumers.set(key, consumer)
        this.logger.log(`Consumer ${key} connected.`);
    }

    async ensureTopic(topic: string, numPartitions = 2, replicationFactor = 2) {
        const admin = this.kafka.admin()
        await admin.connect()
        const topics = await admin.listTopics()
        if(!topics.includes(topic)){
            await admin.createTopics({
                topics: [{ topic, numPartitions, replicationFactor }]
            });
            this.logger.log(`Topic ${topic} created.`);
        }
        
        await admin.disconnect()
    }
}
