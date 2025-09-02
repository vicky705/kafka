import { IsArray, IsNotEmpty } from "class-validator";

export interface WeatherData {
    temprature: number;
    timestamp: Date;
}

export class BulkInserDto {
    @IsArray()
    @IsNotEmpty()
    dataSet: WeatherData[];
}