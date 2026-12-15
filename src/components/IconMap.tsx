import {
  Stethoscope,
  HeartHandshake,
  Scissors,
  Activity,
  Bone,
  Baby,
  Droplets,
  HeartPulse,
  Scan,
  FileScan,
  FlaskConical,
  ShieldCheck,
  BedDouble,
  Pill,
} from "lucide-react";

const ICON_MAP = {
  Stethoscope,
  HeartHandshake,
  Scissors,
  Activity,
  Bone,
  Baby,
  Droplets,
  HeartPulse,
  Scan,
  FileScan,
  FlaskConical,
  ShieldCheck,
  BedDouble,
  Pill,
};

export function DynamicIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const IconComponent =
    ICON_MAP[name as keyof typeof ICON_MAP] ?? Stethoscope;
  return <IconComponent className={className} aria-hidden="true" />;
}
