import type { ILogger, LoggerConfig, LogLevelName } from './types';
import { LogLevel, LOG_LEVEL_NAMES } from './types';

export class Logger implements ILogger {
  private static instance: Logger | null = null;
  private level: number;
  private enableTimestamp: boolean;
  private enableColors: boolean;

  constructor(config: LoggerConfig = { level: 'info' }) {
    this.level = this.getLogLevelValue(config.level);
    this.enableTimestamp = config.enableTimestamp ?? true;
    this.enableColors = config.enableColors ?? true;
  }

  private getLogLevelValue(levelName: LogLevelName): LogLevel {
    const levelKey = levelName.toUpperCase() as keyof typeof LogLevel;
    const levelValue = LogLevel[levelKey];

    if (levelValue === undefined) {
      console.warn(`Invalid log level: ${levelName}. Defaulting to INFO.`);
      return LogLevel.INFO;
    }

    return levelValue;
  }

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public static createInstance(config: LoggerConfig): Logger {
    return new Logger(config);
  }

  public static resetInstance(): void {
    Logger.instance = null;
  }

  private shouldLog(level: LogLevel): boolean {
    return level >= this.level;
  }

  private formatMessage(level: LogLevel, message: string): string {
    const timestamp = this.enableTimestamp ? new Date().toISOString() : '';
    const levelName = LOG_LEVEL_NAMES[level];
    const levelStr = levelName.toUpperCase().padEnd(5);

    if (this.enableTimestamp) {
      return `[${timestamp}] ${levelStr} ${message}`;
    }

    return `${levelStr} ${message}`;
  }

  private getColorCode(level: LogLevel): string {
    if (!this.enableColors) return '';

    const colors = {
      [LogLevel.DEBUG]: '\x1b[36m', // Cyan
      [LogLevel.INFO]: '\x1b[32m', // Green
      [LogLevel.WARN]: '\x1b[33m', // Yellow
      [LogLevel.ERROR]: '\x1b[31m', // Red
    };

    return colors[level] || '';
  }

  private resetColor(): string {
    return this.enableColors ? '\x1b[0m' : '';
  }

  debug(message: string, ...args: unknown[]): void {
    if (this.shouldLog(LogLevel.DEBUG)) {
      const formatted = this.formatMessage(LogLevel.DEBUG, message);
      const colorCode = this.getColorCode(LogLevel.DEBUG);
      console.debug(`${colorCode}${formatted}${this.resetColor()}`, ...args);
    }
  }

  info(message: string, ...args: unknown[]): void {
    if (this.shouldLog(LogLevel.INFO)) {
      const formatted = this.formatMessage(LogLevel.INFO, message);
      const colorCode = this.getColorCode(LogLevel.INFO);
      console.info(`${colorCode}${formatted}${this.resetColor()}`, ...args);
    }
  }

  warn(message: string, ...args: unknown[]): void {
    if (this.shouldLog(LogLevel.WARN)) {
      const formatted = this.formatMessage(LogLevel.WARN, message);
      const colorCode = this.getColorCode(LogLevel.WARN);
      console.warn(`${colorCode}${formatted}${this.resetColor()}`, ...args);
    }
  }

  error(message: string, error?: Error | unknown, context?: Record<string, unknown>): void {
    if (this.shouldLog(LogLevel.ERROR)) {
      const formatted = this.formatMessage(LogLevel.ERROR, message);
      const colorCode = this.getColorCode(LogLevel.ERROR);
      console.error(`${colorCode}${formatted}${this.resetColor()}`);

      if (error) {
        console.error(error);
      }

      if (context && Object.keys(context).length > 0) {
        console.error('Context:', context);
      }
    }
  }

  setLevel(level: LogLevelName): void {
    this.level = this.getLogLevelValue(level);
  }

  getLevel(): LogLevelName {
    const levelName = LOG_LEVEL_NAMES[this.level as LogLevel];
    return levelName || 'info';
  }

  /**
   * Get the current configuration of the logger
   */
  getConfig(): LoggerConfig {
    return {
      level: this.getLevel(),
      enableTimestamp: this.enableTimestamp,
      enableColors: this.enableColors,
    };
  }

  /**
   * Update logger configuration
   */
  updateConfig(config: Partial<LoggerConfig>): void {
    if (config.level !== undefined) {
      this.setLevel(config.level);
    }
    if (config.enableTimestamp !== undefined) {
      this.enableTimestamp = config.enableTimestamp;
    }
    if (config.enableColors !== undefined) {
      this.enableColors = config.enableColors;
    }
  }
}
