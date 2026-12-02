import { memo, useCallback, useMemo, useState } from "react";
import { LayoutChangeEvent, View } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import Svg, { G, Path, Text as SvgText } from "react-native-svg";

import { TriangleIcon } from "lucide-react-native";
import { useHorizontalSliderRuler } from "./hooks/useHorizontalSliderRuler";
import { SliderRulerProps } from "./ruler";
import { useTheme } from "@/hooks/use-theme";

const LINE_START_Y_DIFF = 16;

export interface HorizontalSliderRulerProps extends SliderRulerProps {
  rulerHeight?: number;
  lineStartY?: number;
  onFinishLoading?: () => void;
}

export const HorizontalSliderRuler = memo(function SliderRuler({
  rulerHeight = 80,
  lineStartY = 32,
  minorPerMediumSegment = 1,
  mediumPerMajorSegment = 1,
  onFinishLoading,
  ...props
}: HorizontalSliderRulerProps) {
  const theme = useTheme();
  const [isRulerReady, setIsRulerReady] = useState(false);
  const {
    formatTickValue,
    UIProps: sliderProps,
    UIstyle: sliderStyle,
  } = useHorizontalSliderRuler(props);

  const { ticks, SNAP, pan, tickCount, viewportPadding } = sliderProps;

  const { TICK_WIDTH, centerLeft, rulerLeft, rulerStyle, setContainerWidth } =
    sliderStyle;

  const handleLayout = useCallback(
    ({ nativeEvent }: LayoutChangeEvent) => {
      setContainerWidth(nativeEvent.layout.width);

      if (nativeEvent.layout.width > 0) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsRulerReady(true);
            onFinishLoading?.();
          });
        });
      }
    },
    [onFinishLoading],
  );

  const getPath = (index: number, y: number) => {
    const x = viewportPadding + TICK_WIDTH / 2 + index * SNAP;
    return `M ${x} 0 V ${y}`;
  };

  const { majorTicks, majorPath, mediumPath, minorPath } = useMemo(() => {
    if (!isRulerReady) {
      return { majorPath: "", minorPath: "" };
    }

    const majorTicks: number[] = [];
    const majorLineStartY = lineStartY + LINE_START_Y_DIFF;
    const minorLineStartY = lineStartY - LINE_START_Y_DIFF;

    let majorPath = "";
    let mediumPath = "";
    let minorPath = "";

    let minorTickRemain = minorPerMediumSegment;
    let mediumTickRemain = mediumPerMajorSegment;
    let isDrawMajor = false;

    for (const tick of ticks) {
      if (!isDrawMajor) {
        const path = getPath(tick, majorLineStartY);
        majorPath += path;
        majorTicks.push(tick);

        isDrawMajor = true;
        minorTickRemain = minorPerMediumSegment;
        mediumTickRemain = mediumPerMajorSegment;
        continue;
      }

      if (minorTickRemain > 0) {
        minorTickRemain--;
        const path = getPath(tick, minorLineStartY);
        minorPath += path;
      } else {
        mediumTickRemain--;
        const path = getPath(tick, lineStartY);
        mediumPath += path;
        minorTickRemain = minorPerMediumSegment;
      }

      if (mediumTickRemain == 0 && minorTickRemain == 0) isDrawMajor = false;
    }

    return { majorTicks, majorPath, mediumPath, minorPath };
  }, [
    ticks,
    isRulerReady,
    SNAP,
    TICK_WIDTH,
    viewportPadding,
    props.step,
    rulerHeight,
    mediumPerMajorSegment,
    minorPerMediumSegment,
  ]);

  return (
    <View className="items-center h-full">
      <GestureDetector gesture={pan}>
        <View
          className="w-full flex-1 overflow-hidden justify-end relative"
          onLayout={handleLayout}>
          {isRulerReady && (
            <>
              <Animated.View
                className="absolute top-7 h-full"
                style={[rulerLeft, rulerStyle]}>
                <Svg
                  width={tickCount * SNAP + viewportPadding * 2}
                  height={rulerHeight + 20}>
                  <G>
                    <Path
                      d={minorPath}
                      stroke={theme.muted}
                      strokeWidth={TICK_WIDTH}
                    />
                    <Path
                      d={mediumPath}
                      stroke={theme.muted}
                      strokeWidth={TICK_WIDTH}
                    />
                    <Path
                      d={majorPath}
                      stroke={theme.text}
                      strokeWidth={TICK_WIDTH}
                    />
                    {majorTicks?.map((index) => {
                      const x = viewportPadding + TICK_WIDTH / 2 + index * SNAP;
                      return (
                        <SvgText
                          key={index}
                          x={x}
                          y={lineStartY + LINE_START_Y_DIFF * 2}
                          fill={theme.text}
                          fontSize={10}
                          textAnchor="middle">
                          {formatTickValue(index)}
                        </SvgText>
                      );
                    })}
                  </G>
                </Svg>
              </Animated.View>

              <View
                pointerEvents="none"
                className="absolute w-[3px] items-center"
                style={{
                  ...centerLeft,
                  height: rulerHeight,
                  top: 0,
                }}>
                <View className="w-fit rotate-180">
                  <TriangleIcon
                    fill={theme.primarySurface}
                    color={theme.primarySurface}
                    size={20}></TriangleIcon>
                </View>
              </View>
            </>
          )}
        </View>
      </GestureDetector>
    </View>
  );
});
