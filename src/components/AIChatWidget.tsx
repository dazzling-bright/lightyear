import { Box, IconButton, Tooltip } from "@chakra-ui/react";
import { FaWhatsapp } from "react-icons/fa";

const WA_NUMBER = "2347032082725";
const WA_URL = `https://wa.me/${WA_NUMBER}`;

export default function AIChatWidget() {
  return (
    <Box position="fixed" bottom={6} right={6} zIndex={1100}>
      <Tooltip label="Chat on WhatsApp" placement="left" hasArrow>
        <IconButton
          as="a"
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          icon={<FaWhatsapp size={26} />}
          w="52px"
          h="52px"
          bg="#25D366"
          color="white"
          borderRadius="full"
          boxShadow="0 4px 20px rgba(37,211,102,0.4)"
          _hover={{ bg: "#1ebe5d", transform: "scale(1.05)", boxShadow: "0 6px 24px rgba(37,211,102,0.5)" }}
          _active={{ transform: "scale(0.97)" }}
          transition="all 0.15s ease"
        />
      </Tooltip>
    </Box>
  );
}
