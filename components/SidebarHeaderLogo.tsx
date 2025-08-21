// src/components/SidebarHeaderLogo.tsx
import { Image } from "lucide-react";

export function SidebarHeaderLogo() {
  return (
    <div className="flex items-center gap-2 p-2">
      <Image className="h-6 w-6" />
      <span className="text-md font-semibold">editphotofast</span>
    </div>
  );
}