import { Box, Grid, GridItem, Text, VStack, HStack, Button } from '@chakra-ui/react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiMapPin, FiClock, FiShield, FiPhone, FiMail } from 'react-icons/fi'

const MotionBox = motion(Box)

export default function CtaSection({ onOpenConsultation }: { onOpenConsultation: () => void }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <Box as="section" py={{ base: 10, md: 14 }} bg="stellar.surface" position="relative" overflow="hidden">
      <Box
        position="absolute" top="50%" left="50%"
        transform="translate(-50%, -50%)"
        w="600px" h="400px"
        bg="brand.500"
        filter="blur(120px)"
        opacity={0.03}
        pointerEvents="none"
      />

      <Box maxW="1280px" mx="auto" px={{ base: 5, md: 8 }} position="relative" zIndex={1}>
        {/* CEO quote */}
        <MotionBox
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          mb={10}
        >
          <Box border="1px solid" borderColor="stellar.border" overflow="hidden">
            <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }}>
              <GridItem
                p={{ base: 10, md: 14 }}
                borderRight={{ base: 'none', lg: '1px solid' }}
                borderBottom={{ base: '1px solid', lg: 'none' }}
                borderColor="stellar.border"
              >
                <HStack spacing={4} mb={8}>
                  <Box h="1px" w="40px" bg="brand.500" />
                  <Text fontFamily="mono" fontSize="xs" color="brand.500" letterSpacing="0.2em" textTransform="uppercase">
                    From the CEO
                  </Text>
                </HStack>
                <Text
                  fontFamily="heading"
                  fontSize={{ base: 'xl', md: '2xl' }}
                  fontStyle="italic"
                  fontWeight="500"
                  color="stellar.text"
                  lineHeight="1.7"
                  mb={10}
                >
                  "Good engineering is straightforward — understand the problem, apply the right principles, document it properly, and build it safely. That is what we do."
                </Text>
                <Box>
                  <Text fontFamily="heading" fontSize="xl" fontWeight="700" color="brand.400">
                    Engr. John B. Ugwuagbo
                  </Text>
                  <Text fontFamily="mono" fontSize="xs" color="stellar.muted" letterSpacing="0.1em" mt={1}>
                    MNSE · ASCE · COREN
                  </Text>
                  <Text fontSize="sm" color="stellar.muted" fontWeight="600" mt={2}>
                    Chief Executive Officer
                  </Text>
                </Box>
              </GridItem>

              <GridItem
                minH={{ base: '240px', lg: '380px' }}
                bgImage="url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200')"
                bgSize="cover"
                bgPos="center"
                position="relative"
              >
                <Box position="absolute" inset={0} bgGradient="linear(to-br, rgba(8,12,20,0.5), transparent)" />
                <Box
                  position="absolute" bottom={6} right={6}
                  px={4} py={3}
                  bg="rgba(8,12,20,0.85)"
                  border="1px solid"
                  borderColor="brand.700"
                  backdropFilter="blur(10px)"
                >
                  <Text fontFamily="mono" fontSize="xs" color="brand.400" letterSpacing="0.12em">
                    EST. 2006 · COREN REGISTERED
                  </Text>
                </Box>
              </GridItem>
            </Grid>
          </Box>
        </MotionBox>

        {/* CTA block */}
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={8} alignItems="start">
            <Box>
              <HStack spacing={4} mb={5}>
                <Box h="1px" w="40px" bg="brand.500" />
                <Text fontFamily="mono" fontSize="xs" color="brand.500" letterSpacing="0.2em" textTransform="uppercase">
                  Work With Us
                </Text>
              </HStack>
              <Text
                as="h2"
                fontFamily="heading"
                fontWeight="800"
                fontSize={{ base: 'xl', md: '2xl', lg: '3xl' }}
                color="stellar.text"
                lineHeight="1.2"
                mb={4}
              >
                Let's Work on Your Project
              </Text>
              <Text fontSize="sm" color="stellar.muted" lineHeight="1.9" mb={8} maxW="440px">
                Whether you need a feasibility study, structural drawings, or on-site supervision — reach out and we'll discuss what your project needs.
              </Text>
              <VStack align="start" spacing={4}>
                {[
                  { icon: <FiMapPin size={18} />, text: 'Abuja-based, serving clients across Nigeria' },
                  { icon: <FiClock size={18} />, text: 'Responsive within one to two business days' },
                  { icon: <FiShield size={18} />, text: 'COREN-registered, documented, professional' },
                ].map(item => (
                  <HStack key={item.text} spacing={3}>
                    <Box color="brand.500">{item.icon}</Box>
                    <Text fontSize="sm" color="stellar.light" fontWeight="500">{item.text}</Text>
                  </HStack>
                ))}
              </VStack>
            </Box>

            <Box p={8} border="1px solid" borderColor="stellar.border" bg="stellar.card" position="relative">
              <Text fontFamily="heading" fontSize="xl" fontWeight="700" color="stellar.text" mb={7}>
                Contact Us
              </Text>
              <VStack align="start" spacing={5} mb={8}>
                {[
                  { icon: <FiPhone size={18} />, label: 'Phone', value: '+234 803 885 0854' },
                  { icon: <FiMail size={18} />, label: 'Email', value: 'lightyearconstruct@gmail.com' },
                  { icon: <FiClock size={18} />, label: 'Hours', value: 'Mon – Fri · 8:00 AM – 5:00 PM WAT' },
                ].map(item => (
                  <HStack key={item.label} spacing={4} align="start">
                    <Box
                      w="40px" h="40px"
                      bg="rgba(200,150,62,0.08)"
                      border="1px solid"
                      borderColor="rgba(200,150,62,0.15)"
                      display="flex" alignItems="center" justifyContent="center"
                      color="brand.500" flexShrink={0}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Text fontSize="xs" color="stellar.muted" letterSpacing="0.05em">{item.label}</Text>
                      <Text fontSize="sm" color="stellar.text" fontWeight="600" mt="2px">{item.value}</Text>
                    </Box>
                  </HStack>
                ))}
              </VStack>
              <Button variant="gold" w="full" size="md" py={6} onClick={onOpenConsultation}>
                Book a Consultation →
              </Button>
            </Box>
          </Grid>
        </MotionBox>
      </Box>
    </Box>
  )
}
