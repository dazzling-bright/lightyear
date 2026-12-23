import { Box } from "@chakra-ui/react";
import { useColorModeValue } from "@chakra-ui/react";

export default function GridPattern({ opacity }: { opacity?: number }) {
  const lineColor = useColorModeValue("rgba(11,36,71,1)", "rgba(255,255,255,1)");
  const defaultOpacity = useColorModeValue(0.07, 0.032);
  const finalOpacity = opacity ?? defaultOpacity;

  return (
    <Box
      position="absolute"
      inset={0}
      backgroundImage={`linear-gradient(${lineColor} 1px, transparent 1px), linear-gradient(90deg, ${lineColor} 1px, transparent 1px)`}
      backgroundSize="72px 72px"
      opacity={finalOpacity}
      pointerEvents="none"
    />
  );
}
