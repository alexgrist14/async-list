import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { CreateJobDto } from './dto/create-job.dto';
import { JobQueryDto } from './dto/job-query.dto';
import { JobDetailsView, JobSummaryView, toDetails, toSummary } from './jobs.mapper';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Post()
  create(@Body() dto: CreateJobDto): { jobId: string } {
    const job = this.jobsService.create(dto.urls);
    return { jobId: job.id };
  }

  @Get()
  findAll(@Query() query: JobQueryDto): JobSummaryView[] {
    return this.jobsService.findAll(query.limit).map(toSummary);
  }

  @Get(':id')
  findOne(@Param('id') id: string): JobDetailsView {
    return toDetails(this.jobsService.findOne(id));
  }

  @Delete(':id')
  cancel(@Param('id') id: string): JobDetailsView {
    return toDetails(this.jobsService.cancel(id));
  }
}
