import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Center, CenterDocument } from '../schemas/center.schema';

@Injectable()
export class CenterRepository {
  constructor(
    @InjectModel(Center.name)
    private readonly centerModel: Model<CenterDocument>,
  ) {}

  findPrimary(): Promise<CenterDocument | null> {
    return this.centerModel.findOne().sort({ createdAt: 1 }).exec();
  }

  updatePrimary(
    updateFields: Partial<Center>,
  ): Promise<CenterDocument | null> {
    return this.centerModel
      .findOneAndUpdate(
        {},
        { $set: updateFields },
        { returnDocument: 'after', runValidators: true },
      )
      .sort({ createdAt: 1 })
      .exec();
  }
}
