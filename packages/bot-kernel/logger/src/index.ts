/**
 * @discord-bot/logger
 *
 * Simple, clean logging package with feature support
 *
 * @example
 * ```typescript
 * import { logger, createFeatureLogger, setLogLevel } from '@discord-bot/logger';
 *
 * logger.info('Application started');
 * setLogLevel('debug');
 *
 * const featureLogger = createFeatureLogger('MyFeature');
 * featureLogger.debug('Feature initialized');
 * ```
 */

import { createFeature } from './create-feature';
import { Logger } from './logger';
import { type ILogger, type LogLevelName, type LoggerConfig } from './types';

export { createFeature } from './create-feature';
export { Logger } from './logger';
export { LogLevel } from './types';
export type { ILogger, LoggerConfig, LogLevelName } from './types';

// Create and export global logger instance
export const logger = Logger.getInstance();
logger.setLevel('info');

/**
 * Creates a logger instance for a specific feature/plugin
 * Prefixes all log messages with the feature name
 */
export function createFeatureLogger(pluginName: string): ILogger {
  return createFeature(pluginName, logger);
}

/**
 * Set the log level for the global logger instance
 * @param level - The log level to set
 */
export function setLogLevel(level: LogLevelName): void {
  logger.setLevel(level);
}

/**
 * Get the current log level of the global logger instance
 * @returns The current log level
 */
export function getLogLevel(): LogLevelName {
  return logger.getLevel();
}

/**
 * Get the current configuration of the global logger instance
 * @returns The current logger configuration
 */
export function getLoggerConfig(): LoggerConfig {
  return logger.getConfig();
}

/**
 * Update the configuration of the global logger instance
 * @param config - Partial configuration to update
 */
export function updateLoggerConfig(config: Partial<LoggerConfig>): void {
  logger.updateConfig(config);
}
