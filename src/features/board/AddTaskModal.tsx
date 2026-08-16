import { useState } from "react";
import { Modal } from "../../components/ui/Modal";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { DEMO_USERS } from "../../utils/constants";
import { createTask, useBoardStore } from "./boardStore";
import { useToast } from "../../hooks/useToast";

export function AddTaskModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const addTask = useBoardStore((s) => s.addTask);
  const toast = useToast();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [assignee, setAssignee] = useState(1);
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10),
  );
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(
      createTask(
        title.trim(),
        priority,
        DEMO_USERS.find((u) => u.id === assignee)!,
        dueDate,
      ),
    );
    toast.show({
      title: "Task created",
      message: "Added to the Backlog column.",
      type: "success",
    });
    setTitle("");
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title="Create a new task">
      <form onSubmit={submit} className="space-y-4">
        <Input
          autoFocus
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Implement search filters"
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as typeof priority)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
          <Select
            label="Assignee"
            value={assignee}
            onChange={(e) => setAssignee(Number(e.target.value))}
          >
            {DEMO_USERS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.firstName} {u.lastName}
              </option>
            ))}
          </Select>
        </div>
        <Input
          label="Due date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Create task</Button>
        </div>
      </form>
    </Modal>
  );
}
