"use client";
import React, { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const BackgroundRippleEffect = ({
  rows = 8,
  cols = 27,
  cellSize = 56,
  visible = true,
  variant = "subtle",
  className,
}: {
  rows?: number;
  cols?: number;
  cellSize?: number;
  visible?: boolean;
  variant?: "default" | "subtle";
  className?: string;
}) => {
  const [clickedCell, setClickedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [rippleKey, setRippleKey] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  if (!visible) return null;

  return (
    <div
      ref={ref}
      className={cn(
        "absolute inset-0 h-full w-full",
        variant === "default" &&
          "[--cell-border-color:color-mix(in_oklch,_var(--primary)_14%,_var(--border))] [--cell-fill-color:color-mix(in_oklch,_var(--primary)_3%,_var(--card))] [--cell-shadow-color:color-mix(in_oklch,_var(--primary)_28%,_transparent)] [--cell-accent-fill-color:color-mix(in_oklch,_var(--primary)_18%,_var(--card))] [--cell-accent-border-color:color-mix(in_oklch,_var(--primary)_18%,_var(--border))] dark:[--cell-border-color:color-mix(in_oklch,_var(--primary)_18%,_var(--border))] dark:[--cell-fill-color:color-mix(in_oklch,_var(--primary)_4%,_var(--card))] dark:[--cell-shadow-color:color-mix(in_oklch,_var(--primary)_32%,_transparent)]",
        variant === "subtle" &&
          "[--cell-border-color:color-mix(in_oklch,_var(--primary)_8%,_var(--border))] [--cell-fill-color:color-mix(in_oklch,_var(--primary)_1.5%,_var(--card))] [--cell-shadow-color:color-mix(in_oklch,_var(--primary)_16%,_transparent)] [--cell-accent-fill-color:color-mix(in_oklch,_var(--primary)_10%,_var(--card))] [--cell-accent-border-color:color-mix(in_oklch,_var(--primary)_10%,_var(--border))] dark:[--cell-border-color:color-mix(in_oklch,_var(--primary)_10%,_var(--border))] dark:[--cell-fill-color:color-mix(in_oklch,_var(--primary)_2%,_var(--card))] dark:[--cell-shadow-color:color-mix(in_oklch,_var(--primary)_20%,_transparent)]",
        className
      )}
    >
      <div className="relative h-auto w-auto overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-hidden" />
        <DivGrid
          key={`base-${rippleKey}`}
          className={cn(
            "mask-radial-from-20% mask-radial-at-top",
            variant === "subtle" ? "opacity-200" : "opacity-300"
          )}
          rows={rows}
          cols={cols}
          cellSize={cellSize}
          borderColor="var(--cell-border-color)"
          fillColor="var(--cell-fill-color)"
          clickedCell={clickedCell}
          onCellClick={(row, col) => {
            setClickedCell({ row, col });
            setRippleKey((k) => k + 1);
          }}
          interactive
        />
      </div>
    </div>
  );
};

type DivGridProps = {
  className?: string;
  rows: number;
  cols: number;
  cellSize: number; // in pixels
  borderColor: string;
  fillColor: string;
  clickedCell: { row: number; col: number } | null;
  onCellClick?: (row: number, col: number) => void;
  interactive?: boolean;
};

type CellStyle = React.CSSProperties & {
  ["--delay"]?: string;
  ["--duration"]?: string;
};

const DivGrid = ({
  className,
  rows = 7,
  cols = 30,
  cellSize = 56,
  borderColor = "#3f3f46",
  fillColor = "rgba(14,165,233,0.3)",
  clickedCell = null,
  onCellClick = () => {},
  interactive = true,
}: DivGridProps) => {
  const cells = useMemo(
    () => Array.from({ length: rows * cols }, (_, idx) => idx),
    [rows, cols],
  );

  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
    gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
    width: cols * cellSize,
    height: rows * cellSize,
    marginInline: "auto",
  };

  return (
    <div className={cn("relative z-[3]", className)} style={gridStyle}>
      {cells.map((idx) => {
        const rowIdx = Math.floor(idx / cols);
        const colIdx = idx % cols;
        const distance = clickedCell
          ? Math.hypot(clickedCell.row - rowIdx, clickedCell.col - colIdx)
          : 0;
        const delay = clickedCell ? Math.max(0, distance * 40) : 0; // ms
        const duration = 280 + distance * 70; // ms

        const style: CellStyle = clickedCell
          ? {
              "--delay": `${delay}ms`,
              "--duration": `${duration}ms`,
            }
          : {};

        return (
          <div
            key={idx}
            className={cn(
              "cell relative border-[0.5px] opacity-10 transition-all duration-200 will-change-transform hover:opacity-40 dark:shadow-[0px_0px_32px_1px_var(--cell-shadow-color)_inset]",
              clickedCell && "animate-cell-ripple [animation-fill-mode:none]",
              !interactive && "pointer-events-none",
            )}
            style={{
              backgroundColor: fillColor,
              borderColor: borderColor,
              ...style,
            }}
            onClick={
              interactive ? () => onCellClick?.(rowIdx, colIdx) : undefined
            }
          />
        );
      })}
    </div>
  );
};
