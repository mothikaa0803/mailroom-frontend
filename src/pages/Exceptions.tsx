import { KpiCard } from "@/components/KpiCard";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/ui/button";
import { exceptionKpiData, exceptionData } from "@/data/exceptionData";
import { Download, CheckCircle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Exceptions = () => {
  const getExceptionVariant = (type: string) => {
    switch (type) {
      case "OCR Confidence Low":
        return "warning";
      case "Missing Data":
        return "danger";
      case "Routing Failure":
        return "critical";
      case "Validation Error":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-foreground">Exceptions Console</h2>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <CheckCircle className="w-4 h-4 mr-2" />
            Bulk Resolve
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard title="Open Exceptions" value={exceptionKpiData.openExceptions} variant="warning" />
        <KpiCard title="Avg Age" value={exceptionKpiData.avgAge} variant="default" />
        <KpiCard title="New Today" value={exceptionKpiData.newToday} variant="danger" />
      </div>

      {/* Exceptions Table */}
      <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>EXCEPTION TYPE</TableHead>
                <TableHead>DESCRIPTION</TableHead>
                <TableHead>INTENT</TableHead>
                <TableHead>DESTINATION</TableHead>
                <TableHead>MEMBER ID</TableHead>
                <TableHead>CLAIM ID</TableHead>
                <TableHead>VENDOR</TableHead>
                <TableHead>ATTEMPTS</TableHead>
                <TableHead>LAST ATTEMPT</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exceptionData.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/50">
                  <TableCell>
                    <Badge variant={getExceptionVariant(item.exceptionType)}>
                      {item.exceptionType}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm max-w-xs">{item.description}</TableCell>
                  <TableCell className="text-sm">{item.intent}</TableCell>
                  <TableCell className="text-sm">{item.destination}</TableCell>
                  <TableCell>
                    <span className="text-sm text-primary font-medium hover:underline cursor-pointer">
                      {item.memberId}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">{item.claimId}</TableCell>
                  <TableCell className="text-sm">{item.vendor}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.attempts}x</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{item.lastAttempt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Exceptions;
