import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Unit = "cm" | "in" | "m" | "ft";

/** Everything converted to centimeters, so the math only happens once. */
const TO_CM: Record<Unit, number> = { cm: 1, in: 2.54, m: 100, ft: 30.48 };

const UNIT_LABEL: Record<Unit, string> = { cm: "cm", in: "in", m: "m", ft: "ft" };

/** Rule of thumb: a code should be roughly a tenth of the scanning distance. */
const RATIO = 10;

export function recommendedSizeCm(distanceCm: number): number {
  return distanceCm / RATIO;
}

export function formatSize(cm: number, unit: Unit): string {
  const value = cm / TO_CM[unit];
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${UNIT_LABEL[unit]}`;
}

export function SizeCalculator() {
  const [distance, setDistance] = useState("200");
  const [unit, setUnit] = useState<Unit>("cm");

  const n = parseFloat(distance);
  const valid = Number.isFinite(n) && n > 0;
  const distanceCm = valid ? n * TO_CM[unit] : null;
  const sizeCm = distanceCm !== null ? recommendedSizeCm(distanceCm) : null;

  return (
    <div className="space-y-5 rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
        <div className="space-y-1.5">
          <Label htmlFor="distance">Scanning distance</Label>
          <Input
            id="distance"
            inputMode="decimal"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            placeholder="e.g. 200"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="unit">Unit</Label>
          <Select value={unit} onValueChange={(v) => setUnit(v as Unit)}>
            <SelectTrigger id="unit">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cm">Centimeters</SelectItem>
              <SelectItem value="in">Inches</SelectItem>
              <SelectItem value="m">Meters</SelectItem>
              <SelectItem value="ft">Feet</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {valid && sizeCm !== null ? (
        <div className="rounded-xl border bg-muted/40 p-4">
          <p className="text-xs font-semibold text-muted-foreground">Recommended print size</p>
          <p className="mt-1 text-2xl font-bold">
            {formatSize(sizeCm, unit)}{" "}
            <span className="text-base font-normal text-muted-foreground">
              ({formatSize(sizeCm, unit === "cm" || unit === "m" ? "in" : "cm")})
            </span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            That's each side of the square code, at a scanning distance of {distance} {unit}.
          </p>
        </div>
      ) : (
        <p className="text-sm text-destructive">Enter a scanning distance greater than zero.</p>
      )}
    </div>
  );
}
