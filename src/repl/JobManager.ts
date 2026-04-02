/**
 * @license
 * Copyright 2026 SUTRA-X
 * JobManager - Handles background tasks
 */

export interface Job {
    id: number;
    name: string;
    status: 'running' | 'completed' | 'failed';
    startTime: Date;
}

export class JobManager {
    private jobs: Map<number, Job> = new Map();
    private nextId = 0;

    startJob(name: string, task: () => Promise<void>): number {
        const id = this.nextId++;
        const job: Job = {
            id,
            name,
            status: 'running',
            startTime: new Date()
        };
        this.jobs.set(id, job);

        task().then(() => {
            job.status = 'completed';
        }).catch((err) => {
            console.error(`[Job ${id}] Failed:`, err);
            job.status = 'failed';
        });

        return id;
    }

    listJobs(): Job[] {
        return Array.from(this.jobs.values());
    }

    killJob(id: number) {
        this.jobs.delete(id);
    }
}
