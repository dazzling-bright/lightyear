import { Box } from "@chakra-ui/react";

export default function GridPattern({ opacity = 0.032 }: { opacity?: number }) {
  return (
    <Box
      position="absolute"
      inset={0}
      backgroundImage="linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)"
      backgroundSize="72px 72px"
      opacity={opacity}
      pointerEvents="none"
    />
  );
}
