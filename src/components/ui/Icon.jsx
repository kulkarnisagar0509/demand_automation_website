import {
  Activity, Boxes, Car, CircuitBoard, Cog, Cpu, Droplets, Factory, Fan, Flame, Gauge,
  Layers, MapPin, MonitorCog, Package, PackageCheck, ScanSearch, Waypoints, Wrench, Zap,
} from 'lucide-react';

// Content files name icons by string so copy stays free of component imports.
const ICONS = {
  Activity, Boxes, Car, CircuitBoard, Cog, Cpu, Droplets, Factory, Fan, Flame, Gauge,
  Layers, MapPin, MonitorCog, Package, PackageCheck, ScanSearch, Waypoints, Wrench, Zap,
};

export default function Icon({ name, size = 22, strokeWidth = 1.6, ...rest }) {
  const Component = ICONS[name];
  if (!Component) return null;
  return <Component size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" {...rest} />;
}
