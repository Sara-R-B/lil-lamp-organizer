import { Priority, Status } from "../enums";

export interface ITask {
    id: string;
    name: string;
    columnName: string;
    isCompleted: boolean;
    color: string;

    dueDate?: string;
    assignee?: string;
    status?: Status;
    priority?: Priority;

    showCreationDate: boolean;
    showDueDate: boolean;
    showAssignee: boolean;
    showStatus: boolean;
    showPriority: boolean;
}