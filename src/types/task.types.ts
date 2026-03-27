export interface ITask {
  title: string;
  description: string;
  status: "TO DO" | "IN PROGRESS" | "DONE";
  linkedFile: string;
  deadline: string;
}
