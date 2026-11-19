import { Controller, Get, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { BatchJobService } from './batch-job.service';
import * as fs from 'fs';
import * as path from 'path';
import * as moment from 'moment';
import { BaseController } from 'src/base.controller';

@Controller('batch-job')
export class BatchJobController extends BaseController {
  private readonly logger = new Logger(BatchJobController.name);
  private dbTime: Date | null = null; // Initialize dbTime to null
  private logPath: string | null = null; // Initialize logPath to null

  constructor(private service: BatchJobService) {
    super();
    try {
      if (process.env.ENV !== 'production') {
        const logDir = path.join(
          process.env.ENV_DEVELOP_DIR,
          'logs',
          'BatchJob',
        );
        this.logPath = logDir;

        this.writeBatchLog('BatchJob started', '_BatchStart'); // Log job start
      } else {
        this.service.getLogPath().then((_logPath) => {
          const logDir = path.join(_logPath, 'BatchJob');
          this.logPath = logDir;
          this.writeBatchLog('BatchJob started', '_BatchStart'); // Log job start
        });
      }
    } catch (error) {
      this.logger.error('Error initializing log path:', error.message);
    }
  }

  @Get('time') // get database time and schedule time
  async getDatabaseTime() {
    const databaseTime = await this.service.getDatabaseTime();

    return {
      databaseTime: databaseTime,
      scheduleTime: this.dbTime,
    };
  }

  // @Cron('* * * * * *') // every second
  async counterDatabaseTime() {
    // if (process.env.ENV !== 'production') {
    //   return;
    // }
    if (
      !this.dbTime ||
      (this.dbTime.getMinutes() % 3 === 0 && this.dbTime.getSeconds() === 0)
    ) {
      const _dbTime = await this.service.getDatabaseTime();
      // console.log('Database time ', this.dbTime);
      // console.log('Database time (sync from DB):', _dbTime);

      this.dbTime = _dbTime;
      return;
    } else {
      // add dbTime 1 second
      this.dbTime.setSeconds(this.dbTime.getSeconds() + 1);
      // console.log('Database time (counter):', this.dbTime);
    }
  }

  private writeBatchLog(message: string, line: string) {
    // Use logPath if available, otherwise fallback to default
    const logDir = this.logPath || path.resolve(__dirname, '../../../logs');
    const lineDir = path.join(logDir, line);
    if (!fs.existsSync(lineDir)) {
      fs.mkdirSync(lineDir, { recursive: true });
    }

    const currentDate = moment().format('YYYY-MM-DD HH:mm:ss');

    const dateStr = currentDate.slice(0, 10); // YYYY-MM-DD
    const logFile = path.join(lineDir, `${dateStr}.log`);
    const logMsg = `[${currentDate}] ${message}\n`;
    fs.appendFileSync(logFile, logMsg, { encoding: 'utf8' });
  }

  @Cron('* * * * * *') // every second
  async Jobs() {
    if (process.env.ENV !== 'production') {
      return;
    }
    await this.counterDatabaseTime();

    if (
      this.dbTime &&
      this.dbTime.getMinutes() % 5 === 0 &&
      this.dbTime.getSeconds() === 0
    ) {
      // Run your 5-minute interval logic here
      console.log('Run job at:', this.dbTime);

      this.Job_Line_CYH3();

      this.Job_Line_CYH4();

      this.Job_Line_CYH6();

      this.Job_Line_CYH7();

      this.Job_Line_CRC9();

      this.Job_Line_CRC10();

      this.Job_KMT_Auto_Start_Leak();

      this.Job_Line_CYE2();
      this.Job_Line_CYE3();
      this.Job_Line_HCYE2();
      this.Job_Line_HCYE3();
      this.Job_Line_TPS();

      this.Job_Line_Coat();
      this.Job_Line_Chamfer();

      this.Job_Line_CRC7();
      this.Job_Line_CRC8();
    }

    if (
      this.dbTime &&
      this.dbTime.getMinutes() % 2 === 0 &&
      this.dbTime.getSeconds() === 0
    ) {
      // Run your 2-minute interval logic here
      console.log('Run job KMT_Leak at:', this.dbTime);

      this.Job_KMT_Leak_CYH();
    }
  }

  async Job_Line_CYH3() {
    try {
      this.writeBatchLog('Job_Line_CYH3 started', 'CYH3'); // Log job start

      const result = await this.service.processLineCYH3_sp_AutoStart_CYH3();
      this.writeBatchLog(JSON.stringify(result), 'CYH3'); // Log job completion

      const result2 = await this.service.processLineCYH3_sp_MappedMES_CYH3();
      this.writeBatchLog(JSON.stringify(result2), 'CYH3'); // Log job completion

      const result3 =
        await this.service.processLineCYH3_sp_MappedMES_CYH3_003();
      this.writeBatchLog(JSON.stringify(result3), 'CYH3'); // Log job completion
    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CYH3'); // Log error
    }
  }

  async Job_Line_CYH4() {
    try {
      this.writeBatchLog('Job_Line_CYH4 started', 'CYH4'); // Log job start

      const result = await this.service.processLineCYH4_sp_AutoStart_CYH4();
      this.writeBatchLog(JSON.stringify(result), 'CYH4'); // Log job completion

      const result2 = await this.service.processLineCYH4_sp_MappedMES_CYH4();
      this.writeBatchLog(JSON.stringify(result2), 'CYH4'); // Log job completion

      const result3 =
        await this.service.processLineCYH4_sp_MappedMES_CYH4_003();
      this.writeBatchLog(JSON.stringify(result3), 'CYH4'); // Log job completion
    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CYH4'); // Log error
    }
  }

  async Job_Line_CYH6() {
    try {
      this.writeBatchLog('Job_Line_CYH6 started', 'CYH6'); // Log job start

      const result = await this.service.processLineCYH6_sp_AutoStart_CYH6();
      this.writeBatchLog(JSON.stringify(result), 'CYH6'); // Log job completion

      const result2 = await this.service.processLineCYH6_sp_MappedMES_CYH6();
      this.writeBatchLog(JSON.stringify(result2), 'CYH6'); // Log job completion

      const result3 =
        await this.service.processLineCYH6_sp_MappedMES_CYH6_003();
      this.writeBatchLog(JSON.stringify(result3), 'CYH6'); // Log job completion
    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CYH6'); // Log error
    }
  }

  async Job_Line_CYH7() {
    try {
      this.writeBatchLog('Job_Line_CYH7 started', 'CYH7'); // Log job start

      const result = await this.service.processLineCYH7_sp_AutoStart_CYH7();
      this.writeBatchLog(JSON.stringify(result), 'CYH7'); // Log job completion

      const result2 = await this.service.processLineCYH7_sp_MappedMES_CYH7();
      this.writeBatchLog(JSON.stringify(result2), 'CYH7'); // Log job completion

      const result3 =
        await this.service.processLineCYH7_sp_MappedMES_CYH7_003();
      this.writeBatchLog(JSON.stringify(result3), 'CYH7'); // Log job completion
    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CYH7'); // Log error
    }
  }

  async Job_Line_CRC9() {
    try {
      this.writeBatchLog('Job_Line_CRC9 started', 'CRC9'); // Log job start

      const result = await this.service.processLineCRC9_sp_AutoStart_CRC9();
      this.writeBatchLog(JSON.stringify(result), 'CRC9'); // Log job completion

      const result2 = await this.service.processLineCRC9_sp_MappedMES_CRC9();
      this.writeBatchLog(JSON.stringify(result2), 'CRC9'); // Log job completion

      const result3 =
        await this.service.processLineCRC9_sp_MappedMES_CRC9_003();
      this.writeBatchLog(JSON.stringify(result3), 'CRC9'); // Log job completion
    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CRC9'); // Log error
    }
  }

  async Job_Line_CRC10() {
    try {
      this.writeBatchLog('Job_Line_CRC10 started', 'CRC10'); // Log job start

      const result = await this.service.processLineCRC10_sp_AutoStart_CRC10();
      this.writeBatchLog(JSON.stringify(result), 'CRC10'); // Log job completion

      const result2 = await this.service.processLineCRC10_sp_MappedMES_CRC10();
      this.writeBatchLog(JSON.stringify(result2), 'CRC10'); // Log job completion

      const result3 =
        await this.service.processLineCRC10_sp_MappedMES_CRC10_003();
      this.writeBatchLog(JSON.stringify(result3), 'CRC10'); // Log job completion
    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CRC10'); // Log error
    }
  }

  async Job_KMT_Auto_Start_Leak() {
    try {
      this.writeBatchLog('Job_KMT_Auto_Start_Leak started', 'All_is_Leak=Y'); // Log job start

      const result = await this.service.processKMTAutoStartLeak();
      this.writeBatchLog(JSON.stringify(result), 'All_is_Leak=Y'); // Log job completion

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'All_is_Leak=Y'); // Log error
    }
  }

  async Job_KMT_Leak_CYH() {
    try {
      this.writeBatchLog('Job_KMT_Auto_Start_Leak started', 'LeakCYH'); // Log job start

      const result = await this.service.processKMTLeakCYH();
      this.writeBatchLog(JSON.stringify(result), 'LeakCYH'); // Log job completion

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'LeakCYH'); // Log error
    }
  }

  async Job_Line_CYE2() {
    try {
      this.writeBatchLog('Job_Line_CYE2 started', 'CYE2'); // Log job start

      const result = await this.service.processLineCYE2_sp_AutoStart_CYE2();
      this.writeBatchLog(JSON.stringify(result), 'CYE2'); // Log job completion

      const result2 = await this.service.processLineCYE2_sp_MappedMES_CYE2();
      this.writeBatchLog(JSON.stringify(result2), 'CYE2'); // Log job completion

      const result3 =
        await this.service.processLineCYE2_sp_MappedMES_CYE2_003();
      this.writeBatchLog(JSON.stringify(result3), 'CYE2'); // Log job completion
    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CYE2'); // Log error
    }
  }

  async Job_Line_CYE3() {
    try {
      this.writeBatchLog('Job_Line_CYE3 started', 'CYE3');

      const result = await this.service.processLineCYE3_sp_AutoStart_CYE3();
      this.writeBatchLog(JSON.stringify(result), 'CYE3');

      const result2 = await this.service.processLineCYE3_sp_MappedMES_CYE3();
      this.writeBatchLog(JSON.stringify(result2), 'CYE3');

      const result3 =
        await this.service.processLineCYE3_sp_MappedMES_CYE3_003();
      this.writeBatchLog(JSON.stringify(result3), 'CYE3');

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CYE3');
    }
  }

  async Job_Line_HCYE2() {
    try {
      this.writeBatchLog('Job_Line_HCYE2 started', 'HCYE2');

      const result = await this.service.processLineHCYE2_sp_AutoStart_HCYE2();
      this.writeBatchLog(JSON.stringify(result), 'HCYE2');

      const result2 =
        await this.service.processLineHCYE2_sp_MappedMES_HCYE2();
      this.writeBatchLog(JSON.stringify(result2), 'HCYE2');

      const result3 =
        await this.service.processLineHCYE2_sp_MappedMES_HCYE2_003();
      this.writeBatchLog(JSON.stringify(result3), 'HCYE2');

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'HCYE2');
    }
  }

  async Job_Line_HCYE3() {
    try {
      this.writeBatchLog('Job_Line_HCYE3 started', 'HCYE3');

      const result = await this.service.processLineHCYE3_sp_AutoStart_HCYE3();
      this.writeBatchLog(JSON.stringify(result), 'HCYE3');

      const result2 =
        await this.service.processLineHCYE3_sp_MappedMES_HCYE3();
      this.writeBatchLog(JSON.stringify(result2), 'HCYE3');

      const result3 =
        await this.service.processLineHCYE3_sp_MappedMES_HCYE3_003();
      this.writeBatchLog(JSON.stringify(result3), 'HCYE3');

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'HCYE3');
    }
  }

  async Job_Line_TPS() {
    try {
      this.writeBatchLog('Job_Line_TPS started', 'TPS');

      const result = await this.service.processLineTPS_sp_AutoStart_TPS();
      this.writeBatchLog(JSON.stringify(result), 'TPS');

      const result2 =
        await this.service.processLineTPS_sp_MappedMES_TPS();
      this.writeBatchLog(JSON.stringify(result2), 'TPS');

      const result3 =
        await this.service.processLineTPS_sp_MappedMES_TPS_003();
      this.writeBatchLog(JSON.stringify(result3), 'TPS');

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'TPS');
    }
  }

  async Job_Line_Coat() {
    try {
      this.writeBatchLog('Job_Line_Coat started', 'Coat');

      const result = await this.service.processLineTPS_sp_AutoStart_Coat();
      this.writeBatchLog(JSON.stringify(result), 'Coat');

      const result2 =
        await this.service.processLineTPS_sp_MappedMES_Coat();
      this.writeBatchLog(JSON.stringify(result2), 'Coat');

      const result3 =
        await this.service.processLineTPS_sp_MappedMES_Coat_003();
      this.writeBatchLog(JSON.stringify(result3), 'Coat');

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'Coat');
    }
  }

  async Job_Line_Chamfer() {
    try {
      this.writeBatchLog('Job_Line_Chamfer started', 'Chamfer');

      const result = await this.service.processLineTPS_sp_AutoStart_Chamfer();
      this.writeBatchLog(JSON.stringify(result), 'Chamfer');

      const result2 =
        await this.service.processLineTPS_sp_MappedMES_Chamfer();
      this.writeBatchLog(JSON.stringify(result2), 'Chamfer');

      const result3 =
        await this.service.processLineTPS_sp_MappedMES_Chamfer_003();
      this.writeBatchLog(JSON.stringify(result3), 'Chamfer');

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'Chamfer');
    }
  }
  
  async Job_Line_CRC7() {
    try {
      this.writeBatchLog('Job_Line_CRC7 started', 'CRC7');

      const result = await this.service.processKMTAutoStart_CRC7();
      this.writeBatchLog(JSON.stringify(result), 'CRC7');

      const result2 =
        await this.service.processKMTMappedMES_CRC7();
      this.writeBatchLog(JSON.stringify(result2), 'CRC7');

      const result3 =
        await this.service.processKMTMappedMES_CRC7_003();
      this.writeBatchLog(JSON.stringify(result3), 'CRC7');

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CRC7');
    }
  }

   async Job_Line_CRC8() {
    try {
      this.writeBatchLog('Job_Line_CRC8 started', 'CRC8');

      const result = await this.service.processKMTAutoStart_CRC8();
      this.writeBatchLog(JSON.stringify(result), 'CRC8');

      const result2 =
        await this.service.processKMTMappedMES_CRC8();
      this.writeBatchLog(JSON.stringify(result2), 'CRC8');

      const result3 =
        await this.service.processKMTMappedMES_CRC8_003();
      this.writeBatchLog(JSON.stringify(result3), 'CRC8');

    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'CRC8');
    }
  }

  @Cron('*/5 * * * *') // every 5 minutes
  async Job_handheld_InfoAlert_Toollife() {
    try {
      const result = await this.service.processHandheldInfoAlertToollife();
      this.writeBatchLog(JSON.stringify(result), 'Handheld');
    } catch (error) {
      this.writeBatchLog('[ERROR] ' + JSON.stringify(error), 'Handheld'); // Log error
    }
  }

  @Cron('0 0 1 * * *') // every day at 01:00
  /**
   * Cleans up old log files from the log directory.
   *
   * This method iterates through all subdirectories (representing line folders) within the log directory,
   * identifies log files with names in the 'YYYY-MM-DD.log' format, and deletes those that are older than 30 days.
   * After cleaning, it writes a batch log entry indicating the operation's completion.
   * In case of errors during the process, it logs the error message.
   *
   * @async
   * @returns {Promise<void>} Resolves when the cleanup operation is complete.
   */
  async cleanOldLogs() {
    try {
      const logDir = this.logPath || path.resolve(__dirname, '../../../logs');
      if (!fs.existsSync(logDir)) return;

      // Loop through all line folders
      const lineFolders = await fs.promises.readdir(logDir, {
        withFileTypes: true,
      });
      for (const folder of lineFolders) {
        if (folder.isDirectory()) {
          const folderPath = path.join(logDir, folder.name);
          const files = await fs.promises.readdir(folderPath);
          for (const file of files) {
            if (file.endsWith('.log')) {
              const fileDateStr = file.replace('.log', ''); // 'YYYY-MM-DD'
              if (moment(fileDateStr, 'YYYY-MM-DD', true).isValid()) {
                const fileDate = moment(fileDateStr, 'YYYY-MM-DD');
                if (fileDate.isBefore(moment().subtract(30, 'days'), 'day')) {
                  // Delete file older than 30 days
                  await fs.promises.unlink(path.join(folderPath, file));
                }
              }
            }
          }
        }
      }
      this.writeBatchLog('Cleaned old log files', '_BatchClean');
    } catch (error) {
      this.writeBatchLog(
        `Error cleaning logs: ${error.message}`,
        '_BatchClean',
      );
    }
  }
}
