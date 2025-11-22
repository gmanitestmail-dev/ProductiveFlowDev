import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { TaskFilters } from "@shared/schema";

interface TaskFiltersProps {
  filters: TaskFilters;
  onFiltersChange: (filters: TaskFilters) => void;
  taskCounts: {
    all: number;
    todo: number;
    completed: number;
  };
}

export function TaskFiltersComponent({
  filters,
  onFiltersChange,
  taskCounts,
}: TaskFiltersProps) {
  const statusOptions = [
    { value: "all", label: "All", count: taskCounts.all },
    { value: "todo", label: "Active", count: taskCounts.todo },
    { value: "completed", label: "Completed", count: taskCounts.completed },
  ];

  const hasActiveFilters =
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.search ||
    filters.dueDateFrom ||
    filters.dueDateTo;

  return (
    <div className="space-y-4 pb-4 border-b">
      <div className="flex items-center gap-2 flex-wrap">
        {statusOptions.map((option) => (
          <Badge
            key={option.value}
            variant={filters.status === option.value ? "default" : "outline"}
            className="cursor-pointer hover-elevate px-3 py-1.5"
            onClick={() =>
              onFiltersChange({
                ...filters,
                status: option.value as TaskFilters["status"],
              })
            }
            data-testid={`filter-status-${option.value}`}
          >
            {option.label}
            <span className="ml-1.5 text-xs opacity-70">({option.count})</span>
          </Badge>
        ))}
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={filters.search || ""}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="pl-9"
            data-testid="input-search"
          />
        </div>

        <Select
          value={filters.priority || "all"}
          onValueChange={(value) =>
            onFiltersChange({
              ...filters,
              priority: value as TaskFilters["priority"],
            })
          }
        >
          <SelectTrigger className="w-[140px]" data-testid="select-priority">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priority</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              onFiltersChange({
                status: "all",
                priority: "all",
                search: "",
                dueDateFrom: undefined,
                dueDateTo: undefined,
              })
            }
            data-testid="button-clear-filters"
          >
            <X className="h-4 w-4 mr-1" />
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
