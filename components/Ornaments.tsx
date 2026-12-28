import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import {
  frameCorner,
  headerCloud,
  headerPattern,
  lotusDivider,
  nameBoard,
  pagePattern,
  palaceScene,
  seasonPanel,
  twinDragons,
  waveBand,
} from "@/constants/motifs";
import { colors, fontFamily } from "@/constants/theme";

/** Decoration only: never focusable, never in the way of a tap. */
const hidden = {
  pointerEvents: "none",
  "aria-hidden": true,
} as const;

/** Clouds behind a flat header: a mirrored pair on a wide screen, one on a phone. */
export function HeaderClouds() {
  return (
    <View {...hidden} style={StyleSheet.absoluteFill}>
      <Image source={headerPattern} style={[StyleSheet.absoluteFill, styles.headerPattern]} contentFit="cover" />
      <View className="hidden min-[1100px]:flex" style={[styles.cloud, styles.cloudLeft]}>
        <Image source={headerCloud} style={styles.cloudImage} contentFit="contain" />
      </View>
      <View className="hidden min-[1100px]:flex" style={[styles.cloud, styles.cloudRight]}>
        <Image source={headerCloud} style={styles.cloudImage} contentFit="contain" />
      </View>
      <View className="min-[1100px]:hidden" style={[styles.cloud, styles.cloudPhone]}>
        <Image source={headerCloud} style={styles.cloudImage} contentFit="contain" />
      </View>
    </View>
  );
}

/** Faint clouds under a whole page, with season panels where the margins allow. */
export function PageBackdrop() {
  return (
    <View {...hidden} style={[StyleSheet.absoluteFill, styles.backdrop]}>
      <Image source={pagePattern} style={[StyleSheet.absoluteFill, styles.pagePattern]} contentFit="cover" />
      {[styles.panelLeft, styles.panelRight].map((side, index) => (
        <View key={index} className="hidden min-[1100px]:flex" style={[styles.panel, side]}>
          {[0, 1, 2, 3, 4].map((part) => (
            <Image key={part} source={seasonPanel} style={styles.panelPart} contentFit="fill" />
          ))}
        </View>
      ))}
    </View>
  );
}

export function LotusDivider() {
  return (
    <View {...hidden} style={styles.divider}>
      <Image source={lotusDivider} style={styles.dividerImage} contentFit="contain" />
    </View>
  );
}

export function TwinDragons() {
  return (
    <View {...hidden} style={styles.divider}>
      <Image source={twinDragons} style={styles.dragons} contentFit="contain" />
    </View>
  );
}

interface NameBoardProps {
  title: string;
}

/** A page title on a lobed board, like the ones hung over a palace door. */
export function NameBoard({ title }: NameBoardProps) {
  return (
    <View style={styles.board}>
      <Image {...hidden} source={nameBoard} style={StyleSheet.absoluteFill} contentFit="contain" />
      <Text accessibilityRole="header" numberOfLines={1} style={styles.boardTitle}>
        {title}
      </Text>
    </View>
  );
}

/** A gold frame laid over a photograph. */
export function PhotoFrame() {
  return (
    <View {...hidden} style={StyleSheet.absoluteFill}>
      <View style={[styles.line, styles.lineTop]} />
      <View style={[styles.line, styles.lineBottom]} />
      <View style={[styles.line, styles.lineLeft]} />
      <View style={[styles.line, styles.lineRight]} />
      <Image source={frameCorner} style={[styles.corner, { top: 6, left: 6 }]} />
      <Image source={frameCorner} style={[styles.corner, { top: 6, right: 6, transform: [{ rotate: "90deg" }] }]} />
      <Image source={frameCorner} style={[styles.corner, { bottom: 6, right: 6, transform: [{ rotate: "180deg" }] }]} />
      <Image source={frameCorner} style={[styles.corner, { bottom: 6, left: 6, transform: [{ rotate: "270deg" }] }]} />
    </View>
  );
}

/** The palace gate standing on water, at the foot of a page. */
export function WaterFooter() {
  return (
    <View {...hidden} style={styles.footer}>
      <Image source={palaceScene} style={styles.scene} contentFit="contain" />
      <Image source={waveBand} style={styles.waves} contentFit="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  headerPattern: {
    opacity: 0.22,
  },
  cloud: {
    position: "absolute",
    top: 6,
    width: 208,
    height: 96,
  },
  cloudLeft: {
    left: "50%",
    marginLeft: -708,
  },
  cloudRight: {
    right: "50%",
    marginRight: -708,
    transform: [{ scaleX: -1 }],
  },
  cloudPhone: {
    right: -46,
  },
  cloudImage: {
    width: "100%",
    height: "100%",
  },
  backdrop: {
    overflow: "hidden",
  },
  pagePattern: {
    opacity: 0.16,
  },
  panel: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 120,
    overflow: "hidden",
  },
  panelLeft: {
    left: 0,
  },
  panelRight: {
    right: 0,
    transform: [{ scaleX: -1 }],
  },
  panelPart: {
    width: 120,
    height: 428,
    marginTop: -1,
    flexShrink: 0,
  },
  divider: {
    alignItems: "center",
  },
  dividerImage: {
    width: 300,
    height: 47,
  },
  dragons: {
    width: "100%",
    maxWidth: 460,
    aspectRatio: 760 / 170,
  },
  board: {
    width: 320,
    maxWidth: "100%",
    aspectRatio: 380 / 104,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 17,
  },
  boardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 23,
    lineHeight: 32,
    color: colors.primary.goldWash,
  },
  corner: {
    position: "absolute",
    width: 52,
    height: 52,
  },
  line: {
    position: "absolute",
    backgroundColor: colors.enamel.saffron,
  },
  lineTop: {
    top: 8,
    left: 58,
    right: 58,
    height: 1.7,
  },
  lineBottom: {
    bottom: 8,
    left: 58,
    right: 58,
    height: 1.7,
  },
  lineLeft: {
    left: 8,
    top: 58,
    bottom: 58,
    width: 1.7,
  },
  lineRight: {
    right: 8,
    top: 58,
    bottom: 58,
    width: 1.7,
  },
  footer: {
    marginTop: "auto",
    paddingTop: 28,
    alignItems: "center",
    overflow: "hidden",
  },
  // Wider than its parent on purpose: the gate fits, the banks run off both sides.
  scene: {
    width: "198.33%",
    maxWidth: 1904,
    flexShrink: 0,
    aspectRatio: 1904 / 300,
  },
  waves: {
    width: "100%",
    height: 64,
    marginTop: -14,
  },
});
