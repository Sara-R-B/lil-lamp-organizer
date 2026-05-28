import { Priority, Status } from "../enums";
import { IColumn } from "./column.model";

export interface IProject {
    name: string;
    creationDate: string;
    dueDate?: string;
    assignee?: string;
    status?: Status;
    priority?: Priority;
    isSelected: boolean;
    columns: IColumn[];
    color: string;

    showCreationDate: boolean;
    showDueDate: boolean;
    showAssignee: boolean;
    showStatus: boolean;
    showPriority: boolean;
}