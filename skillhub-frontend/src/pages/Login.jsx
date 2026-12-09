import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  ChakraProvider,
  Checkbox,
  defaultSystem,
  Field,
  Grid,
  GridItem,
  Heading,
  Icon,
  Input,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import { HiArrowLeft, HiLockClosed, HiMail } from "react-icons/hi";
import { LuGithub, LuGlobe } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import { login as loginApi } from "../api/userService";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitted, setSubmitted] = useState(false);
  const [shake, setShake] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const from = location.state?.from?.pathname || "/";
  const redirectMessage = location.state?.message;

  useEffect(() => {
    if (redirectMessage) {
      try {
        toast.error(redirectMessage);
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isEmailValid = useMemo(() => {
    if (!email) return false;
    return /.+@.+\..+/.test(email);
  }, [email]);

  const isPasswordValid = useMemo(() => {
    return password && password.length >= 6;
  }, [password]);

  const emailInvalid = submitted || touched.email ? !isEmailValid : false;
  const passwordInvalid =
    submitted || touched.password ? !isPasswordValid : false;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setLoading(true);
    setError("");

    if (!isEmailValid || !isPasswordValid) {
      setLoading(false);
      setError("Please fix the highlighted fields and try again.");
      setShake(true);
      setTimeout(() => setShake(false), 500);
      try {
        toast.error("Please fix the highlighted fields and try again.");
      } catch {}
      return;
    }

    try {
      const res = await loginApi({ email, password });
      const token =
        res?.token ||
        res?.accessToken ||
        res?.jwt ||
        res?.data?.token ||
        res?.data?.accessToken;
      const userData = res?.user || res?.data?.user || null;

      if (!token) {
        throw new Error("Missing auth token in response");
      }

      login(token, userData);
      try {
        toast.success("Welcome back!");
      } catch {}

      setFadeOut(true);
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 250);
    } catch (err) {
      const status = err?.response?.status;
      const backendMsg =
        err?.response?.data?.message || err?.response?.data?.error;

      let friendly = "Login failed. Please try again.";
      if (status === 401) {
        friendly = backendMsg || "Invalid email or password.";
      } else if (status === 400) {
        friendly = backendMsg || "Invalid input. Please review your entries.";
      } else if (!err?.response) {
        friendly = "Network error. Please check your connection and try again.";
      } else if (backendMsg) {
        friendly = backendMsg;
      }

      setError(friendly);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      try {
        toast.error(friendly);
      } catch {}
    } finally {
      setLoading(false);
    }
  };

  return (
    <ChakraProvider value={defaultSystem}>
      <motion.div
        animate={{ opacity: fadeOut ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(circle at top left, #f4f4f5 0%, #ffffff 45%, #e4e4e7 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.5rem",
        }}
      >
        <Box
          w="full"
          maxW="1400px"
          bg="white"
          borderWidth="1px"
          borderColor="blackAlpha.200"
          borderRadius="xl"
          boxShadow="0 18px 52px rgba(0,0,0,0.14)"
          fontFamily="'Space Grotesk', sans-serif"
          overflow="hidden"
        >
          <Grid
            templateColumns={{ base: "1fr", xl: "1.1fr 1fr" }}
            minH={{ base: "auto", xl: "720px" }}
          >
            <GridItem
              display={{ base: "none", xl: "block" }}
              p="10"
              bg="linear-gradient(165deg, #f7f7f8 0%, #ececef 48%, #e1e1e6 100%)"
              position="relative"
              overflow="hidden"
            >
              <Text
                position="relative"
                zIndex="2"
                display="inline-block"
                px="3"
                py="1"
                rounded="md"
                bg="whiteAlpha.700"
                borderWidth="1px"
                borderColor="blackAlpha.200"
                fontSize="3xl"
                fontWeight="800"
                letterSpacing="tight"
                color="black"
                textShadow="0 1px 0 rgba(255,255,255,0.55), 0 8px 20px rgba(0,0,0,0.18)"
                mb="8"
              >
                SkillHub Studio
              </Text>
              <Box
                position="absolute"
                inset="0"
                zIndex="0"
                backgroundImage="repeating-linear-gradient(147deg, rgba(255,255,255,0.65) 0px, rgba(255,255,255,0.65) 12px, rgba(0,0,0,0.05) 12px, rgba(0,0,0,0.05) 33px, rgba(255,255,255,0.35) 33px, rgba(255,255,255,0.35) 54px, rgba(0,0,0,0.09) 54px, rgba(0,0,0,0.09) 76px)"
                boxShadow="inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -1px 0 rgba(0,0,0,0.08)"
              />
              <Box
                position="absolute"
                inset="0"
                zIndex="0"
                opacity="0.34"
                backgroundImage="repeating-linear-gradient(147deg, transparent 0px, transparent 27px, rgba(255,255,255,0.4) 27px, rgba(255,255,255,0.4) 29px, transparent 29px, transparent 63px, rgba(0,0,0,0.14) 63px, rgba(0,0,0,0.14) 66px)"
              />
              <Card.Root
                variant="elevated"
                maxW="xl"
                position="relative"
                zIndex="1"
                mt="24"
                bg="whiteAlpha.900"
                borderWidth="1px"
                borderColor="blackAlpha.200"
                rounded="lg"
              >
                <Card.Header>
                  <Heading size="md" fontFamily="inherit">
                    Project Snapshot
                  </Heading>
                </Card.Header>
                <Card.Body>
                  <Text color="fg.muted" mb="4">
                    Ship polished portfolio pages, verify accounts with OTP, and
                    keep your profile production-ready.
                  </Text>
                  <Stack direction="row" gap="2" flexWrap="wrap">
                    <Box
                      px="3"
                      py="1"
                      borderWidth="1px"
                      borderColor="blackAlpha.200"
                      rounded="full"
                      fontSize="xs"
                    >
                      React
                    </Box>
                    <Box
                      px="3"
                      py="1"
                      borderWidth="1px"
                      borderColor="blackAlpha.200"
                      rounded="full"
                      fontSize="xs"
                    >
                      Spring Boot
                    </Box>
                    <Box
                      px="3"
                      py="1"
                      borderWidth="1px"
                      borderColor="blackAlpha.200"
                      rounded="full"
                      fontSize="xs"
                    >
                      JWT
                    </Box>
                    <Box
                      px="3"
                      py="1"
                      borderWidth="1px"
                      borderColor="blackAlpha.200"
                      rounded="full"
                      fontSize="xs"
                    >
                      OTP
                    </Box>
                  </Stack>
                </Card.Body>
              </Card.Root>
              <Heading
                position="relative"
                zIndex="1"
                mt="32"
                maxW="md"
                lineHeight="1.2"
                size="3xl"
                color="black"
                fontFamily="inherit"
              >
                One Login Away from Your Developer Workspace
              </Heading>
            </GridItem>

            <GridItem p={{ base: "6", md: "10" }} bg="white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Button
                  onClick={() => navigate(-1)}
                  variant="ghost"
                  size="sm"
                  mb="6"
                  px="2"
                  color="fg.muted"
                  _hover={{ color: "black", bg: "blackAlpha.100" }}
                >
                  <Icon as={HiArrowLeft} boxSize="4" mr="2" />
                  Back
                </Button>

                <motion.div
                  animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <Card.Root
                    variant="outline"
                    borderColor="blackAlpha.200"
                    bg="white"
                    shadow="none"
                    rounded="lg"
                  >
                    <Card.Header pb="2">
                      <Heading size="2xl" color="black" fontFamily="inherit">
                        Sign In
                      </Heading>
                      <Text color="fg.muted" mt="2">
                        Access your SkillHub dashboard and continue building.
                      </Text>
                    </Card.Header>

                    <Card.Body pt="4">
                      <Stack
                        as="form"
                        onSubmit={handleSubmit}
                        gap="4"
                        aria-busy={loading}
                      >
                        <Checkbox.Root defaultChecked>
                          <Checkbox.HiddenInput />
                          <Checkbox.Control />
                          <Checkbox.Label fontSize="sm" color="fg.muted">
                            Send me product tips and update emails
                          </Checkbox.Label>
                        </Checkbox.Root>

                        <Field.Root invalid={emailInvalid}>
                          <Field.Label>Email</Field.Label>
                          <Box position="relative">
                            <Box
                              position="absolute"
                              left="3"
                              top="50%"
                              transform="translateY(-50%)"
                              color="fg.muted"
                              zIndex="1"
                            >
                              <Icon as={HiMail} boxSize="4" />
                            </Box>
                            <Input
                              ps="10"
                              h="12"
                              rounded="md"
                              borderColor="blackAlpha.300"
                              focusRingColor="blackAlpha.200"
                              placeholder="Enter your email"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              onBlur={() =>
                                setTouched((t) => ({ ...t, email: true }))
                              }
                              aria-invalid={emailInvalid}
                              autoComplete="email"
                              disabled={loading}
                              required
                            />
                          </Box>
                          {emailInvalid && (
                            <Field.ErrorText>
                              Please enter a valid email address
                            </Field.ErrorText>
                          )}
                        </Field.Root>

                        <Field.Root invalid={passwordInvalid}>
                          <Field.Label>Password</Field.Label>
                          <Box position="relative">
                            <Box
                              position="absolute"
                              left="3"
                              top="50%"
                              transform="translateY(-50%)"
                              color="fg.muted"
                              zIndex="1"
                            >
                              <Icon as={HiLockClosed} boxSize="4" />
                            </Box>
                            <Input
                              ps="10"
                              h="12"
                              rounded="md"
                              borderColor="blackAlpha.300"
                              focusRingColor="blackAlpha.200"
                              placeholder="Enter your password"
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              onBlur={() =>
                                setTouched((t) => ({ ...t, password: true }))
                              }
                              aria-invalid={passwordInvalid}
                              autoComplete="current-password"
                              disabled={loading}
                              required
                            />
                          </Box>
                          {passwordInvalid && (
                            <Field.ErrorText>
                              Password must be at least 6 characters
                            </Field.ErrorText>
                          )}
                        </Field.Root>

                        <AnimatePresence>
                          {error && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                            >
                              <Box
                                bg="red.50"
                                borderWidth="1px"
                                borderColor="red.200"
                                color="red.700"
                                px="3"
                                py="2"
                                rounded="md"
                                fontSize="sm"
                              >
                                {error}
                              </Box>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <Text fontSize="xs" color="fg.muted" mt="1">
                          By signing in, you agree to SkillHub privacy policy
                          and terms of service.
                        </Text>

                        <Button
                          type="submit"
                          h="12"
                          rounded="md"
                          bg="black"
                          color="white"
                          _hover={{ bg: "#1f1f1f" }}
                          _active={{ bg: "#000" }}
                          loading={loading}
                          loadingText="Signing in..."
                          disabled={loading}
                        >
                          Sign in
                        </Button>

                        <Stack direction="row" align="center" gap="3" mt="1">
                          <Separator flex="1" />
                          <Text fontSize="sm" color="fg.muted">
                            or
                          </Text>
                          <Separator flex="1" />
                        </Stack>

                        <Button
                          type="button"
                          variant="outline"
                          h="11"
                          rounded="md"
                          borderColor="blackAlpha.300"
                          _hover={{ bg: "blackAlpha.50" }}
                        >
                          <Icon as={LuGithub} boxSize="4" mr="2" />
                          Continue with GitHub
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          h="11"
                          rounded="md"
                          borderColor="blackAlpha.300"
                          _hover={{ bg: "blackAlpha.50" }}
                        >
                          <Icon as={LuGlobe} boxSize="4" mr="2" />
                          Continue with Google
                        </Button>

                        <Text
                          textAlign="center"
                          fontSize="sm"
                          color="fg.muted"
                          mt="2"
                        >
                          Don&apos;t have an account?{" "}
                          <Text
                            as={Link}
                            to="/register"
                            color="black"
                            fontWeight="600"
                            _hover={{ color: "#3f3f46" }}
                          >
                            Create Account
                          </Text>
                        </Text>
                      </Stack>
                    </Card.Body>
                  </Card.Root>
                </motion.div>
              </motion.div>
            </GridItem>
          </Grid>
        </Box>
      </motion.div>
    </ChakraProvider>
  );
}
