import { useState } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterBar } from "@/components/FilterBar";
import { queueData, type QueueItem } from "@/data/queueData";
import { Search, Download, UserPlus, ArrowUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Queues = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof QueueItem | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (field: keyof QueueItem) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredData = queueData.filter((item) =>
    Object.values(item).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedData = sortField
    ? [...filteredData].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        const modifier = sortDirection === "asc" ? 1 : -1;
        return aValue > bValue ? modifier : -modifier;
      })
    : filteredData;

  const getPriorityVariant = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "critical";
      case "High":
        return "danger";
      default:
        return "secondary";
    }
  };

  const getSlaVariant = (status: string) => {
    switch (status) {
      case "Breached":
        return "danger";
      case "At Risk":
        return "warning";
      default:
        return "success";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-foreground">Queues</h2>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <UserPlus className="w-4 h-4 mr-2" />
            Bulk Assign
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <FilterBar />

      <div className="bg-card border border-border rounded-lg shadow-sm">
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search queues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="cursor-pointer" onClick={() => handleSort("priority")}>
                  <div className="flex items-center gap-1">
                    PRIORITY <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer" onClick={() => handleSort("slaStatus")}>
                  <div className="flex items-center gap-1">
                    SLA STATUS <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead>INTENT</TableHead>
                <TableHead>DESTINATION</TableHead>
                <TableHead>MEMBER ID</TableHead>
                <TableHead>CLAIM ID</TableHead>
                <TableHead>PROVIDER</TableHead>
                <TableHead>SOURCE</TableHead>
                <TableHead className="cursor-pointer" onClick={() => handleSort("ageHours")}>
                  <div className="flex items-center gap-1">
                    AGE (HRS) <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead>STATUS</TableHead>
                <TableHead>ASSIGNEE</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/50">
                  <TableCell>
                    <Badge variant={getPriorityVariant(item.priority)}>{item.priority}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getSlaVariant(item.slaStatus)}>{item.slaStatus}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{item.intent}</TableCell>
                  <TableCell className="text-sm">{item.destination}</TableCell>
                  <TableCell>
                    <span className="text-sm text-primary font-medium hover:underline cursor-pointer">
                      {item.memberId}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">{item.claimId}</TableCell>
                  <TableCell className="text-sm">{item.provider}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.source}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{item.ageHours}</TableCell>
                  <TableCell>
                    <Badge variant={item.status === "Open" ? "secondary" : "default"}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{item.assignee}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Queues;
