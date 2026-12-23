import {
  Box,
  Grid,
  Text,
  VStack,
  HStack,
  List,
  ListItem,
} from "@chakra-ui/react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiCheck } from "react-icons/fi";
import GridPattern from "../components/GridPattern";

const MotionBox = motion(Box);

const VALUES = [
  "Integrity in every engagement",
  "Clear, honest communication with clients",
  "Commitment to structural safety and code compliance",
  "Thorough documentation from design to handover",
  "Practical solutions that are buildable and cost-considered",
];

const CERTS = [
  { code: "COREN", name: "Council for the Regulation of Engineering in Nigeria" },
  { code: "MNSE", name: "Member, Nigerian Society of Engineers" },
  { code: "ASCE", name: "American Society of Civil Engineers" },
  { code: "NIA", name: "Nigerian Institute of Architects" },
  { code: "ARCON", name: "Architects Registration Council of Nigeria" },
];

function PageHero({ title, sub }: { title: React.ReactNode; sub: string }) {
  return (
    <Box
      py={{ base: 14, md: 20 }}
      position="relative"
      overflow="hidden"
      borderBottom="1px solid"
      borderColor="stellar.border"
      bg="#0b2447"
    >
      <Box
        position="absolute"
        inset={0}
        bgImage="url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070')"
        bgSize="cover"
        bgPos="center"
        opacity={0.07}
      />
      <Box position="absolute" inset={0} bgGradient="linear(to-b, rgba(6,24,51,0.96), rgba(11,36,71,0.84))" />
      <GridPattern opacity={0.016} />
      <Box
        maxW="1280px"
        mx="auto"
        px={{ base: 5, md: 8 }}
        position="relative"
        zIndex={1}
      >
        <HStack spacing={4} mb={5}>
          <Box h="1px" w="40px" bg="brand.500" />
          <Text fontFamily="mono" fontSize="xs" color="brand.500" letterSpacing="0.2em" textTransform="uppercase">
            Lightyear Engineering Consultancy
          </Text>
        </HStack>
        <Text
          as="h1"
          fontFamily="heading"
          fontWeight="900"
          fontSize={{ base: "2xl", md: "4xl" }}
          color="brand.50"
          lineHeight="1.15"
          maxW="700px"
        >
          {title}
        </Text>
        <Text fontSize={{ base: "md", md: "lg" }} color="stellar.muted" mt={5} maxW="520px" lineHeight="1.8">
          {sub}
        </Text>
      </Box>
    </Box>
  );
}

export default function WhoWeAre() {
  const aboutRef = useRef(null);
  const aboutInView = useInView(aboutRef, { once: true });
  const valRef = useRef(null);
  const valInView = useInView(valRef, { once: true });
  const teamRef = useRef(null);
  const teamInView = useInView(teamRef, { once: true });

  return (
    <>
      <PageHero
        title={<>Who <Box as="span" color="brand.400">We Are</Box></>}
        sub="A registered engineering consultancy providing structural design, civil engineering, and construction supervision services."
      />

      {/* About */}
      <Box as="section" py={{ base: 10, md: 14 }} bg="stellar.surface" position="relative" overflow="hidden">
        <GridPattern />
        <Box maxW="1280px" mx="auto" px={{ base: 5, md: 8 }} position="relative" zIndex={1}>
          <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={16} alignItems="center">
            <MotionBox
              ref={aboutRef}
              initial={{ opacity: 0, x: -40 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <Box h="1px" w="40px" bg="brand.500" mb={5} />
              <Text
                as="h2"
                fontFamily="heading"
                fontWeight="800"
                fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
                color="stellar.text"
                lineHeight="1.2"
                mb={4}
              >
                Engineering Practice Since{" "}
                <Box as="span" color="brand.400">2006</Box>
              </Text>
              <VStack align="start" spacing={4}>
                {[
                  "Founded in 2006, Lightyear Engineering Consultancy Ltd. is an Abuja-based practice providing structural engineering, civil engineering, and construction consultancy services across Nigeria.",
                  "We work across the full project lifecycle — from initial feasibility and design through to working drawings, permit support, and resident supervision on site.",
                  "Our team holds COREN registration and memberships with the Nigerian Society of Engineers. We work with clients in both the public and private sectors.",
                ].map((p, i) => (
                  <Text key={i} fontSize="sm" color="stellar.muted" lineHeight="1.9">{p}</Text>
                ))}
              </VStack>
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, x: 40 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <Box
                position="relative"
                h={{ base: "300px", md: "400px" }}
                border="1px solid"
                borderColor="stellar.border"
                overflow="hidden"
              >
                <Box
                  position="absolute"
                  inset={0}
                  bgImage="url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200')"
                  bgSize="cover"
                  bgPos="center"
                />
                <Box position="absolute" inset={0} bgGradient="linear(to-br, rgba(8,12,20,0.3), transparent)" />
                <Box
                  position="absolute"
                  bottom={6}
                  left={6}
                  px={5}
                  py={3}
                  bg="rgba(8,12,20,0.9)"
                  border="1px solid"
                  borderColor="brand.700"
                  backdropFilter="blur(10px)"
                >
                  <Text fontFamily="heading" fontSize="2xl" fontWeight="900" color="brand.400" lineHeight="1">Est. 2006</Text>
                  <Text fontFamily="mono" fontSize="xs" color="stellar.muted" letterSpacing="0.08em" textTransform="uppercase">
                    COREN Registered Practice
                  </Text>
                </Box>
              </Box>

              <Grid templateColumns="repeat(2,1fr)" gap={3} mt={4}>
                {[
                  { v: "Full-Scope", l: "Design to Supervision" },
                  { v: "COREN", l: "Registered Practice" },
                ].map((s) => (
                  <Box key={s.l} p={4} border="1px solid" borderColor="stellar.border" bg="stellar.card" textAlign="center">
                    <Text fontFamily="heading" fontSize="xl" fontWeight="900" color="brand.400">{s.v}</Text>
                    <Text fontSize="xs" color="stellar.muted" letterSpacing="0.04em" mt={1}>{s.l}</Text>
                  </Box>
                ))}
              </Grid>
            </MotionBox>
          </Grid>
        </Box>
      </Box>

      {/* Values + Certifications */}
      <Box as="section" py={{ base: 10, md: 14 }} bg="stellar.bg" position="relative" overflow="hidden">
        <GridPattern />
        <Box maxW="1280px" mx="auto" px={{ base: 5, md: 8 }} position="relative" zIndex={1}>
          <MotionBox
            ref={valRef}
            initial={{ opacity: 0, y: 30 }}
            animate={valInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={16} alignItems="start">
              <Box>
                <Box h="1px" w="40px" bg="brand.500" mb={5} />
                <Text
                  as="h2"
                  fontFamily="heading"
                  fontWeight="800"
                  fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
                  color="stellar.text"
                  lineHeight="1.2"
                  mb={3}
                >
                  How We{" "}
                  <Box as="span" color="brand.400">Work</Box>
                </Text>
                <Text fontSize="sm" color="stellar.muted" lineHeight="1.9" mb={8} maxW="420px">
                  These are the principles that guide our work on every project.
                </Text>
                <List spacing={3}>
                  {VALUES.map((v) => (
                    <ListItem key={v} display="flex" alignItems="flex-start" gap={3}>
                      <Box
                        w="22px"
                        h="22px"
                        bg="rgba(200,150,62,0.1)"
                        border="1px solid"
                        borderColor="rgba(200,150,62,0.3)"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        color="brand.400"
                        flexShrink={0}
                        mt="1px"
                      >
                        <FiCheck size={12} />
                      </Box>
                      <Text fontSize="sm" color="stellar.light" fontWeight="500" lineHeight="1.6">{v}</Text>
                    </ListItem>
                  ))}
                </List>
              </Box>

              <Box
                p={8}
                border="1px solid"
                borderColor="stellar.border"
                bg="stellar.card"
                position="relative"
                overflow="hidden"
              >
                <Text fontFamily="mono" fontSize="xs" color="brand.500" letterSpacing="0.2em" textTransform="uppercase" mb={6}>
                  Certifications & Memberships
                </Text>
                <VStack align="start" spacing={0}>
                  {CERTS.map((cert) => (
                    <HStack
                      key={cert.code}
                      spacing={4}
                      w="full"
                      py={3.5}
                      borderBottom="1px solid"
                      borderColor="stellar.border"
                      _last={{ borderBottom: "none" }}
                    >
                      <Box
                        px={3}
                        py={1}
                        bg="rgba(200,150,62,0.1)"
                        border="1px solid"
                        borderColor="rgba(200,150,62,0.25)"
                        flexShrink={0}
                      >
                        <Text fontFamily="mono" fontSize="xs" color="brand.400" fontWeight="700" letterSpacing="0.1em">
                          {cert.code}
                        </Text>
                      </Box>
                      <Text fontSize="xs" color="stellar.muted" lineHeight="1.5">{cert.name}</Text>
                    </HStack>
                  ))}
                </VStack>
              </Box>
            </Grid>
          </MotionBox>
        </Box>
      </Box>

      {/* Leadership */}
      <Box as="section" py={{ base: 10, md: 14 }} bg="stellar.surface" position="relative" overflow="hidden">
        <GridPattern />
        <Box maxW="1280px" mx="auto" px={{ base: 5, md: 8 }} position="relative" zIndex={1}>
          <MotionBox
            ref={teamRef}
            initial={{ opacity: 0, y: 30 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Box h="1px" w="40px" bg="brand.500" mb={5} />
            <Text
              as="h2"
              fontFamily="heading"
              fontWeight="800"
              fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
              color="stellar.text"
              lineHeight="1.2"
              mb={8}
            >
              Leadership
            </Text>

            {/* CEO card */}
            <Box maxW="420px">
              <Box
                p={6}
                border="1px solid"
                borderColor="stellar.border"
                bg="stellar.card"
                role="group"
                transition="all 0.2s ease"
                _hover={{ borderColor: "brand.700", transform: "translateY(-2px)", boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }}
              >
                <Box
                  w="52px"
                  h="52px"
                  mb={5}
                  bg="rgba(200,150,62,0.1)"
                  border="1px solid"
                  borderColor="rgba(200,150,62,0.2)"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  fontFamily="heading"
                  fontSize="xl"
                  fontWeight="900"
                  color="brand.400"
                >
                  JU
                </Box>
                <Text fontFamily="heading" fontSize="md" fontWeight="700" color="stellar.text" mb={1}>
                  Engr. John B. Ugwuagbo
                </Text>
                <Text fontSize="xs" color="brand.500" fontWeight="600" mb={1}>Chief Executive Officer</Text>
                <Text fontFamily="mono" fontSize="xs" color="stellar.muted" letterSpacing="0.08em" mb={4}>
                  MNSE · ASCE · COREN
                </Text>
                <Text fontSize="xs" color="stellar.muted" lineHeight="1.7">
                  Founder and principal engineer with over two decades of practice in structural and civil engineering.
                </Text>
                <Box h="1px" w="0" bg="brand.500" mt={4} transition="width 0.4s" sx={{ "[role=group]:hover &": { width: "100%" } }} />
              </Box>
            </Box>
          </MotionBox>
        </Box>
      </Box>
    </>
  );
}
