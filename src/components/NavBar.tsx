
import {
  Box,
  Container,
  Flex,
  Heading,
  HStack,
  Link,
  Text,
  Input,
} from "@chakra-ui/react";

import { Activity, Search } from "lucide-react";

interface NavBarProps {
  onSearch: (value: string) => void;
}

const NavBar = ({ onSearch }: NavBarProps) => {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Calculators", href: "#calculators" },
    { label: "About", href: "#about" },
  ];

  return (
    <Box
      as="nav"
      bg="bg/40"
      backdropFilter="blur(8px)"
      borderBottomWidth="1px"
      borderColor="border"
      position="sticky"
      top="0"
      zIndex="sticky"
    >
      <Container maxW="1200px" py={4}>
        <Flex align="center" justify="space-between" gap={4}>
          {/* Logo */}
          <HStack gap={2} flexShrink={0}>
            <Flex
              bg="#16A36A"
              color="white"
              w="38px"
              h="38px"
              borderRadius="lg"
              align="center"
              justify="center"
            >
              <Activity size={21} />
            </Flex>

            <Box>
              <Heading size="md" color="#123B4A">
                PaedCalc
              </Heading>
              <Text fontSize="xs" color="grey">
                Paediatric Calculator
              </Text>
            </Box>
          </HStack>

          {/* Navigation links */}
          <HStack
            gap={8}
            display={{ base: "none", md: "flex" }}
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                color="#475569"
                fontWeight="medium"
                fontSize="sm"
                _hover={{
                  color: "#16A36A",
                  textDecoration: "none",
                }}
              >
                {item.label}
              </Link>
            ))}
          </HStack>

          {/* Calculator search */}
          <Box position="relative" width={{ base: "140px", sm: "220px", md: "280px" }}>
            <Box
              position="absolute"
              left={3}
              top="50%"
              transform="translateY(-50%)"
              color="#64748B"
              zIndex={1}
            >
              <Search size={17} />
            </Box>

            <Input
              placeholder="Search calculators..."
              size="sm"
              pl={9}
              bg="white"
              color="#123B4A"
              borderColor="#CBD5E1"
              borderRadius="lg"
              _focus={{
                borderColor: "#16A36A",
                boxShadow: "0 0 0 1px #16A36A",
              }}
              onChange={(e) => onSearch(e.target.value)}
            />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default NavBar;
