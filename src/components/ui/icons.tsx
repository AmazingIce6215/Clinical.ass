import {
  Activity,
  BedDouble,
  BookOpenText,
  Calculator,
  ChartNoAxesCombined,
  ClipboardCheck,
  Drama,
  GalleryVerticalEnd,
  GraduationCap,
  Images,
  Library,
  Presentation,
  Stethoscope,
  Sunrise,
  Timer,
  type LucideIcon,
} from "lucide-react";
import type { ModuleIconName } from "@/lib/modules";

const icons: Record<ModuleIconName, LucideIcon> = {
  activity: Activity,
  bed: BedDouble,
  book: BookOpenText,
  calculator: Calculator,
  cards: GalleryVerticalEnd,
  chart: ChartNoAxesCombined,
  clipboard: ClipboardCheck,
  graduation: GraduationCap,
  image: Images,
  library: Library,
  presentation: Presentation,
  stethoscope: Stethoscope,
  sun: Sunrise,
  theater: Drama,
  timer: Timer,
};

export function ModuleIcon({
  name,
  className,
  strokeWidth = 1.8,
}: {
  name: ModuleIconName;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
