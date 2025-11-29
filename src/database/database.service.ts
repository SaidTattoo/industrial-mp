import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private readonly logger = new Logger(DatabaseService.name);

  constructor(
    @InjectDataSource() private dataSource: DataSource,
  ) {}

  async onModuleInit() {
    if (this.dataSource.isInitialized) {
      this.logger.log('✅ Conexión a PostgreSQL establecida exitosamente');
      const options = this.dataSource.options as any;
      this.logger.log(`📍 Host: ${options.host || 'localhost'}`);
      this.logger.log(`🗄️  Base de datos: ${options.database || 'N/A'}`);
      this.logger.log(`👤 Usuario: ${options.username || 'N/A'}`);
    } else {
      this.logger.error('❌ Error al conectar con la base de datos');
    }
  }

  async checkConnection(): Promise<boolean> {
    try {
      if (this.dataSource.isInitialized) {
        // Ejecutar una consulta simple para verificar la conexión
        await this.dataSource.query('SELECT 1');
        this.logger.log('💓 Conexión a la base de datos verificada');
        return true;
      }
      return false;
    } catch (error) {
      this.logger.error('❌ Error en la verificación de conexión:', error.message);
      return false;
    }
  }
}