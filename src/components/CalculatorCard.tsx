
import {
  Box,
  Flex,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react";

import { ArrowUpRight } from "lucide-react";
import type { Calculator } from "../data/calculators";

interface CalculatorCardProps {
  calculator: Calculator;
  onSelect: (id: string) => void;
}

const CalculatorCard = ({
  calculator,
  onSelect,
}: CalculatorCardProps) => {
  const Icon = calculator.icon;

  return (
    <Box
      border="1px solid"
      borderColor="#E2E8F0"
      bg="bg"
      borderRadius="xl"
      p={6}
      cursor="pointer"
      transition="all 0.2s ease"
      onClick={() => onSelect(calculator.id)}
      _hover={{
        borderColor: "#128455",
        transform: "translateY(-4px)",
        shadow: "md",
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(calculator.id);
        }
      }}
    >
      <VStack align="stretch" gap={5}>
        <Flex justify="space-between" align="center">
          <Flex
            w="48px"
            h="48px"
            align="center"
            justify="center"
            borderRadius="lg"
            bg="#DDF5EB"
            color="#128455"
          >
            <Icon size={23} />
          </Flex>

          <ArrowUpRight color="#123B4A" size={20} />
        </Flex>

        <Box>
          <Text
            color="#123B4A"
            fontSize="xs"
            fontWeight="semibold"
            mb={2}
          >
            {calculator.category}
          </Text>

          <Heading size="md" color="#123B4A" mb={2}>
            {calculator.title}
          </Heading>

          <Text color="#64748B" fontSize="sm" lineHeight="1.7">
            {calculator.description}
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};

export default CalculatorCard;
