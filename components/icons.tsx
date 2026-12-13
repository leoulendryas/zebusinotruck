import {
  ArrowLeftRight,
  Boxes,
  CircleDot,
  Clock,
  Cog,
  Compass,
  Container,
  Fan,
  Filter,
  Disc3,
  Handshake,
  HardHat,
  Landmark,
  Pickaxe,
  Settings2,
  ShieldCheck,
  Truck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ProductId } from "@/lib/data";

const productIcons: Record<ProductId, LucideIcon> = {
  engine: Cog,
  filters: Filter,
  clutch: Disc3,
  transmission: Settings2,
  brakes: CircleDot,
  axle: ArrowLeftRight,
  suspension: Compass,
  cooling: Fan,
  electrical: Zap,
  cabin: Truck,
};

const miscIcons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  boxes: Boxes,
  clock: Clock,
  handshake: Handshake,
  truck: Truck,
  container: Container,
  hardhat: HardHat,
  pickaxe: Pickaxe,
  landmark: Landmark,
};

export function ProductIcon({
  id,
  className,
  strokeWidth = 1.75,
}: {
  id: ProductId;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = productIcons[id];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function MiscIcon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = miscIcons[name] ?? Cog;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
