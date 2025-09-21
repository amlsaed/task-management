import { TaskStatus } from '../models/task.model';

export class GetTaskQueryDto {
  status?: TaskStatus;
  search?: string;
}
