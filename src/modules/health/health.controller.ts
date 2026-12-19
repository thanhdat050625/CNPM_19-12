import { Controller, Get } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Controller('health')
export class HealthController {
  constructor(
    @InjectConnection() private readonly connection: Connection,
  ) {}

  @Get()
  check() {
    const isConnected = this.connection.readyState === 1;
    return {
      status: isConnected ? 'UP' : 'DEGRADED',
      message: isConnected
        ? 'DatTech Academy server đang hoạt động bình thường'
        : 'Server đang chạy nhưng mất kết nối MongoDB local',
      database: this.connection.name,
      host: this.connection.host,
      dbState: isConnected ? 'connected' : 'disconnected',
      uptimeSeconds: Math.floor(process.uptime()),
    };
  }
}
