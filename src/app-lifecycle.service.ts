import {
  Injectable,
  Logger,
  OnModuleInit,
  OnApplicationBootstrap,
  OnModuleDestroy,
  BeforeApplicationShutdown,
  OnApplicationShutdown,
} from '@nestjs/common';

@Injectable()
export class AppLifecycleService
  implements
    OnModuleInit,
    OnApplicationBootstrap,
    OnModuleDestroy,
    BeforeApplicationShutdown,
    OnApplicationShutdown
{
  private readonly logger = new Logger(AppLifecycleService.name);

  onModuleInit() {
    this.logger.log('App module initialized');
  }

  onApplicationBootstrap() {
    this.logger.log('Application bootstrapped');
  }

  onModuleDestroy() {
    this.logger.log('App module is being destroyed');
  }

  beforeApplicationShutdown(signal?: string) {
    this.logger.log(`Before application shutdown. Signal: ${signal ?? 'N/A'}`);
  }

  onApplicationShutdown(signal?: string) {
    this.logger.log(
      `Application shutdown complete. Signal: ${signal ?? 'N/A'}`,
    );
  }
}
