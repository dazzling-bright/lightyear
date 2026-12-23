import { Box, Flex, Text, Button, Grid, GridItem, HStack } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MotionBox = motion(Box);
const MotionText = motion(Text);
const MotionFlex = motion(Flex);

const STATS = [
  { value: "Est. 2006", label: "In Practice", sub: "Abuja, Nigeria" },
  { value: "COREN", label: "Registered", sub: "Licensed Practice" },
  { value: "Full-Scope", label: "Services", sub: "Design to Supervision" },
  { value: "Civil & Structural", label: "Engineering", sub: "Core Expertise" },
];

function GridPattern() {
  return (
    <Box
      position="absolute"
      inset={0}
      opacity={0.025}
      backgroundImage="linear-gradient(rgba(200,150,62,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,150,62,1) 1px, transparent 1px)"
      backgroundSize="60px 60px"
      pointerEvents="none"
    />
  );
}

interface Props {
  onOpenConsultation: () => void;
}

export default function HeroSection({ onOpenConsultation }: Props) {
  return (
    <Box
      as="section"
      position="relative"
      minH="100vh"
      display="flex"
      alignItems="center"
      overflow="hidden"
      bg="#0b2447"
      mt="-68px"
    >
      {/* Background construction image */}
      <Box
        position="absolute"
        inset={0}
        bgImage="url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070')"
        bgSize="cover"
        bgPos="center"
        opacity={0.07}
      />
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(160deg, rgba(6,24,51,0.96) 40%, rgba(11,36,71,0.84) 70%, rgba(6,24,51,0.95) 100%)"
      />
      <GridPattern />

      <Box
        maxW="1280px"
        mx="auto"
        px={{ base: 5, md: 8 }}
        pt={{ base: "108px", md: "140px" }}
        pb={{ base: 12, md: 20 }}
        position="relative"
        zIndex={1}
        w="full"
      >
        {/* Label */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          mb={5}
        >
          <HStack
            display="inline-flex"
            spacing={3}
            px={5}
            py={2}
            border="1px solid"
            borderColor="rgba(200,150,62,0.35)"
            bg="rgba(200,150,62,0.07)"
          >
            <Box
              w={2}
              h={2}
              bg="brand.400"
              borderRadius="50%"
              sx={{
                animation: "pulse 2s infinite",
                "@keyframes pulse": {
                  "0%,100%": { opacity: 1, transform: "scale(1)" },
                  "50%": { opacity: 0.5, transform: "scale(0.8)" },
                },
              }}
            />
            <Text
              fontFamily="mono"
              fontSize="xs"
              color="#E8B84B"
              letterSpacing="0.15em"
              textTransform="uppercase"
            >
              Engineering Consultancy · Abuja, Nigeria
            </Text>
          </HStack>
        </MotionBox>

        {/* Heading */}
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          mb={4}
        >
          <Text
            as="h1"
            fontFamily="heading"
            fontWeight="900"
            fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
            lineHeight={{ base: "1.15", md: "1.1" }}
            color="#EEF2F7"
            maxW="720px"
          >
            Construction, Design{" "}
            <Box as="span" position="relative" display="inline-block">
              <Box as="span" color="#E8B84B">
                & Engineering
              </Box>
              <Box
                position="absolute"
                bottom="-3px"
                left={0}
                right={0}
                h="2px"
                bgGradient="linear(to-r, brand.700, brand.400, transparent)"
              />
            </Box>{" "}
            Consultancy
          </Text>
        </MotionBox>

        {/* Subtext */}
        <MotionText
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          fontSize={{ base: "sm", md: "lg" }}
          color="#C8D6E8"
          maxW="540px"
          lineHeight="1.75"
          mb={8}
        >
          Structural and civil engineering design, construction supervision,
          and consultancy services. We work with clients to deliver safe,
          well-documented, and buildable projects.
        </MotionText>

        {/* CTAs */}
        <MotionFlex
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          gap={3}
          flexWrap="wrap"
          mb={12}
        >
          <Button
            variant="gold"
            size="lg"
            px={8}
            py={6}
            onClick={onOpenConsultation}
            fontSize="sm"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            Book Consultation
          </Button>
          <Button
            as={Link}
            to="/services"
            size="lg"
            px={8}
            py={6}
            bg="rgba(255,255,255,0.08)"
            color="white"
            border="1.5px solid rgba(255,255,255,0.55)"
            _hover={{
              border: "1.5px solid #E8B84B",
              color: "#E8B84B",
              bg: "rgba(200,150,62,0.1)",
            }}
            _focus={{
              outline: "2px solid #E8B84B",
              outlineOffset: "2px",
            }}
            transition="all 0.25s"
            fontFamily="body"
            fontWeight="700"
            letterSpacing="0.06em"
            textTransform="uppercase"
            fontSize="sm"
            borderRadius="2px"
          >
            Our Services →
          </Button>
        </MotionFlex>

        {/* Stats — equal height via alignItems stretch */}
        <Grid
          templateColumns={{ base: "repeat(2,1fr)", md: "repeat(4,1fr)" }}
          gap={4}
          maxW="860px"
          alignItems="stretch"
        >
          {STATS.map((s, i) => (
            <MotionBox
              key={s.value}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
              h="full"
            >
              <GridItem
                p={5}
                h="full"
                border="1px solid"
                borderColor="rgba(26,58,107,0.9)"
                bg="rgba(13,45,88,0.6)"
                backdropFilter="blur(12px)"
                transition="all 0.15s ease"
                _hover={{
                  borderColor: "brand.700",
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                }}
              >
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "xl", md: "2xl" }}
                  fontWeight="900"
                  color="#E8B84B"
                  lineHeight="1"
                  mb={1}
                >
                  {s.value}
                </Text>
                <Text
                  fontSize="xs"
                  fontWeight="700"
                  color="#EEF2F7"
                  letterSpacing="0.04em"
                  mb="2px"
                >
                  {s.label}
                </Text>
                <Text fontSize="xs" color="#7a9ec0">
                  {s.sub}
                </Text>
              </GridItem>
            </MotionBox>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
