import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({
    timestamps: true,
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
})
export class DbConsumerSchema {
    @Prop({ type: Number, required: true })
    temperature: number;

    @Prop({ type: Date, required: true })
    timestamp: Date
}
export const DBConsumer = SchemaFactory.createForClass(DbConsumerSchema);