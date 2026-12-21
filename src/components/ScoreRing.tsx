import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { colors, typography } from "@theme/index";

type Props = { score: number | null; size?: number; stroke?: number };

const ARC = "#2B78D4";
const TRACK = "#DDE8F4";

/** Vòng điểm theo dõi: cung xanh đầy theo phần trăm (score/100) trên nền vòng nhạt. */
export function ScoreRing({ score, size = 92, stroke = 9 }: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = score === null ? 0 : Math.min(100, Math.max(0, score)) / 100;
  return (
    <View
      style={{ width: size, height: size }}
      accessibilityLabel={score === null ? undefined : `${score}/100`}
    >
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={TRACK}
          strokeWidth={stroke}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={ARC}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={c * (1 - pct)}
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={styles.center} pointerEvents="none">
        <Text style={styles.number}>
          {score === null ? "—" : Math.round(score)}
        </Text>
        <Text style={styles.unit}>/100</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  number: { ...typography.heading, fontSize: 26, color: ARC },
  unit: { ...typography.caption, color: colors.textSecondary },
});
