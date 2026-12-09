import { useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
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
import {
  HiArrowLeft,
  HiMail,
  HiLockClosed,
  HiUserCircle,
  HiUser,
} from "react-icons/hi";
import { LuGithub, LuGlobe } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import { register as registerApi } from "../api/userService";
import useAuth from "../hooks/useAuth";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({
    username: false,
    displayName: false,
    email: false,
    password: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [shake, setShake] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  // Validation matching RegisterDto requirements
  const isUsernameValid = useMemo(() => {
    if (!username) return false;
    // Allow letters, numbers, underscore, dot, hyphen; 3-30 chars
    return /^[A-Za-z0-9._-]{3,30}$/.test(username);
  }, [username]);

  const isEmailValid = useMemo(() => {
    if (!email) return false;
    return /.+@.+\..+/.test(email);
  }, [email]);

  const isPasswordValid = useMemo(() => {
    return password && password.length >= 6; // keep minimal length; backend only requires non-blank
  }, [password]);

  const usernameInvalid =
    submitted || touched.username ? !isUsernameValid : false;
  const emailInvalid = submitted || touched.email ? !isEmailValid : false;
  const passwordInvalid =
    submitted || touched.password ? !isPasswordValid : false;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setLoading(true);
    setError("");
    if (!isUsernameValid || !isEmailValid || !isPasswordValid) {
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
      // Backend expects RegisterDto: { username, email, password, displayName? }
      await registerApi({
        username,
        email,
        password,
        displayName: displayName || undefined,
      });
      // After successful registration we require email verification before login.
      try {
        toast.success("Account created! Please verify your email.");
      } catch {}
      navigate(`/verify-email?email=${encodeURIComponent(email)}`, {
        replace: true,
      });
    } catch (err) {
      const status = err?.response?.status;
      const backendMsg =
        err?.response?.data?.message || err?.response?.data?.error;
      let friendly = "Registration failed. Please try again.";
      if (status === 409) {
        friendly =
          backendMsg ||
          "An account with this email or username already exists.";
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
                    Build Your Identity
                  </Heading>
                </Card.Header>
                <Card.Body>
                  <Text color="fg.muted" mb="4">
                    Create your account and unlock portfolio visibility, social
                    proof, and verified developer workflows.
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
                      Portfolio
                    </Box>
                    <Box
                      px="3"
                      py="1"
                      borderWidth="1px"
                      borderColor="blackAlpha.200"
                      rounded="full"
                      fontSize="xs"
                    >
                      Community
                    </Box>
                    <Box
                      px="3"
                      py="1"
                      borderWidth="1px"
                      borderColor="blackAlpha.200"
                      rounded="full"
                      fontSize="xs"
                    >
                      Verification
                    </Box>
                    <Box
                      px="3"
                      py="1"
                      borderWidth="1px"
                      borderColor="blackAlpha.200"
                      rounded="full"
                      fontSize="xs"
                    >
                      Cloud Native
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
                One Click Away from a Professional Developer Profile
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
                        Create an Account
                      </Heading>
                      <Text color="fg.muted" mt="2">
                        You are a few moments away from getting started.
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
                            Send me tips, updates and offers
                          </Checkbox.Label>
                        </Checkbox.Root>

                        <Field.Root invalid={usernameInvalid}>
                          <Field.Label>Username</Field.Label>
                          <Box position="relative">
                            <Box
                              position="absolute"
                              left="3"
                              top="50%"
                              transform="translateY(-50%)"
                              color="fg.muted"
                              zIndex="1"
                            >
                              <Icon as={HiUser} boxSize="4" />
                            </Box>
                            <Input
                              ps="10"
                              h="12"
                              rounded="md"
                              borderColor="blackAlpha.300"
                              focusRingColor="blackAlpha.200"
                              placeholder="Choose a username"
                              type="text"
                              value={username}
                              onChange={(e) => setUsername(e.target.value)}
                              onBlur={() =>
                                setTouched((t) => ({ ...t, username: true }))
                              }
                              aria-invalid={usernameInvalid}
                              disabled={loading}
                              required
                            />
                          </Box>
                          {usernameInvalid && (
                            <Field.ErrorText>
                              Username must be 3-30 characters (letters,
                              numbers, . _ -)
                            </Field.ErrorText>
                          )}
                        </Field.Root>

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

                        <Field.Root>
                          <Field.Label>Display Name</Field.Label>
                          <Box position="relative">
                            <Box
                              position="absolute"
                              left="3"
                              top="50%"
                              transform="translateY(-50%)"
                              color="fg.muted"
                              zIndex="1"
                            >
                              <Icon as={HiUserCircle} boxSize="4" />
                            </Box>
                            <Input
                              ps="10"
                              h="12"
                              rounded="md"
                              borderColor="blackAlpha.300"
                              focusRingColor="blackAlpha.200"
                              placeholder="Display name (optional)"
                              type="text"
                              value={displayName}
                              onChange={(e) => setDisplayName(e.target.value)}
                              onBlur={() =>
                                setTouched((t) => ({ ...t, displayName: true }))
                              }
                              disabled={loading}
                            />
                          </Box>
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
                              placeholder="Enter a password"
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              onBlur={() =>
                                setTouched((t) => ({ ...t, password: true }))
                              }
                              aria-invalid={passwordInvalid}
                              autoComplete="new-password"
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
                          By signing up, you accept SkillHub privacy policy and
                          terms of service.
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
                          loadingText="Creating account..."
                          disabled={loading}
                        >
                          Sign up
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
                          Already have an account?{" "}
                          <Text
                            as={Link}
                            to="/login"
                            color="black"
                            fontWeight="600"
                            _hover={{ color: "#3f3f46" }}
                          >
                            Sign In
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
