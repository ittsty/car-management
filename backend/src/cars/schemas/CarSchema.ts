import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
@Schema()
export class Car {
  @Prop({ required: true, trim: true, maxlength: 20 ,unique: true, })
  registrationNumber!: string;

  @Prop({ required: true, trim: true, maxlength: 20 }) 
  brand!: string;

  @Prop({ required: true, trim: true, maxlength: 20 }) 
  model!: string;

  @Prop({ trim: true, maxlength: 500 }) 
  notes?: string;
}
export const CarSchema = SchemaFactory.createForClass(Car);
