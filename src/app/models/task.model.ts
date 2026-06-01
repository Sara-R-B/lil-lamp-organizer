import { Priority, Status } from "../enums";

export interface ITask {
    id: string;
    name: string;
    columnName: string;
    isCompleted: boolean;
    color: string;

    dueDate?: string;
    dueTime?: string;
    assignee?: string;
    status?: Status;
    priority?: Priority;

    showCreationDate: boolean;
    showDueDate: boolean;
    showDueTime: boolean;
    showAssignee: boolean;
    showStatus: boolean;
    showPriority: boolean;
}