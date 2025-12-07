import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterBarProps {
  className?: string;
}

export const FilterBar = ({ className }: FilterBarProps) => {
  return (
    <div className={`flex items-center gap-3 ${className || ""}`}>
      <Select defaultValue="7d">
        <SelectTrigger className="w-[140px] h-9 bg-background border-border">
          <SelectValue placeholder="Time Range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="24h">Last 24 Hours</SelectItem>
          <SelectItem value="7d">Last 7 Days</SelectItem>
          <SelectItem value="30d">Last 30 Days</SelectItem>
          <SelectItem value="90d">Last 90 Days</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="all-intents">
        <SelectTrigger className="w-[140px] h-9 bg-background border-border">
          <SelectValue placeholder="Intents" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all-intents">All Intents</SelectItem>
          <SelectItem value="claims">Claims Submission</SelectItem>
          <SelectItem value="prior-auth">Prior Authorization</SelectItem>
          <SelectItem value="eob">EOB Request</SelectItem>
          <SelectItem value="appeals">Appeals</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="all-destinations">
        <SelectTrigger className="w-[160px] h-9 bg-background border-border">
          <SelectValue placeholder="Destinations" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all-destinations">All Destinations</SelectItem>
          <SelectItem value="claims-processing">Claims Processing</SelectItem>
          <SelectItem value="prior-auth-team">Prior Auth Team</SelectItem>
          <SelectItem value="member-services">Member Services</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="all-channels">
        <SelectTrigger className="w-[140px] h-9 bg-background border-border">
          <SelectValue placeholder="Channels" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all-channels">All Channels</SelectItem>
          <SelectItem value="fax">Fax</SelectItem>
          <SelectItem value="portal">Portal</SelectItem>
          <SelectItem value="email">Email</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="all-vendors">
        <SelectTrigger className="w-[140px] h-9 bg-background border-border">
          <SelectValue placeholder="Vendors" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all-vendors">All Vendors</SelectItem>
          <SelectItem value="vendor-a">Vendor A</SelectItem>
          <SelectItem value="vendor-b">Vendor B</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
