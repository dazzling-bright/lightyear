import { useState, useRef, useEffect } from "react";
import {
  Box,
  Flex,
  Text,
  Input,
  IconButton,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { FiMessageSquare, FiX, FiSend } from "react-icons/fi";

const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY as string | undefined;

const SYSTEM_PROMPT = `You are a professional assistant for Lightyear Engineering Consultancy Ltd — a COREN-registered civil and structural engineering firm based in Abuja, Nigeria, established in 2006.

Services: Project Studies, Feasibility Studies, Structural Engineering Drawing, Civil Engineering Design, Mechanical & Electrical Design, Complete Working Drawings, Design Review, Residency and Construction Supervision.

Keep responses concise and professional. For pricing or project quotes, direct users to contact us at lightyearconstruct@gmail.com or call +234 803 885 0854. Do not speculate about costs.`;

type Msg = { role: "user" | "assistant"; content: string };

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const panelBg = useColorModeValue("white", "#0d2d58");
  const headerBg = useColorModeValue("#0b2447", "#061833");
  const aiBubbleBg = useColorModeValue("#f1f5f9", "rgba(255,255,255,0.06)");
  const aiBubbleBorder = useColorModeValue("#e2e8f0", "#1a3a6b");
  const inputBg = useColorModeValue("#f8fafc", "rgba(255,255,255,0.04)");
  const borderC = useColorModeValue("#e2e8f0", "#1a3a6b");
  const textC = useColorModeValue("#111827", "#EEF2F7");
  const mutedC = useColorModeValue("#64748B", "#7a9ec0");

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading, open]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Msg = { role: "user", content: input.trim() };
    const history = [...msgs, userMsg];
    setMsgs(history);
    setInput("");
    setLoading(true);

    if (!GROQ_KEY) {
      setMsgs((p) => [
        ...p,
        { role: "assistant", content: "AI assistant is not configured. Please contact us directly at lightyearconstruct@gmail.com or call +234 803 885 0854." },
      ]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${GROQ_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...history.map((m) => ({ role: m.role, content: m.content })),
          ],
          max_tokens: 400,
          temperature: 0.6,
        }),
      });
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        console.error("Groq API error", res.status, errBody);
        throw new Error(`${res.status}`);
      }
      const data = await res.json();
      const reply: string =
        data.choices?.[0]?.message?.content ??
        "Sorry, I could not generate a response. Please contact us directly.";
      setMsgs((p) => [...p, { role: "assistant", content: reply }]);
    } catch (err) {
      console.error("AI chat error:", err);
      const isAuthErr = String(err).includes("401") || String(err).includes("403");
      setMsgs((p) => [
        ...p,
        {
          role: "assistant",
          content: isAuthErr
            ? "AI assistant is currently unavailable. Please contact us at lightyearconstruct@gmail.com or call +234 803 885 0854."
            : "Something went wrong. Please reach us at +234 803 885 0854.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <>
      {/* Panel */}
      {open && (
        <Box
          position="fixed"
          bottom="76px"
          right={6}
          w={{ base: "calc(100vw - 48px)", sm: "340px" }}
          maxH="460px"
          bg={panelBg}
          border="1px solid"
          borderColor={borderC}
          boxShadow="0 20px 60px rgba(0,0,0,0.22)"
          display="flex"
          flexDir="column"
          zIndex={1100}
          overflow="hidden"
          borderRadius="4px"
        >
          {/* Header */}
          <Flex bg={headerBg} px={4} py={3} align="center" justify="space-between" flexShrink={0}>
            <Box>
              <Text fontSize="sm" fontWeight="700" color="white" lineHeight="1.3">
                Ask Lightyear AI
              </Text>
              <Text fontSize="xs" color="rgba(255,255,255,0.55)" lineHeight="1.2">
                Engineering assistant
              </Text>
            </Box>
            <IconButton
              aria-label="Close chat"
              icon={<FiX size={15} />}
              size="xs"
              variant="ghost"
              color="white"
              _hover={{ bg: "rgba(255,255,255,0.12)" }}
              onClick={() => setOpen(false)}
            />
          </Flex>

          {/* Messages */}
          <VStack
            flex={1}
            overflowY="auto"
            p={4}
            spacing={3}
            align="stretch"
            sx={{
              "&::-webkit-scrollbar": { width: "4px" },
              "&::-webkit-scrollbar-thumb": { bg: borderC, borderRadius: "2px" },
            }}
          >
            {msgs.length === 0 && (
              <Box py={5} textAlign="center">
                <Text fontSize="xs" color={mutedC} lineHeight="1.7" maxW="260px" mx="auto">
                  Hi! Ask me anything about Lightyear Engineering's services or how to get in touch.
                </Text>
              </Box>
            )}

            {msgs.map((m, i) => (
              <Box key={i} alignSelf={m.role === "user" ? "flex-end" : "flex-start"} maxW="88%">
                <Box
                  px={3}
                  py={2}
                  bg={m.role === "user" ? "brand.500" : aiBubbleBg}
                  color={m.role === "user" ? "white" : textC}
                  fontSize="xs"
                  lineHeight="1.65"
                  borderRadius="2px"
                  border={m.role === "assistant" ? "1px solid" : "none"}
                  borderColor={aiBubbleBorder}
                >
                  {m.content}
                </Box>
              </Box>
            ))}

            {loading && (
              <Box alignSelf="flex-start">
                <Box
                  px={3}
                  py={2.5}
                  bg={aiBubbleBg}
                  border="1px solid"
                  borderColor={aiBubbleBorder}
                  borderRadius="2px"
                  display="flex"
                  gap={1}
                  alignItems="center"
                >
                  {[0, 1, 2].map((i) => (
                    <Box
                      key={i}
                      w="5px"
                      h="5px"
                      bg={mutedC}
                      borderRadius="full"
                      sx={{
                        animation: `dot-bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
                        "@keyframes dot-bounce": {
                          "0%,80%,100%": { transform: "translateY(0)" },
                          "40%": { transform: "translateY(-6px)" },
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}
            <div ref={bottomRef} />
          </VStack>

          {/* Input row */}
          <Flex px={3} py={3} gap={2} borderTop="1px solid" borderColor={borderC} flexShrink={0}>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              placeholder="Type a question…"
              size="sm"
              bg={inputBg}
              border="1px solid"
              borderColor={borderC}
              borderRadius="2px"
              color={textC}
              fontSize="xs"
              _placeholder={{ color: mutedC, fontSize: "xs" }}
              _focus={{ borderColor: "brand.500", boxShadow: "none" }}
            />
            <IconButton
              aria-label="Send message"
              icon={<FiSend size={14} />}
              size="sm"
              variant="gold"
              borderRadius="2px"
              isLoading={loading}
              isDisabled={!input.trim()}
              onClick={send}
              minW="34px"
            />
          </Flex>
        </Box>
      )}

      {/* FAB */}
      <IconButton
        aria-label={open ? "Close AI chat" : "Open AI chat"}
        icon={open ? <FiX size={20} /> : <FiMessageSquare size={20} />}
        position="fixed"
        bottom={6}
        right={6}
        zIndex={1100}
        w="52px"
        h="52px"
        bg="brand.500"
        color="white"
        borderRadius="full"
        boxShadow="0 4px 20px rgba(242,101,34,0.4)"
        _hover={{ bg: "brand.400", transform: "scale(1.02)", boxShadow: "0 6px 20px rgba(200,150,62,0.4)" }}
        _active={{ transform: "scale(0.97)" }}
        transition="all 0.2s"
        onClick={() => setOpen((p) => !p)}
      />
    </>
  );
}
