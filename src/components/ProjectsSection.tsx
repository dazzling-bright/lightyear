import { useState, useRef } from "react";
import GridPattern from "./GridPattern";
import pension1 from "../images/pension/1797407277866.jpg";
import pension2 from "../images/pension/1797407277881.jpg";
import rto1 from "../images/rto/1797407277819.jpg";
import {
  Box,
  Text,
  HStack,
  VStack,
  Grid,
  GridItem,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerBody,
  IconButton,
  List,
  ListItem,
  Divider,
  useDisclosure,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion, useInView } from "framer-motion";
import { FiMapPin, FiCalendar, FiX, FiCheck } from "react-icons/fi";

const MotionBox = motion(Box);

const PROJECTS = [
  {
    id: "pension-trust-fund",
    title: "Pension Trust Fund Building",
    year: "2024",
    location: "Abuja, FCT",
    category: "Infrastructure",
    image: pension1,
    image2: pension2,
    summary:
      "Structural and civil engineering design for a mid-rise institutional building for a pension trust fund in Abuja. Our scope covered structural analysis, reinforced concrete frame design, foundation engineering, and production of full construction drawings for the building.",
    scope: [
      "Structural Analysis & Design",
      "Foundation Engineering",
      "Reinforced Concrete Frame Design",
      "Construction Drawing Production",
      "Engineering Coordination",
    ],
  },
  {
    id: "translation-office",
    title: "Remote Translation Office",
    year: "2025",
    location: "Jos, Plateau State",
    category: "Infrastructure",
    image: rto1,
    summary:
      "Engineering design and construction supervision for a purpose-built office facility serving a translation organisation in Jos. We handled structural design, civil works coordination, and resident supervision throughout the construction phase to ensure the building met safety and functional requirements.",
    scope: [
      "Structural Design",
      "Civil Engineering Coordination",
      "Resident Supervision",
      "Working Drawing Production",
      "Permit Support",
    ],
  },
];

function ProjectDetailDrawer({
  project,
  isOpen,
  onClose,
}: {
  project: (typeof PROJECTS)[0] | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  const bg = useColorModeValue("white", "#0F1929");
  const border = useColorModeValue("#E2E8F0", "#1E2E4A");
  const textC = useColorModeValue("#111827", "#EEF2F7");
  const mutedC = useColorModeValue("#64748B", "#8899AA");

  if (!project) return null;

  return (
    <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="lg">
      <DrawerOverlay backdropFilter="blur(8px)" bg="rgba(8,12,20,0.6)" />
      <DrawerContent bg={bg} borderLeft="1px solid" borderColor={border}>
        <DrawerBody p={0}>
          <Box overflowY="auto" h="full">
            {/* Header image */}
            <Box position="relative" h="240px" overflow="hidden" flexShrink={0}>
              <Box
                position="absolute"
                inset={0}
                bgImage={`url('${project.image}')`}
                bgSize="cover"
                bgPos="center"
              />
              <Box
                position="absolute"
                inset={0}
                bgGradient="linear(to-t, rgba(8,12,20,0.95) 0%, rgba(8,12,20,0.4) 60%, transparent 100%)"
              />
              <IconButton
                aria-label="Close"
                icon={<FiX size={18} />}
                position="absolute"
                top={4}
                right={4}
                size="sm"
                bg="rgba(0,0,0,0.5)"
                backdropFilter="blur(4px)"
                color="white"
                _hover={{ bg: "brand.500" }}
                onClick={onClose}
              />
              <Box position="absolute" bottom={5} left={6}>
                <Text
                  fontFamily="mono"
                  fontSize="xs"
                  color="brand.400"
                  letterSpacing="0.15em"
                  textTransform="uppercase"
                  mb={1}
                >
                  {project.category}
                </Text>
                <Text
                  fontFamily="heading"
                  fontSize="2xl"
                  fontWeight="800"
                  color="white"
                  lineHeight="1.2"
                >
                  {project.title}
                </Text>
              </Box>
            </Box>

            <Box p={8}>
              <HStack spacing={6} mb={6}>
                <HStack spacing={2}>
                  <Box color="brand.500"><FiMapPin size={14} /></Box>
                  <Text fontSize="sm" color={mutedC}>{project.location}</Text>
                </HStack>
                <HStack spacing={2}>
                  <Box color="brand.500"><FiCalendar size={14} /></Box>
                  <Text fontSize="sm" color={mutedC}>{project.year}</Text>
                </HStack>
              </HStack>

              <Divider borderColor={border} mb={6} />

              <Box mb={6}>
                <Text
                  fontFamily="mono"
                  fontSize="xs"
                  color="brand.500"
                  letterSpacing="0.15em"
                  textTransform="uppercase"
                  mb={3}
                >
                  Project Overview
                </Text>
                <Text fontSize="sm" color={mutedC} lineHeight="1.9">
                  {project.summary}
                </Text>
              </Box>

              <Divider borderColor={border} mb={6} />

              <Box>
                <Text
                  fontFamily="mono"
                  fontSize="xs"
                  color="brand.500"
                  letterSpacing="0.15em"
                  textTransform="uppercase"
                  mb={4}
                >
                  Scope of Work
                </Text>
                <List spacing={3}>
                  {project.scope.map((item) => (
                    <ListItem key={item} display="flex" alignItems="center" gap={3}>
                      <Box
                        w="22px"
                        h="22px"
                        bg="rgba(200,150,62,0.1)"
                        border="1px solid"
                        borderColor="rgba(200,150,62,0.25)"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        color="brand.400"
                        flexShrink={0}
                      >
                        <FiCheck size={12} />
                      </Box>
                      <Text fontSize="sm" color={textC}>{item}</Text>
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Box>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <MotionBox
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onClick={onClick}
      cursor="pointer"
      h="100%"
    >
      <Box
        role="group"
        overflow="hidden"
        border="1px solid"
        borderColor="stellar.border"
        bg="stellar.card"
        transition="all 0.2s ease"
        h="100%"
        display="flex"
        flexDir="column"
        _hover={{
          borderColor: "brand.700",
          boxShadow: "0 8px 28px rgba(0,0,0,0.35)",
          transform: "translateY(-2px)",
        }}
      >
        {/* Image */}
        <Box position="relative" h="220px" overflow="hidden" flexShrink={0}>
          <Box
            position="absolute"
            inset={0}
            bgImage={`url('${project.image}')`}
            bgSize="cover"
            bgPos="center"
            transition="transform 0.6s ease"
            sx={{ "[role=group]:hover &": { transform: "scale(1.05)" } }}
          />
          <Box
            position="absolute"
            inset={0}
            bgGradient="linear(to-t, rgba(8,12,20,0.9) 0%, rgba(8,12,20,0.2) 50%, transparent 100%)"
          />
          <Box position="absolute" top={4} left={4}>
            <Text
              display="inline-block"
              px={3}
              py={1}
              bg="rgba(8,12,20,0.75)"
              border="1px solid"
              borderColor="brand.700"
              fontFamily="mono"
              fontSize="xs"
              color="brand.400"
              letterSpacing="0.1em"
              textTransform="uppercase"
              backdropFilter="blur(6px)"
            >
              {project.category}
            </Text>
          </Box>
        </Box>

        {/* Content */}
        <Box p={6} flex={1} display="flex" flexDir="column">
          <Text
            fontFamily="heading"
            fontSize="xl"
            fontWeight="700"
            color="stellar.text"
            lineHeight="1.3"
            mb={3}
            transition="color 0.2s"
            sx={{ "[role=group]:hover &": { color: "brand.400" } }}
          >
            {project.title}
          </Text>

          <Text
            fontSize="sm"
            color="stellar.muted"
            lineHeight="1.7"
            noOfLines={3}
            flex={1}
            mb={4}
          >
            {project.summary}
          </Text>

          <HStack justify="space-between" mt="auto">
            <HStack spacing={1.5}>
              <Box color="brand.600"><FiMapPin size={12} /></Box>
              <Text fontSize="xs" color="stellar.muted" letterSpacing="0.04em">
                {project.location}
              </Text>
            </HStack>
            <HStack spacing={1.5}>
              <Box color="brand.600"><FiCalendar size={12} /></Box>
              <Text fontSize="xs" color="stellar.muted">{project.year}</Text>
            </HStack>
          </HStack>
        </Box>

      </Box>
    </MotionBox>
  );
}

export default function ProjectsSection() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selected, setSelected] = useState<(typeof PROJECTS)[0] | null>(null);
  const headRef = useRef(null);
  const inView = useInView(headRef, { once: true });

  const handleClick = (project: (typeof PROJECTS)[0]) => {
    setSelected(project);
    onOpen();
  };

  return (
    <>
      <Box as="section" py={{ base: 10, md: 14 }} bg="stellar.surface" position="relative" overflow="hidden">
        <GridPattern />
        <Box maxW="1280px" mx="auto" px={{ base: 5, md: 8 }} position="relative" zIndex={1}>
          <MotionBox
            ref={headRef}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            mb={8}
          >
            <HStack spacing={4} mb={4}>
              <Box h="1px" w="40px" bg="brand.500" />
              <Text
                fontFamily="mono"
                fontSize="xs"
                color="brand.500"
                letterSpacing="0.2em"
                textTransform="uppercase"
              >
                Selected Projects
              </Text>
            </HStack>
            <Text
              as="h2"
              fontFamily="heading"
              fontWeight="800"
              fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
              color="stellar.text"
              lineHeight="1.2"
              mb={3}
            >
              Recent{" "}
              <Box as="span" color="brand.400">
                Work
              </Box>
            </Text>
            <Text
              fontSize="sm"
              color="stellar.muted"
              maxW="560px"
              lineHeight="1.7"
            >
              A selection of recent projects we have completed, covering
              structural engineering, civil design, and site supervision.
            </Text>
          </MotionBox>

          <Grid
            templateColumns={{ base: "1fr", md: "repeat(2,1fr)" }}
            gap={6}
          >
            {PROJECTS.map((p, i) => (
              <GridItem key={p.id}>
                <ProjectCard project={p} index={i} onClick={() => handleClick(p)} />
              </GridItem>
            ))}
          </Grid>
        </Box>
      </Box>

      <ProjectDetailDrawer project={selected} isOpen={isOpen} onClose={onClose} />
    </>
  );
}
