import { useState, useRef } from "react";
import GridPattern from "../components/GridPattern";
import {
  Box,
  Grid,
  Text,
  VStack,
  HStack,
  Input,
  Textarea,
  Select,
  Button,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { motion, useInView } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import emailjs from "@emailjs/browser";

const MotionBox = motion(Box);

const EMAILJS_SERVICE_ID = "lightyear_jw2012";
const EMAILJS_TEMPLATE_ID = "template_7bdc07a";
const EMAILJS_PUBLIC_KEY = "4SB9C7VIb-FClOgto";

const inputStyles = {
  bg: "stellar.bg",
  border: "1px solid",
  borderColor: "stellar.border",
  borderRadius: "2px",
  color: "stellar.text",
  fontSize: "sm",
  _placeholder: { color: "stellar.muted", fontSize: "sm" },
  _focus: {
    borderColor: "brand.500",
    boxShadow: "0 0 0 1px var(--chakra-colors-brand-600)",
    bg: "stellar.surface",
  },
  _hover: { borderColor: "brand.700" },
  transition: "all 0.2s",
};

const labelStyles = {
  fontSize: "xs" as const,
  fontFamily: "mono",
  color: "stellar.muted",
  letterSpacing: "0.1em",
  textTransform: "uppercase" as const,
  mb: 2,
};

const CONTACT_ITEMS = [
  {
    icon: <FiMapPin size={20} />,
    label: "Head Office",
    value: "179A, Maccido Royal Estate,\nGaladimawa, Abuja, Nigeria",
  },
  {
    icon: <FiPhone size={20} />,
    label: "Phone",
    value: "+234 803 885 0854\n+234 803 639 7972",
  },
  {
    icon: <FiMail size={20} />,
    label: "Email",
    value: "lightyearconstruct@gmail.com",
  },
  {
    icon: <FiClock size={20} />,
    label: "Business Hours",
    value: "Monday – Friday\n8:00 AM – 5:00 PM WAT",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const formRef = useRef(null);
  const formInView = useInView(formRef, { once: true });
  const infoRef = useRef(null);
  const infoInView = useInView(infoRef, { once: true });

  const f = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone || "Not provided",
          service_type: form.service || "Not specified",
          message: form.message,
          reply_to: form.email,
        },
        EMAILJS_PUBLIC_KEY,
      );
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (err: any) {
      setError("Failed to send your message. Please try again or reach us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box as="section" py={{ base: 10, md: 14 }} bg="stellar.surface" position="relative" overflow="hidden">
      <GridPattern />
      <Box maxW="1280px" mx="auto" px={{ base: 5, md: 8 }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1.6fr" }}
          gap={12}
          alignItems="start"
        >
          {/* Contact info */}
          <MotionBox
            ref={infoRef}
            initial={{ opacity: 0, x: -30 }}
            animate={infoInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Box h="1px" w="40px" bg="brand.500" mb={5} />
            <Text
              fontFamily="heading"
              fontWeight="800"
              fontSize={{ base: "2xl", md: "3xl" }}
              color="stellar.text"
              mb={5}
              lineHeight="1.2"
            >
              Get In{" "}
              <Box as="span" color="brand.400">Touch</Box>
            </Text>
            <Text fontSize="sm" color="stellar.muted" lineHeight="1.9" mb={10}>
              Reach out about a project, a quote, or general enquiries.
              We respond within one to two business days.
            </Text>

            <VStack align="start" spacing={6} mb={10}>
              {CONTACT_ITEMS.map((item) => (
                <HStack key={item.label} spacing={4} align="start">
                  <Box
                    w="44px"
                    h="44px"
                    bg="rgba(200,150,62,0.07)"
                    border="1px solid"
                    borderColor="rgba(200,150,62,0.15)"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    color="brand.500"
                    flexShrink={0}
                  >
                    {item.icon}
                  </Box>
                  <Box>
                    <Text
                      fontFamily="mono"
                      fontSize="xs"
                      color="brand.600"
                      letterSpacing="0.12em"
                      textTransform="uppercase"
                      mb={1}
                    >
                      {item.label}
                    </Text>
                    <Text
                      fontSize="sm"
                      color="stellar.text"
                      fontWeight="500"
                      whiteSpace="pre-line"
                      lineHeight="1.7"
                    >
                      {item.value}
                    </Text>
                  </Box>
                </HStack>
              ))}
            </VStack>
          </MotionBox>

          {/* Form */}
          <MotionBox
            ref={formRef}
            initial={{ opacity: 0, x: 30 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Box
              p={{ base: 7, md: 9 }}
              border="1px solid"
              borderColor="stellar.border"
              bg="stellar.card"
            >

              {submitted ? (
                <Box textAlign="center" py={12}>
                  <Box
                    w="60px"
                    h="60px"
                    bg="rgba(200,150,62,0.1)"
                    border="1px solid"
                    borderColor="brand.500"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mx="auto"
                    mb={6}
                  >
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C8963E" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </Box>
                  <Text fontFamily="heading" fontSize="xl" fontWeight="700" color="stellar.text" mb={3}>
                    Message Received
                  </Text>
                  <Text fontSize="sm" color="stellar.muted" lineHeight="1.8" maxW="340px" mx="auto" mb={6}>
                    Thank you for reaching out. We will be in touch within one to two business days.
                  </Text>
                  <Button
                    variant="outline_gold"
                    size="sm"
                    onClick={() => { setSubmitted(false); }}
                  >
                    Send Another Message
                  </Button>
                </Box>
              ) : (
                <Box as="form" onSubmit={handleSubmit}>
                  <Text fontFamily="heading" fontSize="xl" fontWeight="700" color="stellar.text" mb={7}>
                    Send a Message
                  </Text>

                  {error && (
                    <Box
                      mb={5}
                      p={3}
                      border="1px solid"
                      borderColor="red.500"
                      bg="rgba(239,68,68,0.06)"
                    >
                      <Text fontSize="sm" color="red.400">{error}</Text>
                    </Box>
                  )}

                  <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={5} mb={5}>
                    <FormControl isRequired>
                      <FormLabel {...labelStyles}>Full Name</FormLabel>
                      <Input {...inputStyles} placeholder="John Doe" value={form.name} onChange={f("name")} />
                    </FormControl>
                    <FormControl isRequired>
                      <FormLabel {...labelStyles}>Email Address</FormLabel>
                      <Input {...inputStyles} type="email" placeholder="you@example.com" value={form.email} onChange={f("email")} />
                    </FormControl>
                  </Grid>

                  <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={5} mb={5}>
                    <FormControl>
                      <FormLabel {...labelStyles}>Phone Number</FormLabel>
                      <Input {...inputStyles} placeholder="+234 000 000 0000" value={form.phone} onChange={f("phone")} />
                    </FormControl>
                    <FormControl>
                      <FormLabel {...labelStyles}>Service of Interest</FormLabel>
                      <Select {...inputStyles} placeholder="Select a service" value={form.service} onChange={f("service")}>
                        <option>Feasibility Study</option>
                        <option>Structural Engineering Design</option>
                        <option>Civil Engineering Design</option>
                        <option>Complete Working Drawing</option>
                        <option>Residency / Supervision</option>
                        <option>Mechanical & Electrical Design</option>
                        <option>General Enquiry</option>
                      </Select>
                    </FormControl>
                  </Grid>

                  <FormControl isRequired mb={7}>
                    <FormLabel {...labelStyles}>Message</FormLabel>
                    <Textarea
                      {...inputStyles}
                      placeholder="Briefly describe your project or enquiry..."
                      rows={6}
                      resize="vertical"
                      value={form.message}
                      onChange={f("message")}
                    />
                  </FormControl>

                  <Button
                    type="submit"
                    variant="gold"
                    w="full"
                    size="lg"
                    isLoading={loading}
                    loadingText="Sending..."
                  >
                    Submit Enquiry →
                  </Button>
                  <Text fontSize="xs" color="stellar.muted" mt={4} textAlign="center">
                    We respond within 1–2 business days.
                  </Text>
                </Box>
              )}
            </Box>
          </MotionBox>
        </Grid>
      </Box>
    </Box>
  );
}
