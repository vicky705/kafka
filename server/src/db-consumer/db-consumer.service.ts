import { HttpException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DbConsumerSchema } from './schema/db-consumer.schema';
import { Model } from 'mongoose';
import { BulkInserDto } from './dto/bulk-insert.dto';

@Injectable()
export class DbConsumerService {
    constructor(
        @InjectModel(DbConsumerSchema.name) private readonly DBConsumerModal: Model<DbConsumerSchema> 
    ){}

    async bulkInsert(dataSet: BulkInserDto) {
        if(dataSet.dataSet.length === 0) throw new HttpException("Data set is empty", 400);
        const bulkInsert = this.DBConsumerModal.collection.insertMany(dataSet.dataSet);
        return bulkInsert;
    }
}
