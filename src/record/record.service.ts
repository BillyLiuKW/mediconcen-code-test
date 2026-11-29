import { Injectable, Inject, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { v4 as uuidv4 } from 'uuid';
import { Record } from './record.entity';

@Injectable()
export class RecordService {
  constructor(
    @InjectRepository(Record)
    private recordRepository: Repository<Record>,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async processIds(id1: string, id2: string): Promise<{ userID: string }> {
    const cacheKey = `record:${id1}:${id2}`;

    // 1. Check Redis Cache
    try {
      const cachedUserID = await this.cacheManager.get<string>(cacheKey);
      if (cachedUserID) {
        return { userID: cachedUserID };
      }
    } catch (e) {
      console.error('Redis cache error:', e);
    }

    // 2. Check MySQL Database
    try {
      const existingRecord = await this.recordRepository.findOne({
        where: { id1, id2 },
      });

      if (existingRecord) {
        await this.cacheManager.set(cacheKey, existingRecord.userID, 3600000);
        return { userID: existingRecord.userID };
      }

      // 3. Create new record
      const newUserID = uuidv4();
      const newRecord = this.recordRepository.create({
        id1,
        id2,
        userID: newUserID,
      });

      await this.recordRepository.save(newRecord);
      await this.cacheManager.set(cacheKey, newUserID, 3600000);

      return { userID: newUserID };
    } catch (error: any) {
      // Handle race condition: if duplicate key error occurs
      if (error.code === 'ER_DUP_ENTRY') {
        const record = await this.recordRepository.findOne({
          where: { id1, id2 },
        });
        if (record) {
          await this.cacheManager.set(cacheKey, record.userID, 3600000);
          return { userID: record.userID };
        }
      }
      throw new InternalServerErrorException('Database error');
    }
  }
}