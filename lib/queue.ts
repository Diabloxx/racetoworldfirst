import { Queue, Worker, JobsOptions } from 'bullmq'
import { getRedis } from './redis'

const connection = () => ({
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
  ...getRedis().options
}) as any

export const pollingQueue = new Queue('wcl-polling', { connection: connection() })

export function addPollingJob(name: string, data: any, opts?: JobsOptions) {
  return pollingQueue.add(name, data, { removeOnComplete: 50, removeOnFail: 50, attempts: 3, ...opts })
}

export function initWorker(handler: (data: any) => Promise<void>) {
  return new Worker('wcl-polling', async (job: any) => handler(job.data), { connection: connection() })
}
