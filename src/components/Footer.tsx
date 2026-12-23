import {
  Box,
  Flex,
  Grid,
  GridItem,
  VStack,
  HStack,
  Text,
  Link as ChakraLink,
  IconButton,
  Divider,
  useColorModeValue,
  Image,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaLinkedin, FaFacebook } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";

const FOOTER_LINKS = {
  Company: [
    { label: "About Us", href: "/who-we-are" },
    { label: "Our Experience", href: "/experience" },
    { label: "Contact Us", href: "/contact" },
  ],
  Services: [
    { label: "Our Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Calculators", href: "/calculators" },
  ],
};

const SOCIALS = [
  { icon: <FaWhatsapp size={16} />, href: "https://wa.me/2347032082725", label: "WhatsApp" },
  { icon: <FaLinkedin size={16} />, href: "https://linkedin.com/company/lightyear-engineering", label: "LinkedIn" },
  { icon: <FaFacebook size={16} />, href: "https://facebook.com", label: "Facebook" },
];

const CONTACT_INFO = [
  {
    icon: <FiMapPin size={15} />,
    label: "Head Office",
    value: "179A, Maccido Royal Estate,\nGaladimawa, Abuja",
  },
  {
    icon: <FiPhone size={15} />,
    label: "Phone",
    value: "+234 803 885 0854",
    href: "tel:+2348038850854",
  },
  {
    icon: <FiMail size={15} />,
    label: "Email",
    value: "lightyearconstruct@gmail.com",
    href: "mailto:lightyearconstruct@gmail.com",
  },
];

export default function Footer() {
  const bg = useColorModeValue("white", "#0F1929");
  const borderC = useColorModeValue("#E2E8F0", "#1E2E4A");
  const textC = useColorModeValue("#111827", "#EEF2F7");
  const mutedC = useColorModeValue("#64748B", "#8899AA");
  const iconBg = useColorModeValue("#F1F5F9", "#141F33");

  return (
    <Box as="footer" bg={bg} borderTop="1px solid" borderColor={borderC} pt={10} pb={8}>

      <Box maxW="1280px" mx="auto" px={{ base: 5, md: 8 }}>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2,1fr)", lg: "2fr 1fr 1fr 1.5fr" }}
          gap={{ base: 10, md: 12 }}
          mb={12}
        >
          {/* Brand */}
          <GridItem>
            {/* Logo always on white so JPEG background blends */}
            <Box
              bg="white"
              borderRadius="8px"
              px={2}
              py={1}
              display="inline-flex"
              alignItems="center"
              mb={5}
              boxShadow="0 1px 4px rgba(0,0,0,0.1)"
            >
              <Image
                src="/lightyearLogo.jpeg"
                alt="Lightyear Engineering"
                height="38px"
                width="auto"
                objectFit="contain"
                borderRadius="6px"
              />
            </Box>

            <Text fontSize="sm" color={mutedC} maxW="260px" lineHeight="1.8" mb={2}>
              Engineering consultancy providing structural design, civil engineering,
              and construction supervision across Nigeria.
            </Text>
            <Text fontSize="xs" color="brand.500" fontFamily="mono" letterSpacing="0.1em" mb={6}>
              Est. 2006 · COREN Registered
            </Text>

            <HStack spacing={2}>
              {SOCIALS.map((s) => (
                <IconButton
                  key={s.label}
                  as="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  icon={s.icon}
                  size="sm"
                  variant="ghost"
                  color={mutedC}
                  border="1px solid"
                  borderColor={borderC}
                  borderRadius="2px"
                  bg={iconBg}
                  _hover={{
                    color: "brand.400",
                    borderColor: "brand.600",
                    bg: "rgba(200,150,62,0.08)",
                  }}
                />
              ))}
            </HStack>
          </GridItem>

          {/* Nav links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <GridItem key={title}>
              <Text
                fontFamily="mono"
                fontSize="xs"
                fontWeight="700"
                letterSpacing="0.2em"
                textTransform="uppercase"
                color="brand.500"
                mb={5}
              >
                {title}
              </Text>
              <VStack align="start" spacing={3}>
                {links.map((l) => (
                  <ChakraLink
                    key={l.label}
                    as={Link}
                    to={l.href}
                    fontSize="sm"
                    color={mutedC}
                    _hover={{ color: textC, pl: 1 }}
                    transition="all 0.2s"
                  >
                    {l.label}
                  </ChakraLink>
                ))}
              </VStack>
            </GridItem>
          ))}

          {/* Contact */}
          <GridItem>
            <Text
              fontFamily="mono"
              fontSize="xs"
              fontWeight="700"
              letterSpacing="0.2em"
              textTransform="uppercase"
              color="brand.500"
              mb={5}
            >
              Contact
            </Text>
            <VStack align="start" spacing={4}>
              {CONTACT_INFO.map((item) => (
                <HStack key={item.label} align="start" spacing={3}>
                  <Box color="brand.500" mt="2px" flexShrink={0}>{item.icon}</Box>
                  <Box>
                    <Text fontFamily="mono" fontSize="xs" color={mutedC} letterSpacing="0.08em" mb={0.5}>
                      {item.label}
                    </Text>
                    {item.href ? (
                      <ChakraLink href={item.href} fontSize="sm" color={textC} fontWeight="500" whiteSpace="pre-line">
                        {item.value}
                      </ChakraLink>
                    ) : (
                      <Text fontSize="sm" color={textC} fontWeight="500" whiteSpace="pre-line">
                        {item.value}
                      </Text>
                    )}
                  </Box>
                </HStack>
              ))}
              <Box
                px={3}
                py={2}
                border="1px solid"
                borderColor={borderC}
                borderLeft="2px solid"
                borderLeftColor="brand.500"
              >
                <Text fontSize="xs" color={mutedC}>Mon – Fri: 8:00 AM – 5:00 PM WAT</Text>
              </Box>
            </VStack>
          </GridItem>
        </Grid>

        <Divider borderColor={borderC} mb={8} />

        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "start", md: "center" }}
          gap={4}
        >
          <Text fontSize="xs" color={mutedC} letterSpacing="0.04em">
            © {new Date().getFullYear()} Lightyear Engineering Consultancy Ltd. All rights reserved.
          </Text>
          <HStack spacing={6}>
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <ChakraLink key={l} href="#" fontSize="xs" color={mutedC} _hover={{ color: "brand.400" }}>
                {l}
              </ChakraLink>
            ))}
          </HStack>
        </Flex>
      </Box>
    </Box>
  );
}
